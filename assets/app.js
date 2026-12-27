const state={articles:[],active:null,installPrompt:null,cssText:"",annotations:[],pendingSelection:null,jumpAnnotation:null,vaultFilter:"all"};
const $=s=>document.querySelector(s);
const list=$("#archiveList"),mount=$("#articleMount"),outline=$("#pageOutline"),search=$("#searchInput");
const toastEl=$("#toast"),archive=$("#archive"),backdrop=$("#backdrop"),installBtn=$("#installBtn");
const annotationToolbar=$("#annotationToolbar"),annotationVault=$("#annotationVault"),annotationBackdrop=$("#annotationBackdrop");
const vaultList=$("#vaultList"),vaultCount=$("#vaultCount"),noteDialog=$("#noteDialog"),noteInput=$("#noteInput"),noteQuote=$("#noteQuote");
const ANNOTATION_KEY="clinical-reasoning.annotations.v1";


let db={items:{},papers:{},tests:[]},serial=0;
const el=escapeHtml, all=(s,root=document)=>Array.from(root.querySelectorAll(s));
const safeGet=(k,d)=>{try{return JSON.parse(localStorage.getItem("cr."+k))??d}catch{return d}};
function keep(k,v){try{localStorage.setItem("cr."+k,JSON.stringify(v));return true}catch{toast("기기에 저장하지 못했습니다.");return false}}
const hub=$("#hub");
const regions=["목","어깨","팔꿈치","손·손목","허리·골반","고관절","무릎","발목·발","턱관절"];
const synonyms=["오금 슬와부 무릎뒤쪽 베이커낭종 bakercyst","요통 허리통증 허리통 허리아픔 lbp","손저림 수근관 손목터널 cts 손이저려 손이저리","회전근개 rotatorcuff 극상근","frozen 오십견 유착성관절낭염","목통증 목아픔 경항통 경추","슬관절 무릎","잠김 걸림 걸린다 걸려 안펴짐 locking","SLR 하지직거상 하지직거상검사","외측상과 테니스엘보 테니스엘보우","악력 grip","종골 뒤꿈치 발뒤꿈치","드퀘르벵 드켈뱅 드퀘르뱅","반월판 반월상연골 meniscus","견관절 어깨","tmj tmd 턱관절","족관절 발목","엉덩관절 고관절","acl 전방십자인대","위험신호 redflag 레드플래그","엠알아이 MRI","BFR 혈류제한","찰과상 abrasion"].map(v=>v.toLowerCase().split(' '));
function norm(s){return String(s).toLowerCase().normalize("NFC").replace(/[\s·_\-]/g,"")}
function terms(q){return q.trim().split(/\s+/).filter(Boolean).map(s=>{let z=norm(s);return [z,...synonyms.filter(g=>g.includes(z)).flat()]})}
function has(t,g){return g.every(part=>part.some(k=>t.includes(k)))}
function paperInfo(k){let p=db.papers[k];return [k,p?.doi,p?.title,p?.author].join(' ')}
function article(id){return state.articles.find(a=>a.id===id)}
function item(id){return db.items[id]}
function card(id){return item(id)?.card||{label:article(id)?.title,region:"기타"}}
function refLink(id){return id.startsWith("PMC")?"https://pmc.ncbi.nlm.nih.gov/articles/"+id+"/":"https://pubmed.ncbi.nlm.nih.gov/"+id+"/"}
function anchor(id,txt,cl=""){return '<a class="'+cl+'" href="#'+el(id)+'">'+el(txt)+'</a>'}
function jumpCard(id){let c=card(id);return '<a class="pathlink" href="#'+id+'"><small>'+el(c.region)+' · '+article(id).date+'</small><b>'+el(c.label)+'</b></a>'}
let corpus=[];
async function init(){
 try{
  const [ar,cs,dx]=await Promise.all([fetch("articles.json",{cache:"no-store"}),fetch("assets/styles.css"),fetch("assets/clinical.json",{cache:"no-store"})]);
  db=await dx.json();
  state.articles=(await ar.json()).filter(a=>db.items[a.id]).sort((a,b)=>b.date.localeCompare(a.date));
  state.cssText=await cs.text();
  corpus=state.articles.map(a=>{
   let r=item(a.id),c=r.card;
   return {a,head:norm([a.title,c.label,c.region,a.type,a.date,...a.keywords,...Object.values(r.brief)].join(" ")),cit:norm(r.refs.map(paperInfo).join(" ")),sections:r.topics.map(v=>norm(v.join(" ")))};
  });
  loadAnnotations();renderArchive();await route();
 }catch(e){console.error(e);mount.innerHTML='<p>목록을 불러오지 못했습니다. 온라인에서 새로고침해 주세요.</p>'}
}
function matches(q,region=""){
 const words=terms(q),out=[];
 for(const {a,head,cit,sections} of corpus){
   if(region&&card(a.id).region!==region)continue;
   let match=sections.findIndex(t=>has(t,words)),rank=has(head,words)?0:has(cit,words)?1:match>=0?2:3;
   if(rank===3&&!has(head+cit+sections.join(" "),words))continue;
   if(!words.length)match=-1;
   let hint=match>=0?item(a.id).topics[match][1]:card(a.id).ask||a.title;
   if(rank===1){const k=item(a.id).refs.find(k=>has(norm(paperInfo(k)),words));if(k)hint=paperInfo(k)}
   let start=words.length?Math.max(0,hint.toLowerCase().indexOf(q.trim().toLowerCase())-28):0;
   out.push({a,rank,hint:(start?"…":"")+hint.slice(start,start+102)+(hint.length>start+102?"…":""),target:a.id+(match>=0?"/s"+match:rank===1?"/evidence":"")});
 }
 return out.sort((a,b)=>a.rank-b.rank);
}
function renderArchive(q=search.value){
 const hits=matches(q);
 $(".archive-label").textContent=(q.trim()?"검색 결과":"발행 목록")+" · "+hits.length;
 list.innerHTML=hits.map(({a,target,hint})=>'<a class="archive-item '+(a.id===state.active?.id?"active":"")+'" href="#'+target+'"><div class="archive-date">'+a.date+'　'+el(card(a.id).region)+'</div><div class="archive-title">'+el(q?card(a.id).label:a.title)+'</div>'+(q?'<div class="archive-type">'+el(hint)+'</div>':'')+'</a>').join("")||'<p class="nothing">검색 결과가 없습니다. 부위 또는 검사명으로 다시 찾아보세요.</p>';
 list.scrollTop=0;
}
const icons={split:"M3 4H21V20H3Z M12 4V20 M3 10H21",alert:"M12 3L22 20H2Z M12 9V13 M12 16V16.3",
 home:"M3 10L12 3L21 10V21H15V14H9V21H3Z",search:"M19 19L15 15 M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10",tests:"M8 5H4V22H20V5H16 M9 3H15V7H9Z M8 14L11 17L17 11",papers:"M12 7Q7 4 2 5V19Q7 18 12 21Q17 18 22 19V5Q17 4 12 7V21",vault:"M6 3H18V21L12 17L6 21Z",practice:"M3 5H21V18H12L7 22V18H3Z M8 10H16M8 14H12",recent:"M5 5A10 10 0 1 1 2 12 M2 2V8H8M12 7V12L16 14"};
