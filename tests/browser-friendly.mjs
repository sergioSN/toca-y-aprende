import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const url=process.argv[2]||'http://127.0.0.1:8750/toca-y-aprende/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox']});
try {
 for(const width of [320,390]){
  const reduce=width===320;
  const context=await browser.newContext({viewport:{width,height:640},hasTouch:true,isMobile:true,reducedMotion:reduce?'reduce':'no-preference'});
  const page=await context.newPage(),out=[];
  page.on('request',req=>{if(new URL(req.url()).origin!==new URL(url).origin)out.push(req.url());});
  await page.goto(url);
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  await context.setOffline(true);
  await page.reload();
  const actual=await page.evaluate(async()=>{
    const font=await document.fonts.load('650 24px Fredoka','NÚMEROS ÑÁÉÍÓÚÜ ¡¿');
    const req=await fetch('./fonts/fredoka-es.woff2');
    return [font.length,req.ok,getComputedStyle(document.getElementById('title')).fontFamily];
  });
  assert.equal(actual[0],1);assert.equal(actual[1],true);assert.match(actual[2],/^Fredoka/);
  const door=page.locator('#doors').getByRole('button',{name:'Números'});
  await door.tap();
  const next=page.locator('#lesson-next');
  const guide=page.locator('#lesson-svg');
  assert.equal(await guide.locator('.trace-first-dot').getAttribute('r'),'4.6');
  assert.match(await guide.locator('.trace-first-arrow').getAttribute('transform'),/rotate\(/);
  const example=page.getByRole('button',{name:'Ver cómo se hace',exact:true});
  assert.equal(await example.isDisabled(),true);
  if(reduce){
    assert.equal(await guide.locator('.trace-pencil').count(),0);
    assert.equal(await guide.locator('.trace-example > path').getAttribute('stroke-dashoffset'),null);
  }else{
    const pencil=guide.locator('.trace-pencil');
    await pencil.waitFor({state:'attached'});
    await page.waitForFunction(()=>document.querySelector('.trace-pencil')?.hasAttribute('transform'));
    const at=await pencil.getAttribute('transform');
    await page.waitForFunction(value=>{const pen=document.querySelector('.trace-pencil');return pen&&pen.getAttribute('transform')!==value;},at);
    await pencil.waitFor({state:'detached'});
  }
  await next.waitFor({state:'visible'});
  await example.tap();
  assert.equal(await next.isVisible(),false);
  await next.waitFor({state:'visible'});
  await example.tap();
  await page.getByRole('button',{name:'Volver a Inicio'}).tap();
  await door.tap();
  assert.equal(await next.isVisible(),false);
  await next.waitFor({state:'visible'});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
  assert.deepEqual(out,[]);
  console.log(width+' px · Fredoka offline, guía, punto y flecha; '+(reduce?'modelo estático':'lápiz en movimiento')+' OK.');
  await context.close();
 }
}finally{await browser.close();}
