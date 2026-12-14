'use strict';
const fs = require('node:fs/promises');
const path = require('node:path');
const {createHash} = require('node:crypto');
const JSZip = require('jszip');
const {walk} = require('./library.cjs');
const {readSong} = require('./song-catalog.cjs');
const {downloadDiskReserve} = require('./disk-reserve.cjs');
const {validateServiceArrangement} = require('../src/shared/service-arrangement.js');

const limit = 32 * 1024 * 1024;
const digest = data => createHash('sha256').update(data).digest('hex');
const member = 'stati-ilumin8.json';

async function snapshot(directory, plans, checkActive) {
  const songs = [], schedules = [], skipped = [];
  const byId = new Map();
  let bytes = 0;
  for (const file of await walk(directory)) {
    checkActive();
    let song;
    try {
      song = await readSong(directory, file, {includeSlides:true});
    } catch {
      skipped.push(path.basename(file));
      continue;
    }
    const slides = song.sections.map(({section,text}, i) => ({
      label:section?.trim() || 'Verse ' + (i+1), text
    }));
    if (!song.title.trim() || song.title.length > 200 || !slides.length || slides.length > 150 ||
        slides.some(s => !s.text.trim() || s.text.length > 18000 || s.label.length > 200)) {
      skipped.push(song.filename);
      continue;
    }
    const entry = {
      id:song.id, title:song.title, language:song.language, slides,
      tags:[song.category === 'Uncategorized' ? '' : song.category, song.groupName].filter(Boolean).join(' · '),
      songEnding:song.songEnding
    };
    bytes += Buffer.byteLength(JSON.stringify(entry));
    if (bytes > limit) throw Error('This library exceeds the 32 MB Ilumin8 transfer limit.');
    songs.push(entry);
    byId.set(entry.id, {hash:song.contentHash, length:slides.length});
  }
  checkActive();
  if (!songs.length) throw Error('No supported lyrics were found. Check the Lyrics folder and try again.');
  for (const plan of plans) {
    if (plan.archived) continue;
    const entries = [];
    for (const ref of plan.songs) {
      const song = byId.get(ref.songId);
      const order = validateServiceArrangement(ref.arrangement)?.slides || [];
      if (!song || song.hash !== ref.contentHash || order.length > 250 || order.some(i=>i>song.length)) break;
      entries.push({songId:ref.songId, order});
    }
    if (entries.length !== plan.songs.length || entries.length > 150) {
      skipped.push('Service “'+plan.title+'”');
      continue;
    }
    // Stați's service calendar uses Phoenix wall time year round.
    const startsAt = new Date(plan.date+'T'+plan.time+':00-07:00').toISOString();
    schedules.push({name:plan.title, startsAt, entries});
  }
  if (schedules.length > 1000) throw Error('Export up to 1,000 active services at a time.');
  const data = Buffer.from(JSON.stringify({format:'stati-ilumin8', version:1, songs, schedules, skipped:skipped.length}));
  if (data.length > limit) throw Error('This transfer exceeds the 32 MB Ilumin8 limit.');
  return {data, skipped, songs:songs.length, schedules:schedules.length};
}

function inside(parent, file) {
  const relative = path.relative(parent, file);
  return !path.isAbsolute(relative) && relative !== '..' && !relative.startsWith('..'+path.sep);
}

async function verifyTransfer(receipt) {
  const stat = await fs.lstat(receipt.path);
  if (!stat.isFile() || stat.size !== receipt.size || digest(await fs.readFile(receipt.path)) !== receipt.sha256)
    throw Error('The Ilumin8 ZIP changed. Create a new ZIP before uninstalling.');
}

async function exportTransfer({directory,plans,destination,installDirectory,checkActive,authorize}) {
  if (path.extname(destination).toLowerCase() !== '.zip') throw Error('Choose a .zip filename.');
  const parent = await fs.realpath(path.dirname(destination));
  const file = path.join(parent,path.basename(destination));
  const install = await fs.realpath(installDirectory);
  const source = await fs.realpath(directory);
  if (inside(install,file) || inside(install,source)) throw Error('Keep the ZIP and Lyrics folder outside the Stați installation folder.');
  const {data,skipped,songs,schedules} = await snapshot(source,plans,checkActive);
  const archive = await new JSZip().file(member,data).generateAsync({type:'nodebuffer',compression:'DEFLATE'},checkActive);
  const receipt = {path:file,size:archive.length,sha256:digest(archive),songs,schedules,skipped};
  const reservation = await downloadDiskReserve.acquire(parent,archive.length);
  let handle, created;
  try {
    await authorize();
    checkActive();
    handle = await fs.open(file,'wx',0o600);
    created = await handle.stat();
    await reservation.write(archive.length,()=>handle.writeFile(archive));
    await handle.sync();
    await handle.close();
    handle = null;
    await verifyTransfer(receipt);
    const zip = await JSZip.loadAsync(archive,{checkCRC32:true});
    if (!(await zip.file(member).async('nodebuffer')).equals(data)) throw Error('Could not verify the exported library.');
    checkActive();
    return receipt;
  } catch(error) {
    await handle?.close().catch(()=>{});
    if (created) {
      const current = await fs.lstat(file).catch(()=>null);
      if (current?.dev===created.dev && current.ino===created.ino) await fs.unlink(file).catch(()=>{});
    }
    if (error.code==='EEXIST') throw Error('That ZIP already exists. Choose a new filename.');
    throw error;
  } finally { await reservation.release(); }
}

// Only the installed app can request its own interactive NSIS wizard. No path,
// arguments, authorization or export receipt are accepted from the renderer.
async function startRemoval({receipt,platform,packaged,executable,authorize,checkIdle,guard,confirm,open}) {
  if (platform!=='win32' || !packaged) throw Error('Use the installed Windows version of Stați.');
  if (!receipt || receipt.skipped.length) throw Error('Create a complete Ilumin8 ZIP before uninstalling.');
  await authorize();
  await verifyTransfer(receipt);
  checkIdle();
  if (!await confirm()) return false;
  await guard();
  const install = path.dirname(executable);
  const uninstaller = path.join(install,'Uninstall Stați.exe');
  if (!(await fs.lstat(uninstaller)).isFile() || !inside(await fs.realpath(install),await fs.realpath(uninstaller)))
    throw Error('The Stați uninstaller is unavailable. Check Windows Installed apps.');
  await verifyTransfer(receipt);
  await authorize();
  checkIdle();
  const error = await open(uninstaller);
  if (error) throw Error('Windows could not open the Stați uninstaller. '+error);
  return true;
}

module.exports = {exportTransfer, startRemoval, snapshot};
