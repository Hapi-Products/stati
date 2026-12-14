const fs=require('node:fs/promises'),path=require('node:path'),crypto=require('node:crypto');
const {walk,songText,rtfPlain,firstLyric,normalize}=require('./library.cjs');
const {decode}=require('./presentation.cjs');
const {songLanguage}=require('../src/shared/song-language.js');
const {songEndingSize}=require('../src/shared/song-ending-style.js');
const {readVariant,groupLabel}=require('./song-variants.cjs');
const idFor=(relative,directory)=>crypto.createHash('sha256').update(directory+'\0'+relative).digest('hex');
async function checkedFile(directory,file){const root=await fs.realpath(directory),actual=await fs.realpath(file);if(!actual.startsWith(root+path.sep))throw Error('This song is outside Lyrics.');const stat=await fs.stat(actual);if(!stat.isFile()||stat.size>50*1024*1024)throw Error('This song is too large to open.');return {actual,stat,root};}
function content(bytes,extension,includeSlides){
 if(extension!=='.pro')return {...songText(bytes,extension),category:'',fontSize:96,amenFontSize:36};
 const doc=decode(bytes),slides=[],sections=[];
 let fontSize=null,amenFontSize=36,songEnding;
 for(const cue of doc.cues||[]){
  const words=[];
  let ending;
  for(const action of cue.actions||[])for(const item of action.slide?.presentation?.baseSlide?.elements||[]){
   const element=item.element,data=element?.text?.rtfData;
   if(!data)continue;
   const rtf=Buffer.from(data,'base64').toString('latin1'),plain=rtfPlain(rtf);
   if(element.name==='Song ending'){
    const size=rtf.match(/\\fs(\d+)/);
    if(size)amenFontSize=songEndingSize(Number(size[1])/2);
    const footer=plain.trim();
    if(footer.length&&footer.length<=100&&!/[\p{Cc}\p{Zl}\p{Zp}]/u.test(footer))ending=footer;
    continue;
   }
   if(plain)words.push(plain);
   for(const match of rtf.matchAll(/\\fs(\d+)/g))fontSize=Math.max(fontSize??32,Math.min(160,Number(match[1])/2));
  }
  if(words.length){
   slides.push(words.join('\n'));
   if(includeSlides)sections.push({section:cue.actions?.find(action=>action.label?.text)?.label.text||'Verse',text:slides.at(-1)});
   songEnding=ending;
  }
 }
 return {...(includeSlides&&{sections}),name:doc.name||'',category:String(doc.category||'').slice(0,100),text:slides.join('\n\n'),firstSlide:slides[0]||'',fontSize:fontSize??96,amenFontSize,songEnding};
}
async function readSong(directory,file,{includeSlides=false}={}){const {actual,stat,root}=await checkedFile(directory,file);const bytes=await fs.readFile(actual);const data=content(bytes,path.extname(actual).toLowerCase(),includeSlides);if(data.text.length>100000)throw Error('This song has too much text to edit.');const relative=path.relative(directory,file),id=idFor(relative,root),title=String(data.name||path.basename(file,path.extname(file))).slice(0,300);let addedAt=stat.birthtimeMs>0?stat.birthtimeMs:stat.mtimeMs;try{const saved=JSON.parse(await fs.readFile(path.join(root,'.stati-history',id,'added.json'),'utf8'));if(Number.isFinite(saved.addedAt)&&saved.addedAt>0)addedAt=saved.addedAt;}catch{}const variant=await readVariant(root,id);return {...(includeSlides&&{sections:data.sections||require('./service-rehearsal.cjs').textSlides(data.text)}),id,groupName:variant?.groupName||null,sourceSongId:variant?.sourceSongId||null,contentHash:crypto.createHash('sha256').update(bytes).digest('hex'),title,filename:path.basename(file),category:(path.dirname(relative)!=='.'?path.dirname(relative):(data.category&&data.category!=='Stați'?data.category:'Uncategorized')).slice(0,100),text:data.text,firstSlide:String(data.firstSlide??data.text.split(/\r?\n\s*\r?\n/,1)[0]??'').slice(0,2000).replace(/[\uD800-\uDBFF]$/,''),fontSize:data.fontSize,amenFontSize:data.amenFontSize,...(data.songEnding&&{songEnding:data.songEnding}),language:data.text.trim()?songLanguage(data.text):'unknown',addedAt,modifiedAt:stat.mtimeMs,bytes:stat.size};}
function options(value={}){if(!value||typeof value!=='object')throw Error('Choose valid song search filters.');const {query='',language='all',category='',groupName='',offset=0}=value;if(typeof query!=='string'||query.length>200||!['all','eng','ron'].includes(language)||typeof category!=='string'||category.length>100||typeof groupName!=='string'||(groupName&&groupName!=='__generic__'&&groupLabel(groupName)!==groupName)||!Number.isInteger(offset)||offset<0||offset>10000)throw Error('Choose valid song search filters.');return {query,language,category,groupName,offset,favoritesOnly:value.favoritesOnly===true};}
// Keep excerpts in the original lyric spelling, while matching the same normalized
// words as search. Only lyric lines are candidates; titles/filenames cannot be
// mistaken for slide text, and an empty/title-only query keeps the opening lines.
function lyricPreview(text,words){
 const lines=text.split('\n').map(line=>line.trim()).filter(Boolean),normalized=lines.map(normalize),terms=[...new Set(words)];
 let start=0,best=0;
 for(let index=0;index<lines.length&&terms.length;index++){
  if(!terms.some(word=>normalized[index].includes(word)))continue;
  const excerpt=normalized.slice(index,index+4).join(' '),score=terms.filter(word=>excerpt.includes(word)).length;
  if(score>best){start=index;best=score;}
 }
 return lines.slice(start,start+4).join('\n');
}
async function searchCatalog(directory,input={},favorites=[]){const filter=options(input),words=normalize(filter.query).split(' ').filter(Boolean),fav=new Set(favorites),matches=[],categories=new Set(),groups=new Set(),files=await walk(directory);let totalBytes=0,unreadable=0;const warnings=[];for(const file of files){try{const stat=await fs.stat(file);totalBytes+=stat.size;if(totalBytes>500*1024*1024)throw Error('Library size limit exceeded.');const song=await readSong(directory,file);categories.add(song.category);if(song.groupName)groups.add(song.groupName);if(filter.groupName&&(filter.groupName==='__generic__'?song.groupName!==null:song.groupName!==filter.groupName)||filter.language!=='all'&&song.language!==filter.language||filter.category&&song.category!==filter.category||filter.favoritesOnly&&!fav.has(song.id))continue;const haystack=normalize([song.title,song.filename,song.text,song.category,song.groupName||''].join(' '));if(!words.every(word=>haystack.includes(word)))continue;const {text,...entry}=song;matches.push({...entry,firstLine:firstLyric(text),lyricPreview:lyricPreview(text,words),editable:!!text.trim(),favorite:fav.has(song.id)});}catch(error){if(error.message==='Library size limit exceeded.')throw error;unreadable++;if(warnings.length<10)warnings.push(path.basename(file));}}matches.sort((a,b)=>Number(b.favorite)-Number(a.favorite)||b.modifiedAt-a.modifiedAt||a.title.localeCompare(b.title));return {items:matches.slice(filter.offset,filter.offset+50),total:matches.length,scanned:files.length,categories:[...categories].sort(),groups:[...groups].sort(),unreadable,warnings,offset:filter.offset};}
async function catalogFile(directory,id){if(typeof id!=='string'||! /^[a-f0-9]{64}$/.test(id))throw Error('Invalid song selection.');const root=await fs.realpath(directory),files=await walk(directory),file=files.find(file=>idFor(path.relative(directory,file),root)===id);if(!file)throw Error('This song is no longer in Lyrics. Refresh the library.');return file;}
async function catalogSong(directory,id){return readSong(directory,await catalogFile(directory,id));}
async function songReference(directory,id){const song=await catalogSong(directory,id);return {id:song.id,title:song.title,filename:song.filename,contentHash:song.contentHash};}
async function openCatalogSong(directory,id){const song=await catalogSong(directory,id);if(!song.text.trim())throw Error('This presentation has no editable lyrics. Open its original in ProPresenter.');const first=firstLyric(song.text);const songName=path.extname(song.filename).toLowerCase()==='.txt'?'':normalize(song.title)===normalize(first)?'':song.title.startsWith(first+' (')&&song.title.endsWith(')')?song.title.slice(first.length+2,-1):song.title;return {...song,songName:songName.slice(0,100)};}
async function checkServiceSongs(directory,songs){if(!Array.isArray(songs)||songs.length>1000)throw Error('Choose a valid service setlist.');for(const song of songs)if(!song||! /^[a-f0-9]{64}$/.test(song.songId)||! /^[a-f0-9]{64}$/.test(song.contentHash)||typeof song.reviewed!=='boolean')throw Error('Invalid service song reference.');const root=await fs.realpath(directory),files=await walk(directory),locations=new Map(files.map(file=>[idFor(path.relative(directory,file),root),file])),cache=new Map(),items=[];for(const song of songs){let current=cache.get(song.songId);if(!current){const file=locations.get(song.songId);if(!file)current={status:'missing',message:'This song is no longer in Lyrics.'};else try{current={status:'available',hash:(await readSong(directory,file)).contentHash};}catch{current={status:'unreadable',message:'This song could not be read.'};}cache.set(song.songId,current);}const status=current.status!=='available'?current.status:current.hash!==song.contentHash?'changed':'ready';items.push({id:song.id,songId:song.songId,title:song.title,status,message:current.message||(status==='changed'?'The file changed. Refresh its saved reference.':'File available.')});}return {ready:items.every(item=>item.status==='ready'),items};}

module.exports={catalogFile,readSong,catalogSong,searchCatalog,openCatalogSong,songReference,checkServiceSongs,idFor};