function ico(k){return '<svg width="21" height="21" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.7"><path d="'+icons[k]+'"/></svg>'}
const modes={home:"홈",search:"핸드북",tests:"검사 사전",papers:"근거 문헌",practice:"증례 연습",recent:"읽은 기록",vault:"보관함"};
$("#dock").innerHTML=Object.entries(modes).filter(([k])=>!["recent","practice"].includes(k)).map(([k,t])=>'<a href="#'+k+'" '+(k==="vault"?'data-vault-open':'')+'>'+ico(k)+t+'</a>').join("");
function showList(q="",region=""){
 let hits=matches(q,region);
 return '<div class="tiny">'+(region?region+" · ":"")+hits.length+'편</div>'+hits.map(({a,hint,target})=>'<a class="result" href="#'+target+'"><small>'+el(card(a.id).region)+'　'+el(a.date)+'</small><b>'+el(a.title)+'</b><span>'+el(hint)+'</span></a>').join('')+(hits.length?'':'<p>해당 자료가 없습니다. 다른 표현으로 검색해 보세요.</p>');
}
function mapFace(back){
 const g=back?"후면":"전면";
 const spots=back?[[111,76,0],[63,91,1],[162,159,2],[90,190,4],[130,226,5],[89,311,6],[137,401,7]]:[[128,46,8],[110,75,0],[151,94,1],[55,163,2],[179,227,3],[88,211,5],[135,308,6],[83,408,7]];
 return '<div class="human"><svg viewBox="0 0 220 448" aria-hidden="true"><g fill="'+(back?'#b2cdc9':'#c9dcd9')+'" stroke="#628f8b" stroke-width="1.6"><ellipse cx="110" cy="40" rx="23" ry="29"/><path d="M98 63Q100 78 83 80L62 88Q47 95 47 123L42 166L30 222L27 255Q35 272 43 253L48 226L67 170L76 131L82 176L74 216Q67 241 79 304L76 352L80 404L63 425Q63 437 93 430L100 401L103 358L101 305L110 244L119 305L117 358L120 401L127 430Q157 437 157 425L140 404L144 352L141 304Q153 241 146 216L138 176L144 131L153 170L172 226L177 253Q185 272 193 255L190 222L178 166L173 123Q173 95 158 88L137 80Q120 78 122 63Z"/><path fill="none" d="'+(back?'M110 80V204M77 104Q101 136 103 100M143 104Q119 136 117 100M83 212Q110 198 137 212':'M110 112V184M84 97L110 104L136 97M79 195L110 228L141 195')+'"/></g></svg>'+spots.map(([x,y,i])=>'<a aria-label="'+g+' '+regions[i]+'" title="'+regions[i]+'" href="#area/'+i+'" style="left:'+x/2.2+'%;top:'+y/4.48+'%"><span>'+ (i+1)+'</span></a>').join('')+'<small>'+g+'</small></div>';
}
function regionGrid(){return '<div class="zones">'+regions.map((r,i)=>'<a href="#area/'+i+'"><span>'+(i+1)+'</span>'+r+'</a>').join("")+'</div>'}
function recents(){return safeGet("recent",[]).filter(id=>item(id))}
function homepage(){
 const last=recents()[0];
 return '<div class="over">CLINICAL REASONING　 /　 MUSCULOSKELETAL</div><h1>오늘, 다시 볼 증상</h1><p class="intro">질문에서 시작해 검사와 근거까지 살펴보세요.</p><div class="query">'+ico("search")+'<input id="frontsearch" autocomplete="off" type="search" aria-label="통합 검색" placeholder="증상, 검사, 저자, DOI 또는 PMID"></div><div id="frontresults"></div><div id="homeContent"><div class="examples">'+['오금','손저림','무릎 잠김','SLR'].map(x=>anchor("search/"+encodeURIComponent(x),x)).join("")+'</div>'+
 quickHome()+
 (last?'<div class="continue">'+anchor(last+'/resume','이어 읽기　·　'+card(last).label+'　→')+'</div>':'')+
 '<div class="heading"><h2>부위별 핸드북</h2>'+anchor("search","전체 "+state.articles.length+"편 →")+'</div><div class="anatomy"><div class="pair">'+mapFace(false)+mapFace(true)+'</div>'+regionGrid()+'</div>'+
 '<h2>진료와 학습</h2><div class="toolset">'+["tests","papers","practice","recent"].map((k,i)=>'<a href="#'+k+'">'+ico(k)+'<b>'+modes[k]+'</b><small>'+[db.tests.length+"가지 검사와 기능 평가",Object.keys(db.papers).length+"건의 연구와 지침","먼저 생각하고 해설 열기","최근 읽은 글과 주간 복습"][i]+'</small></a>').join("")+'</div><h2>최근 발행</h2>'+state.articles.slice().sort((a,b)=>(b.publishedAt||b.date).localeCompare(a.publishedAt||a.date)).slice(0,3).map(a=>jumpCard(a.id)).join('')+'</div>';
}

