const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const JSZip = require('jszip');
const { exportMigration } = require('../desktop/ilumin8-migration.cjs');
const { createWindowsAnnouncements, parseAnnouncement } = require('../desktop/windows-announcement.cjs');

test('the migration preserves originals, song cue order and conversion failures in one ZIP', async t => {
  const temp = await fs.mkdtemp(path.join(os.tmpdir(), 'stati-zip-'));
  t.after(() => fs.rm(temp, { recursive: true, force: true }));
  const source = path.join(temp, 'Library');
  await fs.mkdir(source);
  const pro = Buffer.from('synthetic .pro bytes');
  const slides = [
    { id: 'verse', label: 'Verse', text: 'Harul Tău' },
    { id: 'chorus', label: 'Chorus', text: 'Aici cântăm' },
  ];
  const convert = bytes => {
    if (!bytes.equals(pro)) throw Error('Invalid fixture');
    return { song: { title: 'Synthetic lyrics', language: 'ro', slides, order: slides.map(slide => slide.id) }, omittedCues: 0 };
  };
  await fs.writeFile(path.join(source, 'Song.pro'), pro);
  await fs.writeFile(path.join(source, 'Needs review.pro'), 'unreadable');
  await fs.writeFile(path.join(source, 'notes.txt'), 'retain this');
  await assert.rejects(exportMigration({ source, destination: source }), /outside/);
  const result = await exportMigration({ source, destination: temp, convert });
  assert.equal(result.songs, 1);
  assert.equal(result.files, 3);
  assert.equal(result.warnings, 1);
  const zip = await JSZip.loadAsync(await fs.readFile(result.path));
  assert.deepEqual(await zip.file('originals/Song.pro').async('nodebuffer'), pro);
  assert.deepEqual(await fs.readFile(path.join(source, 'Song.pro')), pro);
  assert.equal(await zip.file('originals/Needs review.pro').async('string'), 'unreadable');
  assert.equal(await zip.file('originals/notes.txt').async('string'), 'retain this');
  const [song] = JSON.parse(await zip.file('songs.json').async('string'));
  assert.deepEqual(song.slides.map(slide => slide.text), ['Harul Tău', 'Aici cântăm']);
  assert.deepEqual(song.slides.map(slide => slide.label), ['Verse', 'Chorus']);
  assert.deepEqual(song.order, song.slides.map(slide => slide.id));
});

test('the announcement notifies a background app and persists its acknowledgement', async () => {
  const notice = { id: 'migration', title: 'Move to Ilumin8', message: 'Create a ZIP.', action: 'ilumin8-migration' };
  assert.equal(parseAnnouncement({ ...notice, action: 'delete' }), null);
  let prompts = 0;
  let toasts = 0;
  let seen = [];
  const app = createWindowsAnnouncements({
    origin: 'https://example.test',
    fetchAnnouncement: async url => {
      assert.equal(url, 'https://example.test/windows-announcement.json');
      return Response.json(notice);
    },
    readSeen: async () => seen, writeSeen: async value => { seen = value; },
    notify: () => { toasts++; }, prompt: async () => { prompts++; return 'seen'; },
  });
  await app.poll(() => null);
  await app.poll(() => null);
  await app.poll(() => ({}));
  await app.poll(() => ({}));
  assert.deepEqual({ prompts, toasts, seen }, { prompts: 1, toasts: 1, seen: ['migration'] });
});
