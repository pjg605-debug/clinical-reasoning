// Run via the Rust indexer. Use locally installed Playwright, Chromium and Korean fonts.
const fs=require('node:fs'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process');
const db=require('../assets/clinical.json'),p=db.pocket,all=p.books[0],areas=p.books.slice(1);
const home='https://pjg605-debug.github.io/clinical-reasoning/#',check=process.argv.includes('--check');
const read=f=>fs.readFileSync(f,'utf8'),blob=f=>execFileSync('git',['hash-object','--no-filters',f],{encoding:'utf8'}).trim();
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const proof=['assets/clinical.json','handbook/print.cjs'].map(blob).join('.');
const root='books/catalog.json',prior=fs.existsSync(root)?JSON.parse(read(root)):{};
const stamp={edition:p.edition,proof,books:[]};
const css="*{box-sizing:border-box}html{--ink:#172f34;--muted:#46636a;--green:#006757;--line:#c8dcd6;background:#eaf0ed;scroll-padding-top:62px}body{margin:0;color:var(--ink);font:16px/1.55 \"Noto Sans CJK KR\",\"Apple SD Gothic Neo\",\"Malgun Gothic\",sans-serif;letter-spacing:-.035em;word-break:keep-all;overflow-wrap:anywhere}main{max-width:680px;margin:auto;background:#fffefa}a{color:var(--green);text-decoration:none}a:hover{text-decoration:underline}h1,h2,h3,p{margin:0}h1,h2,h3{line-height:1.34;letter-spacing:-.055em}h1{font-size:32px}h2{font-size:27px}h3{font-size:19px}button,a,summary{touch-action:manipulation}header,footer,.top,.links,.line,.tag,nav a{display:flex;justify-content:space-between;align-items:center;gap:8px}header{position:sticky;top:0;z-index:3;background:#103f3d;padding:12px 20px;font-size:14px;color:white}header a{color:#fff}header b{font:700 12px/1.55 Arial,sans-serif;letter-spacing:1px}section{padding:22px 21px 14px}.top,.tag,footer{font-size:13px;font-weight:600;color:var(--muted)}.top{border-bottom:1.5px solid #13675d;padding-bottom:9px}.top span{font-weight:700;color:var(--green);letter-spacing:.04em}.intro{background:#0a4844;color:white;padding:22px 20px 24px;border-radius:16px;margin:14px 0 19px}.intro small{font-size:13px;letter-spacing:.028em;color:#ace2cf}.intro p{font-size:15.5px;margin-top:10px;color:#eaf6f0}.intro h1{margin-top:7px}nav{margin-top:6px}nav a{gap:10px;padding:10px 2px;border-bottom:1px solid var(--line);font-size:17px;line-height:1.3}nav span{color:var(--muted);font:600 12px Arial;letter-spacing:.025em}nav strong{flex:1}nav small{font-size:13px;color:var(--muted)}.explain{font-size:13.4px;color:var(--muted);margin-top:17px}.line{padding:15px 0 12px}.line b{font-size:13px;color:var(--green);flex:none}.tag{font-size:12.5px;justify-content:flex-start;margin-bottom:7px;gap:10px}.tag strong{color:var(--green);font:700 13px Arial;letter-spacing:.05em}.tag span{font-weight:500}article{padding:16px 0 18px;border-top:1px solid var(--line);break-inside:avoid}.question{font-size:17.6px;font-weight:700;color:#006358;line-height:1.43;margin:7px 0}.point{color:#243f42}.warn{padding:8px 11px;background:#fff0e2;color:#783912;font-size:14.6px;border-radius:7px;margin-top:10px;line-height:1.5}.warn b{margin-right:8px}.links{justify-content:flex-start;gap:21px;margin-top:9px;font-size:14px;font-weight:700}.links a{display:inline-block;border-bottom:1px solid #a6cdc2;padding:3px 0}summary{cursor:pointer;font-size:14.5px;font-weight:700;color:var(--green);padding:10px 0 3px}details p,.track{margin:6px 0 0;font-size:15px;color:var(--muted)}details p b,.track b{color:var(--green);margin-right:8px}footer{border-top:1px solid var(--line);padding:11px 0 2px;font-size:13px}.onlyprint,.track{display:none}.group+.group{border-top:7px solid #e5efea}\n\n@page{size:448px 876px;margin:0}\n@media print{\nhtml,body{background:white;font-size:16.2px;print-color-adjust:exact;-webkit-print-color-adjust:exact}section{width:448px;height:875px;break-after:page;display:flex;flex-direction:column;padding:22px 21px 15px}section:last-child{break-after:auto}header,details{display:none}.cover .intro{margin:16px 0 14px}.intro p{font-size:15.8px}.onlyprint{display:inline}.onlyscreen{display:none}nav a{padding:12px 3px}.group+.group{border-top:0}footer{margin-top:auto;padding-top:10px;font-size:12.6px}.top,footer,.line,article{flex-shrink:0}.two .track{display:block;margin:9px 0;font-size:15.5px}.two article{padding:18px 0}.two h3{font-size:20px}.two .question{font-size:18px;margin:10px 0}.two .warn{font-size:15.1px}.three article{padding:10px 0}.three .question{font-size:16.4px;line-height:1.38;margin:5px 0}.three .point{font-size:15.5px;line-height:1.45}.three .tag{margin-bottom:4px;font-size:12px}.three .warn{font-size:14.4px;line-height:1.41;margin-top:6px;padding:6px 9px}.three .links{margin-top:4px}.three .links a{padding:1px 0}.three h3{font-size:18px}.three .line{padding:12px 0}.links{font-size:13px}.tag a{margin-left:auto}.three .tag{display:none}.three .links .onlyprint{margin-left:auto;color:var(--muted);font-weight:400;font-size:12px}\n}\n@media screen{.group .top a{display:none}}\n@media print{.two .tag{display:none}.two .links .onlyprint{margin-left:auto;font-weight:400;font-size:12px;color:var(--muted)}.two article{padding:12px 0}.two .question{margin:7px 0;font-size:17.5px}.two .track{margin:7px 0;font-size:15.2px}.two .warn{margin-top:8px}.two .links{margin-top:5px}.cover nav a{padding:13px 3px}.explain{font-size:14.5px}section{justify-content:flex-start}}\n" + '@page{size:448px 878px}@media print{section{height:877px}.two .tag{display:flex}.two h3{font-size:20px}.two article{padding:15px 0}.two .question{margin:8px 0}.cover .intro{margin:20px 0 12px}section.tight article{padding:9px 0}section.tight .tag{display:none}section.tight .point{font-size:15.5px}section.tight .question{font-size:16px}section.tight .warn{font-size:14px}section.tight .track{font-size:14px}.two .links{gap:22px}.two h2{font-size:26px}.two .links a{font-size:14px}section .tag{color:#45655d}.two .warn{break-inside:avoid}}';
function layout(book){
 const full=book===all,parts=full?areas:[book],pages=[],nav=[];
 for(const group of parts){
  const a=pages.length+2;
  for(let n=0;n<group.ids.length;n+=2)pages.push({group,ids:group.ids.slice(n,n+2)});
  nav.push({name:group.area,at:a,end:pages.length+1,n:group.ids.length});
 }
 let out='<!doctype html><html lang="ko"><meta charset="utf-8"><title>임상 추론 · '+book.area+' '+book.ids.length+'편</title><style>'+css+'</style><body><main>';
 if(full)out+='<section id="toc" class="cover"><div class="top"><span>임상 추론　 /　빠른 참조</span>'+esc(p.date)+'</div><div class="intro"><small>의료진용　·　가상 증례 '+book.ids.length+'편</small><h1>근골격계 진료 첫 질문</h1><p>부위를 누르면 첫 질문, 판단의 핵심과 안전 확인 사항, 재진 지표를 볼 수 있습니다.</p></div><nav>'+nav.map(a=>'<a href="#s'+a.at+'"><strong>'+a.name+'</strong><small>'+a.n+'편　'+a.at+(a.at===a.end?'':'–'+a.end)+'쪽</small> →</a>').join('')+'</nav><p class="explain">안전 확인 항목이 모든 위험 신호를 포함하지는 않습니다. 원고와 근거는 인터넷에 연결해 확인하세요.</p><footer><a href="'+home+'library">최신 요약집 ↗</a><a href="'+home+'signals">위험 신호 ↗</a><a href="'+home+'tests">검사 사전 ↗</a></footer></section>';
 pages.forEach(({group,ids},i)=>{
  const pos=i+(full?2:1),max=pages.length+Number(full);
  out+='<section class="two" id="s'+pos+'"><div class="top"><span>임상 추론　 /　가상 증례</span>'+(full?'<a href="#toc">부위별 목차 ↑</a>':esc(p.date))+'</div><div class="line"><h2>'+group.area+'</h2><b>'+group.ids.length+'편 중 '+(group.ids.indexOf(ids[0])+1)+(ids.length===2?'–'+(group.ids.indexOf(ids[0])+2):'')+'</b></div>';
  for(const id of ids){
   const {brief:q,card:c}=db.items[id];
   out+='<article><div class="tag"><strong>'+id.slice(0,10)+'</strong>　원고</div><h3>'+esc(q.title)+'</h3><p class="question">“'+esc(c.ask)+'”</p><p class="point">'+esc(q.core)+'</p><p class="warn"><b>안전 확인</b>'+esc(c.alert)+'</p><p class="track"><b>재진</b>'+esc(c.track)+'</p>';
   if(ids.length===1)out+='<p class="track"><b>다음 행동</b>'+esc(q.action)+'</p><p class="track"><b>근거 한계</b>'+esc(c.limit)+'</p>';
   out+='<div class="links">'+[['brief','2분 요약'],['full','전체 원고'],['evidence','근거 검토']].map(([m,t])=>'<a href="'+home+id+'/'+m+'">'+t+' ↗</a>').join('')+'</div></article>'
  }
  out+='<footer><a href="'+home+'library">최신판 ↗</a><span>'+esc(p.date)+'　·　'+pos+' / '+max+'</span>'+(pos<max?'<a href="#s'+(pos+1)+'">다음 →</a>':'<a href="'+home+'rapid">빠른 진료 ↗</a>')+'</footer></section>';
 });
 return {html:out+'</main></body></html>',n:pages.length+Number(full)}
}
async function build(){
 fs.mkdirSync('books',{recursive:true});
 const fresh=prior.proof===proof&&p.books.every(b=>fs.existsSync(b.path)&&prior.books?.find(r=>r.path===b.path)?.blob===blob(b.path));
 if(check)assert(fresh,'요약집을 다시 생성하세요.');
 let browser;
 try{
 if(!fresh){
  browser=await require('playwright').chromium.launch({executablePath:process.env.CHROME_PATH||undefined});
 }
 for(const book of p.books){
  const doc=layout(book);
  if(browser){
   const page=await browser.newPage({viewport:{width:448,height:878},locale:'ko-KR'});
   await page.emulateMedia({media:"print"});
   await page.setContent(doc.html);await page.evaluate(()=>document.fonts.ready);
   const bad=await page.evaluate(()=>[...document.querySelectorAll('section')].flatMap((s,i)=>{
    if(s.scrollHeight>s.clientHeight)s.classList.add('tight');
    return s.scrollHeight>s.clientHeight||s.scrollWidth>s.clientWidth?[i+1]:[]
   }));
   assert(!bad.length,book.path+' overflow '+bad);await page.pdf({path:book.path,preferCSSPageSize:true,printBackground:true,tagged:true,outline:true});await page.close();
  }
  const info=(...args)=>execFileSync('pdfinfo',[...args,book.path],{encoding:'utf8',env:{...process.env,LC_ALL:'C'}});
  const pages=Number(info().match(/Pages:\s+(\d+)/)[1]);assert.equal(pages,doc.n);
  const links=info('-url').split('\n').map(s=>s.trim().split(/\s+/).pop());
  for(const id of book.ids)for(const mode of ['brief','full','evidence'])assert(links.includes(home+id+'/'+mode),'link '+id);
  const text=execFileSync('pdftotext',[book.path,'-'],{encoding:'utf8'}).replace(/\s+/g,'');
  for(const id of book.ids)for(const msg of [db.items[id].card.ask,db.items[id].card.alert])assert(text.includes(msg.replace(/\s+/g,'')),id+' omitted');
  stamp.books.push({...book,pages,blob:blob(book.path),bytes:fs.statSync(book.path).size})
 }
 }finally{if(browser)await browser.close()}
 if(check)assert.deepEqual(stamp,prior);else fs.writeFileSync(root,JSON.stringify(stamp,null,2)+'\n');
 const files=[root,'index.html','articles.json','assets/app.js','assets/styles.css','assets/pocket.js','assets/pocket.css'];
 const code=execFileSync('git',['hash-object','--stdin'],{input:files.map(blob).join('') ,encoding:'utf8'}).trim().slice(0,12);
 const sw=read('sw.js'),next=sw.replace(/const VERSION="clinical-reasoning-v[^"]+";/,'const VERSION="clinical-reasoning-v47-'+code+'";').replace(/\/\* books:start \*\/[\s\S]*?\/\* books:end \*\//,'/* books:start */\n  '+p.books.map(b=>'"./'+b.path+'",').join('\n  ')+'\n  /* books:end */');
 assert(next.includes(code)&&p.books.every(b=>next.includes(b.path)));
 if(check)assert(sw===next,'캐시 갱신 필요');else fs.writeFileSync('sw.js',next);
 console.log('PDF',stamp.books.map(b=>b.area+' '+b.ids.length+'편/'+b.pages+'쪽').join(', '),code)
}
build().catch(err=>{console.error(err);process.exitCode=1});
