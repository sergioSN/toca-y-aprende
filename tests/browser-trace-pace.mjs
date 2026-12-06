import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const url=process.argv[2]||'http://127.0.0.1:8765/toca-y-aprende/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox']});
try {
  const context=await browser.newContext({viewport:{width:390,height:700},hasTouch:true,isMobile:true});
  const page=await context.newPage();
  await page.goto(url);
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  await context.setOffline(true);
  await page.reload();
  await page.evaluate(()=>{
    let id=0, callbacks=new Map();
    window.requestAnimationFrame=fn=>{callbacks.set(++id,fn);return id;};
    window.cancelAnimationFrame=handle=>callbacks.delete(handle);
    window.testFrame=ts=>{
      const pending=[...callbacks.values()];callbacks.clear();
      for(const draw of pending) draw(ts);
      return callbacks.size;
    };
  });
  const door=name=>page.locator('#doors').getByRole('button',{name,exact:true});
  const guide=page.locator('#lesson-svg');
  const next=page.locator('#lesson-next');
  const frame=ts=>page.evaluate(t=>window.testFrame(t),ts);
  const stroke=i=>guide.locator('.trace-example > path').nth(i).getAttribute('stroke-dashoffset');
  const home=()=>page.getByRole('button',{name:'Volver a Inicio',exact:true}).tap();

  await door('Números').tap();
  await frame(0);await frame(200);
  assert.equal(await stroke(0),'1','hold on the starting point before moving');
  await frame(1300);
  assert.equal(await next.isVisible(),false,'the old 1.15s demo is no longer enough');
  assert.ok(+await stroke(0)>0&&+await stroke(0)<1,'the pencil is still showing number 1');
  await frame(2300);
  assert.equal(await stroke(0),'0','keep the completed example visible a little longer');
  assert.equal(await next.isVisible(),false);
  await frame(2420);
  assert.equal(await next.isVisible(),true,'the child can start only after the demonstration');
  await home();

  await door('Vocales').tap();
  await frame(0);
  const firstMs=await guide.locator('.trace-example > path').first().evaluate(path=>Math.min(3000,Math.max(1600,path.getTotalLength()*17)));
  const lift=300+firstMs+90;
  await frame(lift);
  assert.equal(await stroke(0),'0');
  assert.equal(await stroke(1),'1','the crossbar has not started during the break');
  assert.equal(await guide.locator('.trace-pencil').getAttribute('visibility'),'hidden','lift the pencil instead of jumping to the next start');
  await frame(lift+180);
  assert.equal(await stroke(1),'1','provide a perceptible separation between strokes');
  await frame(lift+650);
  assert.ok(+await stroke(1)>0&&+await stroke(1)<1);
  assert.equal(await guide.locator('.trace-pencil').getAttribute('visibility'),'visible');
  await home();
  assert.equal(await frame(9000),0,'navigation cancels all remaining demo frames');
  await door('Formas').tap();
  await frame(0);await frame(2300);
  assert.equal(await next.isVisible(),false,'long outlines get more time than number 1');
  await frame(3800);
  assert.equal(await next.isVisible(),true);
  console.log('Offline: pausas de salida, entre trazos y al final; 1, A y círculo; cancelación al salir.');
  await context.close();

  const reduced=await browser.newContext({reducedMotion:'reduce'});
  const staticPage=await reduced.newPage();
  await staticPage.goto(url);
  await staticPage.locator('#doors').getByRole('button',{name:'Vocales',exact:true}).click();
  assert.equal(await staticPage.locator('.trace-pencil').count(),0);
  assert.equal(await staticPage.locator('.trace-example > path[stroke-dashoffset]').count(),0);
  await staticPage.locator('#lesson-next').waitFor({state:'visible',timeout:1600});
  console.log('Movimiento reducido: ejemplo estático, sin espera prolongada.');
  await reduced.close();
} finally {await browser.close();}
