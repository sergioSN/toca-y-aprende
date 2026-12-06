import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const url=process.argv[2]||'http://127.0.0.1:8765/toca-y-aprende/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox']});
try {
  for(const width of [320,390]) {
    const context=await browser.newContext({viewport:{width,height:640},hasTouch:true,isMobile:true});
    const page=await context.newPage();
    const errors=[], external=[];
    page.on('pageerror', e=>errors.push(e.message));
    page.on('request',req=>{if(new URL(req.url()).origin!==new URL(url).origin)external.push(req.url());});
    await page.addInitScript(()=>{
      window.clips=[];window.endedClips=[];
      const Native=window.Audio;
      window.Audio=function(...args){
        const audio=new Native(...args);
        audio.addEventListener('playing',()=>window.clips.push(audio.currentSrc));
        audio.addEventListener('ended',()=>window.endedClips.push(audio.currentSrc));
        return audio;
      };
    });
    await page.goto(url);
    await page.waitForFunction(()=>navigator.serviceWorker.controller);
    const home=page.getByRole('heading',{name:'Toca y aprende.'});
    await home.waitFor();
    assert.equal(await page.locator('#doors .door').count(),3);
    const fit=async selector=>{
      for(const b of await page.locator(selector).all()){
        const box=await b.boundingBox();
        assert.ok(box.width>=72&&box.height>=72,JSON.stringify(box));
        assert.ok(box.x>=0&&box.x+box.width<=width,JSON.stringify(box));
        assert.ok(box.y>=0&&box.y+box.height<=640,JSON.stringify(box));
      }
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
    };
    await fit('#doors .door');
    for (const selector of ['#title','.door span','#install','summary']) {
      assert.equal(await page.locator(selector).first().evaluate(el=>getComputedStyle(el).textTransform),'uppercase','etiquetas visibles en mayúsculas: '+selector);
    }
    await page.getByRole('button',{name:'Instalar app'}).tap();
    assert.equal(await page.locator('#install-guide p').first().evaluate(el=>getComputedStyle(el).textTransform),'uppercase');
    await page.getByRole('button',{name:'Instalar app'}).tap();
    await page.getByText('Para familias').click();
    await page.getByText('Lista sin conexión.',{exact:true}).waitFor();
    await page.getByText('Para familias').click();
    const play=async (mode)=>{
      const before=await page.evaluate(()=>window.clips.length);
      await page.locator('#legacy-doors').getByRole('button',{name:mode,exact:true}).tap();
      await page.waitForFunction(n=>window.clips.length>n,before);
      const played=await page.evaluate(()=>window.clips.at(-1));
      const ended=await page.evaluate(()=>window.endedClips.length);
      await page.getByRole('button',{name:'Repetir consigna'}).tap();
      assert.equal(await page.evaluate(()=>window.clips.length),before+1);
      await page.waitForFunction(n=>window.endedClips.length>n,ended);
      await page.getByRole('button',{name:'Repetir consigna'}).tap();
      await page.waitForFunction(n=>window.clips.length>n,before+1);
      assert.equal(await page.evaluate(()=>window.clips.at(-1)),played);
      await fit('.choice,.tool:visible');
    };
    const correctLabel=async ()=>{
      const text=await page.locator('#prompt').textContent();
      return text.replace(/^(Toca el |Toca la |Busca )/,'');
    };
    await context.setOffline(true);
    await page.reload();
    await home.waitFor();
    await page.getByText('Para familias',{exact:true}).click();
    await page.getByText('Más juegos',{exact:true}).click();
    for(const mode of ['Formas','Contar manzanas','Vocales']){
      await play(mode);
      assert.equal(await page.locator('#prompt').evaluate(el=>getComputedStyle(el).textTransform),'uppercase');
      if(mode==='Vocales'){
        assert.equal(await page.locator('#model .vowel-mark').count(),1);
        assert.equal(await page.locator('.choice .vowel-mark').count(),2);
        assert.equal(await page.locator('.choice .vowel-mark').first().getAttribute('aria-hidden'),'true');
      }
      for(let i=0;i<5;i++){
        const key=await correctLabel();
        if(i===4){
          const parts=await page.locator('.choice').all();
          for(const b of parts){
            if((await b.getAttribute('aria-label'))!==key){
              await b.tap(); break;
            }
          }
          assert.equal(await correctLabel(),key);
          await page.getByText('Prueba otra vez',{exact:true}).waitFor();
        }
        await page.getByRole('button',{name:key,exact:true}).tap();
        await page.getByText('¡Muy bien!',{exact:true}).waitFor();
        await fit('.next:visible');
        await page.getByRole('button',{name:'Siguiente reto'}).tap();
      }
      await page.getByRole('heading',{name:'¡Lo hiciste!'}).waitFor();
      await page.getByRole('button',{name:'Volver a Inicio'}).tap();
      await home.waitFor();
      assert.equal(await page.evaluate(()=>document.activeElement?.textContent),mode);
    }
    await page.locator('#legacy-doors').getByRole('button',{name:'Formas'}).press('Enter');
    await page.keyboard.press('Escape');
    await home.waitFor();
    const assets=await page.evaluate(async()=>{
      const keys=await caches.keys(), cache=await caches.open(keys.find(k=>k.startsWith('toca-y-aprende:')));
      const manifest=await (await fetch('./manifest.webmanifest')).json();
      const range=await fetch('./audio/circle.mp3',{headers:{Range:'bytes=0-31'}});
      const icons=await Promise.all([...manifest.icons.map(icon=>icon.src),document.querySelector('link[rel=apple-touch-icon]').getAttribute('href')].map(async src=>{
        const blob=await (await fetch(src)).blob();
        const bmp=await createImageBitmap(blob);
        return [src,bmp.width,bmp.height];
      }));
      return {manifest,icons,scope:(await navigator.serviceWorker.ready).scope,count:(await cache.keys()).length,range:range.status,size:(await range.arrayBuffer()).byteLength};
    });
    assert.equal(assets.count,166);
    assert.deepEqual(assets.icons,[['./icons/tito-192.png',192,192],['./icons/tito-512.png',512,512],['./icons/tito-apple.png',180,180]]);
    assert.equal(assets.manifest.start_url,'./');
    assert.equal(assets.scope,url);
    assert.deepEqual([assets.range,assets.size],[206,32]);
    assert.deepEqual(errors,[]);
    assert.deepEqual(external,[]);
    console.log(width+' px · 3 rondas offline, voz y repetición, dimensiones, foco, manifiesto y caché OK.');
    await context.close();
  }
} finally {await browser.close();}
