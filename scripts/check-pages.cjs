const {chromium}=require('../.review/browser/node_modules/playwright');
const AxeBuilder=require('../.review/browser/node_modules/@axe-core/playwright').default;
const fs=require('node:fs');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
 const context=await browser.newContext(); const page=await context.newPage(); const errors=[]; const results=[]; const links=new Set();
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 fs.mkdirSync('docs/review/multipage',{recursive:true});
 for(const route of ['/','/work/','/about/','/work/dutchie/','/work/hagspot/','/work/dugsi/','/404.html']){
  for(const width of [390,768,1440]){
   await page.setViewportSize({width,height:900});await page.goto('http://127.0.0.1:8000'+route);
   for(const img of await page.locator('img').all()){await img.scrollIntoViewIfNeeded();await img.evaluate(e=>e.decode());}
   await page.evaluate(()=>scrollTo(0,0));
   assert.equal(await page.locator('h1').count(),1);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   const text=await page.locator('body').innerText();assert.ok(!/2028|110K|—/.test(text));
   const axe=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();
   results.push({route,width,violations:axe.violations.map(v=>v.id)});
   for(const href of await page.locator('a').evaluateAll(es=>es.map(e=>e.getAttribute('href'))))links.add(href);
   await page.screenshot({path:`docs/review/multipage/${route.replaceAll('/','_').replace('.html','')||'home'}-${width}.png`,fullPage:true});
  }
 }
 for(const link of links){if(link.startsWith('/')&&!link.includes('#'))assert.equal((await page.request.get('http://127.0.0.1:8000'+link)).status(),200,link);}
 await page.goto('http://127.0.0.1:8000/');await page.keyboard.press('Tab');assert.equal(await page.locator(':focus').innerText(),'Skip to content');await page.keyboard.press('Enter');assert.equal(await page.locator(':focus').getAttribute('id'),'main');
 await page.emulateMedia({reducedMotion:'reduce'});assert.equal(await page.evaluate(()=>document.getAnimations().length),0);
 await page.setViewportSize({width:320,height:900});await page.evaluate(()=>document.documentElement.style.fontSize='200%');assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 const ctx=await browser.newContext({javaScriptEnabled:false});const plain=await ctx.newPage();await plain.goto('http://127.0.0.1:8000/work/');await plain.getByRole('link',{name:'HagSpot',exact:true}).click();assert.ok(plain.url().endsWith('/work/hagspot/'));
 fs.writeFileSync('docs/review/multipage/results.json',JSON.stringify({results,errors,internalLinks:[...links].filter(x=>x.startsWith('/')),keyboard:'passed',reducedMotion:'passed',textZoom:'passed',noJavaScript:'passed'},null,2));
 console.log(JSON.stringify({pages:7,layouts:results.length,violations:results.filter(r=>r.violations.length),errors}));await browser.close();assert.equal(errors.length,0);assert.ok(results.every(r=>r.violations.length===0));
})();
