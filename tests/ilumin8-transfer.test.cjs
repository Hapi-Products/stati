const { test }=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os');
const {exportTransfer,startRemoval}=require('../desktop/ilumin8-transfer.cjs');
const {readSong}=require('../desktop/song-catalog.cjs');
const {buildPresentation}=require('../desktop/presentation.cjs');
const JSZip=require('jszip');

async function setup(t) {
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'stati-ilumin8-'));
 t.after(()=>fs.rm(root,{recursive:true,force:true}));
 const directory=path.join(root,'Lyrics'),installDirectory=path.join(root,'App');
 await fs.mkdir(directory);
 await fs.mkdir(installDirectory);
 const file=path.join(directory,'Cântare.pro');
 await fs.writeFile(file,buildPresentation({title:'Cântare',language:'ron',slides:[
  {section:'Strofa',text:'O cântare nouă'}, {section:'Refren',text:'Împreună cântăm'}
 ]}));
 const {id,contentHash}=await readSong(directory,file);
 const plans=[{title:'Duminică',date:'2026-12-13',time:'18:00',notes:'secret note',songs:[
  {songId:id,contentHash,arrangement:{name:'Repeat',slides:[1,2,2]}}
 ]}];
 return {directory,plans,installDirectory,destination:path.join(root,'Stati.zip'),checkActive(){},async authorize(){}};
}

test('verified ZIP preserves Romanian lyrics, order and ending but excludes private notes and paths', async t=>{
 const options=await setup(t);
 const receipt=await exportTransfer(options);
 const original=await fs.readFile(receipt.path);
 const zip=await JSZip.loadAsync(original,{checkCRC32:true});
 const text=await zip.file('stati-ilumin8.json').async('string');
 const data=JSON.parse(text);
 assert.equal(data.songs[0].slides[1].text,'Împreună cântăm');
 assert.equal(data.songs[0].songEnding,'Amin');
 assert.deepEqual(data.schedules[0].entries[0].order,[1,2,2]);
 assert.equal(data.schedules[0].startsAt,'2026-12-14T01:00:00.000Z');
 assert.doesNotMatch(text,/secret note|Lyrics\/|credential|token/);
 await assert.rejects(exportTransfer(options),/already exists/);
 assert.deepEqual(await fs.readFile(receipt.path),original);
 await assert.rejects(exportTransfer({...options,destination:path.join(options.installDirectory,'unsafe.zip')}),/outside/);
});

test('incomplete service references and unreadable songs are reported, and block removal',async t=>{
 const options=await setup(t);
 await fs.writeFile(path.join(options.directory,'missing.pro'),'invalid');
 options.plans[0].songs[0].contentHash='b'.repeat(64);
 const receipt=await exportTransfer(options);
 assert.equal(receipt.skipped.length,2);
 assert.equal(receipt.schedules,0);
 await assert.rejects(startRemoval({platform:'win32',packaged:true,receipt}),/complete/);
});

test('only an authorized, idle, installed Windows session can open the interactive wizard after verifying the ZIP again',async t=>{
 const options=await setup(t), receipt=await exportTransfer(options);
 const executable=path.join(options.installDirectory,'Stați.exe');
 const uninstaller=path.join(options.installDirectory,'Uninstall Stați.exe');
 await fs.writeFile(uninstaller,'fixture');
 let launches=0;
 const context={receipt,executable,platform:'win32',packaged:true,authorize:async()=>{},checkIdle(){},guard:async()=>{},confirm:async()=>true,
  open:async file=>{assert.equal(file,uninstaller);launches++;return '';}};
 await assert.rejects(startRemoval({...context,platform:'darwin'}),/Windows/);
 await assert.rejects(startRemoval({...context,packaged:false}),/Windows/);
 assert.equal(await startRemoval({...context,confirm:async()=>false}),false);
 for(const method of ['guard','authorize','checkIdle'])await assert.rejects(startRemoval({...context,[method](){throw Error('blocked');}}),/blocked/);
 assert.equal(launches,0);
 assert.ok(await startRemoval(context));
 await assert.rejects(startRemoval({...context,confirm:async()=>{await fs.appendFile(receipt.path,'change');return true;}}),/changed/);
 assert.equal(launches,1);
});

test('an access change before publication cannot leave a transfer behind',async t=>{
 const options=await setup(t);
 await assert.rejects(exportTransfer({...options,authorize:async()=>{throw Error('changed');}}),/changed/);
 await assert.rejects(fs.stat(options.destination),{code:'ENOENT'});
});
