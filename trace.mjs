// @linked docs/specs/2026-12-06-first-steps-design.md · F3
import { vowelStrokes } from './art.mjs';
const numberPaths=[
  ['M36 32L52 20L52 79'],
  ['M30 34C32 18 58 16 67 28C82 46 47 62 30 78H72'],
  ['M29 26C41 17 64 18 70 31C75 41 64 48 52 49C68 49 76 57 70 70C63 84 41 84 29 74'],
  ['M59 21L26 59H76','M59 22V80'],
  ['M70 21H34L29 48C45 42 65 43 71 55C81 76 52 87 27 72'],
  ['M66 22C43 16 28 34 29 58C30 82 63 87 71 65C78 45 45 38 29 54'],
  ['M27 21H73L43 79'],
  ['M51 18C74 18 76 39 61 47C47 55 27 59 28 71C29 85 72 85 73 69C74 54 46 50 34 41C19 28 31 18 51 18Z'],
  ['M70 53C62 63 30 60 29 41C28 19 67 15 71 35C75 58 63 79 42 80'],
];
const shapes=[
  {value:'circle',label:'Círculo',strokes:['M50 17A33 33 0 1 0 50 83A33 33 0 1 0 50 17Z']},
  {value:'square',label:'Cuadrado',strokes:['M23 23H77V77H23Z']},
  {value:'triangle',label:'Triángulo',strokes:['M50 17L81 79H19Z']},
];
const asStrokes = path => path.match(/M[^M]+/g);
export const TRACE_DECKS=Object.freeze({
  shapes,
  numbers:numberPaths.map((strokes,index)=>({value:index+1,label:String(index+1),strokes})),
  vowels:Object.entries(vowelStrokes).map(([value,path])=>({value,label:value,strokes:asStrokes(path),inset:true})),
});
const svgNS='http://www.w3.org/2000/svg';
function node(tag,attributes={}){
  const element=document.createElementNS(svgNS,tag);
  for(const [key,value] of Object.entries(attributes)) element.setAttribute(key,value);
  return element;
}
export function tracePoint(x,y,box){
  if(box.width<=0||box.height<=0) return null;
  const scale=(value,start,size)=>Math.round(Math.max(0,Math.min(100,(value-start)/size*100))*10)/10;
  return [scale(x,box.left,box.width),scale(y,box.top,box.height)];
}
export const makeInkPath=points=>points.length
  ? 'M'+points.map(p=>p.join(' ')).join('L')+(points.length===1?'l.01 0':'') : '';
export function numeralGlyph(n) {
  return '<svg class="lesson-glyph" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">'+numberPaths[n-1].map(d=>'<path d="'+d+'"/>').join('')+'</g></svg>';
}
export function bindTrace({svg,heading,example,clearButton,onPractice}){
  let mode=null,index=0,pointer=null,points=[],line=null,sample=[],startAt=null,frame=0;
  let inkGroup,demoGroup;
  const resetPointer=(release=true)=>{
    const old=pointer;
    pointer=null;points=[];line=null;
    if(release && old!==null && svg.hasPointerCapture?.(old)) svg.releasePointerCapture(old);
  };
  function stopDemo(){
    cancelAnimationFrame(frame);frame=0;demoGroup?.replaceChildren();
  }
  function draw(){
    resetPointer();stopDemo();
    const entry=TRACE_DECKS[mode][index];
    heading.textContent=entry.label;
    svg.setAttribute('aria-label','Guía para repasar '+entry.label);
    const guides=node('g',{class:'trace-guide'});
    const starts=node('g',{class:'trace-start'});
    demoGroup=node('g',{class:'trace-example'});
    inkGroup=node('g',{class:'trace-ink'});
    svg.replaceChildren(guides,starts,demoGroup,inkGroup);
    sample=entry.strokes.map(d=>{
      const attrs=entry.inset?{d,transform:'translate(10 10)'}:{d};
      const g=node('path',attrs);guides.append(g);
      const p=g.getPointAtLength(0);
      starts.append(node('circle',{cx:p.x+(entry.inset?10:0),cy:p.y+(entry.inset?10:0),r:2.6}));
      return attrs;
    });
  }
  function open(kind,position){mode=kind;index=position;draw();}
  function close(){resetPointer();stopDemo();mode=null;svg.replaceChildren();}
  function onPointer(e){
    if(mode===null||pointer!==null||e.button!==0) return;
    const pos=tracePoint(e.clientX,e.clientY,svg.getBoundingClientRect());
    if(!pos) return;
    stopDemo();
    pointer=e.pointerId;
    svg.setPointerCapture?.(pointer);
    points=[pos];
    line=node('path',{d:makeInkPath(points)});
    inkGroup.append(line);
  }
  function move(e){
    if(e.pointerId!==pointer) return;
    const pos=tracePoint(e.clientX,e.clientY,svg.getBoundingClientRect());
    if(!pos || (pos[0]===points.at(-1)[0] && pos[1]===points.at(-1)[1])) return;
    points.push(pos);
    line.setAttribute('d',makeInkPath(points));
  }
  svg.addEventListener('pointerdown',onPointer);
  svg.addEventListener('pointermove',move);
  svg.addEventListener('pointerup',e=>{
    if(e.pointerId!==pointer) return;
    move(e);
    const started=points[0];
    const drew=points.some(p=>Math.hypot(p[0]-started[0],p[1]-started[1])>=3);
    resetPointer(false);
    if(drew) onPractice('ink');
  });
  for(const event of ['pointercancel','lostpointercapture']){
    svg.addEventListener(event,e=>{if(e.pointerId===pointer) resetPointer(false);});
  }
  window.addEventListener('blur',resetPointer);
  clearButton.addEventListener('click',()=>{if(mode){resetPointer();stopDemo();inkGroup.replaceChildren();}});
  example.addEventListener('click',()=>{
    if(!mode) return;
    resetPointer();stopDemo();
    const elements=sample.map(attrs=>node('path',attrs));
    demoGroup.append(...elements);
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){onPractice('example');return;}
    elements.forEach(el=>{el.setAttribute('pathLength','1');el.setAttribute('stroke-dasharray','1');el.setAttribute('stroke-dashoffset','1');});
    startAt=null;
    const step=time=>{
      if(startAt===null) startAt=time;
      const elapsed=(time-startAt)/850;
      elements.forEach((el,i)=>el.setAttribute('stroke-dashoffset',Math.max(0,Math.min(1,1+i-elapsed))));
      if(elapsed<elements.length) frame=requestAnimationFrame(step);
      else {frame=0;onPractice('example');}
    };
    frame=requestAnimationFrame(step);
  });
  return {open,close};
}
