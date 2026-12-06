import test from 'node:test';
import assert from 'node:assert/strict';
import { localSpanish, createVoice } from '../platform.mjs';
test('elige es-ES local; nunca voz remota ni otro idioma',()=>{
 const remote={lang:'es-ES'}, latino={lang:'es-MX',localService:true}, castellano={lang:'es-ES',localService:true};
 assert.equal(localSpanish([remote,latino,castellano]),castellano);
 assert.equal(localSpanish([remote,{lang:'en-US',localService:true}]),null);
});
test('locución fallida cae una sola vez; ignorar callbacks de una consigna anterior',()=>{
 const clips=[], utterances=[], calls=[];
 const make=(q)=>({text:q});
 const v=createVoice({
   engine:{getVoices:()=>[{lang:'es-ES',localService:true}],cancel(){},speak(u){utterances.push(u);}},
   make,play:k=>clips.push(k),pause:()=>calls.push('pause'),set:()=>1,clear:()=>{},
 });
 v.say('a','A'); v.say('a','A'); assert.equal(utterances.length,1);
 v.say('b','B'); utterances[0].onerror(); assert.deepEqual(clips,[]);
 utterances[1].onerror(); utterances[1].onerror(); assert.deepEqual(clips,['b']);
 v.say('c','C'); assert.deepEqual(clips,['b','c']);
});
test('sin voz local se reproduce el clip en el mismo toque',()=>{
 const clips=[];
 const v=createVoice({engine:{getVoices:()=>[]},make:()=>{},play:k=>clips.push(k),pause(){}});
 v.say('start','Empieza'); assert.deepEqual(clips,['start']);
});
test('si la voz no arranca, sale el clip; una locución iniciada cancela el plazo',()=>{
 let fire,clip=[],u,watchdogCleared=false;
 const v=createVoice({
   engine:{getVoices:()=>[{lang:'es-ES',localService:true}],cancel(){},speak(a){u=a;}},
   make:text=>({text}),play:key=>clip.push(key),pause(){},
   set(fn){fire=fn;return 3;},clear(id){if(id===3)watchdogCleared=true;},
 });
 v.say('circle','círculo');
 u.onstart();assert.equal(watchdogCleared,true);
 u.onend();
 v.say('square','cuadrado');
 fire();
 assert.deepEqual(clip,['square']);
});
