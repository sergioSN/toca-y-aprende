import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const url=process.argv[2]||'http://127.0.0.1:8770/toca-y-aprende/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:320,height:640},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
 await context.addInitScript(()=>{
   window.heard=[];
   const Native=window.Audio;
   window.Audio=function(){
     const audio=new Native();
     audio.addEventListener('ended',()=>window.heard.push(audio.currentSrc));
     return audio;
   };
 });
 const page=await context.newPage(),errors=[];
 page.on('pageerror',err=>errors.push(err.message));
 page.on('request',req=>assert.equal(new URL(req.url()).origin,new URL(url).origin));
 await page.goto(url);
 await page.waitForFunction(()=>navigator.serviceWorker.controller);
 await page.evaluate(()=>localStorage.setItem('toca-y-aprende:first-steps:numbers','2'));
 await context.setOffline(true);
 await page.reload();
 const group=page.locator('#language');
 assert.equal(await group.getByRole('button').count(),3);
 assert.equal(await group.locator('svg[aria-hidden=true]').count(),3);
 assert.equal(await group.locator('[aria-pressed=true]').count(),1);
 for(const button of await group.getByRole('button').all()){
   const box=await button.boundingBox();
   assert.ok(box.width>=72&&box.height>=72&&box.x>=0&&box.x+box.width<=320);
 }
 for(const info of [
   {id:'es',lang:'es',label:'Habla con Tito', numbers:'Números',intro:'Este es el 3',home:'Volver a Inicio',path:'',greeting:'¡Hola, soy Tito! Elige una puerta.'},
   {id:'va',lang:'ca-valencia',label:'Parla amb Tito',numbers:'Nombres',intro:'Este és el 3',home:'Torna a Inici',path:'va/',greeting:'Hola, soc Tito! Tria una porta.'},
   {id:'en',lang:'en-GB',label:'Talk to Tito',numbers:'Numbers',intro:'This is the 3',home:'Back to Home',path:'en/',greeting:'Hello, I’m Tito! Pick a door.'},
 ]){
   const option=group.locator('[data-language="'+info.id+'"]');
   if(info.id==='en')await option.press('Enter');
   else await option.tap();
   assert.equal(await option.evaluate(e=>document.activeElement===e),true);
   if(info.id!=='es')await page.reload();
   assert.equal(await page.locator('html').getAttribute('lang'),info.lang);
   assert.equal(await group.locator('[aria-pressed=true]').getAttribute('data-language'),info.id);
   assert.equal(await page.locator('#greeting-note').isVisible(),false);
   const mascot=page.getByRole('button',{name:info.label,exact:true});
   const box=await mascot.boundingBox(); assert.ok(box.width>=72&&box.height>=72);
   await mascot.tap();
   await page.getByText(info.greeting,{exact:true}).waitFor();
   await page.waitForFunction(path=>window.heard.some(s=>s.endsWith('/audio/'+path+'greet.mp3')),info.path);
   await page.locator('#doors').getByRole('button',{name:info.numbers,exact:true}).tap();
   await page.getByRole('heading',{name:info.intro,exact:true}).waitFor();
   await page.waitForFunction(path=>window.heard.some(s=>s.endsWith('/audio/'+path+'intro-3.mp3')),info.path);
   await page.getByRole('button',{name:info.home,exact:true}).tap();
   assert.equal(await page.evaluate(()=>localStorage.getItem('toca-y-aprende:first-steps:numbers')),'2');
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),320);
 }
 assert.deepEqual(errors,[]);
 console.log('ES, valencià, EN · Tito opcional, dos voces nuevas, persistencia, progreso compartido; todo offline.');
}finally{await browser.close();}
