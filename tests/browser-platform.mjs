// Expects a local server with v11 under /toca-y-aprende and valid /switch-candidate.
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
 await page.locator('#language').getByRole('button',{name:'Valencià'}).tap();
 await page.getByRole('button',{name:'Formes'}).tap();
 await page.locator('#lesson-next').tap();
 await page.getByRole('heading',{name:/Toca el/i}).waitFor();
 const played=await page.locator('#lesson-heading').textContent();
 await page.request.post(new URL('/switch-candidate',url).href);
 await page.evaluate(async()=>{await (await navigator.serviceWorker.getRegistration()).update();});
 await page.waitForFunction(async()=>!!(await navigator.serviceWorker.getRegistration())?.waiting);
 assert.equal(await page.getByRole('button',{name:'Actualitza l’app'}).isVisible(),false);
 assert.equal(await page.locator('#lesson-heading').textContent(),played);
 await page.getByRole('button',{name:'Torna a Inici'}).tap();
 const upgrade=page.getByRole('button',{name:'Actualitza l’app'});
 await upgrade.waitFor();
 await upgrade.tap();
 await page.waitForFunction(()=>document.querySelector('.adult small')?.textContent==='Versió 12');
 assert.equal(await page.locator('#language [aria-pressed=true]').getAttribute('data-language'),'va');
 await page.locator('#language').getByRole('button',{name:'Castellano'}).tap();
 await page.evaluate(()=>document.fonts.ready);
 await page.getByRole('button',{name:'Instalar app'}).waitFor();
 await page.waitForFunction(async()=>{
   const keys=(await caches.keys()).filter(k=>k.startsWith('toca-y-aprende:'));
   return keys.length===1 && keys[0].endsWith(':v12');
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
 await page.locator('#language').getByRole('button',{name:'Valencià'}).tap();
 await ctx.setOffline(true);
 await page.reload();
 await page.getByRole('button',{name:'Vocals'}).tap();
 await page.getByRole('heading',{name:/Esta és la I/i}).waitFor();
 console.log('v11→v12: actualización voluntaria, ronda preservada hasta volver a Inicio, v12 abre offline. Instalación nativa simulada + ayuda OK.');
} finally {await browser.close();}