function paperType(p){
 let v=p.title;
 if(/guideline|revision 20|consensus|best practice|diagnostic criteria|fundamental guide/i.test(v))return "지침·합의";
 if(/meta.analysis|systematic|scoping review/i.test(v))return "문헌고찰";
 if(/randomi[sz]|clinical trial/i.test(v))return "임상시험";
 if(/diagnost|accuracy|validity/i.test(v))return "진단·측정";
 return "기타 연구"
}
function papersHtml(keys){
 return keys.map(k=>{
  const p=db.papers[k];
  return '<article class="study"><small>'+paperType(p)+'　'+el(p.author||"")+(p.articles.length>1?'　·　'+p.articles.length+'편에 인용':'')+'</small><b>'+el(p.title)+'</b><p><a target="_blank" rel="noopener" href="https://doi.org/'+el(p.doi)+'">'+el(p.doi)+'</a> '+(!k.includes("/")?'<a target="_blank" rel="noopener" href="'+refLink(k)+'">PMID '+k+'</a>':'')+'</p><div class="examples">'+p.articles.map(i=>anchor(i+'/evidence',card(i).label)).join("")+'</div></article>'
 }).join("")||"<p>일치하는 문헌이 없습니다.</p>"
}
function testsHtml(q,region){
 let ts=db.tests.filter(t=>(!region||region===t.region)&&has(norm(Object.values(t).join(" ")),terms(q)));
 return ts.map(t=>'<details class="study"><summary><small>'+el(t.region)+'</small><b>'+el(t.name)+'</b><span>'+el(t.why)+'</span></summary>'+
 [["자세와 진행",t.how],["해석과 함정",t.meaning],["검사 근거",t.stats],["중단·주의",t.stop]].map(([k,v])=>'<p><strong>'+k+'</strong>　'+el(v)+'</p>').join("")+
 t.refs.map(k=>'<a target="_blank" rel="noopener" href="'+refLink(k)+'">'+(k.startsWith("PMC")?"":"PMID ")+el(k)+'</a>').join('　')+'<div class="examples">'+t.articles.map(i=>anchor(i+'/full',card(i).label)).join('')+'</div></details>').join('')||'<p>이 조건에 해당하는 검사가 없습니다.</p>';
}
function practice(id){
 const c=card(id);
 return '<div class="caselearn"><small>가상 증례　/　'+el(c.region)+'</small><h2>'+el(c.label)+'</h2><p>'+el(c.story)+'</p><b>어떤 단서가 처음 판단을 바꿀까요?</b><details><summary>첫 질문과 추론 해설 펼치기</summary><blockquote>'+el(c.ask)+'</blockquote><p>'+el(c.reason)+'</p><p><b>다음 방문</b>　'+el(c.track)+'</p><div class="alarm">'+el(c.alert)+'</div><p>'+el(c.limit)+'</p>'+anchor(id+'/full','원문으로 읽기 →')+'</details></div>'
}
function browsePage(page,param){
 if(Object.hasOwn(pocketPages,page)){pocketView(page,param);return}
 const kind=page==='area'?'search':page,area=page==='area'?regions[+param]||'':'',q=page==='search'?param||'':'';
 let head='<div class="over">'+anchor("home","임상 추론 브리핑")+'　/　'+modes[kind]+'</div>';
 $("#currentTitle").textContent=modes[kind]||"홈";document.title=$("#currentTitle").textContent+" · 임상 추론 브리핑";
 if(kind==='home'){hub.innerHTML=homepage();return}
 head+='<h1>'+modes[kind]+'</h1>';
 if(kind==="recent"){
  const last=recents(),marks=state.annotations,week=marks.filter(m=>Date.now()-Date.parse(m.createdAt)<=604800000);
  hub.innerHTML=head+'<h2>지난 7일에 표시한 문장</h2>'+week.map(a=>'<button class="review-line" data-week="'+el(a.id)+'">'+el(a.quote)+'<small>'+el(a.articleTitle)+'</small></button>').join('')+
  (!week.length?"<p>최근 7일간 저장한 문장이 없습니다.</p>":"")+'<h2>최근 읽은 글</h2>'+last.map(id=>anchor(id+'/resume',card(id).label+'　→','pathlink')).join('')+(last.length?'':'<p>글을 열면 여기에서 이어 읽을 수 있습니다.</p>');return;
 }
 if(kind==="practice"){
  let i=Number.isFinite(+param)?Number(param):0;i=Math.abs(Math.trunc(i))%state.articles.length;
  let a=state.articles[i];hub.innerHTML=head+practice(a.id)+'<div class="examples">'+anchor("practice/"+((i+1)%state.articles.length),"다음 증례 →")+anchor(a.id+"/evidence","문헌 검토")+'</div><h2>다른 증례</h2>'+state.articles.map((a,i)=>anchor('practice/'+i,card(a.id).label,'pathlink')).join("");return;
 }
 let choices=kind==="papers"?["지침·합의","문헌고찰","임상시험","진단·측정","기타 연구","재인용"]:regions;
 hub.innerHTML=head+'<p class="intro">'+({search:'증상·검사·본문 문장·논문 번호로 찾습니다.',tests:'의료진용 참고 자료입니다. 검사별 목적과 중단 기준을 먼저 확인하세요.',papers:'DOI와 PMID로 묶었습니다. 연구 분류는 제목 기준이며, 전문 검토 여부는 개별 원고에서 확인하세요.'}[kind])+'</p><div class="query">'+ico("search")+'<input type="search" id="finder" placeholder="검색" aria-label="'+modes[kind]+' 검색" value="'+el(q)+'"><select aria-label="검색 범위" id="filter"><option value="">전체</option>'+choices.map(x=>'<option '+(area===x?'selected':'')+'>'+x+'</option>').join("")+'</select></div><div id="hits"></div>';
 function display(){
   let term=$("#finder").value,group=$("#filter").value;
   if(kind==="papers"){
    let keys=Object.keys(db.papers).filter(k=>{
     const p=db.papers[k];
     return (!group||(group==="재인용"?p.articles.length>1:paperType(p)===group))&&has(norm(paperInfo(k)+p.articles.map(i=>card(i).region+article(i).title).join(" ")),terms(term))
    });
    $("#hits").innerHTML='<div class="tiny">문헌 '+keys.length+'건</div>'+papersHtml(keys)
   }else $("#hits").innerHTML=kind==="tests"?testsHtml(term,group):showList(term,group)
 }
 $("#filter").onchange=display;$("#finder").oninput=display;display();
}
function pageSections(){return all(".consult,.section,.refs:not(.section)",mount)}
function buildOutline(){
 outline.innerHTML="";
 pageSections().forEach((s,i)=>{
   s.id="section-"+i;
   s.dataset.sectionTitle=s.dataset.sectionTitle||s.querySelector('h2,h3')?.textContent||"참고문헌";
   const a=document.createElement("a");a.href="#"+state.active.id+"/s"+i;
   a.dataset.target=s.id;a.textContent=s.dataset.sectionTitle;
   outline.appendChild(a)
 });
 $("#jump").innerHTML='<option value="">이 글의 목차</option>'+pageSections().map((s,i)=>'<option value="s'+i+'">'+el(s.dataset.sectionTitle)+'</option>').join("");
}
function viewArticle(mode){
 const a=state.active,c=card(a.id),r=item(a.id);
 let m=/^s\d+$/.test(mode)||mode==="resume"?"full":mode||"quick";
 const compact=Object.hasOwn(speeds,m);
 if(!compact&&!["full","case","evidence","quick"].includes(m))m="quick";
 document.body.dataset.mode=compact?"short":m;
 $("#readtabs").innerHTML=[['quick','진료 요약'],['case','증례 학습'],['evidence','근거 검토'],['full','전체 원고']].map(([v,k])=>'<a class="'+(m===v||(compact&&v==="quick")?'selected':'')+'" href="#'+a.id+(v==='quick'?'':'/'+v)+'">'+k+'</a>').join("");
 const view=$("#studyView");view.hidden=m==="quick"||m==="full";
 const studyLinks=r.topics.map(([h],i)=>[h,i]).filter(([h,i])=>i&&/연구|근거|RCT|고찰|메타|지침|참고문헌|202[0-9]|review|진단정확도/i.test(h)).map(([h,i])=>anchor(a.id+"/s"+i,h,'pathlink')).join("");
 view.innerHTML=compact?snippet(a.id,m,true):m==="case"?practice(a.id):m==="evidence"?'<div class="over">근거와 적용 범위</div><h2>'+el(c.label)+'</h2><div class="alarm">'+el(c.limit)+'</div>'+studyLinks+papersHtml(r.refs):"";
 $("#readmore").innerHTML='<div class="examples">'+anchor(a.id+'/full','전체 원고 읽기 →')+anchor(a.id+'/case','증례 연습')+'</div><h3>이 글과 연결된 검사</h3>'+db.tests.filter(t=>t.articles.includes(a.id)).map(t=>anchor('tests/'+encodeURIComponent(t.name.split(" · ")[0]),t.name,'pathlink')).join("")+
 '<h3>같은 부위의 다른 질문</h3>'+state.articles.filter(x=>x.id!==a.id&&card(x.id).region===c.region).slice(0,4).map(x=>jumpCard(x.id)).join("");
 if(!db.tests.some(t=>t.articles.includes(a.id)))$("#readmore").firstElementChild.nextElementSibling.remove();
 const target=mode==="resume"?safeGet("position",{})[a.id]:mode;
 requestAnimationFrame(()=>{
  if(a.id!==state.active?.id)return;
  if(/^s\d+$/.test(target))$("#section-"+target.slice(1))?.scrollIntoView({behavior:"instant"});
  else window.scrollTo({top:0,behavior:"instant"});
  if(state.jumpAnnotation){let id=state.jumpAnnotation;state.jumpAnnotation=null;setTimeout(()=>scrollToAnnotation(id),90)}
  updateProgress();updateOutline()
 });
}
async function route(){
 if(!state.articles.length)return;
 const ticket=++serial;state.viewDay=dayKST();
 let [id,mode=""]=location.hash.slice(1).split("/");
 try{mode=decodeURIComponent(mode)}catch{mode=""}
 const a=article(id);
 closeMenu();hideAnnotationToolbar();closeVault();
 $("#progressBar").style.width="0%";$("#jump").value="";
 document.body.classList.toggle("reading",!!a);
 $("#hub").hidden=!!a;$(".stage").hidden=!a;
 all("#dock a").forEach(x=>x.classList.toggle("on",x.hash==="#"+(a||id==="area"?'search':id||"home")));
 if(a)hub.replaceChildren();
 if(!a){
   state.active=null;mount.replaceChildren();outline.replaceChildren();
   $("#studyView").replaceChildren();$("#readmore").replaceChildren();$("#readtabs").replaceChildren();
   browsePage(["search","papers","tests","practice","recent","area",...Object.keys(pocketPages)].includes(id)?id:"home",mode);
   if(id==="tests"&&mode){$("#finder").value=mode;$("#finder").dispatchEvent(new Event("input"));(all("#hits details").find(x=>x.querySelector("summary b").textContent===mode)||$("#hits details"))?.setAttribute("open","")}
   renderArchive();window.scrollTo({top:0,behavior:"instant"});return
 }
 try{
  if(state.active?.id!==id||mount.dataset.ready!==id){
   mount.removeAttribute("data-ready");mount.textContent="본문을 여는 중입니다…";
   const res=await fetch(a.file,{cache:"no-store"});if(!res.ok)throw Error("원고 불러오기 실패");
   const body=await res.text();if(ticket!==serial)return;
   state.active=a;mount.innerHTML=body;mount.dataset.ready=id;
   const intro=mount.querySelector(".hero");if(intro)intro.insertAdjacentHTML("beforebegin",'<div class="length-choice">'+timeNav(id,"")+'</div>');
   const deck=mount.querySelector(".deck");if(deck){const label=document.createElement("span");label.className="caseflag";label.textContent="가상 증례";deck.prepend(label)}
   for(const img of all("img",mount)){const ratio=db.dimensions?.[img.getAttribute("src")];if(ratio)img.style.aspectRatio="auto "+ratio}
   enhanceTables();buildOutline();buildNav();renderAnnotations();renderVault();
  }
  $("#currentTitle").textContent=card(id).label;document.title=card(id).label+" · 임상 추론 브리핑";
  keep("recent",[a.id,...recents().filter(x=>x!==a.id)].slice(0,32));
  renderArchive();viewArticle(mode)
 }catch(e){if(ticket===serial){console.error(e);mount.textContent="본문을 열 수 없습니다. 연결 상태를 확인해 주세요."}}
}
document.addEventListener("input",e=>{
 if(e.target.id!=="frontsearch")return;
 let q=e.target.value.trim();$("#homeContent").hidden=!!q;$("#frontresults").innerHTML=q?showList(q):"";
});
document.addEventListener("click",e=>{
 let t=e.target.closest("a,button");if(!t)return;
 if(t.hasAttribute("data-vault-open")){e.preventDefault();openVault();return}
 if(t.dataset.week){jumpToAnnotation(t.dataset.week);return}
 if(t.hash&&t.hash===location.hash&&t.getAttribute("href").startsWith("#")){e.preventDefault();route()}
});
$("#jump").onchange=e=>{if(e.target.value&&state.active){const hash="#"+state.active.id+"/"+e.target.value;if(location.hash===hash)route();else location.hash=hash}e.target.value=""};
function enhanceTables(){
  mount.querySelectorAll("table").forEach(table=>{
    const headers=[...table.querySelectorAll("thead th")].map(th=>th.textContent.trim());
    table.querySelectorAll("tbody tr").forEach(row=>{
      [...row.children].forEach((cell,i)=>{
        if(i>0&&headers[i])cell.dataset.label=headers[i];
      });
    });
  });
}

