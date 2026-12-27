//! Run in repository root. The index only contains registered public articles.
use regex::Regex;
use scraper::{Html, Selector, ElementRef};
use serde_json::{Value as V,json};
use std::{fs, collections::{BTreeMap, BTreeSet}};
fn read(p:&str)->String{fs::read_to_string(p).unwrap_or_else(|_|panic!("입력 파일 확인: {p}"))}
fn parse(p:&str)->V{serde_json::from_str(&read(p)).expect("JSON 구문")}
fn sel(p:&str)->Selector{Selector::parse(p).unwrap()}
fn clean(e:ElementRef)->String{e.text().collect::<Vec<_>>().join(" ").split_whitespace().collect::<Vec<_>>().join(" ")}
fn main(){
    let articles=parse("articles.json");
    let papers=parse("handbook/papers.json");
    let legacy=parse("handbook/legacy.json"); let cards=parse("handbook/rounds.json");
    let mut ids=BTreeSet::new(); let mut assets=BTreeSet::new();
    let mut index=BTreeMap::new();
    let mut citations:BTreeMap<String,Vec<String>>=BTreeMap::new();
    let mut by_doi=BTreeMap::new();
    for (pm,refdata) in papers.as_object().unwrap(){
        let key=refdata["doi"].as_str().unwrap().to_lowercase();
        assert!(key.starts_with("10.") && by_doi.insert(key,pm).is_none(),"중복 DOI {pm}");
        assert!(pm.chars().all(|c|c.is_ascii_digit()) && refdata["title"].as_str().unwrap().len()>10);
    }
    let reg=Regex::new(r"^[a-z0-9-]+$").unwrap();
    let sw=read("sw.js");
    let visuals=parse("handbook/visuals.json");
    let ratio=Regex::new(r"^[1-9][0-9]*/[1-9][0-9]*$").unwrap();
    let mut dimensions=BTreeMap::new();
    let pm_re=Regex::new(r"^https://pubmed\.ncbi\.nlm\.nih\.gov/([0-9]+)/?").unwrap();
    for item in articles.as_array().unwrap(){
        let id=item["id"].as_str().unwrap();
        assert!(reg.is_match(id)&&ids.insert(id),"중복 ID {id}");
        assert!(item["publicationStatus"]=="published" || (legacy.as_array().unwrap().contains(&item["id"]) && (item["publicationStatus"].is_null() || item["publicationStatus"]=="recovered")),"초안 제외 {id}");
        let p=format!("articles/{id}.html");
        assert_eq!(item["file"],p);
        let html=read(&p);
        assert!(!html.contains("editorial-drafts")&&!html.contains("41758738")&&!html.contains("재탕이 아니다")&&!html.contains("누락 회차 복구"));
        let root=Html::parse_fragment(&html);
        let data=&cards[id];
        let mut topics=vec![];
        for key in ["label","region","ask","reason","story","track","alert","limit"]{
            let text=data[key].as_str().unwrap();
            assert!(!text.is_empty(),"빈 필드 {id}/{key}");
            if key=="ask"||key=="reason"||key=="track"{assert!(html.contains(text),"본문과 요약 불일치 {id}/{key}");}
        }
        assert_eq!(root.select(&sel("h1")).count(),1);
        let mut files=vec![];
        let manifest=visuals[id].as_array().expect("시각 자료 목록 누락");
        assert_eq!(root.select(&sel("img")).count(),manifest.len(),"그림 수 불일치 {id}");
        assert!(root.select(&sel("script,iframe,object,embed,picture,video,[srcset]")).next().is_none(),"외부 임베드 {id}");
        for pic in root.select(&sel("img")){
            let f=pic.attr("src").unwrap();
            assert!(f.starts_with("assets/briefs/")&&!f.contains("..")&&!f.contains("draft")&&pic.attr("alt").is_some(),"이미지 경로·대체텍스트 {id}: {f}");
            assert!(pic.ancestors().filter_map(ElementRef::wrap).any(|e|e.value().name()=="a"&&e.attr("href")==Some(f)),"원본 링크 {f}");
            assert!(fs::metadata(f).unwrap().len()>0 && sw.contains(f),"캐시 누락 {f}");
            let entry=&manifest[files.len()];
            assert_eq!(entry["path"],f,"순서·경로 변경 {id}");
            let size=entry["ratio"].as_str().unwrap();
            assert!(ratio.is_match(size));
            dimensions.insert(f.to_owned(),size.to_owned());
            let git=std::process::Command::new("git").args(["hash-object","--no-filters",f])
                .output().expect("git hash-object");
            assert!(git.status.success() && String::from_utf8(git.stdout).unwrap().trim()==entry["blob"].as_str().unwrap(),"이미지 버전 불일치 {f}");
            assert!(entry["origin"]=="existing" || (entry["origin"]=="approved"
                && entry["approvalRecord"].as_str().is_some_and(|s|!s.trim().is_empty())
                && entry["releaseAuthorized"]==true),"승인 기록 확인 필요 {f}");
            assets.insert(f.to_string());files.push(f.to_string());
        }
        for sec in root.select(&sel(".section,.consult,.refs:not(.section)")){
            let title=sec.select(&sel("h2,h3")).next().map(clean).or_else(||sec.attr("data-section-title").map(String::from)).unwrap_or("진료 요약".into());
            topics.push(json!([title,clean(sec)]));
        }
        assert!(topics.len()>4 && sw.contains(&p),"목차·캐시 {id}");
        let mut refs=vec![];
        for link in root.select(&sel("a[href]")){
            let url=link.attr("href").unwrap();
            let mut key=String::new();
            if let Some(m)=pm_re.captures(url){
                key=m[1].to_string();
                assert!(!papers[&key].is_null(),"PubMed 서지를 먼저 확인하세요 {key}");
            }else if let Some(d)=url.strip_prefix("https://doi.org/"){
                let doi=d.to_lowercase();
                key=by_doi.get(&doi).unwrap_or_else(||panic!("서지 누락 {doi}")).to_string();
            }
            if !key.is_empty()&&!refs.contains(&key){
                citations.entry(key.clone()).or_default().push(id.to_owned());refs.push(key);
            }
        }
        assert!(!refs.is_empty(),"문헌 {id}");
        index.insert(id,json!({"topics":topics,"refs":refs,"images":files,"card":data}));
    }
    let mut library=BTreeMap::new();
    for (key,articles) in citations{
        let mut rec=papers[&key].clone();
        rec["articles"]=json!(articles);library.insert(key,rec);
    }
    let n=library.len();
    let tests=parse("handbook/tests.json");
    let mut names=BTreeSet::new();
    for test in tests.as_array().unwrap(){
        for field in ["name","why","region","how","meaning","stats","stop"]{
            assert!(test[field].as_str().is_some_and(|s|!s.trim().is_empty()),"검사 누락 {field}");
        }
        assert!(names.insert(test["name"].as_str().unwrap()));
        assert!(test["articles"].as_array().is_some_and(|a|!a.is_empty()&&a.iter().all(|id|ids.contains(id.as_str().unwrap()))));
        assert!(test["refs"].as_array().is_some_and(|r|!r.is_empty()&&r.iter().all(|k|k.as_str().is_some_and(|s|s.trim_start_matches("PMC").parse::<u64>().is_ok()))));
    }
    let out=json!({"items":index,"papers":library,"tests":tests,"dimensions":dimensions});
    let encoded=serde_json::to_string(&out).unwrap();
    if std::env::args().any(|s|s=="--check"){
        assert!(read("assets/clinical.json")==encoded,"색인 재생성 필요");
    }else{fs::write("assets/clinical.json",encoded).unwrap();}
    println!("등록 {}편 / 실제 이미지 {}개 / 고유 문헌 {n}건 / 검사 {}개",ids.len(),assets.len(),out["tests"].as_array().unwrap().len());
}
