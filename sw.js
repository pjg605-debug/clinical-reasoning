const VERSION="clinical-reasoning-v47-9ee84a2c4473";
const CORE=[
  "./assets/pocket.css","./assets/pocket.js","./books/catalog.json",
  /* books:start */
  "./books/all.pdf",
  "./books/neck.pdf",
  "./books/shoulder.pdf",
  "./books/elbow.pdf",
  "./books/hand.pdf",
  "./books/back.pdf",
  "./books/hip.pdf",
  "./books/knee.pdf",
  "./books/foot.pdf",
  "./books/jaw.pdf",
  /* books:end */
  "./assets/clinical.json",
  "./assets/briefs/2026-10-18-bfr-rehab-procedure-approved.webp",
  "./assets/briefs/2026-10-18-bfr-rehab-exam.webp",
  "./assets/briefs/2026-10-18-bfr-rehab-pathway.svg",
  "./articles/2026-10-18-bfr-rehab.html",
  "./assets/briefs/2026-10-17-carpal-tunnel-cpg-anatomy.webp",
  "./assets/briefs/2026-10-17-carpal-tunnel-cpg-exam.webp",
  "./assets/briefs/2026-10-17-carpal-tunnel-cpg-pathway.webp",
  "./articles/2026-10-17-carpal-tunnel-cpg.html",
  "./assets/briefs/2026-10-16-ottawa-ankle-anatomy.webp",
  "./assets/briefs/2026-10-16-ottawa-ankle-exam.webp",
  "./assets/briefs/2026-10-16-ottawa-ankle-decision.svg",
  "./articles/2026-10-16-ottawa-ankle-rules.html",
  "./assets/briefs/2026-10-15-slr-radicular-anatomy.webp",
  "./assets/briefs/2026-10-15-slr-radicular-exam.webp",
  "./assets/briefs/2026-10-15-slr-radicular-decision.svg",
  "./articles/2026-10-15-slr-radicular-pain.html",
  "./assets/briefs/2026-10-14-cervical-radiculopathy-anatomy.webp",
  "./assets/briefs/2026-10-14-cervical-radiculopathy-exam.webp",
  "./assets/briefs/2026-10-14-cervical-radiculopathy-decision.svg",
  "./articles/2026-10-14-cervical-radiculopathy-tests.html",
  "./assets/briefs/2026-10-13-hip-osteonecrosis-anatomy.webp",
  "./assets/briefs/2026-10-13-hip-osteonecrosis-exam.webp",
  "./assets/briefs/2026-10-13-hip-osteonecrosis-decision.svg",
  "./articles/2026-10-13-hip-osteonecrosis-mri.html",
  "./assets/briefs/2026-10-12-meniscus-exam-mri-anatomy.webp",
  "./assets/briefs/2026-10-12-meniscus-exam-mri-exam.webp",
  "./assets/briefs/2026-10-12-meniscus-exam-mri-decision.svg",
  "./articles/2026-10-12-meniscus-exam-mri.html",
  "./assets/briefs/2026-10-06-patellar-load-imaging-orientation.webp",
  "./assets/briefs/2026-09-18-plantar-virtual-anatomy.webp",
  "./assets/briefs/2026-09-18-shoulder-virtual-anatomy.webp",
  "./assets/briefs/2026-09-19-lateral-elbow-virtual-anatomy.webp",
  "./assets/briefs/2026-09-20-knee-oa-posterior-pain-virtual-anatomy.webp",
  "./assets/briefs/2026-09-21-acute-neck-arm-tingling-virtual-anatomy.webp",
  "./assets/briefs/2026-09-22-walking-leg-pain-stenosis-virtual-anatomy.webp",
  "./assets/briefs/2026-09-23-gtps-lateral-hip-virtual-anatomy.webp",
  "./assets/briefs/2026-09-24-tmd-myalgia-opening-virtual-anatomy.webp",
  "./assets/briefs/2026-09-28-achilles-function-virtual-anatomy.webp",
  "./assets/briefs/2026-10-05-ankle-giving-way-exam.webp",

  "./assets/briefs/2026-10-11-elbow-function-update-anatomy.webp",
  "./assets/briefs/2026-10-11-elbow-function-update-exam.webp",
  "./assets/briefs/2026-10-11-elbow-function-update-decision.svg",
  "./assets/briefs/2026-10-11-elbow-function-update-rehab.webp",
  "./articles/2026-10-11-elbow-function-update.html",

  "./assets/briefs/2026-10-10-cuff-imaging-weight-anatomy.webp",
  "./assets/briefs/2026-10-10-cuff-imaging-weight-exam.webp",
  "./assets/briefs/2026-10-10-cuff-imaging-weight-decision.svg",
  "./articles/2026-10-10-cuff-imaging-weight.html",

  "./assets/briefs/2026-10-09-acute-lbp-imaging-anatomy.webp",
  "./assets/briefs/2026-10-09-acute-lbp-imaging-exam.webp",
  "./assets/briefs/2026-10-09-acute-lbp-imaging-decision.svg",
  "./articles/2026-10-09-acute-lbp-imaging.html",

  "./assets/briefs/2026-10-08-tmd-chewing-anatomy.webp",
  "./assets/briefs/2026-10-08-tmd-chewing-exam.webp",
  "./assets/briefs/2026-10-08-tmd-chewing-decision.svg",
  "./articles/2026-10-08-tmd-chewing.html",

  "./assets/briefs/2026-10-07-plantar-load-update-anatomy.webp",
  "./assets/briefs/2026-10-07-plantar-load-update-exam.webp",
  "./assets/briefs/2026-10-07-plantar-load-update-decision.svg",
  "./articles/2026-10-07-plantar-load-update.html",

  "./assets/briefs/2026-10-04-hip-activity-anatomy.webp",
  "./assets/briefs/2026-10-04-hip-activity-exam.webp",
  "./assets/briefs/2026-10-04-hip-activity-decision.svg",
  "./articles/2026-10-04-hip-activity.html",

  "./assets/briefs/2026-10-03-radial-wrist-anatomy.webp",
  "./assets/briefs/2026-10-03-radial-wrist-exam.webp",
  "./assets/briefs/2026-10-03-radial-wrist-decision.svg",
  "./articles/2026-10-03-radial-wrist.html",

  "./assets/briefs/2026-10-02-acl-return-control-anatomy.webp",
  "./assets/briefs/2026-10-02-acl-return-control-exam.webp",
  "./assets/briefs/2026-10-02-acl-return-control-decision.svg",
  "./articles/2026-10-02-acl-return-control.html",

  "./assets/briefs/2026-10-01-meniscus-root-rehab-anatomy.webp",
  "./assets/briefs/2026-10-01-meniscus-root-rehab-exam.webp",
  "./assets/briefs/2026-10-01-meniscus-root-rehab-decision.svg",
  "./articles/2026-10-01-meniscus-root-rehab.html",

  "./assets/briefs/2026-09-30-lbp-reweight-anatomy.webp",
  "./assets/briefs/2026-09-30-lbp-reweight-exam.webp",
  "./assets/briefs/2026-09-30-lbp-reweight-decision.svg",
  "./articles/2026-09-30-lbp-reweight.html",

  "./assets/briefs/2026-09-27-hamstring-sitting-anatomy.webp",
  "./assets/briefs/2026-09-27-hamstring-sitting-exam.webp",
  "./assets/briefs/2026-09-27-hamstring-sitting-decision.svg",
  "./articles/2026-09-27-hamstring-sitting.html",

  "./assets/briefs/2026-09-26-carpal-tinel-anatomy.webp",
  "./assets/briefs/2026-09-26-carpal-tinel-exam.webp",
  "./assets/briefs/2026-09-26-carpal-tinel-decision.svg",
  "./articles/2026-09-26-carpal-tinel.html",

  "./assets/briefs/2026-09-25-shoulder-passive-rom-anatomy.webp",
  "./assets/briefs/2026-09-25-shoulder-passive-rom-exam.webp",
  "./assets/briefs/2026-09-25-shoulder-passive-rom-decision.svg",
  "./articles/2026-09-25-shoulder-passive-rom.html",

  "./assets/briefs/2026-09-29-pfp-stair-pain-anatomy.webp",
  "./assets/briefs/2026-09-29-pfp-stair-pain-exam.webp",
  "./assets/briefs/2026-09-29-pfp-stair-pain-decision.svg",
  "./articles/2026-09-29-pfp-stair-pain.html",
  "./assets/briefs/2026-10-06-patellar-load-anatomy.webp",
  "./assets/briefs/2026-10-06-patellar-load-exam.webp",
  "./assets/briefs/2026-10-06-patellar-load-imaging.svg",
  "./assets/briefs/2026-10-06-patellar-load-progression.svg",
  "./assets/briefs/2026-10-06-patellar-load-decision.svg",
  "./articles/2026-10-06-patellar-load.html",

  "./","./index.html","./assets/styles.css","./assets/app.js","./articles.json","./offline.html","./manifest.webmanifest",
  "./assets/icons/icon-192.png","./assets/icons/icon-512.png",
  "./articles/2026-10-05-ankle-giving-way.html",
  "./articles/2026-09-28-achilles-function.html",
  "./articles/2026-09-24-tmd-myalgia-opening.html",
  "./articles/2026-09-23-gtps-lateral-hip.html",
  "./articles/2026-09-22-walking-leg-pain-stenosis.html",
  "./articles/2026-09-21-acute-neck-arm-tingling.html",
  "./articles/2026-09-20-knee-oa-posterior-pain.html",
  "./articles/2026-09-19-lateral-elbow.html",
  "./articles/2026-09-18-plantar.html","./articles/2026-09-18-shoulder.html",
  "./assets/briefs/2026-10-05-ankle-virtual-anatomy.webp","./assets/briefs/2026-10-05-cai-reassessment.svg",
  "./assets/briefs/2026-09-28-achilles-anatomy-painmap.svg","./assets/briefs/2026-09-28-achilles-reassessment.svg",
  "./assets/briefs/2026-09-24-tmd-differential.svg","./assets/briefs/2026-09-24-tmd-exam-sequence.svg",
  "./assets/briefs/2026-09-23-gtps-anatomy-painmap.svg","./assets/briefs/2026-09-23-gtps-exam-sequence.svg",
  "./assets/briefs/2026-09-22-lss-painmap.svg","./assets/briefs/2026-09-22-lss-walk-test.svg","./assets/briefs/2026-09-22-lss-outcomes.svg",
  "./assets/briefs/2026-09-21-neck-painmap.svg","./assets/briefs/2026-09-21-neck-exam-sequence.svg",
  "./assets/briefs/plantar-painmap-v4.jpg","./assets/briefs/plantar-exams-v4.jpg",
  "./assets/briefs/shoulder-painmap-v4.jpg","./assets/briefs/shoulder-exams-v4.jpg",
  "./assets/briefs/elbow-painmap-v4.jpg","./assets/briefs/elbow-exams-v4.jpg",
  "./assets/briefs/knee-painmap-v4.jpg"
];

