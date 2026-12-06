import test from 'node:test';
import assert from 'node:assert/strict';
import { DECK, createLesson, advance, choose, choices } from '../lesson.mjs';
test('los tres caminos se enseñan de uno en uno desde cero',()=>{
 assert.deepEqual(DECK.numbers, Array.from({length:9},(_,i)=>i+1));
 assert.deepEqual(DECK.shapes,['circle','square','triangle']);
 assert.deepEqual(DECK.vowels,['A','E','I','O','U']);
 for(const [mode,deck] of Object.entries(DECK)){
  for(let i=0;i<deck.length;i++){
    const s=createLesson(mode,i);
    assert.deepEqual(choices(s,()=>0),[deck[i],i===0?'star':deck[i-1]]);
  }
 }
});
test('mirar, buscar con modelo, trazar y reconocer sin modelo',()=>{
 const s=createLesson('numbers');
 assert.equal(choose(s,1),null);
 assert.equal(advance(s),'match');
 assert.equal(advance(s),null);
 assert.equal(choose(s,'star'),'retry');
 assert.equal(choose(s,1),'correct');
 assert.equal(advance(s),'trace');
 assert.equal(advance(s),null);
 s.practiced=true;
 assert.equal(advance(s),'recall');
 assert.equal(s.hint,false);
 assert.equal(choose(s,'star'),'retry');
 assert.equal(s.hint,true);
 assert.equal(advance(s),null);
 assert.equal(choose(s,1),'correct');
 assert.equal(advance(s),'complete');
});
test('progreso inválido no salta ni habilita el diez',()=>{
 for(const bad of [null,NaN,'2',-2,10,1.5])assert.equal(createLesson('numbers',bad).index,0);
 assert.equal(createLesson('numbers',8).target,9);
});
test('reinicio de familias borra solo las tres rutas de progreso',async()=>{
 const {resetProgress,progressKey}=await import('../lesson.mjs');
 const data=new Map([['otra-app','intacto'],[progressKey('numbers'),'7'],[progressKey('vowels'),'3'],[progressKey('shapes'),'2']]);
 resetProgress({removeItem:key=>data.delete(key)});
 assert.deepEqual([...data],[['otra-app','intacto']]);
});
