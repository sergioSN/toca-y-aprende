import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const url=process.argv[2]||'http://127.0.0.1:8750/toca-y-aprende/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox']});
const decks={'Números':['1','2','3','4','5','6','7','8','9'],Formas:['círculo','cuadrado','triángulo'],Vocales:['A','E','I','O','U']};
try {
 for(const width of [320,390]){
  const context=await browser.newContext({viewport:{width,height:640},hasTouch:true,isMobile:true,reducedMotion:width===320?'reduce':'no-preference'});
  const page=await context.newPage(), errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{
    window.clips=[];
    const AudioOriginal=window.Audio;
    window.Audio=function(...args){
      const audio=new AudioOriginal(...args);
      audio.addEventListener('playing',()=>window.clips.push(audio.currentSrc));
      return audio;
    };
  });
  const button=n=>page.getByRole('button',{name:n,exact:true});
  const door=n=>page.locator('#doors').getByRole('button',{name:n,exact:true});
  const next=page.locator('#lesson-next');
  const model=page.locator('#lesson-model');
  const prompt=page.locator('#lesson-heading');
  const pick=page.locator('#lesson-picks');
  const step=page.locator('#lesson-step');
  const cdp=await context.newCDPSession(page);
  await page.goto(url);
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  assert.equal(await page.locator('#legacy-doors').isVisible(),false);
  await context.setOffline(true);
  await page.reload();
  for(const [mode,deck] of Object.entries(decks)){
   await door(mode).tap();
   for(let i=0;i<deck.length;i++){
    const current=deck[i];
    assert.equal(await step.textContent(),'Mira');
    assert.ok((await prompt.textContent()).endsWith(current));
    assert.equal(await pick.isVisible(),false);
    assert.equal(await next.isVisible(),false);
    const svg=page.locator('#lesson-svg'), box=await svg.boundingBox();
    assert.ok(box.width>=230);
    const draw=async()=>{
      const x=box.x+box.width*.4,y=box.y+box.height*.2;
      await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
      await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+23,y:y+43}]});
      await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    };
    if(i===0){
     await draw();
     assert.equal(await svg.locator('.trace-ink path').count(),0);
     await page.waitForFunction(()=>window.clips.some(s=>/intro-(1|circle|A)\.mp3$/.test(s)));
    }
    await next.waitFor({state:'visible'});
    assert.equal(await step.textContent(),'Tu turno');
    if(i===0){
     await draw();
     assert.equal(await svg.locator('.trace-ink path').count(),1);
    }
    await next.tap();
    await page.waitForFunction(()=>document.querySelector('#lesson-step').textContent==='Busca',null,{timeout:3500});
    assert.equal(await model.isVisible(),false);
    assert.deepEqual((await pick.locator('button').evaluateAll(bs=>bs.map(b=>b.dataset.value))).sort(),[current,i===0?'star':deck[i-1]].map(v=>({'círculo':'circle',cuadrado:'square','triángulo':'triangle'}[v]??v)).sort());
    if(i===0){
     await pick.getByRole('button',{name:'estrella',exact:true}).tap();
     assert.equal(await model.isVisible(),true);
    }
    await pick.getByRole('button',{name:current,exact:true}).tap();
    assert.equal(await step.textContent(),'¡Bien hecho!');
    if(i===0){
     await button('Volver a Inicio').tap();
     await page.reload();
     await door(mode).tap();
    }else if(i<deck.length-1) await next.tap();
   }
   assert.match(await next.textContent(),/^Inicio/);
   assert.match(await prompt.textContent(),/terminad/);
   assert.equal(await button('Repetir este juego').isVisible(),true);
   await next.tap();
   await door(mode).tap();
   assert.match(await prompt.textContent(),/terminad/);
   await button('Repetir este juego').tap();
   assert.equal(await step.textContent(),'Mira');
   assert.ok((await prompt.textContent()).endsWith(deck[0]));
   await button('Volver a Inicio').tap();
  }
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
  assert.deepEqual(errors,[]);
  console.log(width+' px · 17 símbolos en orden, guardar y reabrir, gesto, ejemplo, pistas y voz sin conexión OK.');
  await context.close();
 }
}finally{await browser.close();}