self.addEventListener("install",event=>{
  event.waitUntil(caches.open(VERSION).then(cache=>cache.addAll(CORE.map(p=>new Request(new URL(p,self.registration.scope),{cache:"reload"})))).then(()=>self.skipWaiting()));
});

self.addEventListener("activate",event=>{
  event.waitUntil(
    caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("clinical-reasoning-v")&&k!==VERSION).map(k=>caches.delete(k))))
      .then(()=>self.clients.claim())
  );
});

async function networkResponse(req,cacheKey=req){
  const res=await fetch(req);
  if(!res.ok)throw new Error("HTTP "+res.status);
  const cache=await caches.open(VERSION);
  await cache.put(cacheKey,res.clone());
  return res;
}

self.addEventListener("fetch",event=>{
  const req=event.request;
  if(req.method!=="GET")return;
  const url=new URL(req.url);
  const scope=new URL(self.registration.scope);
  if(url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;

  if(req.mode==="navigate"){
    event.respondWith(
      networkResponse(req).catch(async()=>{
        const cache=await caches.open(VERSION);
        const isShell=url.pathname===scope.pathname||url.pathname===scope.pathname+"index.html";
        return (await cache.match(req))||(isShell&&await cache.match("./index.html"))||(await cache.match("./offline.html"));
      })
    );
    return;
  }

  if(url.pathname.includes("/books/")||/\/assets\/(clinical\.json|app\.js|styles\.css|pocket\.js|pocket\.css)$/.test(url.pathname)||url.pathname.endsWith("/articles.json")||url.pathname.includes("/articles/")||url.pathname.endsWith("/manifest.webmanifest")){
    event.respondWith(
      networkResponse(req).catch(async()=>{
        const cache=await caches.open(VERSION);
        return (await cache.match(req))||Response.error();
      })
    );
    return;
  }

  const cached=caches.open(VERSION).then(cache=>cache.match(req));
  const network=networkResponse(req).catch(async()=>(await cached)||Response.error());
  event.waitUntil(network.then(()=>{}));
  event.respondWith(cached.then(res=>res||network));
});

