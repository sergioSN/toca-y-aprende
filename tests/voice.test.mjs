import test from 'node:test';
import assert from 'node:assert/strict';
import { createClipVoice } from '../platform.mjs';
function setup(){
 const clips=[], state=[];
 const voice=createClipVoice({makeAudio:()=>{
  const clip={plays:0,pauses:0,play(){this.plays++;return this.result??Promise.resolve();},pause(){this.pauses++;}};
  clips.push(clip);return clip;
 },onState:value=>state.push(value),setTimer:()=>0,clearTimer:()=>{}});
 return {voice,clips,state};
}
test('repetir muy pronto no reinicia ni corta la misma frase',()=>{
 const {voice,clips}=setup();
 voice.say('intro-1');voice.say('intro-1');clips[0].onplaying();voice.say('intro-1');
 assert.equal(clips.length,1);assert.equal(clips[0].plays,1);assert.equal(clips[0].pauses,0);
 clips[0].onended();voice.say('intro-1');assert.equal(clips.length,2);
});
test('feedback breve no corta una consigna; cambiar de paso cancela solo la antigua',()=>{
 const {voice,clips,state}=setup();
 voice.say('intro-1');voice.say('good',{soft:true});voice.say('retry',{soft:true});
 assert.equal(clips.length,1);
 voice.say('find-1');assert.equal(clips[0].pauses,1);assert.equal(clips[1].src,'./audio/find-1.mp3');
 clips[0].onerror();assert.equal(state.at(-1),'loading');
 clips[1].onplaying();assert.equal(state.at(-1),'playing');
 voice.say('find-1');assert.equal(clips.length,2);
});
test('si falla la reproducción, se puede reintentar; el evento viejo no altera el nuevo',async()=>{
 const {voice,clips,state}=setup();
 voice.say('trace-guide');clips[0].onerror();
 assert.equal(state.at(-1),'retry');
 voice.say('trace-guide');clips[0].onended();assert.equal(state.at(-1),'loading');
 clips[1].onplaying();voice.cancel();assert.equal(state.at(-1),'idle');
});

test('una carga sin respuesta libera el altavoz y no silencia el juego',()=>{
 let fire,retry;
 const v=createClipVoice({makeAudio:()=>({play:()=>Promise.resolve(),pause(){}}),
 onState:status=>{retry=status;},setTimer:fn=>{fire=fn;return 8;},clearTimer:()=>{}});
 v.say('intro-A');fire();assert.equal(retry,'retry');assert.equal(v.say('intro-A'),true);
});
