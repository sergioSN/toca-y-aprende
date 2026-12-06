// @linked docs/specs/2026-12-06-toca-v2-design.md · V2-1, V2-2
export function localSpanish(voices) {
  const suitable = voices.filter(v=>v.localService===true && /^es(?:[-_]|$)/i.test(v.lang));
  return suitable.find(v=>/^es[-_]es$/i.test(v.lang)) || suitable.find(v=>v.default) || suitable[0] || null;
}
export function createVoice({engine,make,play,pause,set=setTimeout,clear=clearTimeout}){
  let token=0, timer=null, activeKey=null, localFailed=false;
  function cancel(){
    token++;
    const hadSpeech=activeKey!==null;
    activeKey=null;
    clear(timer);
    timer=null;
    if(hadSpeech) engine?.cancel();
    pause();
  }
  function say(key,text){
    if(activeKey===key) return;
    cancel();
    const id=token;
    const voice=!localFailed&&make&&engine?localSpanish(engine.getVoices()):null;
    if(!voice){play(key);return;}
    activeKey=key;
    let utter,started=false;
    const useClip=()=>{
      if(id!==token||activeKey!==key) return;
      localFailed=true;
      cancel(); // invalidate synchronous error from cancel first
      play(key);
    };
    try{
      utter=make(text);
      utter.voice=voice;
      utter.lang=voice.lang;
      utter.rate=.85;
      utter.onstart=()=>{if(id===token){started=true;clear(timer);timer=null;}};
      utter.onend=()=>{
        if(id!==token) return;
        if(!started){useClip();return;}
        clear(timer);timer=null;activeKey=null;
      };
      utter.onerror=useClip;
      timer=set(useClip,950);
      engine.speak(utter);
    }catch{useClip();}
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