function updateOutline(){
  let current=null;
  pageSections().filter(s=>s.getClientRects().length).forEach(s=>{
    if(s.getBoundingClientRect().top<=192)current=s;
  });
  outline.querySelectorAll("a").forEach(a=>{
    a.classList.toggle("active",!!current&&a.dataset.target===current.id);
  });
}

function buildNav(){
  const nav=mount.querySelector("[data-article-nav]");
  if(!nav)return;
  const i=state.articles.findIndex(a=>a.id===state.active.id);
  const newer=state.articles[i-1],older=state.articles[i+1];
  nav.innerHTML="";
  nav.append(makeNav(older,"이전 글"),makeNav(newer,"다음 글"));
}

function makeNav(article,kicker){
  const a=document.createElement("a");
  a.className="nav-btn";
  if(article){
    a.href="#"+article.id;
    a.innerHTML='<div class="nav-kicker">'+kicker+'</div><div class="nav-title">'+article.title+"</div>";
  }else{
    a.href="#";
    a.style.opacity=".35";
    a.onclick=e=>e.preventDefault();
    a.innerHTML='<div class="nav-kicker">'+kicker+'</div><div class="nav-title">없음</div>';
  }
  return a;
}

function updateProgress(){
  if(!mount.offsetHeight||!state.active)return;
  const start=mount.getBoundingClientRect().top+scrollY;
  const h=mount.offsetHeight-innerHeight;
  const p=h<=0?1:(scrollY-start+75)/h;
  $("#progressBar").style.width=Math.max(0,Math.min(1,p))*100+"%";
}

