//! Offline editorial preflight only. Never approves, signs, deploys, or updates a branch.
use serde_json::Value;
use std::{env, fs, path::{Path,Component},process::Command,collections::HashSet};

const REQUIRED:[&str;10]=["body","joints","sides","contact","anatomy","purpose","labels","mobile","source","safety"];

fn text<'a>(v:&'a Value, k:&str)->Result<&'a str,String>{
    v[k].as_str().filter(|s|!s.trim().is_empty()).ok_or_else(||format!("missing {k}"))
}
fn hash(v:&Value,k:&str)->Result<(),String>{
    let s=text(v,k)?;
    if s.len()!=40 || !s.bytes().all(|b|b.is_ascii_hexdigit()){return Err(format!("invalid {k}"))}
    Ok(())
}
fn record(x:&Value)->Result<bool,String>{
    for k in ["tag","version","grade","title","proof","caption","alt","medium","qaScope","reason","relatedArticle","original"]{text(x,k)?;}
    if !matches!(text(x,"grade")?,"A"|"B"|"C"|"D"){return Err("grade".into())}
    hash(x,"originalSHA")?; hash(x,"articleBlob")?;
    if x["releaseApproved"]!=false || x["published"]!=false || x.get("userDecision")!=Some(&Value::Null){return Err("not an unsigned draft".into())}
    let ready=match text(x,"check")? {
        "candidate_review"=>{if !x["blockReason"].is_null()||x["articleId"]!=x["relatedArticle"]||x["figure"].as_u64().unwrap_or(0)<1{return Err("scope".into())}true},
        "hold"|"archive_pending"=>{text(x,"blockReason")?;false},
        _=>return Err("unknown status".into())
    };
    if x["references"].as_array().map_or(true,|a|!a.iter().any(|v|v.as_str().is_some_and(|s|s.starts_with("https://")))){return Err("references".into())}
    let files=x["files"].as_array().filter(|f|!f.is_empty()).ok_or("files")?;
    let card=x["chart"].is_array() && files.iter().all(|f|f["path"].as_str().is_some_and(|p|p.ends_with(".svg")));
    if x["sourceStatus"]=="truncated_webp"&&ready{return Err("broken source".into())}
    for (idx,k) in REQUIRED.iter().enumerate(){
        match text(&x["qa"],k)? {
           "pass"=>{},
           "n/a" if idx<5 && card=>{},
           "hold" if !ready=>{},
           _=>return Err(format!("check {k}"))
        }
    }
    for f in files{
        hash(f,"sha")?;
        let p=Path::new(text(f,"path")?);
        if !p.components().all(|c|matches!(c,Component::Normal(_))){return Err("relative path".into())}
    }
    Ok(ready)
}

fn main()->Result<(),String>{
    let input=env::args().nth(1).ok_or("provide draft manifest path")?;
    let path=Path::new(&input);
    let package:Value=serde_json::from_slice(&fs::read(path).map_err(|e|e.to_string())?).map_err(|e|e.to_string())?;
    if package["releaseApproved"]!=false||package["stage"]!="self_review_only"{return Err("expected self-review only".into())}
    let mut tags=HashSet::new();let mut ready=0;
    let items=package["records"].as_array().filter(|x|!x.is_empty()).ok_or("no records")?;
    let only=env::args().nth(2);let mut matches=0;
    for x in items{
        let tag=text(x,"tag")?;
        if !tags.insert(tag){return Err(format!("duplicate {tag}"))}
        if only.as_deref().is_some_and(|id|id!=tag){continue}
        matches+=1;
        let ok=record(x).map_err(|s|format!("{tag} {s}"))?;
        if ok {ready+=1}else if only.is_some(){return Err(format!("{tag} not eligible"))}
        for f in x["files"].as_array().unwrap(){
            let file=path.parent().unwrap().join(text(f,"path")?);
            let bytes=fs::read(&file).map_err(|e|e.to_string())?;
            if bytes.is_empty(){return Err("empty".into())}
            if let Some(lines)=x["chart"].as_array(){
                let svg=std::str::from_utf8(&bytes).map_err(|e|e.to_string())?;
                if svg.contains("<image")||svg.contains("<script")||svg.contains("<foreignObject")||!lines.iter().all(|t|t.as_str().is_some_and(|t|svg.contains(t.trim_start_matches('!')))){return Err(format!("{tag} chart"))}
            }
            let output=Command::new("git").args(["hash-object","--no-filters","--"]).arg(file).output().map_err(|e|e.to_string())?;
            if !output.status.success() || String::from_utf8_lossy(&output.stdout).trim()!=text(f,"sha")?{return Err(format!("{tag} bytes differ"))}
        }
    }
    if matches==0{return Err("tag not found".into())}
    println!("checked {matches}, eligible for human review {ready}, withheld {}. No publication authority.",matches-ready);Ok(())
}

#[cfg(test)]
mod tests{
    use super::*;
    use serde_json::json;
    fn demo()->Value{
        let mut x=json!({"tag":"test","version":"v1","grade":"D","title":"fixture","proof":"two panels","caption":"pose","alt":"pose","medium":"image","qaScope":"both","reason":"left/right","relatedArticle":"a","articleId":"a","figure":1,"original":"old","originalSHA":"0".repeat(40),"articleBlob":"1".repeat(40),"releaseApproved":false,"published":false,"userDecision":null,"check":"candidate_review","files":[{"path":"image.webp","sha":"2".repeat(40)}],"references":["https://example.org"]});
        for k in REQUIRED{x["qa"][k]=json!("pass");}x
    }
    #[test] fn good(){assert_eq!(record(&demo()),Ok(true));}
    #[test] fn no_skips(){for k in REQUIRED{for v in [Value::Null,json!("hold"),json!("n/a"),json!("unknown")]{let mut x=demo();x["qa"][k]=v;assert!(record(&x).is_err())}}}
    #[test] fn no_implicit_release(){for k in ["releaseApproved","published","userDecision"]{let mut x=demo();x[k]=json!(true);assert!(record(&x).is_err())}}
    #[test] fn no_scope_swap(){let mut x=demo();x["articleId"]=json!("b");assert!(record(&x).is_err());}
    #[test] fn no_unsafe_path(){let mut x=demo();x["files"][0]["path"]=json!("../other");assert!(record(&x).is_err());}
    #[test] fn hold(){let mut x=demo();x["check"]=json!("hold");x["blockReason"]=json!("hand contact");x["qa"]["contact"]=json!("hold");assert_eq!(record(&x),Ok(false));}
}