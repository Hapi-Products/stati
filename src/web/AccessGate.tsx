import React,{useState} from 'react';
import {KeyRound, FolderUp, Music2, MonitorSmartphone} from 'lucide-react';
import {post} from './api';
import {usesMobileCodeScreen} from './access-device';

const guides='https://github.com/Hapi-Products/stati/blob/main/docs/wiki/';
type Props={
  invite?:boolean;
  initialCode:string;
  open:boolean;
  unlocked:(result?:{registrationExpiresAt?:number})=>Promise<void>;
  passkey:()=>void;
};

export function Gate({open,unlocked,passkey,initialCode,invite=false}:Props){
  const [code,setCode]=useState(initialCode);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const mobile=usesMobileCodeScreen();
  const invitation=invite||!open;

  async function submit(event:React.FormEvent){
    event.preventDefault();
    if(busy)return;
    setBusy(true);
    setError('');
    try{
      const result=await post<{registrationExpiresAt?:number}>('/access',{code});
      setCode('');
      await unlocked(result);
    }catch(e){
      setError((e as Error).message);
    }finally{
      setBusy(false);
    }
  }

  return <div className="welcome">
    <header>
      <a href="/" className="brand"><img src="/icon-stati-v3-192.png" alt=""/>Stați</a>
      <a href={guides+'Home.md'}>Guides</a>
      <a href="/changelog">What’s new</a>
    </header>
    <main>
      {mobile ? <form className="gate mobile-gate" onSubmit={submit}>
        <h1>{invitation?'Enter invite code':'Enter computer code'}</h1>
        <p>{invitation?'Use the six-digit code from your administrator.':'Use the six-digit code on the church computer.'}</p>
        <label className="sr-only" htmlFor="passcode">{invitation?'Invite code':'Computer passcode'}</label>
        <input autoFocus id="passcode" type="password" inputMode="numeric" autoComplete="off"
          pattern="[0-9]{6}" minLength={6} maxLength={6} required placeholder="••••••"
          value={code} onChange={e=>setCode(e.target.value.replace(/\D/g,''))}/>
        {error&&<div className="alert error" role="alert">{error}</div>}
        <button className="button primary full" disabled={busy}>{busy?'Checking…':'Continue'}</button>
        <button type="button" className="link passkey" onClick={passkey}><KeyRound size={16}/>Use passkey</button>
      </form> : <section className="welcome-cover">
        <h1>Sign in to <em>Stați</em></h1>
        <p>{invite?'To create an account, scan your administrator’s invite with your phone.':'Share files, organize songs, and plan services with your church team.'}</p>
        <button className="button" type="button" onClick={passkey}><KeyRound size={18}/>Sign in with passkey</button>
      </section>}
      <section aria-labelledby="guide-heading">
        <h2 id="guide-heading">Quick guides</h2>
        <div className="welcome-guides">
          <a href={guides+'Web.md'}><FolderUp/><strong>Send a file</strong><span>Share slides and lyrics with your operator.</span></a>
          <a href={guides+'Worship-Settings.md'}><Music2/><strong>Songs and services</strong><span>Review lyrics and the running order.</span></a>
          <a href={guides+'Connect-a-Computer.md#connect-ilumin8'}><MonitorSmartphone/><strong>Connect Ilumin8</strong><span>Link a library or use the phone clicker.</span></a>
        </div>
      </section>
    </main>
  </div>;
}
