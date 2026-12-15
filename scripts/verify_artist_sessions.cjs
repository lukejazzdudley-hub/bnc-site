// Exercise only a loopback preview. Route all external requests to a local abort.
const assert = require('node:assert/strict');
const { chromium } = require(process.env.BNC_PLAYWRIGHT_PATH || 'playwright');
const base = new URL(process.env.BNC_PREVIEW_URL || 'http://localhost:8000');
assert(['127.0.0.1','localhost'].includes(base.hostname));

async function verify() {
  const {languagePacks} = await import('../content/language-packs.mjs');
  const {regions} = await import('../content/regions.mjs');
  const browser = await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
  const errors = [], attempts = [];
  try {
    const context = await browser.newContext({baseURL:base.href,reducedMotion:'reduce', serviceWorkers:'block'});
    await context.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.origin===base.origin) return route.continue();
      if (url.pathname.endsWith('/cadence-letters')) attempts.push(url.pathname);
      return route.abort();
    });
    const page = await context.newPage();
    page.on('pageerror', error => errors.push(String(error)));
    page.setDefaultTimeout(10000);
    const widths = [320,375,390,430,768,1024,1440];
    const pages = [
      '', 'resources/', 'resources/best-songwriting-app-ios-android/', 'song-structure/',
      'resources/assonance-vs-consonance/', 'es/diccionario-rimas/', 'fr/dictionnaire-rimes/',
      'resources/choosing-a-songwriting-app/','resources/best-songwriting-apps-for-iphone/',
      'resources/best-songwriting-apps-for-android/','resources/multi-word-rhymes/',
      ...languagePacks.flatMap(p => [p.route+'/', 'languages/'+p.slug+'/']),
      ...regions.map(r => 'regions/'+r.code+'/')
    ];
    for (const path of pages) {
      const r = await page.goto('/cadence/'+path, {waitUntil:'domcontentloaded'});
      assert.equal(r.status(),200,path);
      await page.waitForLoadState('load');
      for (const width of widths) {
        await page.setViewportSize({width,height:810});
        const extra = await page.evaluate(async () => {
          // Flush the new breakpoint before waiting for any newly needed fonts.
          document.documentElement.getBoundingClientRect();
          await document.fonts.ready;
          await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
          return document.documentElement.scrollWidth-innerWidth;
        });
        if(extra>1) {
          errors.push(path+' at '+width+' overflows by '+extra);
          console.log(path,width,await page.evaluate(()=>[...document.querySelectorAll('body *')].filter(el=>el.getBoundingClientRect().right>innerWidth+1&&!el.closest('.table-scroll')).map(el=>el.tagName+'.'+el.className).slice(0,10)));
        }
      }
    }
    console.log(pages.length+' pages × '+widths.length+' viewport widths',errors);
    for (const width of widths) {
      await page.setViewportSize({width,height:width<=375?667:850});
      await page.goto('/cadence/#session-capture');
      for(const id of ['rhyme','arrange','finish','capture']) {
        const target='#session-'+id;
        const cue=page.locator('.cue-strip a[href="'+target+'"]');
        await cue.click();
        await page.waitForFunction(hash => document.querySelector('.cue-strip [aria-current]')?.hash===hash, target);
        await page.waitForFunction(hash => {
          const top = document.querySelector(hash).getBoundingClientRect().top;
          const expected = innerWidth <= 960 ? document.querySelector('.cadence-live-device').getBoundingClientRect().bottom : 70;
          return Math.abs(top - expected) < 2;
        },target);
        const bounds = await page.evaluate(hash => {
          const viewer=document.querySelector('.cadence-live-device');
          const title=document.querySelector(hash+' h2').getBoundingClientRect();
          const bottom=innerWidth<=960 ? viewer.getBoundingClientRect().bottom : 68;
          return {spare:title.top-bottom,visible:title.bottom<=innerHeight};
        },target);
        assert(bounds.spare>=-1 && bounds.visible, width+target+JSON.stringify(bounds));
      }
    }
    console.log('All chapter cues and reverse navigation passed.');
    await page.setViewportSize({width:375,height:805});
    for(const locale of ['ar','ja','es']) {
      await page.goto('/cadence/'+locale+'/#writing-session');
      await page.locator('.lesson-beat button').click();
      await page.waitForFunction(()=>document.querySelector('.lesson-beat audio').readyState>0);
      const duration=await page.locator('.lesson-beat audio').evaluate(el=>el.duration);
      assert(Math.abs(duration-64/3)<0.001);
      assert.match(await page.locator('.lesson-beat a').getAttribute('href'),/^blob:/);
    }
    await page.goto('/cadence/resources/#free-studio');
    await page.locator('#tempo').fill('120');
    await page.locator('#tempo').press('Enter');
    await page.getByRole('button',{name:'Jump to bar 5, answer'}).click();
    const audio=page.locator('#practice-player');
    assert.equal(await audio.evaluate(el=>el.duration),16);
    assert.equal(await audio.evaluate(el=>el.currentTime),8);
    await audio.evaluate(el=>el.play());
    await page.waitForFunction(()=>document.querySelector('audio').currentTime>8.1);
    await audio.evaluate(el=>el.pause());
    const download=page.waitForEvent('download');
    await page.locator('#practice-download').click();
    const wav=await download;
    assert.equal(wav.suggestedFilename(),'cadence-8-bars-120bpm.wav');
    assert.equal(require('node:fs').statSync(await wav.path()).size,44+22050*16*2);
    await page.locator('#artist-email').fill('artist@example.org');
    await page.locator('#letters-form button').click();
    assert.equal(await page.locator('#letters-status').textContent(),'');
    await page.locator('#letters-form input[type=checkbox]').check();
    await page.locator('#letters-form button').click();
    assert.match(await page.locator('#letters-status').textContent(),/No email was sent/);
    assert.deepEqual(attempts, []);
    for (const [path,word] of [['es/diccionario-rimas','ciudad'],['fr/dictionnaire-rimes','gare']]) {
      await page.goto('/cadence/'+path+'/#sound-pairs');
      for (const mode of ['perfect','assonance']) {
        await page.locator('[data-sound-actions] [data-romance-mode="'+mode+'"]').click();
        await page.waitForSelector('#romance-results li');
        assert.equal(await page.locator('#romance-form [name="word"]').inputValue(),word);
        assert.equal(await page.locator('#romance-form [name="mode"]').inputValue(),mode);
      }
    }
    assert.deepEqual(errors, []);
    console.log('Local WAV playback, timing, download, consent, preview isolation and both bilingual tool modes passed.');
  } finally {await browser.close();}
}
verify().catch(error=>{console.error(error);process.exitCode=1;});
