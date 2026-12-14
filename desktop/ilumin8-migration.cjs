const fs = require('node:fs/promises');
const path = require('node:path');
const { createHash, randomUUID } = require('node:crypto');
const { createWriteStream } = require('node:fs');
const { pipeline } = require('node:stream/promises');
const JSZip = require('jszip');

const MAX_ARCHIVE_BYTES = 256 * 1024 * 1024;
const MAX_SONG_BYTES = 20 * 1024 * 1024;
const MAX_FILES = 10_000;
const hash = bytes => createHash('sha256').update(bytes).digest('hex');

function isInside(root, other) {
  const relative = path.relative(root, other);
  return relative === '' || (relative !== '..' && !relative.startsWith('..' + path.sep) && !path.isAbsolute(relative));
}

async function listFiles(root, directory, entries, checkActive) {
  for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
    checkActive();
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) await listFiles(root, fullPath, entries, checkActive);
    else if (entry.isFile()) {
      if (entries.length === MAX_FILES) throw Error('Select a smaller library folder. A ZIP can contain up to 10,000 files.');
      entries.push({ fullPath, name: path.relative(root, fullPath).split(path.sep).join('/') });
    } else {
      throw Error('The selected folder contains a shortcut or special file. Choose the original library folder.');
    }
  }
  return entries;
}

function convertSong(bytes, filename) {
  const { decode } = require('./presentation.cjs');
  const { rtfPlain } = require('./rtf-text.cjs');
  const { songLanguage } = require('../src/shared/song-language.js');
  const doc = decode(bytes);
  const labels = new Map();
  for (const group of doc.cueGroups || []) {
    for (const id of group.cueIdentifiers || []) {
      if (id.string) labels.set(id.string, group.group?.name);
    }
  }
  const slides = [];
  let omittedCues = 0;
  for (const cue of doc.cues || []) {
    const parts = [];
    for (const action of cue.actions || []) {
      for (const { element } of action.slide?.presentation?.baseSlide?.elements || []) {
        if (!element?.text?.rtfData || element.name === 'Song ending') continue;
        const words = rtfPlain(Buffer.from(element.text.rtfData, 'base64').toString('latin1'));
        if (words.trim()) parts.push(words);
      }
    }
    if (parts.length) slides.push({
      id: 'slide-' + (slides.length + 1),
      label: String(labels.get(cue.uuid?.string) || 'Slide ' + (slides.length + 1)).slice(0, 100),
      text: parts.join('\n'),
    });
    else omittedCues++;
  }
  if (!slides.length) throw Error('No text slides found');
  if (slides.length > 150 || slides.some(slide => slide.text.length > 10_000)) {
    throw Error('The presentation exceeds song import limits');
  }
  const title = (String(doc.name || '').trim() || path.basename(filename, '.pro')).slice(0, 200);
  const language = songLanguage(slides.map(slide => slide.text).join('\n'));
  return {
    song: { title, language: language === 'ron' ? 'ro' : language === 'eng' ? 'en' : 'und', slides, order: slides.map(slide => slide.id) },
    omittedCues,
  };
}

async function exportMigration({ source, destination, signal, checkActive = () => {}, convert = convertSong }) {
  const check = () => { signal?.throwIfAborted(); checkActive(); };
  check();
  const root = await fs.realpath(source);
  const target = await fs.realpath(destination);
  if (isInside(root, target)) throw Error('Choose a destination outside the original library folder.');

  const files = await listFiles(root, root, [], check);
  if (!files.some(file => /\.pro$/i.test(file.name))) throw Error('Choose a folder that contains ProPresenter .pro files.');

  const archive = new JSZip();
  const originals = [];
  const songs = [];
  const warnings = [];
  let totalBytes = 0;
  for (const file of files) {
    check();
    const actual = await fs.realpath(file.fullPath);
    if (!isInside(root, actual) || actual !== file.fullPath) throw Error('A library path changed during backup.');
    const before = await fs.stat(actual);
    if (totalBytes + before.size > MAX_ARCHIVE_BYTES) throw Error('Select a smaller library folder. A ZIP can contain up to 256 MB of originals.');
    const bytes = await fs.readFile(actual, { signal });
    const after = await fs.stat(actual);
    if (bytes.length !== before.size || before.mtimeMs !== after.mtimeMs || before.size !== after.size) {
      throw Error('A library file changed during backup. Close ProPresenter and try again.');
    }
    totalBytes += bytes.length;
    const entry = 'originals/' + file.name;
    archive.file(entry, bytes, { createFolders: false });
    originals.push({ path: entry, bytes: bytes.length, sha256: hash(bytes) });
    if (!/\.pro$/i.test(file.name)) continue;
    if (bytes.length > 50 * 1024 * 1024) {
      warnings.push({ file: file.name, reason: 'Too large for lyric conversion' });
      continue;
    }
    try {
      const { song, omittedCues } = convert(bytes, file.name);
      songs.push(song);
      if (omittedCues) warnings.push({ file: file.name, reason: omittedCues + ' cues without lyrics were kept only in the original' });
    } catch (error) {
      warnings.push({ file: file.name, reason: error?.message || 'Could not convert lyrics' });
    }
  }

  if (songs.length > 500) throw Error('Choose a smaller library folder. Ilumin8 imports up to 500 songs from one ZIP.');
  const songBytes = Buffer.from(JSON.stringify(songs));
  if (songBytes.length > MAX_SONG_BYTES) throw Error('The converted lyrics exceed 20 MB. Choose a smaller library folder.');
  const manifest = {
    format: 'stati-ilumin8-library',
    version: 1,
    createdAt: new Date().toISOString(),
    originals,
    songs: { path: 'songs.json', count: songs.length, bytes: songBytes.length, sha256: hash(songBytes) },
    warnings,
  };
  archive.file('songs.json', songBytes);
  archive.file('migration-report.json', JSON.stringify(manifest, null, 2));
  const verifiedEntries = [...originals, manifest.songs];
  const name = 'Stati-Ilumin8-' + new Date().toISOString().slice(0, 10) + '-' + randomUUID().slice(0, 8);
  const finalPath = path.join(target, name + '.zip');
  const partial = path.join(target, '.' + name + '.partial');
  try {
    check();
    await pipeline(archive.generateNodeStream({ streamFiles: true, compression: 'STORE' }), createWriteStream(partial, { flags: 'wx' }), { signal });
    const copy = await JSZip.loadAsync(await fs.readFile(partial, { signal }));
    for (const entry of verifiedEntries) {
      check();
      const data = await copy.file(entry.path)?.async('nodebuffer');
      if (!data || data.length !== entry.bytes || hash(data) !== entry.sha256) throw Error('The ZIP did not pass verification.');
    }
    check();
    await fs.rename(partial, finalPath);
    return { path: finalPath, files: originals.length, songs: songs.length, warnings: warnings.length };
  } finally {
    await fs.unlink(partial).catch(() => {});
  }
}

module.exports = { exportMigration, convertSong };
