import {useEffect,useState, type ReactNode} from 'react';
import {Moon,Sun,Upload,ArrowUpRight, CheckCircle2, ChevronRight, Monitor, Circle, CircleDashed, Flag, ListChecks} from 'lucide-react';
import {api, type Me} from './api';
import {useVisiblePolling} from './useConnectionPresence';
import {useWorkspaceRevision} from './use-workspace-change';
import type {TaskBoardSnapshot} from '../shared/feedback-tasks-types';

export function ProductLinks({compact=false}:{compact?:boolean}){
 const [dark,setDark]=useState(()=>{
  try{return localStorage.getItem('stati-theme')==='dark';}catch{return false;}
 });
 useEffect(()=>{
  document.documentElement.dataset.statiTheme=dark?'dark':'light';
  return ()=>{delete document.documentElement.dataset.statiTheme;};
 },[dark]);
 return <>
  {!compact&&<a className="product-link" href="https://ilumin8-hapi.cianifamily.chatgpt.site/" target="_blank" rel="noopener noreferrer" aria-label="Ilumin8"><img src="/hapi-ilumin8.png" alt=""/><span>Ilumin8</span></a>}
  <button type="button" className="dash-theme" title="Switch theme" aria-label="Dark theme" aria-pressed={dark} onClick={()=>{
   try{localStorage.setItem('stati-theme',dark?'light':'dark');}catch{/* The current session still works. */}
   setDark(!dark);
  }}>{dark?<Sun size={20}/>:<Moon size={20}/>}</button>
 </>;
}

function OpenTasks({open}:{open:()=>void}){
 const revision=useWorkspaceRevision('tasks');
 const [board,setBoard]=useState<TaskBoardSnapshot|null>(null);
 const [failed,setFailed]=useState(false);
 useVisiblePolling(async signal=>{
  try{
   const result=await api<TaskBoardSnapshot>('/tasks?offset=0',{signal});
   if(!signal.aborted){setBoard(result);setFailed(false);}
  }catch{if(!signal.aborted)setFailed(true);}
 },[revision],60000);
 const openCount=board?board.counts.new+board.counts['in-progress']:0;
 const tasks=board?.items.filter(task=>task.status!=='complete')
  .sort((a,b)=>Number(b.urgent)-Number(a.urgent)||b.updatedAt-a.updatedAt).slice(0,3);
 return <section className="dash-panel">
  <button type="button" className="dash-heading" onClick={open}>
   <ListChecks size={20}/>Open tasks{board&&!failed&&<span>{openCount}</span>}<ArrowUpRight size={17}/>
  </button>
  {failed?<p>Tasks are unavailable. Open the board to retry.</p>:!board?<p>Checking tasks…</p>:!openCount?
   <p className="dash-clear"><CheckCircle2 size={17}/>No open tasks</p>:!tasks?.length?<p>Open the board to see all tasks.</p>:
   <ul>{tasks.map(task=><li key={task.id}>
    {task.urgent?<Flag size={16} className="urgent" aria-label="Urgent"/>:task.status==='new'?<Circle size={15}/>:<CircleDashed size={16}/>}
    <div><strong>{task.title}</strong><small>{task.status==='new'?'New':'In progress'} · {task.authorName}</small></div>
   </li>)}</ul>}
 </section>;
}

type Navigate=(next:'send'|'worship'|'account'|'tasks')=>void;
type Destination={id:string;name:string;online?:number};
function Computers({navigate}:{navigate:Navigate}){
 const [devices,setDevices]=useState<Destination[]|null>(null);
 const [error,setError]=useState(false);
 useVisiblePolling(async signal=>{
  try{
   const data=await api<Destination[]>('/receivers',{signal});
   if(!signal.aborted){setDevices(data);setError(false);}
  }catch{if(!signal.aborted)setError(true);}
 },[],20000);
 return <section className="dash-panel dash-computers">
  <button className="dash-heading" onClick={()=>navigate('account')}><Monitor size={20}/>Computers<ArrowUpRight size={17}/></button>
  {error?<p>Computer status is unavailable.</p>:!devices?<p>Checking connections…</p>:devices.length?
   <ul>{devices.map(device=><li key={device.id}><span className={'dash-dot'+(device.online===0?' offline':'')}/><div>
    <strong>{device.name}</strong><small>{device.online===0?'Offline · files will queue':'Online'}</small>
   </div></li>)}</ul>:<p>No computers are receiving files. Check your connections in Account.</p>}
 </section>;
}
export function Dashboard({me,workspace,activity,navigate}:{
 me:Me;workspace?:string;activity:ReactNode;navigate:Navigate;
}){
 const date=new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});
 return <div className="dashboard">
  <section className="stati-showcase">
   <div className="dash-hero">
    <div className="dash-greeting">
     <h1>Welcome,<br/><em>{me.first_name}.</em></h1>
     <p>{workspace&&workspace!=='Stați'?workspace+' · ':''}{date}</p>
     <div className="dash-actions">
      <button className="button primary" onClick={()=>navigate('send')}><Upload size={18}/>Send a file</button>
      {me.capabilities?.readSongs&&<button className="button" onClick={()=>navigate('worship')}>Browse songs</button>}
     </div>
    </div>

   </div>
  </section>
  <section className="dash-overview" aria-label="Workspace activity">
   <div className="dash-section-title"><h2>Your workspace</h2><a href="https://stati-hapi.cianifamily.chatgpt.site/#guides" target="_blank" rel="noopener noreferrer">Quick guides <ArrowUpRight size={16}/></a></div>
   <div className="dash-grid">
    <Computers navigate={navigate}/>
    {activity}
    <OpenTasks open={()=>navigate('tasks')}/>
   </div>
  </section>
  {me.role==='admin'&&<section className="dash-move">
   <div>
    <h2>Move to <em>Ilumin8.</em></h2>
    <p>Bring your Stați songs and service schedules to Ilumin8.</p>
    <details>
     <summary className="button">How to transfer <ChevronRight size={16}/></summary>
     <ol>
      <li>Unlock Stați as an administrator on Windows. In Settings, choose <b>Create Ilumin8 ZIP</b>.</li>
      <li>In Ilumin8, choose <b>File → Import Songs</b> and open the ZIP. Use <b>Convert Song Folder</b> for other song folders.</li>
      <li>Pair Ilumin8 with your Stați account. Verify automatic uploads and check your schedules and lyrics on the devices you use.</li>
      <li>When the computer is idle, return to Stați Settings and choose <b>Uninstall Stați</b>.</li>
     </ol>
     <p>Keep the ZIP and original presentations. Media, notes and account settings stay separate.</p>
    </details>
   </div>

  </section>}
  <footer className="dash-footer"><span>Stați by Hapi Products</span><a href="/changelog">What’s new</a><a href="/privacy">Privacy</a></footer>
 </div>;
}
