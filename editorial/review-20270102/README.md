# 2027-01-02 · 회전근개 영상 재평가

[원고](https://pjg605-debug.github.io/clinical-reasoning/#2026-10-10-cuff-imaging-weight/full) · [F067 v4 초안](F067-v4.svg) · [반응형 대안](F067-v4.html) · [대조 기록](audit.json)

공개 변경·사용자 결정·승인 요청 없음. 원본 큐 119개 중 9개 승인, 1개 교체 보존, 109개 미결(삽입 81·미삽입 28). 개별 보류 27건은 미결에 포함. 미삽입 29개, 같은 Git blob 11그룹. 기존 손상 기록 F103·107·111·113 미종결. 전체 32편 중 3편 종결. 3차안과 이전 4차안 5건의 파일 경로·SHA 대조, 2차안은 이력만 유지.

## 그림 1 · F066 · 164174 B

[원본](https://github.com/pjg605-debug/clinical-reasoning/blob/b68c33f08e99f6189fbd3410799a305c1a51d11f/assets/briefs/2026-10-10-cuff-imaging-weight-anatomy.webp) · [3차안](../review-v3/plates/cuff.webp)

교체 권고 · 검증 가능한 3D 자료 필요. 원본 1000×667 오른쪽 어깨 후외측·전면과 관절 단면. 단면에 ‘시상단면’이라고 적혀 있으나 관절와와 상완골두가 좌우로 마주 보는 절단면의 방향·축 표식이 없어 명칭 재검 필요. 극상·극하근건 부착부 경계와 견갑상·액와신경의 깊이, 혈관과의 선후를 이 그림으로 검증할 수 없음. v3 621×614는 뒤쪽 견갑극 아래에서 상완골로 향하는 극하근만 남아 단순해졌지만 본문의 장두건·관절낭·견봉하 공간 비교를 대체하지 못함. 전신·손발·검사 동작·접촉은 국소도라 해당 없음. 단면 방향과 각 표지 끝을 해부 자료와 재대조하고 주석을 분리할 것. 압통점은 통증 단서이지 안전한 자침 경로가 아니다.

## 그림 2 · F068 · 123256 B

[원본](https://github.com/pjg605-debug/clinical-reasoning/blob/b68c33f08e99f6189fbd3410799a305c1a51d11f/assets/briefs/2026-10-10-cuff-imaging-weight-exam.webp) · [3차안](../review-v3/plates/er.webp)

교체 권고 · 검증된 수기 자료 필요. 원본 1200×800 각 컷 2명, 머리·몸통 구분. ① 서 있는 환자 오른쪽으로 보이는 어깨부터 손끝까지 거상, 반대 팔 가림. 검사자 양팔은 아래로 향하고 접촉 없음. ② 누운 환자 왼쪽 어깨→굽힌 팔꿈치→손목, 검사자는 어깨와 손목을 잡으나 손가락이 겹쳐 엄지·손바닥과 회전면 불명. ③ 앉은 환자 왼쪽 주먹, 팔꿈치·손목에 검사자 손이 겹치고 안쪽 화살표가 저항과 동작을 구별하지 않음. 서로 다른 검사이며 증상측·의도적 반대측 명시 없음. v3 1312×1199 두 컷 각 1명, 앉은 자세와 양팔·무릎, 환자 오른쪽 손목 띠와 몸통 옆 수건, 왼손은 왼쪽 넓적다리에 유지. 오른쪽 주먹이 앞에서 바깥으로 이동하나 중간 컷·검사자·고정·저항 부재. 원본과 후보 모두 하체 일부와 발·발가락·접지 및 모든 손가락 연결과 수를 확정할 수 없어 전체 시범 불가. AI 예시이며 실제 환자 사진으로 사용하지 않음.

## 그림 3 · F067 · 1626 B

[원본](https://github.com/pjg605-debug/clinical-reasoning/blob/b68c33f08e99f6189fbd3410799a305c1a51d11f/assets/briefs/2026-10-10-cuff-imaging-weight-decision.svg) · [3차안](../review-v3/cards/067.svg)

원본은 작은 글자와 방향 기호로 판단을 요약했고, v3에서는 발열·열감과 운동 유지, 같은 물건 들기 재진 과제가 빠졌다. 원고 3·7절을 기준으로 분리했다. 인체·동작·해부 없는 직접 조판. 한글 SVG 260/280/328/358px 렌더에서 잘림과 겹침 미관찰. 본문 16px, 260px 폭 환산 14.86px. HTML 본문과 캡션은 16px 설계. 실제 배치 실측은 별개. 360/390px 실제 원고 삽입 실측·임상 문구 최종 대조 및 Rust 개별 검사 미완료. 승인 요청 불가.

## 재검 조건

실제 360/390px 원고 배치(캡션 포함 14px 이상)와 잘림을 확인해야 합니다. Cargo가 없어 전체·개별 검사는 미실행입니다. F067은 보류이므로 개별 통과 대상이 아닙니다. 원고의 근거와 별개로 [무증상 영상 소견 문헌 초록](https://pubmed.ncbi.nlm.nih.gov/41308021/), [BESS 경고](https://bess.ac.uk/wp-content/uploads/2026/03/Subacromial-Shoulder-Pain-2025.pdf), [극하근 자료](https://www.elsevier.com/resources/anatomy/muscular-system/muscles-of-upper-limb/infraspinatus-muscle/20380)를 참고했습니다. 별도 임상 감수나 3D 검증 완료를 의미하지 않습니다.

v2는 보존 이력. 기존 손·좌우·해부·수술·시범은 검증된 원자료와 동작 확인 전 보류. 이전 v4 5건 재집계하지 않음. 다음 원본 대조 10/09 F063·F065·F064.

## 공개 대조

Pages 52116166141 success. 공개 articles.json, clinical, pocket, catalog, sw.js 표시 문자열 길이와 31배 누적값 일치. 32편 90개 src 순서 체크값 565777267 일치. 86개 초기 확인 후 9/20–22의 4개 재확인. 90개 모두 확대 href 일치, 로드 완료와 자연 폭·표시 폭 양수. 회전근개 3장 646px 폭·캡션 대조. 전체 원본의 HTTPS 바이트 대조 아님. 자료실 10종 링크 확인, 각 PDF 내부와 HTTPS 바이너리·오프라인·모바일 실측 미확인. 전일 대비 원고·책 변동 없음.

세 단계 요약·2개 감별 단서·경고 각 32편, 검사 사전 24종과 원고 연결 41건. 아래 ID는 공개 카탈로그 기준이며 PDF 본문 직접 추출은 아닙니다.

- [전편 32편](https://pjg605-debug.github.io/clinical-reasoning/books/all.pdf) · 2026.12.27-2 · 744483 B · 2026-10-18-bfr-rehab · 2026-10-17-carpal-tunnel-cpg · 2026-10-16-ottawa-ankle-rules · 2026-10-15-slr-radicular-pain · 2026-10-14-cervical-radiculopathy-tests · 2026-10-13-hip-osteonecrosis-mri · 2026-10-12-meniscus-exam-mri · 2026-10-11-elbow-function-update · 2026-10-10-cuff-imaging-weight · 2026-10-09-acute-lbp-imaging · 2026-10-08-tmd-chewing · 2026-10-07-plantar-load-update · 2026-10-06-patellar-load · 2026-10-05-ankle-giving-way · 2026-10-04-hip-activity · 2026-10-03-radial-wrist · 2026-10-02-acl-return-control · 2026-10-01-meniscus-root-rehab · 2026-09-30-lbp-reweight · 2026-09-29-pfp-stair-pain · 2026-09-28-achilles-function · 2026-09-27-hamstring-sitting · 2026-09-26-carpal-tinel · 2026-09-25-shoulder-passive-rom · 2026-09-24-tmd-myalgia-opening · 2026-09-23-gtps-lateral-hip · 2026-09-22-walking-leg-pain-stenosis · 2026-09-21-acute-neck-arm-tingling · 2026-09-20-knee-oa-posterior-pain · 2026-09-19-lateral-elbow · 2026-09-18-shoulder · 2026-09-18-plantar
- [목 2편](https://pjg605-debug.github.io/clinical-reasoning/books/neck.pdf) · 2026.12.27-2 · 220690 B · 2026-10-14-cervical-radiculopathy-tests · 2026-09-21-acute-neck-arm-tingling
- [어깨 3편](https://pjg605-debug.github.io/clinical-reasoning/books/shoulder.pdf) · 2026.12.27-2 · 271354 B · 2026-10-10-cuff-imaging-weight · 2026-09-25-shoulder-passive-rom · 2026-09-18-shoulder
- [팔꿈치 2편](https://pjg605-debug.github.io/clinical-reasoning/books/elbow.pdf) · 2026.12.27-2 · 216449 B · 2026-10-11-elbow-function-update · 2026-09-19-lateral-elbow
- [손·손목 3편](https://pjg605-debug.github.io/clinical-reasoning/books/hand.pdf) · 2026.12.27-2 · 281287 B · 2026-10-17-carpal-tunnel-cpg · 2026-10-03-radial-wrist · 2026-09-26-carpal-tinel
- [허리·골반 4편](https://pjg605-debug.github.io/clinical-reasoning/books/back.pdf) · 2026.12.27-2 · 287703 B · 2026-10-15-slr-radicular-pain · 2026-10-09-acute-lbp-imaging · 2026-09-30-lbp-reweight · 2026-09-22-walking-leg-pain-stenosis
- [고관절 4편](https://pjg605-debug.github.io/clinical-reasoning/books/hip.pdf) · 2026.12.27-2 · 282618 B · 2026-10-13-hip-osteonecrosis-mri · 2026-10-04-hip-activity · 2026-09-27-hamstring-sitting · 2026-09-23-gtps-lateral-hip
- [무릎 7편](https://pjg605-debug.github.io/clinical-reasoning/books/knee.pdf) · 2026.12.27-2 · 361492 B · 2026-10-18-bfr-rehab · 2026-10-12-meniscus-exam-mri · 2026-10-06-patellar-load · 2026-10-02-acl-return-control · 2026-10-01-meniscus-root-rehab · 2026-09-29-pfp-stair-pain · 2026-09-20-knee-oa-posterior-pain
- [발목·발 5편](https://pjg605-debug.github.io/clinical-reasoning/books/foot.pdf) · 2026.12.27-2 · 330974 B · 2026-10-16-ottawa-ankle-rules · 2026-10-07-plantar-load-update · 2026-10-05-ankle-giving-way · 2026-09-28-achilles-function · 2026-09-18-plantar
- [턱관절 2편](https://pjg605-debug.github.io/clinical-reasoning/books/jaw.pdf) · 2026.12.27-2 · 225778 B · 2026-10-08-tmd-chewing · 2026-09-24-tmd-myalgia-opening

## 본문별 대조

|원고|큐 연결|실제 삽입|
|---|---:|---:|
|[2026-10-18-bfr-rehab](https://pjg605-debug.github.io/clinical-reasoning/#2026-10-18-bfr-rehab/full)|3|3|
|[2026-10-17-carpal-tunnel-cpg](https://pjg605-debug.github.io/clinical-reasoning/#2026-10-17-carpal-tunnel-cpg/full)|3|3|
|[2026-10-16-ottawa-ankle-rules](https://pjg605-debug.github.io/clinical-reasoning/#2026-10-16-ottawa-ankle-rules/full)|3|3|
|[2026-10-15-slr-radicular-pain](https://pjg605-debug.github.io/clinical-reasoning/#2026-10-15-slr-radicular-pain/full)|3|3|
|[2026-10-14-cervical-radiculopathy-tests](https://pjg605-debug.github.io/clinical-reasoning/#2026-10-14-cervical-radiculopathy-tests/full)|3|3|
|[2026-10-13-hip-osteonecrosis-mri](https://pjg605-debug.github.io/clinical-reasoning/#2026-10-13-hip-osteonecrosis-mri/full)|3|3|
|[2026-10-12-meniscus-exam-mri](https://pjg605-debug.github.io/clinical-reasoning/#2026-10-12-meniscus-exam-mri/full)|3|3|
|[2026-10-11-elbow-function-update](https://pjg605-debug.github.io/clinical-reasoning/#2026-10-11-elbow-function-update/full)|4|4|
|[2026-10-10-cuff-imaging-weight](https://pjg605-debug.github.io/clinical-reasoning/#2026-10-10-cuff-imaging-weight/full)|3|3|
|[2026-10-09-acute-lbp-imaging](https://pjg605-debug.github.io/clinical-reasoning/#2026-10-09-acute-lbp-imaging/full)|3|3|
|[2026-10-08-tmd-chewing](https://pjg605-debug.github.io/clinical-reasoning/#2026-10-08-tmd-chewing/full)|3|3|
|[2026-10-07-plantar-load-update](https://pjg605-debug.github.io/clinical-reasoning/#2026-10-07-plantar-load-update/full)|3|3|
|[2026-10-04-hip-activity](https://pjg605-debug.github.io/clinical-reasoning/#2026-10-04-hip-activity/full)|3|3|
|[2026-10-03-radial-wrist](https://pjg605-debug.github.io/clinical-reasoning/#2026-10-03-radial-wrist/full)|3|3|
|[2026-10-02-acl-return-control](https://pjg605-debug.github.io/clinical-reasoning/#2026-10-02-acl-return-control/full)|3|3|
|[2026-10-01-meniscus-root-rehab](https://pjg605-debug.github.io/clinical-reasoning/#2026-10-01-meniscus-root-rehab/full)|3|3|
|[2026-09-30-lbp-reweight](https://pjg605-debug.github.io/clinical-reasoning/#2026-09-30-lbp-reweight/full)|3|3|
|[2026-09-27-hamstring-sitting](https://pjg605-debug.github.io/clinical-reasoning/#2026-09-27-hamstring-sitting/full)|3|3|
|[2026-09-26-carpal-tinel](https://pjg605-debug.github.io/clinical-reasoning/#2026-09-26-carpal-tinel/full)|3|3|
|[2026-09-25-shoulder-passive-rom](https://pjg605-debug.github.io/clinical-reasoning/#2026-09-25-shoulder-passive-rom/full)|3|3|
|[2026-10-06-patellar-load](https://pjg605-debug.github.io/clinical-reasoning/#2026-10-06-patellar-load/full)|5|5|
|[2026-09-29-pfp-stair-pain](https://pjg605-debug.github.io/clinical-reasoning/#2026-09-29-pfp-stair-pain/full)|3|3|
|[2026-10-05-ankle-giving-way](https://pjg605-debug.github.io/clinical-reasoning/#2026-10-05-ankle-giving-way/full)|3|3|
|[2026-09-28-achilles-function](https://pjg605-debug.github.io/clinical-reasoning/#2026-09-28-achilles-function/full)|2|2|
|[2026-09-24-tmd-myalgia-opening](https://pjg605-debug.github.io/clinical-reasoning/#2026-09-24-tmd-myalgia-opening/full)|2|2|
|[2026-09-23-gtps-lateral-hip](https://pjg605-debug.github.io/clinical-reasoning/#2026-09-23-gtps-lateral-hip/full)|2|2|
|[2026-09-22-walking-leg-pain-stenosis](https://pjg605-debug.github.io/clinical-reasoning/#2026-09-22-walking-leg-pain-stenosis/full)|3|3|
|[2026-09-21-acute-neck-arm-tingling](https://pjg605-debug.github.io/clinical-reasoning/#2026-09-21-acute-neck-arm-tingling/full)|2|2|
|[2026-09-20-knee-oa-posterior-pain](https://pjg605-debug.github.io/clinical-reasoning/#2026-09-20-knee-oa-posterior-pain/full)|2|1|
|[2026-09-19-lateral-elbow](https://pjg605-debug.github.io/clinical-reasoning/#2026-09-19-lateral-elbow/full)|2|2|
|[2026-09-18-shoulder](https://pjg605-debug.github.io/clinical-reasoning/#2026-09-18-shoulder/full)|2|2|
|[2026-09-18-plantar](https://pjg605-debug.github.io/clinical-reasoning/#2026-09-18-plantar/full)|2|2|

## 복습

- [평소 저리던 곳까지 같은 느낌이 재현되나요? 까치발 힘도 달라졌나요?](https://pjg605-debug.github.io/clinical-reasoning/#2026-10-15-slr-radicular-pain/brief)
- [다친 직후와 지금 각각 체중을 싣고 네 걸음을 걸을 수 있었나요?](https://pjg605-debug.github.io/clinical-reasoning/#2026-10-16-ottawa-ankle-rules/brief)
- [낮에도 감각이 둔한가요? 엄지를 벌리거나 작은 물건을 집을 때 힘이 빠지나요?](https://pjg605-debug.github.io/clinical-reasoning/#2026-10-17-carpal-tunnel-cpg/brief)
