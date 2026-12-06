// @linked docs/specs/2026-12-06-toca-v7-trace-first-design.md · TR-1–TR-4.
// @linked docs/specs/2026-12-06-first-steps-design.md · F1–F4.
import {DECK,createLesson,advance,choose,choices,progressKey,resetProgress} from './lesson.mjs';
import {bindTrace,numeralGlyph} from './trace.mjs';
import {shape,vowelGlyph,homeIcon,speaker,tito} from './art.mjs';
const $=id=>document.getElementById(id);
const shapeNames={circle:'círculo',square:'cuadrado',triangle:'triángulo'};
const icon=(markup)=>'<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" fill="none" stroke="#302643" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">'+markup+'</svg>';
const star=icon('<path d="M32 7 39 24l19 2-14 13 4 18-16-9-16 9 4-18L6 26l19-2Z" fill="#ffdb75"/>');
const shown=(el,on)=>{el.hidden=!on;};
const saved=mode=>{
  try{const item=localStorage.getItem(progressKey(mode));return item===null?0:Number(item);}
  catch{return 0;}
};
const save=(mode,progress)=>{
  try{localStorage.setItem(progressKey(mode),String(progress));}catch{/* privado o sin espacio */}
};
export function bindLesson({show,say,cancel}){
 let state=null,launcher=null,showing=false;
 const heading=$('lesson-heading'), model=$('lesson-model'), feedback=$('lesson-feedback');
 const actions=$('lesson-picks'), go=$('lesson-next'), tracing=$('lesson-trace');
 const replay=$('lesson-example'),clear=$('lesson-clear');
 const trace=bindTrace({
   svg:$('lesson-svg'),clearButton:clear,
   onReady:()=>{
     if(state?.phase!=='trace')return;
     showing=false;
     const first=!state.demonstrated;
     state.demonstrated=true;
     $('lesson-step').textContent='Tu turno';
     heading.textContent='Repasa '+(state.mode==='vowels'?'la ':'el ')+name(state.target);
     replay.disabled=false;clear.disabled=false;
     shown(go,true);
     if(first)say('trace-guide',{soft:true});
   },
 });
 $('lesson-home').innerHTML=homeIcon;
 $('lesson-repeat').innerHTML=speaker;
 $('lesson-example').innerHTML=icon('<path d="M5 32q27-41 54 0Q32 73 5 32Z" fill="#e2cdf1"/><circle cx="32" cy="32" r="8" fill="#8664b1"/>');
 $('lesson-clear').innerHTML=icon('<path d="m10 41 25-27 19 17-22 24h-8Z" fill="#ffe1aa"/><path d="m24 26 19 18M31 55h24"/>');

 const name=v=>v==='star'?'estrella':state.mode==='shapes'?shapeNames[v]:String(v);
 const artwork=v=>v==='star'?star:state.mode==='numbers'?numeralGlyph(v):
     state.mode==='shapes'?shape(v):vowelGlyph(v);
 function cue(){
   const {phase,target,mode}=state;
   if(phase==='trace')return state.demonstrated?'trace-guide':'intro-'+target;
   if(phase==='complete')return 'good';
   return mode==='numbers'?'find-'+target:mode==='vowels'?'vowel-'+target:target;
 }
 function speak(){if(state)say(cue());}
 function prepareButton(text){
   // The next action is always the purple button in the same position.
   go.textContent=text;
 }
 function render(){
   const {phase,target,mode}=state,isPick=phase==='recall';
   const item=name(target);
   $('lesson-step').textContent={trace:'Mira',recall:'Busca',complete:'¡Bien hecho!'}[phase];
   actions.replaceChildren();
   feedback.textContent='';
   shown(model,phase!=='trace');
   model.classList.toggle('is-placeholder',phase==='recall');
   shown(actions,isPick);
   shown(tracing,phase==='trace');
   shown(go,phase==='complete');
   if(phase!=='trace') trace.close();
   if(isPick){
     heading.textContent='Toca '+(mode==='vowels'?'la ':'el ')+item;
     model.innerHTML=artwork(target);
     const options=choices(state);
     for(const value of options){
       const b=document.createElement('button');
       b.type='button';b.className='choice';b.dataset.value=String(value);
       b.setAttribute('aria-label',name(value));
       b.innerHTML=artwork(value);
       b.addEventListener('click',()=>{
         const result=choose(state,value);
         if(result==='retry'){
           b.classList.add('try');
           feedback.textContent='Mira el ejemplo. Prueba otra vez.';
           model.classList.remove('is-placeholder');
           say('retry');
         }else if(result==='correct'){
           advance(state);
           save(state.mode,state.index+1);
           render();
         }
       });
       actions.append(b);
     }
   }else if(phase==='trace'){
     trace.open(mode,state.index);
     heading.textContent=(mode==='vowels'?'Esta es la ':'Este es el ')+item;
     prepareButton('Jugar ➜');
   }else{
     heading.textContent='¡Lo hiciste!';
     model.innerHTML=tito(true);
     const last=state.index===DECK[mode].length-1;
     feedback.textContent=last?'Has llegado al final. Puedes volver a empezar.':'Ya has practicado '+(mode==='vowels'?'la ':'el ')+item+'.';
     prepareButton(last?'Volver a empezar ↻':'Siguiente ➜');
   }
   heading.focus();speak();
   if(phase==='trace')demonstrate();
 }
 function demonstrate(){
   showing=true;
   $('lesson-step').textContent='Mira';
   replay.disabled=true;clear.disabled=true;
   shown(go,false);
   trace.demonstrate();
 }
 replay.addEventListener('click',()=>{
   if(state?.phase!=='trace')return;
   heading.focus();demonstrate();
 });
 function start(mode,button){
    launcher=button;
    const progress=saved(mode);
    const completed=progress===DECK[mode].length;
    state=createLesson(mode,completed?progress-1:progress);
    if(completed)state.phase='complete';
    show('lesson');
    render();
 }
 function leave(){
   if(!state)return;
   trace.close();cancel();state=null;
   show('home');launcher?.focus();
 }
 $('lesson-repeat').addEventListener('click',speak);
 $('lesson-home').addEventListener('click',leave);
 // Chromium can omit the synthetic click on the first tap after drawing.
 // Accept a stationary touch on this specific button; normal clicks, including
 // keyboard ones, are still handled below. A second event cannot skip recall.
 let goTap=null;
 go.addEventListener('pointerdown',event=>{
   if(event.pointerType==='touch'&&state?.phase==='trace'&&state.demonstrated){
     goTap={id:event.pointerId,x:event.clientX,y:event.clientY};
   }
 });
 go.addEventListener('pointercancel',()=>{goTap=null;});
 go.addEventListener('pointerup',event=>{
   const tap=goTap;goTap=null;
   if(!tap||tap.id!==event.pointerId||state?.phase!=='trace')return;
   const box=go.getBoundingClientRect();
   const inside=event.clientX>=box.left&&event.clientX<=box.right&&event.clientY>=box.top&&event.clientY<=box.bottom;
   if(inside&&Math.hypot(event.clientX-tap.x,event.clientY-tap.y)<12)go.click();
 });
 go.addEventListener('click',()=>{
   if(!state||(state.phase==='trace'&&showing))return;
   if(state.phase==='complete'){
     const next=state.index+1<DECK[state.mode].length?state.index+1:0;
     save(state.mode,next); state=createLesson(state.mode,next); render();return;
   }
   if(advance(state)){
     render();
   }
 });
 return {start,leave};
}

// Visible, deliberate reset; never clear another feature's storage.
export function bindProgressReset({button,panel,yes,no,status}){
 function set(open){
   panel.hidden=!open;
   button.setAttribute('aria-expanded',String(open));
   (open?no:button).focus();
 }
 button.addEventListener('click',()=>{
   status.textContent='';
   set(panel.hidden);
 });
 no.addEventListener('click',()=>set(false));
 panel.addEventListener('keydown',event=>{
   if(event.key==='Escape'){event.preventDefault();set(false);}
 });
 yes.addEventListener('click',()=>{
   try{
     resetProgress(window.localStorage);
     status.textContent='Progreso reiniciado: 1, círculo y A.';
   }catch{
     status.textContent='No he podido reiniciar el progreso de este navegador.';
   }
   set(false);
 });
}
