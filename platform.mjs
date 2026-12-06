// @linked docs/specs/2026-12-06-toca-v2-design.md · V2-1, V2-2
// @linked docs/specs/2026-12-06-toca-v5-voice-design.md · VO-1, VO-2.
export function createClipVoice({makeAudio=()=>new Audio(),onState=()=>{},setTimer=setTimeout,clearTimer=clearTimeout}={}){
  let current=null;
  function retire(){
    const old=current;
    current=null;
    if(old){clearTimer(old.timer);old.clip.pause();}
  }
  function cancel(){
    retire();
    onState('idle');
  }
  function say(key,{soft=false}={}){
    // A clip still loading is active too. Do not restart or pile up cues.
    if(current?.key===key||(soft&&current))return false;
    retire();
    let clip;
    try{clip=makeAudio();}catch{onState('retry');return false;}
    const attempt={key,clip,timer:null};
    current=attempt;
    const finish=status=>{
      if(current!==attempt)return;
      retire();onState(status);
    };
    const waiting=()=>{
      if(current!==attempt)return;
      clearTimer(attempt.timer);
      attempt.timer=setTimer(()=>finish('retry'),6500);
    };
    clip.onplaying=()=>{
      if(current!==attempt)return;
      clearTimer(attempt.timer);
      attempt.timer=null;
      onState('playing');
    };
    clip.onwaiting=waiting;
    clip.onended=()=>finish('idle');
    clip.onerror=()=>finish('retry');
    try{
      clip.preload='auto';
      clip.src='./audio/'+key+'.mp3';
      onState('loading');
      waiting();
      // Keep play() synchronous with the triggering tap.
      Promise.resolve(clip.play()).catch(()=>finish('retry'));
    }catch{finish('retry');}
    return true;
  }
  return {say,cancel};
}
export function bindInstall(win,button,guide){
  const media=win.matchMedia('(display-mode: standalone)');
  let promptEvent=null,justInstalled=false, busy=false;
  const refresh=()=>{
    button.hidden=media.matches||win.navigator.standalone===true||justInstalled;
    if(button.hidden) guide.hidden=true;
  };
  win.addEventListener('beforeinstallprompt',event=>{
    event.preventDefault();
    promptEvent=event;
    refresh();
  });
  win.addEventListener('appinstalled',()=>{
    justInstalled=true;
    promptEvent=null;
    refresh();
  });
  media.addEventListener?.('change',refresh);
  button.addEventListener('click',async()=>{
    if(busy) return;
    if(!promptEvent){
      guide.hidden=!guide.hidden;
      if(!guide.hidden) guide.focus();
      return;
    }
    const selected=promptEvent;
    promptEvent=null;
    busy=true;
    guide.hidden=true;
    try{
      await selected.prompt();
      await selected.userChoice;
      // Only appinstalled (or standalone) confirms the state.
    }catch{
      guide.hidden=false;
      guide.focus();
    }finally{busy=false;refresh();}
  });
  refresh();
}

// @linked docs/specs/2026-12-06-toca-v8-share-design.md · SH-1–SH-3.
export function bindShare(win,button,status,field){
  const url=new URL('./',win.location.href).href;
  field.value=url;
  button.addEventListener('click',async()=>{
    status.textContent='';
    field.hidden=true;
    if(typeof win.navigator.share==='function'){
      try{
        await win.navigator.share({title:'Toca y aprende',url});
        return;
      }catch(error){if(error?.name==='AbortError')return;}
    }
    try{
      await win.navigator.clipboard.writeText(url);
      status.textContent='Enlace copiado.';
    }catch{
      status.textContent='Selecciona y copia este enlace.';
      field.hidden=false;
      field.focus();
      field.select();
    }
  });
  field.addEventListener('keydown',event=>{
    if(event.key!=='Escape')return;
    field.hidden=true;status.textContent='';button.focus();
  });
}
