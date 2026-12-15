// Verify a local draft, including a deliberately stalled handset download.
const assert = require('node:assert/strict');
const { chromium } = require(process.env.BNC_PLAYWRIGHT_PATH || 'playwright');
const baseURL = process.env.BNC_PREVIEW_URL || 'http://localhost:8000';
assert(['localhost', '127.0.0.1'].includes(new URL(baseURL).hostname));

async function verify() {
  const browser = await chromium.launch({ channel:'chrome', args:['--enable-unsafe-swiftshader'] });
  const errors = [];
  try {
    for (const width of [1360, 390]) {
      const page = await browser.newPage({baseURL, viewport:{width,height:844}});
      page.setDefaultTimeout(15000);
      page.on('pageerror', error => errors.push(error.message));
      await page.route('https://**/*', route => {
        errors.push('Unexpected third-party request: '+route.request().url());
        return route.abort();
      });
      let resume;
      const gate = new Promise(resolve => {resume = resolve;});
      await page.route('**/cadence-phone-workflow.glb', async route => {
        await gate;
        await route.continue();
      });
      await page.goto('/cadence/#session-rhyme', {waitUntil:'domcontentloaded'});
      await page.waitForSelector('[data-initialising]', {state:'attached'});
      const model = page.locator('[data-live-phone]');
      await page.waitForTimeout(350);
      assert.equal(await model.evaluate(el => getComputedStyle(el).opacity),'0');
      assert.equal(await page.locator('.cadence-live-device img, .film-detail video').count(),0);
      resume();
      const active = async name => page.waitForFunction(clip => {
        const video = document.querySelector('.film-detail video');
        return document.querySelector('[data-film-state=ready]') &&
          document.querySelector('[data-live-phone]').dataset.screenFrame?.endsWith('/'+clip+'.mp4')
          && video?.currentTime>0 && !video.paused && video.muted;
      },name);
      await active('rhyme-families');
      assert.equal(await model.evaluate(el=>getComputedStyle(el).opacity),'1');
      await page.locator('[data-play]').click();
      const video = page.locator('.film-detail video');
      assert(await video.evaluate(el=>el.paused));
      for (const time of ['8.7','5.2','2.6','0.5']) {
        const cut = page.locator('[data-cut="'+time+'"]');
        await cut.click();
        await page.waitForFunction(t => document.querySelector('[data-cut][aria-pressed=true]')?.dataset.cut===t, time);
        assert(await video.evaluate((el,t)=>el.paused && Math.abs(el.currentTime - Number(t))<.1, time));
      }
      await page.locator('[data-play]').click();
      await active('rhyme-families');
      await page.locator('[data-expand]').click();
      await page.waitForFunction(()=>document.querySelector('dialog[open] video')?.currentTime>0);
      assert(await video.evaluate(el=>el.paused));
      await page.keyboard.press('Escape');
      await active('rhyme-families');
      for (const [id, clip] of [['arrange','arrange-to-daw'],['finish','dry-wet'],['capture','transcribe'],['rhyme','rhyme-families']]) {
        await page.locator('.cue-strip a[href="#session-'+id+'"]').click();
        await active(clip);
        assert.equal(await video.count(),1);
      }
      await page.locator('[data-export-start]').click();
      await page.waitForFunction(()=>document.querySelector('.listen-feature video').currentTime>66);
      await page.waitForFunction(()=>document.querySelector('.film-detail video').paused);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0);
      console.log(width, 'slow load, clips, rhyme cues, pause, dialog, chapter changes and export passed');
      await page.close();
    }
    for (const mode of ['reduce','saveData','failure']) {
      const page = await browser.newPage({baseURL, reducedMotion:mode==='reduce'?'reduce':'no-preference'});
      const assets = [];
      page.on('pageerror', error=>errors.push(error.message));
      page.on('request', request=>{
        if (/\.glb$|\.mp4$|model-viewer\.min\.js$/.test(request.url())) assets.push(request.url());
      });
      if(mode==='saveData') await page.addInitScript(()=>Object.defineProperty(navigator,'connection',{value:{saveData:true}}));
      if(mode==='failure') await page.route('**/model-viewer.min.js', route=>route.abort());
      await page.goto('/cadence/#session-rhyme');
      await page.waitForSelector('[data-film-state=still] img');
      if (mode!=='failure') assert.deepEqual(assets,[]);
      await page.locator('[data-expand]').click();
      await page.waitForFunction(()=>document.querySelector('dialog[open] video')?.currentTime>0);
      await page.keyboard.press('Escape');
      assert(await page.locator('[data-expand]').evaluate(el=>el===document.activeElement));
      await page.close();
      console.log(mode,'fallback and explicit playback passed');
    }
    assert.deepEqual(errors,[]);
  } finally {await browser.close();}
}
verify().catch(error=>{console.error(error);process.exitCode=1;});
