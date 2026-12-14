import React,{useState} from 'react';
import {ArrowRight,KeyRound} from 'lucide-react';
import {ProductLinks} from './Dashboard';
import {post} from './api';
import {usesMobileCodeScreen} from './access-device';

export function Gate({open,unlocked,passkey,initialCode,invite=false}:{invite?:boolean;initialCode:string;open:boolean;unlocked:(result?:{registrationExpiresAt?:number})=>Promise<void>;passkey:()=>void}){
 const [code,setCode]=useState(initialCode),[busy,setBusy]=useState(false),[error,setError]=useState('');
 if(!usesMobileCodeScreen())return <div className="stati-welcome">
  <header><a href="/" className="brand"><img src="/hapi-stati.png" alt=""/>Stați</a><div className="header-actions"><ProductLinks/></div></header>
  <main className="stati-showcase"><div className="welcome-inner"><section className="gate"><h1>Sign in to <br/><em>Stați</em></h1><p>Use your passkey to continue on this computer.</p>{invite&&<p>To create an account, scan your administrator’s invite with your phone.</p>}<button className="button primary full" type="button" onClick={passkey}><KeyRound size={17}/>Sign in with passkey</button></section>
  </div></main>
  <footer className="dash-footer"><span>Stați by Hapi Products</span><a href="/changelog">What’s new</a></footer>
 </div>;
 return <div className="locked mobile-welcome"><form className="gate" onSubmit={async e=>{e.preventDefault();if(busy)return;setBusy(true);setError('');try{const result=await post<{registrationExpiresAt?:number}>('/access',{code});setCode('');await unlocked(result);}catch(e){setError((e as Error).message);}finally{setBusy(false);}}}><img src="/hapi-stati.png" alt="Stați"/><h1>{open&&!invite?'Enter computer code':'Enter invite code'}</h1>{!open&&<p>Enter an administrator’s invite code, or use your passkey to sign in.</p>}<label className="sr-only" htmlFor="passcode">{invite?'Invite code':'Computer passcode'}</label><input autoFocus id="passcode" type="password" inputMode="numeric" autoComplete="off" pattern="[0-9]{6}" minLength={6} maxLength={6} required placeholder="••••••" value={code} onChange={e=>setCode(e.target.value.replace(/\D/g,''))}/>{error&&<div className="alert error" role="alert">{error}</div>}<button className="button primary full" disabled={busy}>{busy?'Checking…':'Continue'}<ArrowRight size={17}/></button><button className="link passkey" type="button" onClick={passkey}><KeyRound size={16}/>Use passkey</button><a className="privacy-link" href="/changelog">What’s new</a></form></div>;
}