function openMenu(){archive.classList.add("open");backdrop.classList.add("show")}
function closeMenu(){archive.classList.remove("open");backdrop.classList.remove("show")}
function toast(msg){
  toastEl.textContent=msg;
  toastEl.classList.add("show");
  clearTimeout(window._tt);
  window._tt=setTimeout(()=>toastEl.classList.remove("show"),1800);
}

async function copyText(t){
  try{
    await navigator.clipboard.writeText(t);
  }catch(e){
    const ta=document.createElement("textarea");
    ta.value=t;document.body.appendChild(ta);ta.select();document.execCommand("copy");ta.remove();
  }
}

function stablePermalink(){
  return location.origin+location.pathname+(location.hash||"#"+state.active.id);
}

async function standaloneHtml(){
  if(!state.cssText){
    state.cssText=await (await fetch("assets/styles.css")).text();
  }
  const article=mount.cloneNode(true);
  article.querySelector(".length-choice")?.remove();
  const nav=article.querySelector("[data-article-nav]");
  if(nav)nav.remove();
  await Promise.all([...article.querySelectorAll("img[src]")].map(async img=>{
    const url=new URL(img.getAttribute("src"),document.baseURI).href;
    try{
      const res=await fetch(url);
      if(!res.ok)throw new Error("image export failed");
      const blob=await res.blob();
      img.src=await new Promise((resolve,reject)=>{
        const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(blob);
      });
    }catch(e){img.src=url;}
  }));
  article.querySelectorAll("a[href]").forEach(a=>{
    a.href=new URL(a.getAttribute("href"),document.baseURI).href;
  });
  const printCss='body{background:#f3f3ef}.article{max-width:920px;margin:40px auto;padding:0 24px}.hero,.body{display:block}.archive,.topbar,.rail{display:none}';
  return '<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+
    escapeHtml(state.active.title)+'</title><style>'+state.cssText+"\n"+printCss+'</style></head><body><main class="article">'+article.innerHTML+
    '</main></body></html>';
}

function escapeHtml(s){
  return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]));
}


function loadAnnotations(){
  try{
    const raw=localStorage.getItem(ANNOTATION_KEY);
    state.annotations=raw?JSON.parse(raw):[];
    if(!Array.isArray(state.annotations))state.annotations=[];
  }catch(e){state.annotations=[];}
  updateVaultCount();
}

