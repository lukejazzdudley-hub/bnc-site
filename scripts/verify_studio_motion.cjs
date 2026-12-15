// Real-renderer acceptance: visible changes, stopped off-screen work, and complete fallbacks.
const {chromium}=require(process.env.BNC_PLAYWRIGHT_PATH||'playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const base=process.env.BNC_PREVIEW_URL||'http://127.0.0.1:8000';
(async()=>{
 const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
 const report={motion:[],fallbacks:[]};
 try{
  const context=await browser.newContext({viewport:{width:1440,height:1000},recordVideo:{dir:'.gstack/redesign-previews',size:{width:1440,height:1000}}});
  await context.addInitScript(()=>{window.__motionDraws=0;const original=WebGLRenderingContext.prototype.drawArrays;WebGLRenderingContext.prototype.drawArrays=function(...args){window.__motionDraws++;return original.apply(this,args);};});
  const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'/');await page.locator('.home-showcase').scrollIntoViewIfNeeded();assert.equal(await page.locator('canvas:visible').count(),0);await page.locator('[data-project=volt]').click();const preview=page.locator('.home-showcase-image');
  await preview.locator('img').evaluate(img=>img.decode());
  const still=await preview.screenshot();
  await preview.hover();await page.waitForTimeout(400);
  assert.deepEqual(await preview.screenshot(),still);
  assert.equal(await preview.locator('canvas').count(),0);
  assert.match(await page.locator('[data-project-link]').getAttribute('href'),/volt-and-co/);report.motion.push('home: static first paint; hover keeps preview unchanged; project link follows selection');
  for(const [slug,selector]of [['harbour-and-vine','[data-menu-items]'],['volt-and-co','.electric-light-scene'],['still-room','.visit-picker']]){
   await page.goto(`${base}/work-with-us/concepts/${slug}/`);const art=page.locator('.pour img,.conduit img,.exposure img');
   await art.evaluate(e=>e.decode());
   await page.waitForTimeout(1750);
   const box=await art.boundingBox();
   assert.ok(box.x>=-1 && box.y>=0 && box.x+box.width<=1441 && box.y+box.height<=1001,slug+' opening art must fit');
   const initial=await art.evaluate(e=>e.style.transform);
   await page.evaluate(()=>scrollTo({top:370,behavior:'instant'}));
   await page.waitForFunction(t=>document.querySelector('.pour img,.conduit img,.exposure img').style.transform!==t,initial);
   await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
   await page.waitForFunction(t=>document.querySelector('.pour img,.conduit img,.exposure img').style.transform===t,initial);
   report.motion.push(slug+': reversible scroll composition');
   const host=page.locator(selector);await host.scrollIntoViewIfNeeded();if(slug==='volt-and-co')await page.locator('[data-luminaire][data-motion-state=ready]').waitFor();await page.waitForTimeout(300);
   const before=await host.screenshot();
   if(slug==='harbour-and-vine')await page.locator('[data-menu=wine]').click();
   if(slug==='volt-and-co'){await page.locator('#light-level').fill('0');await page.locator('#light-level').dispatchEvent('input');}
   if(slug==='still-room')await page.locator('[data-day="2"]').click();
   await page.waitForTimeout(1600);const after=await host.screenshot();assert.notDeepEqual(before,after,`${slug} needs a visible rendered change`);
   await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));await page.waitForTimeout(200);const stopped=await page.locator('body').evaluate(()=>document.querySelector('[data-luminaire]')?.dataset.renderCount||window.__motionDraws);await page.waitForTimeout(300);assert.equal(await page.locator('body').evaluate(()=>document.querySelector('[data-luminaire]')?.dataset.renderCount||window.__motionDraws),stopped,`${slug} renders offscreen`);
   report.motion.push(`${slug}: rendered pixels change; offscreen drawing stops`);
  }
  await page.goto(base+'/work-with-us/');const study=page.locator('.design-comparison');await study.scrollIntoViewIfNeeded();await study.locator('img').evaluateAll(es=>Promise.all(es.map(e=>e.decode())));for(const value of ['0','100']){await page.locator('#design-reveal').fill(value);await page.locator('#design-reveal').dispatchEvent('input');await study.screenshot({path:`.gstack/redesign-previews/comparison-${value}.png`});}
  assert.deepEqual(errors,[]);report.pageErrors=errors;await context.close();
  for(const fallback of ['reduced','no-webgl','save-data']){
   const ctx=await browser.newContext({reducedMotion:fallback==='reduced'?'reduce':'no-preference'});
   if(fallback==='no-webgl')await ctx.addInitScript(()=>{const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){return type.includes('webgl')?null:original.call(this,type,...args);};});
   if(fallback==='save-data')await ctx.addInitScript(()=>Object.defineProperty(navigator,'connection',{value:{saveData:true}}));
   const p=await ctx.newPage();for(const slug of ['harbour-and-vine','volt-and-co','still-room']){await p.goto(`${base}/work-with-us/concepts/${slug}/`);assert.equal(await p.locator('canvas:visible').count(),0);const image=p.locator('.pour>img,.electric-light-scene>img,.exposure>img');await image.evaluate(e=>e.decode());assert.ok(await image.isVisible());if(slug==='volt-and-co'){
     await p.locator('#assembly-level').fill('0');
     await p.locator('#assembly-level').dispatchEvent('input');
     assert.ok(await p.locator('.ring-section').isVisible());
    }
    await p.locator('[data-open-demo]').first().click();assert.ok(await p.getByRole('dialog').isVisible());}
   report.fallbacks.push(`${fallback}: three complete poster layouts and working dialogs`);await ctx.close();
  }
  fs.writeFileSync('docs/services/MOTION-RESULTS.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
