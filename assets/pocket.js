// Public handbook views. Only IDs in the verified index can be rendered.
const pocketPages={rapid:"빠른 진료",compare:"감별 비교표",signals:"위험 신호",library:"포켓북 자료실",daily:"오늘의 복습",changes:"개정 이력"};
const speeds={ten:"10초 핵심",clinic:"30초 카드",brief:"2분 요약"};
function dayKST(now=Date.now()){return Math.floor((now+32400000)/86400000)}
function daySet(day=dayKST()){
 const ids=Object.keys(db.items).sort(),out=[];
 for(let i=0;i<Math.min(3,ids.length);i++)out.push(ids[(day*3+i)%ids.length]);
 return out
}
function quickHome(){
 const ids=daySet(),complete=safeGet("daily",{}),n=complete.day===dayKST()?ids.filter(id=>complete.done?.includes(id)).length:0;
 return '<div class="rush"><div class="over">진료실 빠른 참조　 /　'+state.articles.length+'편</div><h2>빠른 진료</h2><p>증상별 첫 질문과 판단이 달라지는 단서를 찾으세요.</p><div class="speeds">'+Object.entries(speeds).map(([m,t])=>anchor('rapid/'+m,t)).join("")+'</div></div>'+
 '<nav class="shelf" aria-label="자료 찾기">'+[["compare","두 가지 단서 비교","split"],["signals","의뢰와 재평가","alert"],["library","전편·부위별 PDF","papers"],["changes","수정 사항과 출처","recent"]].map(([k,l,i])=>'<a href="#'+k+'">'+ico(i)+'<span><b>'+pocketPages[k]+'</b><small>'+l+'</small></span></a>').join('')+'</nav>'+
 '<a class="daylink" href="#daily"><span><b>오늘의 복습</b><small>'+ids.map(id=>card(id).region).join(" · ")+'</small></span><strong>'+n+' / '+ids.length+'　→</strong></a>'
}
function pairTable(id){
 let q=item(id).brief;
 return '<table class="twoway"><caption>감별 단서</caption><thead><tr>'+q.compare.map(([k])=>'<th scope="col">'+el(k)+'</th>').join('')+'</tr></thead><tbody><tr>'+q.compare.map(([,v])=>'<td>'+el(v)+'</td>').join('')+'</tr></tbody></table>'
}
function testsFor(id){
 let names=db.tests.filter(t=>t.articles.includes(id)).map(t=>anchor("tests/"+encodeURIComponent(t.name),t.name.split(" · ")[0]));
 return '<div class="mini-tests"><b>검사·평가</b> '+names.join(" ")+'</div>'
}
function alertFor(c){return '<div class="caution"><b>안전 확인</b> '+el(c.alert)+'</div>'}
function timeNav(id,mode){
 return '<nav class="speeds" aria-label="요약 길이">'+Object.entries(speeds).map(([k,t])=>'<a href="#'+id+'/'+k+'" '+(mode===k?'aria-current="page"':'')+'>'+t+'</a>').join('')+'</nav>'
}
function snippet(id,kind,alone=false){
 const a=article(id),r=item(id),c=r.card,q=r.brief;
 let two=kind==="brief",compare=kind==="compare";
 let body='<div class="stripe"><span>'+el(c.region)+'　·　'+a.date+'</span>'+(alone?anchor('rapid/'+(kind in speeds?kind:"ten"),"목록 →"):anchor(id+'/brief','2분 요약 ↗'))+'</div>'+
 '<h3>'+anchor(id+'/brief',q.title)+'</h3>';
 if(alone)body+=timeNav(id,kind);
 if(two)body+='<p class="vign"><b>가상 증례</b> '+el(c.story)+'</p>';
 if(kind==='signals')body+=alertFor(c)+'<p class="asking">“'+el(c.ask)+'”</p>';
 else{
  body+='<p class="asking">“'+el(c.ask)+'”</p>';
  body+='<p class="essence">'+el(q.core)+'</p>'+alertFor(c);
  if(kind!=='ten'){
   body+=pairTable(id)+testsFor(id);
   if(two)body+='<p class="actionline"><b>진료 계획</b>'+el(q.action)+'</p>';
   if(!compare)body+='<p class="actionline"><b>재진 지표</b>'+el(c.track)+'</p>';
   if(two)body+='<p class="actionline"><b>근거의 한계</b>'+el(c.limit)+'</p><p class="stamp">요약 개정 '+el(q.updated)+' · 인용 문헌 '+r.refs.length+'건</p>';
  }
 }
 const next=kind==='ten'||kind==='signals'?anchor(id+'/clinic','30초 카드'):anchor(id+'/case','증례 학습');
 return '<article class="mini '+kind+'">'+body+'<div class="minilinks">'+next+anchor(id+'/full','전체 원고')+anchor(id+'/evidence','근거 검토')+'</div></article>'
}
function dayView(){
 const today=dayKST(),ids=daySet(today),k=new Date(today*86400000).toISOString().slice(0,10);
 let prev=safeGet("daily",{}),done=prev.day===today&&Array.isArray(prev.done)?prev.done.filter(id=>ids.includes(id)):[];
 const saved=()=>{keep("daily",{day:today,done});$("#tally").textContent=done.length+" / "+ids.length+"개 확인"};
 hub.insertAdjacentHTML("beforeend",'<div class="dayrow"><span>'+k+'　한국시간</span><b id="tally">'+done.length+' / '+ids.length+'개 확인</b></div><p class="intro">무엇을 먼저 묻고 어떤 경우에 계획을 바꿀지 생각한 뒤 해설을 열어 보세요.</p>'+ids.map((id,i)=>{
  let c=card(id),q=item(id).brief;
  return '<article class="mini quiz"><div class="over">0'+(i+1)+'　/　'+el(c.region)+'　·　가상 증례</div><h3>'+el(q.title)+'</h3><p>'+el(c.story)+'</p><details><summary>첫 질문과 해설 보기</summary><p class="asking">“'+el(c.ask)+'”</p><p>'+el(q.core)+'</p>'+alertFor(c)+'<p>'+el(q.action)+'</p><div class="minilinks">'+anchor(id+'/brief','2분 요약')+anchor(id+'/evidence','근거 검토')+'</div></details><label><input type="checkbox" data-learn="'+id+'" '+(done.includes(id)?'checked':'')+'> 복습 완료</label></article>'
 }).join(''));
 all("[data-learn]").forEach(b=>b.onchange=()=>{if(dayKST()!==today){route();return}done=all("[data-learn]:checked").map(e=>e.dataset.learn);saved()})
}
function libraryView(){
 const p=db.pocket;
 hub.insertAdjacentHTML("beforeend",'<p class="intro">진료 전에는 부위별 요약을, 한 번에 읽으려면 전편을 선택하세요. PDF의 원고와 근거 링크는 온라인에서 열립니다.</p><p class="stamp">개정 '+el(p.date)+' · 판본 '+el(p.edition)+'</p><div class="downloads">'+p.books.map((b,i)=>'<article class="book"><div><small>'+(i?'부위별 요약':'통합 요약집')+'</small><h3>'+(i?el(b.area):'근골격계 진료 첫 질문')+'</h3><span>'+b.ids.length+'편　·　PDF</span></div><div class="dl"><a href="'+b.path+'" target="_blank" rel="noopener">열기 ↗</a><a href="'+b.path+'" download="임상추론_'+el(b.area)+'_'+p.date+'.pdf">저장 ↓</a></div></article>').join("")+'</div><div class="examples">'+anchor("rapid","빠른 진료")+anchor("changes","개정 이력")+'</div>')
}
function pocketView(key,param){
 const home=anchor('home','임상 추론 브리핑'),name=pocketPages[key];
 document.title=name+" · 임상 추론 브리핑";$("#currentTitle").textContent=name;
 hub.innerHTML='<div class="over">'+home+'　/　진료 자료</div><h1>'+name+'</h1>';
 if(key==='daily'){dayView();return}
 if(key==='library'){libraryView();return}
 if(key==='changes'){
   hub.insertAdjacentHTML("beforeend",'<p class="intro">원고 교정과 근거의 변화를 구분합니다. 요약본은 각 원고의 근거 검토 화면과 연결됩니다.</p>'+db.pocket.updates.map(x=>'<article class="mini"><div class="over">'+el(x.date)+'　/　'+el(x.kind)+'</div><h3>'+el(x.title)+'</h3><p>'+el(x.note)+'</p>'+x.ids.map(id=>anchor(id+"/evidence",item(id).brief.title,'pathlink')).join("")+'</article>').join("")+'<div class="examples">'+anchor("library","포켓북 자료실")+'<a href="https://github.com/pjg605-debug/clinical-reasoning/commits/main/" target="_blank" rel="noopener">저장소 변경 기록 ↗</a></div>');return
 }
 const fast=key==='rapid',mode=fast&&Object.hasOwn(speeds,param)?param:fast?'ten':key;
 const help={rapid:'시간은 읽는 분량을 가늠하는 기준입니다.',compare:'두 단서는 함께 나타날 수 있습니다. 단독 확진 기준으로 사용하지 마세요.',signals:'응급 의뢰와 재평가가 필요한 상황을 글별로 모았습니다. 모든 위험 신호를 포함하지 않습니다.'};
 const remembered=state.quickFilter||{area:"",q:""};
 hub.insertAdjacentHTML('beforeend','<p class="intro">'+help[key]+'</p>'+(fast?timeNav('rapid',mode):'')+
 '<div class="query quickquery">'+ico("search")+'<input type="search" id="rapidSearch" placeholder="증상 · 검사 · 키워드" aria-label="요약 검색"><select id="rapidArea" aria-label="부위 선택"><option value="">모든 부위</option>'+regions.map(z=>'<option>'+el(z)+'</option>').join("")+'</select></div>'+
 '<div class="filterLine"><b aria-live="polite" id="miniCount"></b><button type="button" id="resetMini">초기화</button></div><div id="rapidList"></div>');
 let field=$("#rapidSearch"),area=$("#rapidArea");field.value=remembered.q;area.value=remembered.area;
 const display=()=>{
  let q=field.value,g=area.value,words=terms(q);state.quickFilter={area:g,q};
  let ids=state.articles.map(a=>a.id).filter(id=>{
   const r=item(id),c=r.card,t=db.tests.filter(t=>t.articles.includes(id)).map(t=>t.name);
   return (!g||g===c.region)&&has(norm([article(id).title,...article(id).keywords,...Object.values(c),...Object.values(r.brief),...t].join(' ')),words)
  });
  $("#miniCount").textContent=(g||"전체")+"　"+ids.length+"편";
  $("#rapidList").innerHTML=ids.map(id=>snippet(id,mode)).join("")||'<p class="intro">일치하는 글이 없습니다. 부위와 검색어를 확인하세요.</p>'
 };
 field.oninput=area.onchange=display;$("#resetMini").onclick=()=>{field.value=area.value="";display()};display()
}
function refreshDay(){
 if(document.hidden)return;
 let id=location.hash.slice(1).split("/")[0];
 if(state.viewDay!==dayKST()&&["","home","daily"].includes(id)&&state.articles.length&&!$("#frontsearch")?.value)route()
}
document.addEventListener("visibilitychange",refreshDay);
window.addEventListener("pageshow",refreshDay);
setInterval(refreshDay,60000);
