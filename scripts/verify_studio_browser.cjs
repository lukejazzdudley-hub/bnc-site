// Optional browser acceptance. Uses Playwright from the operator's existing runtime.
// BNC_PLAYWRIGHT_PATH may point to an absolute installed Playwright package.
const {chromium}=require(process.env.BNC_PLAYWRIGHT_PATH||'playwright');
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const base=process.env.BNC_PREVIEW_URL||'http://127.0.0.1:8000';
const endpoint='https://goupfxfloriqtucppmbx.supabase.co/functions/v1/studio-enquiry';
(async()=>{
 const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
 const report={responsive:[],forms:[],concepts:[],reduced:[],screenshots:[]};
 try{
 const context=await browser.newContext({viewport:{width:1440,height:1000}}),page=await context.newPage();
 const routes=[['home','/'],['services','/work-with-us/'],['contact','/contact/'],['bristol','/work-with-us/bristol/'],['london','/work-with-us/london/'],['harbour','/work-with-us/concepts/harbour-and-vine/'],['volt','/work-with-us/concepts/volt-and-co/'],['still-room','/work-with-us/concepts/still-room/']];
 for(const [name,route]of routes){
  for(const width of [320,375,390,430,...(['volt','harbour','still-room'].includes(name)?[600,714,790]:[]),768,1024,1440]){
   await page.setViewportSize({width,height:width<700?844:1000});await page.goto(base+route);await page.evaluate(()=>document.fonts.ready);
   const dimensions=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth}));assert.ok(dimensions.scroll<=dimensions.width,`${name} overflow at ${width}`);report.responsive.push({name,width,...dimensions});
   if(name==='harbour'){
    const art=page.locator('.wine-sequence-art');
    assert.ok((await art.locator('img').boundingBox()).width>=(await art.boundingBox()).width-1);
   }
   if(name==='still-room'){
    const arrows=await page.locator('[data-treatment]').evaluateAll(rows=>rows.map(row=>row.getBoundingClientRect().right-row.lastElementChild.getBoundingClientRect().right));
    assert.ok(arrows.every(gap=>gap>=-1&&gap<45));
   }
   if(name==='volt'){
    const consoleBox=await page.locator('.volt-live-panel').boundingBox();
    assert.ok(consoleBox.y+consoleBox.height<=(await page.locator('.electric-services').boundingBox()).y);
    const process=page.locator('#electrical-approach');
    assert.equal(await process.locator('svg').count(),0);
    const boxes=await process.locator('li').evaluateAll(rows=>rows.map(r=>r.getBoundingClientRect()));
    assert.equal(boxes.length,3);
    assert.ok(boxes.every((r,i)=>r.left>=0 && r.right<=width && (!i||r.top>=boxes[i-1].bottom)));
   }
   if(width===390||width===1440){
    await page.evaluate(()=>Promise.all([...document.images].map(image=>{image.loading='eager';return image.decode().catch(()=>{});})));
    await page.evaluate(()=>Promise.all(document.getAnimations().filter(a=>a.effect?.getTiming().iterations!==Infinity).map(a=>a.finished.catch(()=>{}))));
    await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
    const file=`docs/services/screenshots/${name}-${width}.webp`;await page.screenshot({path:file,fullPage:true,type:'webp',quality:78});report.screenshots.push(file);
   }
  }
 }
 await page.setViewportSize({width:390,height:844});await page.goto(base+'/');await page.locator('.nav-toggle').click();assert.equal(await page.locator('.nav-toggle').getAttribute('aria-expanded'),'true');await page.keyboard.press('Escape');assert.equal(await page.locator('.nav-toggle').getAttribute('aria-expanded'),'false');assert.ok(await page.locator('.nav-toggle').evaluate(el=>el===document.activeElement));await page.setViewportSize({width:1440,height:1000});
 const wire=async ctx=>ctx.route(endpoint,route=>route.fulfill(route.request().headers()['accept']?.includes('application/json')?{status:200,contentType:'application/json',body:JSON.stringify({ok:true})}:{status:303,headers:{location:base+'/contact/thanks/'},body:''}));
 await wire(context);
 const fill=async p=>{await p.locator('#name').fill('Preview Test');await p.locator('#email').fill('preview@example.test');await p.locator('#business').fill('Fictional Preview Business');await p.locator('label.need-chip').first().click();await p.locator('#message').fill('A local test with no email delivery.');};
 await page.goto(base+'/contact/');await page.getByRole('button',{name:'Send enquiry'}).click();assert.ok(await page.locator('[aria-invalid=true]').count()>0);await fill(page);
 await page.locator('[name=started_at]').evaluate(el=>{el.value=String(Date.now()-5000);});await page.getByRole('button',{name:'Send enquiry'}).click();await page.locator('.form-status[data-state=success]').waitFor();assert.equal(await page.locator('#message').inputValue(),'');report.forms.push('enhanced validation, fake-transport acceptance and reset passed');
 await context.unroute(endpoint);await context.route(endpoint,route=>route.fulfill({status:503,contentType:'application/json',headers:{'Access-Control-Allow-Origin':base},body:JSON.stringify({ok:false,code:'delivery_unavailable'})}));
 await page.goto(base+'/contact/');await fill(page);await page.getByRole('button',{name:'Send enquiry'}).click();await page.locator('.form-status[data-state=error]').waitFor();assert.ok((await page.locator('#message').inputValue()).includes('local test'));report.forms.push('enhanced failure preserves entries');
 await page.goto(base+'/work-with-us/');
 for(const path of ['/','/work-with-us/']){
  await page.goto(base+path);
  assert.equal(await page.locator('main video,main [href*="cadence"],main [src*="cadence"]').count(),0);
  const blade=page.locator('.vanes polygon').first(),points=await blade.getAttribute('points');
  await page.locator('.vanes').hover({position:{x:70,y:100}});
  await page.waitForFunction(initial=>document.querySelector('.vanes polygon').getAttribute('points')!==initial,points);
 }
 await page.goto(base+'/work-with-us/concepts/harbour-and-vine/');
 await page.locator('[data-open-demo]').first().click();
 const checkDialog=async (ink,paper,action)=>{
  const colours=await page.locator('dialog').evaluate(d=>[getComputedStyle(d).color,getComputedStyle(d).backgroundColor,getComputedStyle(d.querySelector('select')).color,getComputedStyle(d.querySelector('[data-next],[data-quote]')).backgroundColor]);
  assert.deepEqual(colours,[ink,paper,ink,action]);
 };
 await checkDialog('rgb(104, 17, 35)','rgb(247, 240, 222)','rgb(104, 17, 35)');
 await page.selectOption('#party','6 people');
 await page.locator('[data-next]').first().click();
 assert.deepEqual(await page.locator('#dining-time option').allTextContents(),['18:00','20:30']);
 await page.selectOption('#dining-date','Sunday');
 assert.deepEqual(await page.locator('#dining-time option').allTextContents(),['17:00','18:30']);
 await page.goto(base+'/work-with-us/concepts/still-room/');
 await page.locator('[data-treatment="Follow-up"]').click();
 await page.locator('[data-next]').first().click();
 await checkDialog('rgb(24, 44, 64)','rgb(216, 230, 237)','rgb(24, 44, 64)');
 assert.equal(await page.locator('.stride svg use').count(),5);
 await page.selectOption('#practitioner',{index:1});
 await page.locator('[data-next]').last().click();
 assert.match(await page.locator('[data-summary]').innerText(),/Sam.*£55/);
 assert.equal(await page.locator('#slot').inputValue(),'Monday, 15:00');
 report.concepts.push('Studio artwork responds without product demos, sittings reflect group and day, clinic times and fees follow selections');
 const nativeContext=await browser.newContext({javaScriptEnabled:false});await wire(nativeContext);const native=await nativeContext.newPage();await native.goto(base+'/contact/');await fill(native);await native.getByRole('button',{name:'Send enquiry'}).click();await native.waitForURL('**/contact/thanks/');assert.match(await native.locator('h1').innerText(),/one working day/);report.forms.push('native no-JS POST and fixed success redirect passed');await nativeContext.close();
 for(const [slug,label]of [['harbour-and-vine','Reserve a table'],['still-room','Find an appointment']]){
  await page.goto(`${base}/work-with-us/concepts/${slug}/`);await page.getByRole('button',{name:label,exact:false}).click();const dialog=page.getByRole('dialog');
  await dialog.locator('[data-next]').first().click();await dialog.locator('.demo-step:not([hidden]) [data-next]').click();await dialog.locator('[data-confirm]').click();assert.match(await dialog.locator('.demo-confirmation').innerText(),/This is a demo/);
  assert.equal(await dialog.locator('h2').innerText(),slug==='still-room'?'Your visit plan':'Your table plan');
  await dialog.locator('[data-reset]').click();
  assert.ok(await dialog.locator('.demo-step').first().isVisible());
  await page.keyboard.press('Escape');assert.equal(await dialog.isVisible(),false);assert.equal(await page.getByRole('button',{name:label,exact:false}).evaluate(el=>el===document.activeElement),true);report.concepts.push(`${slug}: complete flow, Escape, focus return`);
 }
 await page.goto(base+'/work-with-us/concepts/volt-and-co/');
 await page.locator('[data-power-toggle]').click();assert.equal(await page.locator('#light-level').inputValue(),'0');assert.equal(await page.locator('[data-power-toggle]').getAttribute('aria-pressed'),'false');await page.locator('[data-power-toggle]').click();assert.equal(await page.locator('#light-level').inputValue(),'80');await page.locator('#light-level').fill('20');await page.locator('#light-level').dispatchEvent('input');assert.equal(await page.locator('output[for=light-level]').innerText(),'20%');
 await page.locator('#assembly-level').fill('0');await page.locator('#assembly-level').dispatchEvent('input');assert.equal(await page.locator('[data-luminaire]').getAttribute('data-assembly'),'0');await page.locator('#assembly-level').fill('100');await page.locator('#assembly-level').dispatchEvent('input');assert.equal(await page.locator('[data-luminaire]').getAttribute('data-assembly'),'100');await page.locator('[data-electrical-service=rewire]').click();assert.equal(await page.locator('[data-electrical-service=rewire]').getAttribute('aria-pressed'),'true');await page.getByRole('button',{name:'Get a quote',exact:false}).click();assert.equal(await page.locator('#job').inputValue(),'rewire');await page.getByRole('button',{name:'See demo estimate',exact:false}).click();assert.match(await page.locator('.quote-result').innerText(),/£3,000–4,500/);await page.check('.extras [value="lighting"]');await page.click('[data-quote]');
 assert.equal(await page.locator('.plans').getAttribute('data-selected'),'rewire');
 await checkDialog('rgb(245, 242, 234)','rgb(16, 16, 17)','rgb(255, 98, 27)');
 assert.match(await page.locator('.quote-result').innerText(),/£3,180–4,800/);
 report.concepts.push('volt: accessible lighting and assembly controls, service selection and matching example estimate');
 await page.keyboard.press('Escape');await page.goto(base+'/work-with-us/concepts/still-room/');await page.selectOption('#visit-kind','Follow-up');
 await page.click('[data-day="3"]');await page.click('[data-review-visit]');
 assert.equal(await page.inputValue('#slot'),'Thursday, 11:30');
 assert.match(await page.locator('[data-summary]').innerText(),/Follow-up.*Sam.*£55/);
 await page.keyboard.press('Escape');
 await page.locator('[data-treatment="Movement assessment"]').click();assert.equal(await page.locator('#treatment').inputValue(),'Movement assessment');await page.keyboard.press('Escape');assert.equal(await page.locator('[data-treatment="Movement assessment"]').evaluate(el=>el===document.activeElement),true);report.concepts.push('still-room: visit and day selection, appointment preset and focus return');
 await page.goto(base+'/work-with-us/concepts/harbour-and-vine/');await page.getByRole('button',{name:'Add Crab on toast'}).click();
 await page.locator('[data-menu=wine]').click();
 await page.getByRole('button',{name:'Add Albariño'}).click();
 assert.match(await page.locator('[data-bill]').innerText(),/£22/);
 assert.equal(await page.locator('.place-setting').getAttribute('data-selected'),'wine');
 await page.click('.wine-menu-reserve');await page.click('[data-next]:visible');await page.click('[data-next]:visible');
 assert.match(await page.locator('[data-summary]').innerText(),/Crab on toast.*Albariño.*£22/);await page.keyboard.press('Escape');
 await page.click('[data-clear]');assert.match(await page.locator('[data-bill]').innerText(),/£0/);
 assert.match(await page.locator('[data-menu-items]').innerText(),/Albariño/);await page.locator('.wine-sequence').scrollIntoViewIfNeeded();assert.ok(await page.locator('.wine-sequence-art').evaluate(el=>el.getBoundingClientRect().height>100&&el.innerText.includes('Settle in.')));assert.ok(await page.locator('.wine-sequence').evaluate(el=>el.getBoundingClientRect().height<innerHeight*1.4));report.concepts.push('wine: complete menu states and compact populated material chapter');
 await page.goto(base+'/work-with-us/');await page.locator('.design-comparison').scrollIntoViewIfNeeded();await page.locator('.design-comparison img').evaluateAll(es=>Promise.all(es.map(e=>e.decode())));for(const value of ['0','100']){await page.locator('#design-reveal').fill(value);await page.locator('#design-reveal').dispatchEvent('input');assert.equal(await page.locator('[data-design-comparison]').evaluate(e=>e.style.getPropertyValue('--reveal')),value+'%');}await page.locator('#design-reveal').focus();await page.keyboard.press('Home');assert.equal(await page.locator('#design-reveal').inputValue(),'0');await page.keyboard.press('End');assert.equal(await page.locator('#design-reveal').inputValue(),'100');assert.equal(await page.locator('.comparison-site h3').count(),2);report.concepts.push('comparison: two complete layouts, loaded imagery, both endpoints and native keyboard range');
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const route of ['/work-with-us/','/work-with-us/concepts/still-room/','/work-with-us/concepts/volt-and-co/','/work-with-us/concepts/harbour-and-vine/']){
  await page.goto(base+route);assert.equal(await page.locator('canvas:visible').count(),0);assert.equal(await page.evaluate(()=>document.getAnimations().length),0);report.reduced.push(route);
 }
 await page.goto(base+'/contact/');await page.keyboard.press('Tab');assert.equal(await page.evaluate(()=>document.activeElement.textContent),'Skip to content');await page.keyboard.press('Enter');await page.keyboard.press('Tab');report.keyboard='skip link and native dialog focus/escape passed; labelled form controls use native tab order';
 fs.writeFileSync('docs/services/BROWSER-RESULTS.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({responsive:report.responsive.length,forms:report.forms,concepts:report.concepts,reduced:report.reduced.length,screenshots:report.screenshots.length,keyboard:report.keyboard}));
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
