// @linked docs/specs/2026-12-06-toca-v2-design.md · V2-1–V2-4
import {round,answer,next} from './game.mjs';
import {scenes,directSigns,tito,titoGarden,shape,example,apple,homeIcon,speaker,vowelGlyph} from './art.mjs';
import {bindInstall,createClipVoice} from './platform.mjs';
import {bindLesson,bindProgressReset} from './lesson-ui.mjs';

const $ = id => document.getElementById(id);
const labels={shapes:'Formas',numbers:'Números',vowels:'Vocales'};
const forms={circle:'círculo',square:'cuadrado',triangle:'triángulo'};
const words={A:'avión',E:'elefante',I:'isla',O:'oso',U:'uvas'};
let state, launcher;
const speech=createClipVoice({onState:status=>{
  const message=$('audio-status');
  message.textContent=status==='retry'?'No se ha podido reproducir. Toca el altavoz otra vez.':'';
  message.hidden=status!=='retry';
}});
function speak(key,{soft=['retry','good','done'].includes(key)}={}){
  speech.say(key,{soft});
}
function promptKey(){
  const {mode,card:{target}}=state;
  return mode==='shapes'?target:mode==='vowels'?'vowel-'+target:'number-'+target;
}
function show(section){
  for(const name of ['home','play','finish','lesson']) $(name).hidden=name!==section;
}
function start(mode,button){
  state=round(mode);
  launcher=button;
  show('play');
  render();
  $('prompt').focus();
  speak(promptKey());
}
function home(){
  speech.cancel();
  show('home');
  (launcher??$('title')).focus();
  state=null;
}
function render(){
  const {mode,card:{target,options},index}=state;
  $('steps').setAttribute('aria-label','Reto '+(index+1)+' de 5');
  $('steps').innerHTML=Array.from({length:5},(_,i)=>'<span aria-hidden="true" class="'+(i<index?'passed':i===index?'current':'')+'"></span>').join('');
  $('model').innerHTML=mode==='shapes'?shape(target,true):mode==='numbers'?'<span>'+target+'</span><span class="dots">'+ '<i></i>'.repeat(target)+'</span>':vowelGlyph(target)+'<span class="example">'+example[target]+'</span>';
  $('prompt').textContent=mode==='shapes'?'Toca el '+forms[target]:mode==='numbers'?'Busca '+target+(target===1?' manzana':' manzanas'):'Toca la '+target;
  $('prompt').setAttribute('aria-label',$('prompt').textContent+(mode==='vowels'?'. '+target+' de '+words[target]:''));
  $('feedback').textContent='';
  $('next').hidden=true;
  $('choices').classList.toggle('trio',options.length===3);
  $('choices').replaceChildren(...options.map(value=>{
    const b=document.createElement('button');
    b.type='button';
    b.className='choice';
    b.setAttribute('aria-label',mode==='shapes'?forms[value]:mode==='numbers'?value+(value===1?' manzana':' manzanas'):value);
    b.innerHTML=mode==='shapes'?shape(value):mode==='vowels'?vowelGlyph(value):'<span class="apples">'+apple.repeat(value)+'</span>';
    b.addEventListener('click',()=>{
      const result=answer(state,value);
      if(result==='retry'){
        b.classList.add('try');
        $('feedback').textContent='Prueba otra vez';
        speak('retry');
      }else if(result==='correct'){
        for(const choice of $('choices').children) choice.disabled=true;
        b.classList.remove('try');
        b.classList.add('is-right');
        $('feedback').textContent='¡Muy bien!';
        $('next').hidden=false;
        $('next').focus();
        speak('good');
      }
    });
    return b;
  }));
}
const lesson=bindLesson({show,say:speak,cancel:speech.cancel});
bindProgressReset({button:$('reset-open'),panel:$('reset-panel'),yes:$('reset-yes'),no:$('reset-no'),status:$('reset-status')});
function addDoors(target,fn){
  for(const mode of Object.keys(labels)){
    const b=document.createElement('button');
    b.type='button';
    b.className='door';
    b.dataset.mode=mode;
    const label=target.id==='legacy-doors'&&mode==='numbers'?'Contar manzanas':labels[mode];
    b.setAttribute('aria-label',label);
    b.innerHTML=(target.id==='doors'&&directSigns[mode]||scenes[mode])+'<span>'+label+'</span>';
    b.addEventListener('click',()=>fn(mode,b));
    target.append(b);
  }
}
addDoors($('doors'),lesson.start);
addDoors($('legacy-doors'),start);
$('greeting-art').innerHTML=titoGarden;
$('finish-art').innerHTML=tito(true);
bindInstall(window,$('install'),$('install-guide'));
$('back').innerHTML=$('finish-home').innerHTML=homeIcon;
$('repeat').innerHTML=speaker;
$('back').addEventListener('click',home);
$('finish-home').addEventListener('click',home);
$('repeat').addEventListener('click',()=>{if(state) speak(promptKey());});
$('again').addEventListener('click',()=>start(state.mode,launcher));
$('next').addEventListener('click',()=>{
  if(!state || !next(state)) return;
  if(state.done){show('finish');$('done-title').focus();speak('done');}
  else {render();$('prompt').focus();speak(promptKey());}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('lesson').hidden) lesson.leave();else if(state) home();}});
window.addEventListener('pagehide',speech.cancel);
if(navigator.share){
  $('share').hidden=false;
  $('share').addEventListener('click',()=>{
    navigator.share({title:'Toca y aprende',url:new URL('./',location.href).href}).catch(()=>{});
  });
}
if('serviceWorker' in navigator){
  let refreshing=false;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(refreshing) location.reload();});
  navigator.serviceWorker.register('./sw.js').then(reg=>{
    function offer(){
      $('update').hidden=!reg.waiting||!navigator.serviceWorker.controller;
    }
    offer();
    reg.addEventListener('updatefound',()=>reg.installing?.addEventListener('statechange',offer));
    $('update').addEventListener('click',()=>{
      if(reg.waiting){refreshing=true;reg.waiting.postMessage('ACTIVATE');}
    });
    return navigator.serviceWorker.ready;
  }).then(()=>$('offline-state').textContent='Lista sin conexión.')
    .catch(()=>$('offline-state').textContent='El navegador no ha guardado la app sin conexión.');
}
