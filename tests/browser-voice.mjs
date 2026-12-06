import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const url=process.argv[2]||'http://127.0.0.1:8750/toca-y-aprende/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:320,height:640},hasTouch:true,isMobile:true});
 const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{
   window.heard=[];window.invocations=0;
   const Native=window.Audio;
   window.Audio=function(){
     const audio=new Native();
     const original=audio.play.bind(audio);
     audio.play=()=>{window.invocations++;return original();};
     for(const kind of ['playing','ended'])audio.addEventListener(kind,()=>window.heard.push([kind,audio.currentSrc]));
     return audio;
   };
   Object.defineProperty(window,'speechSynthesis',{configurable:true,get(){throw new Error('No debe acceder a voz de sistema');}});
 });
 const button=name=>page.getByRole('button',{name,exact:true});
 const chooser=name=>page.locator('#doors').getByRole('button',{name,exact:true});
 const seen=await page.goto(url);assert.ok(seen.ok());
 await page.waitForFunction(()=>navigator.serviceWorker.controller);
 await context.setOffline(true);
 await page.reload();
 const icons=await page.locator('#doors button svg').evaluateAll(s=>s.map(v=>v.querySelectorAll('g > path').length));
 assert.deepEqual(icons.slice(1),[3,5]);
 await chooser('Números').tap();
 await page.waitForFunction(()=>window.heard.some(([ev,src])=>ev==='playing'&&src.endsWith('intro-1.mp3')));
 await button('Repetir consigna').tap();
 assert.equal(await page.evaluate(()=>window.invocations),1);
 await page.waitForFunction(()=>window.heard.some(([ev,src])=>ev==='ended'&&src.endsWith('intro-1.mp3')));
 await page.waitForFunction(()=>document.getElementById('lesson-step').textContent==='Tu turno');
 if(!await page.evaluate(()=>window.heard.some(([ev,src])=>ev==='playing'&&src.endsWith('trace-guide.mp3')))){
   await button('Repetir consigna').tap();
 }
 await page.waitForFunction(()=>window.heard.some(([ev,src])=>ev==='ended'&&src.endsWith('trace-guide.mp3')));
 await button('Volver a Inicio').tap();
 await page.evaluate(()=>{
   for(const [mode,level] of Object.entries({numbers:6,vowels:3,shapes:2}))localStorage.setItem('toca-y-aprende:first-steps:'+mode,level);
   localStorage.setItem('unrelated','stays');
 });
 assert.equal(await page.locator('.adult').getAttribute('open'),null);
 const resetBox=await button('Volver a empezar').boundingBox();
 assert.ok(resetBox.y+resetBox.height<640);
 await button('Volver a empezar').tap();
 await button('Cancelar').tap();
 assert.equal(await page.evaluate(()=>localStorage.getItem('toca-y-aprende:first-steps:numbers')),'6');
 await button('Volver a empezar').tap();
 await button('Sí, reiniciar progreso').tap();
 await page.getByText('Progreso reiniciado: 1, círculo y A.',{exact:true}).waitFor();
 assert.equal(await page.evaluate(()=>localStorage.getItem('unrelated')),'stays');
 for(const [mode,title] of [['Números','Este es el 1'],['Formas','Este es el círculo'],['Vocales','Esta es la A']]){
   await chooser(mode).tap();
   await page.getByRole('heading',{name:title,exact:true}).waitFor();
   await button('Volver a Inicio').tap();
 }
 assert.deepEqual(errors,[]);
 console.log('Offline: clip completo, repetición sin cortes, sin voz del sistema; 3 pictogramas y reinicio confirmado/cancelado OK.');
} finally {await browser.close();}
