import {t} from './i18n.mjs';
// @linked docs/specs/2026-12-06-toca-v7-trace-first-design.md · TR-1, TR-2.
// @linked docs/specs/2026-12-06-toca-v6-friendly-design.md · AM-3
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
// @linked docs/specs/2026-12-06-toca-v14-trace-pace-design.md · TP-1–TP-3.
const startPause=300, liftPause=450, finishPause=450;
const durationFor=length=>Math.min(3000,Math.max(1600,length*17));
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
export function bindTrace({svg,clearButton,onReady}){
  let mode=null,index=0,pointer=null,points=[],line=null,sample=[],frame=0;
  let inkGroup,demoGroup,timer,ready=false;
  const resetPointer=(release=true)=>{
    const old=pointer;
    pointer=null;points=[];line=null;
    if(release && old!==null && svg.hasPointerCapture?.(old)) svg.releasePointerCapture(old);
  };
  function stopDemo(){
    cancelAnimationFrame(frame);frame=0;clearTimeout(timer);demoGroup?.replaceChildren();
  }
  function draw(){
    ready=false;resetPointer();stopDemo();
    const entry=TRACE_DECKS[mode][index];
    svg.setAttribute('aria-label',t('guide',mode==='shapes'?t(entry.value):entry.label));
    const rails=node('g',{class:'trace-rail'});
    const guides=node('g',{class:'trace-guide'});
    const starts=node('g',{class:'trace-start'});
    demoGroup=node('g',{class:'trace-example'});
    inkGroup=node('g',{class:'trace-ink'});
    svg.replaceChildren(rails,guides,starts,demoGroup,inkGroup);
    const inset=entry.inset?10:0;
    sample=entry.strokes.map((d,i)=>{
      const attrs=entry.inset?{d,transform:'translate(10 10)'}:{d};
      const g=node('path',attrs);rails.append(node('path',attrs));guides.append(g);
      const p=g.getPointAtLength(0);
      starts.append(node('circle',{cx:p.x+inset,cy:p.y+inset,r:i===0?4.6:2.2,class:i===0?'trace-first-dot':''}));
      if(i===0){
        const length=g.getTotalLength(), distance=Math.min(13,length*.26);
        const point=g.getPointAtLength(distance);
        const ahead=g.getPointAtLength(Math.min(length,distance+2));
        const angle=Math.atan2(ahead.y-point.y,ahead.x-point.x)*180/Math.PI;
        starts.append(node('path',{class:'trace-first-arrow',d:'M-2 -2.6L1 0-2 2.6',
          transform:'translate('+(point.x+inset)+' '+(point.y+inset)+') rotate('+angle+')'}));
      }
      return attrs;
    });
  }
  function open(kind,position){mode=kind;index=position;draw();}
  function close(){resetPointer();stopDemo();mode=null;svg.replaceChildren();}
  function onPointer(e){
    if(mode===null||!ready||pointer!==null||e.button!==0) return;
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
    resetPointer(false);
  });
  for(const event of ['pointercancel','lostpointercapture']){
    svg.addEventListener(event,e=>{if(e.pointerId===pointer) resetPointer(false);});
  }
  window.addEventListener('blur',resetPointer);
  clearButton.addEventListener('click',()=>{if(ready){resetPointer();inkGroup.replaceChildren();}});
  function demonstrate(){
    if(!mode) return;
    ready=false;resetPointer();stopDemo();
    const finish=()=>{
      stopDemo();ready=true;onReady();
    };
    const elements=sample.map(attrs=>node('path',attrs));
    demoGroup.append(...elements);
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){timer=setTimeout(finish,850);return;}
    let nextStart=startPause;
    const strokes=elements.map(element=>{
      const length=element.getTotalLength(), duration=durationFor(length);
      const stroke={element,length,start:nextStart,duration};
      nextStart+=duration+liftPause;
      return stroke;
    });
    const demoEnd=nextStart-liftPause+finishPause;
    const pencil=node('g',{class:'trace-pencil','aria-hidden':'true'});
    pencil.append(node('path',{d:'M0 0L2.5 -6 11 -14 15 -10 6 -1Z',fill:'#ffd16a',stroke:'#693b55','stroke-width':.85}),
      node('path',{d:'M0 0l2.5-6 3.5 5Z',fill:'#ffecb4',stroke:'#693b55','stroke-width':.55}),
      node('path',{d:'M0 0l1.2-2.6 1.4 1.9Z',fill:'#43315e'}));
    demoGroup.append(pencil);
    const inset=TRACE_DECKS[mode][index].inset?10:0;
    elements.forEach(el=>{el.setAttribute('pathLength','1');el.setAttribute('stroke-dasharray','1');el.setAttribute('stroke-dashoffset','1');});
    let startAt=null;
    const step=time=>{
      if(startAt===null) startAt=time;
      const elapsed=time-startAt;
      if(elapsed>=demoEnd){finish();return;}
      let active=null;
      for(const stroke of strokes){
        const position=(elapsed-stroke.start)/stroke.duration;
        const progress=Math.max(0,Math.min(1,position));
        stroke.element.setAttribute('stroke-dashoffset',1-progress);
        if(position>=0&&position<1)active={stroke,progress};
      }
      // Show the starting point before moving. Lift during transitions, so the
      // pencil never appears to draw a line between two separate strokes.
      if(elapsed<startPause)active={stroke:strokes[0],progress:0};
      pencil.setAttribute('visibility',active?'visible':'hidden');
      if(active){
        const {stroke,progress}=active;
        const tip=stroke.element.getPointAtLength(stroke.length*progress);
        pencil.setAttribute('transform','translate('+(tip.x+inset)+' '+(tip.y+inset)+')');
      }
      frame=requestAnimationFrame(step);
    };
    frame=requestAnimationFrame(step);
  }
  return {open,close,demonstrate};
}
