// Expects a local server with v9 under /toca-y-aprende and valid /switch-candidate.
import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const url=process.argv[2]||'http://127.0.0.1:8750/toca-y-aprende/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox']});
try {
 const ctx=await browser.newContext({viewport:{width:320,height:640},hasTouch:true,isMobile:true});
 const page=await ctx.newPage();
 // Isolate the explicit synthetic prompt case from optional browser heuristics.
 await page.addInitScript(()=>window.addEventListener('beforeinstallprompt',event=>{
   if(event.isTrusted){event.preventDefault();event.stopImmediatePropagation();}
 },true));
 await page.goto(url);
 await page.waitForFunction(()=>navigator.serviceWorker.controller);
 await page.evaluate(()=>localStorage.setItem('toca-y-aprende:first-steps:vowels','2'));
 await page.getByRole('button',{name:'Formas'}).tap();
 await page.locator('#lesson-next').tap();
 await page.getByRole('heading',{name:/Toca el/i}).waitFor();
 const played=await page.locator('#lesson-heading').textContent();
 await page.request.post(new URL('/switch-candidate',url).href);
 await page.evaluate(async()=>{await (await navigator.serviceWorker.getRegistration()).update();});
 await page.waitForFunction(async()=>!!(await navigator.serviceWorker.getRegistration())?.waiting);
 assert.equal(await page.getByRole('button',{name:'Actualizar app'}).isVisible(),false);
 assert.equal(await page.locator('#lesson-heading').textContent(),played);
 await page.getByRole('button',{name:'Volver a Inicio'}).tap();
 const upgrade=page.getByRole('button',{name:'Actualizar app'});
 await upgrade.waitFor();
 await upgrade.tap();
 await page.waitForFunction(()=>document.querySelector('.adult small')?.textContent==='Versión 10');
 await page.evaluate(()=>document.fonts.ready);
 await page.getByRole('button',{name:'Instalar app'}).waitFor();
 await page.waitForFunction(async()=>{
   const keys=(await caches.keys()).filter(k=>k.startsWith('toca-y-aprende:'));
   return keys.length===1 && keys[0].endsWith(':v10');
 });
 const install=page.getByRole('button',{name:'Instalar app'});
 await install.tap();
 await page.getByRole('region',{name:'Cómo instalar la app'}).waitFor();
 await page.evaluate(()=>{
   let e=new Event('beforeinstallprompt',{cancelable:true});
   window.installCalls=0;
   e.prompt=async()=>window.installCalls++;
   e.userChoice=Promise.resolve({outcome:'accepted'});
   window.dispatchEvent(e);
   if(!e.defaultPrevented) throw Error('cannot intercept native install');
 });
 await install.tap();
 await page.waitForFunction(()=>window.installCalls===1);
 assert.equal(await install.isVisible(),true); // accepted is not installed
 await page.evaluate(()=>window.dispatchEvent(new Event('appinstalled')));
 await install.waitFor({state:'hidden'});
 await ctx.setOffline(true);
 await page.reload();
 await page.getByRole('button',{name:'Vocales'}).tap();
 await page.getByRole('heading',{name:/Esta es la I/i}).waitFor();
 console.log('v9→v10: actualización voluntaria, ronda preservada hasta volver a Inicio, v10 abre offline. Instalación nativa simulada + ayuda OK.');
} finally {await browser.close();}
