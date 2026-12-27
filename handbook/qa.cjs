// From repository root with Playwright and Chromium available. No network upload.
const {chromium}=require("playwright"),assert=require("node:assert/strict");
const reg=require("../articles.json"),expected=require("../assets/clinical.json");
const base=process.env.CLINICAL_URL||'http://127.0.0.1:8737/clinical-reasoning/';
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined});
 try{
 const page=await b.newPage({viewport:{width:390,height:844},locale:'ko-KR'});
 const errors=[];
 page.on("pageerror",e=>errors.push(e.message));
 page.on("console",m=>{if(m.type()==="error")errors.push(m.text().slice(0,120))});
 page.setDefaultTimeout(16000);
 await page.goto(base);await page.waitForSelector('#frontsearch');
 const go=async h=>page.evaluate(async h=>{history.replaceState(null,"","#"+h);await route();await new Promise(resolve=>requestAnimationFrame(()=>resolve(true)))},h);
 const size=async()=>await page.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]);
 const widthOk=async name=>{const [w,v]=await size();if(w>v+1)errors.push([name,w,v])};
 const id="2026-10-12-meniscus-exam-mri";
 assert.deepEqual(await page.evaluate(()=>db),expected);
 for(let q of ['감염','잠김','오금','SLR','41771785','Rana','10.1093/bmb/ldag023']){
  await page.fill("#frontsearch",q);const n=await page.locator('#frontresults .result').count();
  console.log(q,n);assert(n>0,q)
 }
 await page.fill("#frontsearch","41758738");assert.equal(await page.locator('#frontresults .result').count(),0);
 await page.fill("#frontsearch","잠김");await page.locator('#frontresults .result').first().click();await page.waitForSelector('#articleMount[data-ready]');
 await page.evaluate(async()=>{await navigator.serviceWorker.ready; if(!navigator.serviceWorker.controller)await new Promise(r=>navigator.serviceWorker.addEventListener('controllerchange',r,{once:true}))});
 console.log("cache",await page.evaluate(async()=>await caches.keys()));
 const links=await page.evaluate(()=>{
  const keys=Object.keys(db.items),start=dayKST(Date.parse('2026-12-27T14:59:59Z'));
  return [dayKST(Date.parse('2026-12-27T15:00:00Z'))-start,new Set(daySet(start)).size,
    new Set(Array.from({length:keys.length},(_,i)=>daySet(start+i)).flat()).size,
    daySet(start).some(id=>daySet(start+1).includes(id))]
 });
 assert.deepEqual(links,[1,3,reg.length,false]);
 await go('daily');await page.locator('.quiz summary').first().click();await page.locator('[data-learn]').first().check();
 await go('home');assert.match(await page.locator('.daylink strong').innerText(),/1 \/ 3/);
 await go('daily');assert.equal(await page.locator('[data-learn]:checked').count(),1);
 await go('rapid/ten');await page.selectOption("#rapidArea","무릎");await page.fill('#rapidSearch','잠김');
 assert(await page.locator('#rapidList article').count()>0);await page.click('.speeds a[href="#rapid/clinic"]');await page.waitForSelector('.mini.clinic');
 assert.equal(await page.inputValue('#rapidArea'),'무릎');assert.equal(await page.inputValue('#rapidSearch'),'잠김');await page.click('#resetMini');
 const refs=await page.locator('.mini-tests a').evaluateAll(as=>[...new Set(as.map(a=>a.hash.slice(1)))]);
 assert.equal(refs.length,expected.tests.length);
 for(let h of refs){await go(h);assert.equal(await page.locator('#hits details[open] summary b').textContent(),decodeURIComponent(h.split('/')[1]))}
 for(const width of [360,768,1366]){
  await page.setViewportSize({width,height:844});
  for(const path of ["home","search","papers","tests","practice","recent","area/6","rapid/ten","rapid/clinic","rapid/brief","compare","signals","daily","library","changes"]){
   await go(path);await widthOk(path);
   if(path==="library")assert.equal(await page.locator('.book a[download]').count(),expected.pocket.books.length)
   if(path==="daily")assert.equal(await page.locator('.quiz').count(),3);
   if(/^(compare|signals|rapid)/.test(path))assert.equal(await page.locator('#rapidList .caution').count(),reg.length)
   if(path==="compare")assert.equal(await page.locator('.twoway').count(),reg.length)
   if(path==="papers")assert.equal(await page.locator("#hits .study").count(),Object.keys(expected.papers).length);
   if(path==="tests"){assert.equal(await page.locator("#hits details").count(),expected.tests.length);await page.evaluate(()=>all('#hits details').forEach(d=>d.open=true));await widthOk('cards')}
   if(path==="search")assert.equal(await page.locator("#hits .result").count(),reg.length)
  }
  const issues=await page.evaluate(async ids=>{
   let issues=[],images=0;
   for(const id of ids){
    history.replaceState(null,"","#"+id+"/full");await route();
    if(mount.dataset.ready!==id||pageSections().length!==item(id).topics.length||mount.querySelectorAll('h1').length!==1)issues.push([id,"index"]);
    await Promise.all(all('img',mount).map(async i=>{i.loading="eager";try{await i.decode();images++}catch{issues.push([id,i.src])}}));
    for(let mode of ['full','quick','case','evidence','ten','clinic','brief']){
     viewArticle(mode);
     if(['ten','clinic','brief'].includes(mode)&&(!document.querySelector('#studyView .'+mode+' .caution')?.clientHeight||mount.clientHeight))issues.push([id,mode,'visibility']);
     if(mode==='case')document.querySelector('#studyView details').open=true;
     let w=document.documentElement.scrollWidth;
     if(w>innerWidth+1)issues.push([id,w,mode]);
     if(mode==="quick"&&!mount.querySelector('.consult').clientHeight)issues.push([id,mode]);
     if(mode==="evidence"&&all("#studyView .study").length!==item(id).refs.length)issues.push([id,mode])
    }
   }
   return {issues,images}
  },reg.map(a=>a.id));
  console.log(width,issues.images,"images",issues.issues.length,"problems");errors.push(...issues.issues)
 }
 await page.setViewportSize({width:390,height:844});await go(id+'/full');
 await page.selectOption('#jump','s3');await page.waitForFunction(()=>location.hash.endsWith('/s3')&&scrollY>400);
 await page.waitForTimeout(450);assert.equal(await page.evaluate(()=>safeGet('position',{})[state.active.id]),'s3');
 await go('recent');await go(id+'/resume');assert(Math.abs(await page.locator('#section-3').evaluate(e=>e.getBoundingClientRect().top)-178)<5);
 await go(id+'/s0');
 await page.evaluate(()=>{
  const n=document.querySelector('.consult .ask').lastChild;
  for(const type of ['mint','note','highlight','pink','underline','save']){
    let r=document.createRange();r.selectNodeContents(n);
    let s=getSelection();s.removeAllRanges();s.addRange(r);showAnnotationToolbar();addAnnotation(type,type==='note'?"재진 비교":"")
  }
  openVault("all")
 });
 assert.equal(await page.locator('.vault-item').count(),6);
 await page.fill('#noteFind','재진 비교');assert.equal(await page.locator('.vault-item').count(),1);
 const dl=page.waitForEvent("download");await page.click("#backup");const path=await (await dl).path();
 await page.evaluate(()=>{localStorage.removeItem(ANNOTATION_KEY);state.annotations=[];renderVault()});
 for(let i=0;i<2;i++){
  page.once('dialog',d=>d.accept());await page.setInputFiles('#restoreFile',path);
  await page.waitForFunction(()=>state.annotations.length===6);await page.waitForTimeout(180)
 }
 assert.equal(await page.locator('.vault-item').count(),6);
 await go("recent");await page.locator("[data-week]").first().click();await page.waitForSelector("#articleMount[data-ready]");
 await page.waitForTimeout(300);assert(await page.evaluate(()=>getSelection().toString().includes('걸렸다가')));
 await page.context().setOffline(true);
 await page.reload();await page.waitForSelector("#articleMount[data-ready]");
 const offline=await page.evaluate(async()=>{
   let count=0;for(let a of state.articles)for(let path of [a.file,...item(a.id).images]){
    const r=await fetch(path);if(!r.ok||!(await r.blob()).size)throw Error(path);count++
   }
   for(const book of db.pocket.books){
      const req=await fetch(book.path);if(!req.ok||(await(await req.blob()).slice(0,4).text())!=='%PDF')throw Error(book.path)
   }
   return [state.articles.length,count,state.annotations.length,db.pocket.books.length]
 });
 console.log('offline',offline);assert.equal(offline[0],reg.length);assert.equal(offline[2],6);
 if(errors.length)console.error(errors.slice(0,10));assert.equal(errors.length,0);
 console.log("PASS")
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