function persistAnnotations(){
  try{localStorage.setItem(ANNOTATION_KEY,JSON.stringify(state.annotations))}catch{alert("기기 저장에 실패했습니다. 현재 기록을 백업하세요.")}
  updateVaultCount();
  renderVault();
}

function updateVaultCount(){
  if(vaultCount)vaultCount.textContent=String(state.annotations.length);
}

function articleTextNodes(){
  const walker=document.createTreeWalker(mount,NodeFilter.SHOW_TEXT,{
    acceptNode(node){
      if(!node.nodeValue||!node.nodeValue.length)return NodeFilter.FILTER_REJECT;
      const p=node.parentElement;
      if(!p||p.closest(".annotation-toolbar,.annotation-vault,script,style"))return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  const nodes=[];let n;
  while(n=walker.nextNode())nodes.push(n);
  return nodes;
}

function offsetsFromRange(range){
  const nodes=articleTextNodes();
  let cursor=0,start=null,end=null;
  for(const n of nodes){
    const len=n.nodeValue.length;
    if(n===range.startContainer)start=cursor+range.startOffset;
    if(n===range.endContainer)end=cursor+range.endOffset;
    cursor+=len;
  }
  return start===null||end===null?null:{start,end};
}

function rangeFromOffsets(start,end){
  const nodes=articleTextNodes();
  const range=document.createRange();
  let cursor=0,startNode=null,endNode=null,startOffset=0,endOffset=0;
  for(const n of nodes){
    const next=cursor+n.nodeValue.length;
    if(startNode===null&&start>=cursor&&start<=next){
      startNode=n;startOffset=Math.min(n.nodeValue.length,start-cursor);
    }
    if(endNode===null&&end>=cursor&&end<=next){
      endNode=n;endOffset=Math.min(n.nodeValue.length,end-cursor);
      break;
    }
    cursor=next;
  }
  if(!startNode||!endNode)return null;
  try{
    range.setStart(startNode,startOffset);
    range.setEnd(endNode,endOffset);
    return range;
  }catch(e){return null;}
}

function resolveAnnotationRange(annotation){
  if(!annotation||annotation.articleId!==state.active?.id)return null;
  let range=rangeFromOffsets(annotation.start,annotation.end);
  if(range&&range.toString()===(annotation.raw||annotation.quote))return range;
  const full=mount.textContent||"";
  const quote=annotation.raw||annotation.quote||"";
  if(!quote)return null;
  const options=[];for(let x=full.indexOf(quote);x>=0;x=full.indexOf(quote,x+1))options.push(x);
  if(options.length>1&&!annotation.left&&!annotation.right)return null;
  const index=options.sort((a,b)=>{
    const score=x=>(annotation.left&&full.slice(0,x).endsWith(annotation.left)?1e7:0)+(annotation.right&&full.slice(x+quote.length).startsWith(annotation.right)?1e7:0)-Math.abs(x-annotation.start);
    return score(b)-score(a)
  })[0]??-1;
  if(index<0)return null;
  range=rangeFromOffsets(index,index+quote.length);
  if(range){
    annotation.start=index;annotation.end=index+quote.length;
  }
  return range;
}

function renderAnnotations(){
  if(!state.active)return;
  const groups={mint:[],pink:[],highlight:[],underline:[],note:[],save:[]};
  const names={mint:"cr-mint",pink:"cr-pink",highlight:"cr-highlight",underline:"cr-underline",note:"cr-note",save:"cr-save"};
  if(CSS.highlights){
    Object.values(names).forEach(name=>CSS.highlights.delete(name));
    state.annotations.filter(a=>a.articleId===state.active.id).forEach(a=>{
      const range=resolveAnnotationRange(a);
      if(range&&groups[a.type])groups[a.type].push(range);
    });
    Object.entries(groups).forEach(([type,ranges])=>{
      if(ranges.length)CSS.highlights.set(names[type],new Highlight(...ranges));
    });
  }
}

function selectionPayload(){
  const sel=window.getSelection();
  if(!sel||sel.rangeCount===0||sel.isCollapsed)return null;
  const range=sel.getRangeAt(0);
  if(!mount.contains(range.commonAncestorContainer))return null;
  const quote=sel.toString().replace(/\s+/g," ").trim();
  if(!quote||quote.length<2)return null;
  const offsets=offsetsFromRange(range);
  if(!offsets)return null;
  return {quote,start:offsets.start,end:offsets.end,range:range.cloneRange()};
}

function showAnnotationToolbar(){
  const payload=selectionPayload();
  if(!payload){hideAnnotationToolbar();return;}
  state.pendingSelection=payload;
  const rect=payload.range.getBoundingClientRect();
  annotationToolbar.hidden=false;
  annotationToolbar.classList.add("show");
  const w=annotationToolbar.offsetWidth||360;
  const left=Math.max(10,Math.min(innerWidth-w-10,rect.left+rect.width/2-w/2));
  const top=Math.max(68,rect.top-54);
  annotationToolbar.style.left=left+"px";
  annotationToolbar.style.top=top+"px";
}

function hideAnnotationToolbar(){
  if(!annotationToolbar)return;
  annotationToolbar.classList.remove("show");
  annotationToolbar.hidden=true;
}

function addAnnotation(type,note=""){
  const p=state.pendingSelection;
  if(!p||!state.active)return;
  const annotation={
    id:"ann-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,7),
    articleId:state.active.id,articleTitle:state.active.title,articleDate:state.active.date,
    type,quote:p.quote,start:p.start,end:p.end,note,raw:p.range.toString(),left:mount.textContent.slice(Math.max(0,p.start-30),p.start),right:mount.textContent.slice(p.end,p.end+30),
    createdAt:new Date().toISOString()
  };
  state.annotations.unshift(annotation);
  persistAnnotations();
  renderAnnotations();
  window.getSelection()?.removeAllRanges();
  state.pendingSelection=null;
  hideAnnotationToolbar();
  toast(type==="highlight"?"형광펜으로 표시했습니다.":type==="underline"?"밑줄을 저장했습니다.":type==="note"?"메모를 저장했습니다.":"보관함에 넣었습니다.");
}

function annotationLabel(type){
  return ({mint:"초록 형광펜",pink:"분홍 형광펜",highlight:"노랑 형광펜",underline:"밑줄",note:"메모",save:"보관"})[type]||type;
}

function openVault(filter=state.vaultFilter||"all"){
  state.vaultFilter=filter;
  renderVault();
  annotationVault.classList.add("open");
  annotationVault.setAttribute("aria-hidden","false");
  annotationBackdrop.classList.add("show");
  hideAnnotationToolbar();
}

function closeVault(){
  annotationVault.classList.remove("open");
  annotationVault.setAttribute("aria-hidden","true");
  annotationBackdrop.classList.remove("show");
}

function renderVault(){
  if(!vaultList)return;
  document.querySelectorAll("[data-vault-filter]").forEach(b=>b.classList.toggle("active",b.dataset.vaultFilter===state.vaultFilter));
  const rows=state.annotations.filter(a=>(state.vaultFilter==="all"||a.type===state.vaultFilter||state.vaultFilter==="highlight"&&["mint","pink"].includes(a.type))&&norm([a.quote,a.note,a.articleTitle].join(" ")).includes(norm($("#noteFind").value)));
  vaultList.innerHTML="";
  if(!rows.length){
    vaultList.innerHTML='<div class="vault-empty">이 조건에 저장된 문장이 없습니다.<br>본문에서 문장을 드래그하면 형광펜·밑줄·메모·보관을 사용할 수 있습니다.</div>';
    return;
  }
  rows.forEach(a=>{
    const card=document.createElement("article");
    card.className="vault-item";
    card.innerHTML='<div class="vault-item-top"><span class="vault-kind kind-'+a.type+'">'+annotationLabel(a.type)+'</span><span class="vault-date">'+escapeHtml(a.articleDate||"")+'</span></div>'+
      '<div class="vault-article">'+escapeHtml(a.articleTitle||"")+'</div>'+
      '<blockquote>'+escapeHtml(a.quote||"")+'</blockquote>'+
      (a.note?'<div class="vault-note">'+escapeHtml(a.note)+'</div>':"")+
      '<div class="vault-item-actions"><button type="button" data-jump="'+a.id+'">원문 위치</button>'+
      (a.type==="note"?'<button type="button" data-edit-note="'+a.id+'">메모 수정</button>':"")+
      '<button type="button" class="danger" data-delete-ann="'+a.id+'">삭제</button></div>';
    vaultList.appendChild(card);
  });
}

function scrollToAnnotation(id){
  const a=state.annotations.find(x=>x.id===id);
  if(!a)return;
  const range=resolveAnnotationRange(a);
  if(!range){toast("원문에서 이 위치를 찾지 못했습니다.");return;}
  const el=range.startContainer.parentElement;
  if(el)el.scrollIntoView({behavior:"smooth",block:"center"});
  try{
    const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);
    setTimeout(()=>sel.removeAllRanges(),1100);
  }catch(e){}
}

function jumpToAnnotation(id){
  const a=state.annotations.find(x=>x.id===id);
  if(!a)return;
  closeVault();
  if(!article(a.articleId)){toast("보관된 원고를 찾을 수 없습니다.");return}
  if(state.active?.id===a.articleId&&document.body.dataset.mode==="full"){
    scrollToAnnotation(id);
  }else{
    state.jumpAnnotation=id;
    location.hash=a.articleId+"/full";
  }
}

function deleteAnnotation(id){
  state.annotations=state.annotations.filter(a=>a.id!==id);
  persistAnnotations();renderAnnotations();toast("표시를 삭제했습니다.");
}

function editNote(id){
  const a=state.annotations.find(x=>x.id===id&&x.type==="note");
  if(!a)return;
  noteQuote.textContent=a.quote;
  noteInput.value=a.note||"";
  noteDialog.dataset.editId=id;
  noteDialog.showModal();
  setTimeout(()=>noteInput.focus(),50);
}

function openNewNote(){
  if(!state.pendingSelection)return;
  delete noteDialog.dataset.editId;
  noteQuote.textContent=state.pendingSelection.quote;
  noteInput.value="";
  noteDialog.showModal();
  setTimeout(()=>noteInput.focus(),50);
}

async function registerServiceWorker(){
  if("serviceWorker" in navigator){
    try{
      await navigator.serviceWorker.register("./sw.js",{scope:"./",updateViaCache:"none"});
    }catch(e){console.warn("오프라인 준비에 실패했습니다.",e);}
  }
}

const standaloneMode=window.matchMedia("(display-mode: standalone)");
function updateInstallButton(){
  installBtn.hidden=standaloneMode.matches||navigator.standalone===true;
}
standaloneMode.addEventListener("change",updateInstallButton);
updateInstallButton();

window.addEventListener("beforeinstallprompt",e=>{
  e.preventDefault();
  state.installPrompt=e;
  updateInstallButton();
});
window.addEventListener("appinstalled",()=>{
  state.installPrompt=null;
  installBtn.hidden=true;
  toast("앱 설치가 완료되었습니다.");
});
installBtn.addEventListener("click",async()=>{
  if(!state.installPrompt){
    $("#installHelp").showModal();
    return;
  }
  const prompt=state.installPrompt;
  state.installPrompt=null;
  installBtn.disabled=true;
  try{
    await prompt.prompt();
    const choice=await prompt.userChoice;
    installBtn.hidden=choice.outcome==="accepted";
  }catch(e){
    $("#installHelp").showModal();
  }finally{
    installBtn.disabled=false;
  }
});

search.addEventListener("input",e=>renderArchive(e.target.value));
$("#menuBtn").onclick=openMenu;
backdrop.onclick=closeMenu;
$("#copyLinkBtn").onclick=async()=>{
  await copyText(stablePermalink());
  
  toast("이 글의 고정 링크를 복사했습니다.");
};
$("#vaultBtn").onclick=()=>openVault();
$("#vaultCloseBtn").onclick=closeVault;
annotationBackdrop.onclick=closeVault;
$("#vaultFilters").addEventListener("click",e=>{
  const b=e.target.closest("[data-vault-filter]");
  if(b){state.vaultFilter=b.dataset.vaultFilter;renderVault();}
});
vaultList.addEventListener("click",e=>{
  const jump=e.target.closest("[data-jump]");
  const del=e.target.closest("[data-delete-ann]");
  const edit=e.target.closest("[data-edit-note]");
  if(jump)jumpToAnnotation(jump.dataset.jump);
  else if(del)deleteAnnotation(del.dataset.deleteAnn);
  else if(edit)editNote(edit.dataset.editNote);
});
annotationToolbar.addEventListener("pointerdown",e=>e.preventDefault());
annotationToolbar.addEventListener("click",e=>{
  const b=e.target.closest("[data-annotation-type]");
  if(e.target.closest("[data-open-vault]")){openVault();return;}
  if(!b)return;
  if(b.dataset.annotationType==="note")openNewNote();
  else addAnnotation(b.dataset.annotationType);
});
$("#noteCancelBtn").onclick=()=>noteDialog.close();
$("#noteForm").addEventListener("submit",e=>{
  e.preventDefault();
  const editId=noteDialog.dataset.editId;
  const note=noteInput.value.trim();
  if(editId){
    const a=state.annotations.find(x=>x.id===editId);
    if(a){a.note=note;persistAnnotations();renderAnnotations();toast("메모를 수정했습니다.");}
  }else addAnnotation("note",note);
  noteDialog.close();
});
mount.addEventListener("mouseup",()=>setTimeout(showAnnotationToolbar,20));
mount.addEventListener("touchend",()=>setTimeout(showAnnotationToolbar,180),{passive:true});
document.addEventListener("pointerdown",e=>{
  if(annotationToolbar.hidden)return;
  if(!annotationToolbar.contains(e.target)&&!mount.contains(e.target))hideAnnotationToolbar();
});

$("#copyHtmlBtn").onclick=async()=>{
  const html=await standaloneHtml();
  await copyText(html);
  toast("디자인이 포함된 독립 HTML을 복사했습니다.");
};

window.addEventListener("hashchange",route);
window.addEventListener("scroll",()=>{updateProgress();updateOutline();if(!annotationToolbar.hidden)hideAnnotationToolbar()},{passive:true});
window.addEventListener("keydown",e=>{
  if(e.key==="/"&&!e.target.closest("input,textarea,select")){e.preventDefault();search.focus();openMenu()}
  if(e.key==="Escape"){closeMenu();closeVault();hideAnnotationToolbar();if(noteDialog.open)noteDialog.close();search.blur()}
});

function validMark(a){
 return a&&typeof a.id==='string'&&/^ann-[\w-]{1,100}$/.test(a.id)&&typeof a.articleId==="string"&&typeof a.quote==="string"&&a.quote.length>0&&["note","highlight","save","underline","mint","pink"].includes(a.type)&&Number.isSafeInteger(a.start)&&Number.isSafeInteger(a.end)&&a.start>=0&&a.end>a.start&&typeof a.note==="string";
}
$("#noteFind").oninput=renderVault;
$("#backup").onclick=()=>{
 let out=JSON.stringify({format:"clinical-notes-v2",marks:state.annotations,recent:recents(),positions:safeGet("position",{})},null,2);
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([out],{type:"application/json"}));a.download="clinical-notes-"+new Date().toISOString().slice(0,10)+".json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
};
$("#restore").onclick=()=>$("#restoreFile").click();
$("#restoreFile").onchange=async e=>{
 const file=e.target.files[0];if(!file)return;e.target.value="";
 try{
  if(file.size>10000000)throw Error();
  const v=JSON.parse(await file.text());
  if(v.format!=="clinical-notes-v2"||!Array.isArray(v.marks)||!v.marks.every(validMark)||!Array.isArray(v.recent)||!v.positions)throw Error();
  const old=new Map(state.annotations.map(m=>[m.id,m])),add=[];
  for(let mark of v.marks){
   let m={...mark},match=old.get(m.id);
   if(match){if(["quote","note","type","articleId"].every(k=>m[k]===match[k]))continue;
    if([...old.values()].some(a=>a.articleId===m.articleId&&a.type===m.type&&a.note===m.note&&a.quote===m.quote))continue;
    m.id="ann-"+Date.now().toString(36)+"-"+add.length}
   add.push(m);old.set(m.id,m)
  }
  if(!confirm("기존 기록을 보존하고 "+add.length+"개 표시와 읽은 기록을 합칠까요?"))return;
  const combined=[...add,...state.annotations];localStorage.setItem(ANNOTATION_KEY,JSON.stringify(combined));state.annotations=combined;
  const pos=safeGet("position",{});for(let a of state.articles)if(!pos[a.id]&&/^s\d+$/.test(v.positions[a.id]))pos[a.id]=v.positions[a.id];
  keep("position",pos);keep("recent",[...new Set([...recents(),...v.recent.filter(id=>article(id))])].slice(0,32));$("#noteFind").value="";updateVaultCount();renderVault();renderAnnotations();toast("새 표시 "+add.length+"개를 복원했습니다.")
 }catch{toast("백업 파일의 형식 또는 저장 공간을 확인하세요.")}
}
let scrollTimer;
window.addEventListener("scroll",()=>{
 clearTimeout(scrollTimer);
 const id=state.active?.id;
 if(!id||document.body.dataset.mode!=="full")return;
 scrollTimer=setTimeout(()=>{
  if(state.active?.id!==id||document.body.dataset.mode!=="full")return;
  let i=pageSections().findLastIndex(s=>s.getBoundingClientRect().top<=192);
  if(i>=0)keep("position",{...safeGet("position",{}),[id]:"s"+i})
 },180)
},{passive:true});

registerServiceWorker();
init();
