import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const url=process.argv[2]||'http://127.0.0.1:8765/toca-y-aprende/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox']});
try {
  for(const width of [390,320,314,280,768]){
    const context=await browser.newContext({viewport:{width,height:800},hasTouch:true,isMobile:true});
    const page=await context.newPage();
    await page.goto(url);
    const toolbar=page.locator('.home-toolbar');
    const buttons=['[data-language=es]','[data-language=va]','[data-language=en]','#share'].map(selector=>toolbar.locator(selector));
    const boxes=await Promise.all(buttons.map(b=>b.boundingBox()));
    assert.ok(boxes.every(b=>b&&b.width===72&&b.height===72),'equal 72px tap targets');
    assert.ok(boxes.every(b=>b.x>=0&&b.x+b.width<=width),'all targets fit');
    for(let i=1;i<boxes.length;i++){
      const b=boxes[i],prev=boxes[i-1];
      if(width>=314||i<3)assert.ok(b.y===prev.y&&b.x>=prev.x+72,'aligned and separated');
      else assert.ok(b.y>=prev.y+72,'stack without overlap on very narrow screens');
    }
    for(const name of ['Castellano','Valencià','English','Compartir app']){
      assert.equal(await toolbar.getByRole('button',{name,exact:true}).count(),1);
    }
    for(const b of buttons){
      assert.equal(await b.locator('.toolbar-face').count(),1);
      const face=await b.locator('.toolbar-face').boundingBox();
      assert.equal(face.width,44);
      assert.equal(face.height,44);
      assert.equal(await b.textContent().then(s=>s.trim()),'');
    }
    await buttons[1].tap();
    assert.equal(await buttons[1].getAttribute('aria-pressed'),'true');
    assert.equal(await buttons[0].getAttribute('aria-pressed'),'false');
    assert.notEqual(await buttons[1].locator('.toolbar-face').evaluate(e=>getComputedStyle(e,'::after').content),'none');
    await page.keyboard.press('Tab');
    assert.equal(await buttons[2].evaluate(el=>document.activeElement===el&&el.matches(':focus-visible')),true);
    await page.keyboard.press('Enter');
    assert.equal(await buttons[2].getAttribute('aria-pressed'),'true');
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
    console.log(width+' px · 4 equal faces, 4 distinct tap targets, selected flag remains accessible.');
    await context.close();
  }
} finally {await browser.close();}
