// @linked docs/specs/2026-12-06-toca-v2-design.md · V2-1–V2-4
import {getLanguage,setLanguage,currentLanguage,t,translatePage} from './i18n.mjs';
import {round,answer,next} from './game.mjs';
import {scenes,directSigns,tito,titoGarden,shape,example,apple,homeIcon,speaker,vowelGlyph} from './art.mjs';
import {bindInstall,bindShare,createClipVoice} from './platform.mjs';
import {bindLesson,bindProgressReset} from './lesson-ui.mjs';

const $ = id => document.getElementById(id);
const modes=['shapes','numbers','vowels'];
const apples=n=>n===1?t('apples1'):t('apples',n);
const words={A:'avión',E:'elefante',I:'isla',O:'oso',U:'uvas'};
let state, launcher,offline=null;
const languageStorage=(()=>{try{return window.localStorage;}catch{return null;}})();
setLanguage(getLanguage(languageStorage),languageStorage);
const speech=createClipVoice({onState:status=>{
  const message=$('audio-status');
  message.textContent=status==='retry'?t('audioFail'):'';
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
  if(section!=='home')$('greeting-note').hidden=true;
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
  $('steps').setAttribute('aria-label',t('challenge',index+1));
  $('steps').innerHTML=Array.from({length:5},(_,i)=>'<span aria-hidden="true" class="'+(i<index?'passed':i===index?'current':'')+'"></span>').join('');
  $('model').innerHTML=mode==='shapes'?shape(target,true):mode==='numbers'?'<span>'+target+'</span><span class="dots">'+ '<i></i>'.repeat(target)+'</span>':vowelGlyph(target)+(currentLanguage()==='es'?'<span class="example">'+example[target]+'</span>':'');
  $('prompt').textContent=mode==='shapes'?t('pick',t(target)):mode==='numbers'?t('count',apples(target)):t('pickVowel',target);
  $('prompt').setAttribute('aria-label',$('prompt').textContent+(mode==='vowels'&&currentLanguage()==='es'?'. '+target+' de '+words[target]:''));
  $('feedback').textContent='';
  $('next').hidden=true;
  $('choices').classList.toggle('trio',options.length===3);
  $('choices').replaceChildren(...options.map(value=>{
    const b=document.createElement('button');
    b.type='button';
    b.className='choice';
    b.setAttribute('aria-label',mode==='shapes'?t(value):mode==='numbers'?apples(value):value);
    b.innerHTML=mode==='shapes'?shape(value):mode==='vowels'?vowelGlyph(value):'<span class="apples">'+apple.repeat(value)+'</span>';
    b.addEventListener('click',()=>{
      const result=answer(state,value);
      if(result==='retry'){
        b.classList.add('try');
        $('feedback').textContent=t('retry');
        speak('retry');
      }else if(result==='correct'){
        for(const choice of $('choices').children) choice.disabled=true;
        b.classList.remove('try');
        b.classList.add('is-right');
        $('feedback').textContent=t('good');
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
  for(const mode of modes){
    const b=document.createElement('button');
    b.type='button';
    b.className='door';
    b.dataset.mode=mode;
    const label=target.id==='legacy-doors'&&mode==='numbers'?t('countDoor'):t(mode);
    b.setAttribute('aria-label',label);
    b.innerHTML=(target.id==='doors'&&directSigns[mode]||scenes[mode])+'<span>'+label+'</span>';
    b.addEventListener('click',()=>fn(mode,b));
    target.append(b);
  }
}
const languageButtons=[...$('language').querySelectorAll('[data-language]')];
function localise(){
  translatePage(document);
  for(const button of languageButtons){
    button.setAttribute('aria-pressed',String(button.dataset.language===currentLanguage()));
  }
  $('doors').replaceChildren();$('legacy-doors').replaceChildren();
  addDoors($('doors'),lesson.start);addDoors($('legacy-doors'),start);
  $('offline-state').textContent=offline?t(offline):'';
}
localise();
for(const button of languageButtons)button.addEventListener('click',()=>{
  if(button.dataset.language===currentLanguage()||!setLanguage(button.dataset.language,languageStorage))return;
  speech.cancel();
  for(const id of ['greeting-note','share-link'])$(id).hidden=true;
  for(const id of ['share-status','reset-status'])$(id).textContent='';
  localise();
});
$('greeting-art').innerHTML=titoGarden+'<span class="tito-speaker" aria-hidden="true">'+speaker+'</span>';
$('greeting-art').addEventListener('click',()=>{
  $('greeting-note').hidden=false;
  const mascot=$('greeting-art');
  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    mascot.animate?.([{transform:'translateY(0)'},{transform:'translateY(-7px)'},{transform:'translateY(0)'}],{duration:480});
  }
  speak('greet');
});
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
bindShare(window,$('share'),$('share-status'),$('share-link'));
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
  }).then(()=>{$('offline-state').textContent=t(offline='offline');})
    .catch(()=>{$('offline-state').textContent=t(offline='offlineFail');});
}
