import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const url=process.argv[2]||'http://127.0.0.1:8765/toca-y-aprende/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox']});
try {
 for(const [width,mode] of [[320,'native'],[390,'clipboard'],[320,'manual']]){
  const context=await browser.newContext({viewport:{width,height:640},hasTouch:true,isMobile:true});
  await context.addInitScript(mode=>{
    window.shares=[];window.copies=[];window.shareMode=mode;
    Object.defineProperty(navigator,'share',{configurable:true,value:mode!=='native'?undefined:async data=>{
      window.shares.push(data);
      if(window.shareMode==='abort')throw new DOMException('Cancelado','AbortError');
      if(window.shareMode==='error')throw new Error('No disponible');
    }});
    Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async text=>{
      if(mode==='manual')throw new Error('Sin permiso');
      window.copies.push(text);
    }}});
  },mode);
  const page=await context.newPage();
  const entry=new URL('index.html?draft=private#progress',url);
  await page.goto(entry.href);
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  await context.setOffline(true);
  await page.reload();
  const share=page.getByRole('button',{name:'Compartir app'});
  assert.equal(await share.isVisible(),true);
  assert.equal(await share.locator('svg').count(),1);
  assert.equal((await share.textContent()).trim(),'');
  const flagRow=await page.locator('#language').boundingBox();
  const cover=await page.locator('.cover').boundingBox();
  const shareBox=await share.boundingBox();
  assert.ok(flagRow.y+flagRow.height<=cover.y);
  assert.ok(shareBox.y+shareBox.height<=cover.y);
  assert.ok(shareBox.x>=flagRow.x+flagRow.width);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
  const box=await share.boundingBox();
  assert.ok(box&&box.width>=72&&box.height>=72&&box.y+box.height<=640);
  assert.equal(await page.locator('.adult').getAttribute('open'),null);
  await share.tap();
  if(mode==='native'){
    await page.waitForFunction(()=>window.shares.length===1);
    assert.deepEqual(await page.evaluate(()=>window.shares),[{title:'Toca y aprende',url}]);
    await page.evaluate(()=>window.shareMode='abort');
    await share.tap();
    assert.deepEqual(await page.evaluate(()=>window.copies),[]);
    assert.equal(await page.locator('#share-link').isVisible(),false);
    await page.evaluate(()=>window.shareMode='error');
    await share.tap();
    await page.getByText('Enlace copiado.',{exact:true}).waitFor();
    assert.deepEqual(await page.evaluate(()=>window.copies),[url]);
  }else if(mode==='clipboard'){
    await page.getByText('Enlace copiado.',{exact:true}).waitFor();
    assert.deepEqual(await page.evaluate(()=>window.copies),[url]);
  }else{
    const field=page.getByRole('textbox',{name:'Enlace de la app'});
    await field.waitFor();
    assert.equal(await field.inputValue(),url);
    assert.equal(await field.evaluate(e=>document.activeElement===e),true);
  }
  await context.close();
  console.log(width+' px · '+mode+' offline: solo enlace de Inicio, sin consulta ni fragmento.');
 }
}finally{await browser.close();}
