# 3차 그림 검수 결과

2026년 12월 27일 · [기준 공개본](https://github.com/pjg605-debug/clinical-reasoning/tree/b68c33f08e99f6189fbd3410799a305c1a51d11f) · [검수 목록](README.md)

| 항목 | 확인 결과 |
|---|---|
| 원본 | 실제 저장소의 119개 경로와 Git 버전 일치. 32편의 본문과 삽입 그림 90개에서 이미지와 확대 링크 일치. 공개 HTTPS 그림 90개 모두 내려받아 Git 버전 일치 확인 |
| 기존 결정 | 승인된 삽입분 9개와 교체 후 보존 1개 제외. 기존 승인 및 공개 변경 0건 |
| 자체 검수 | 대기 중인 본문 81개와 미삽입 28개. 열 수 있는 105개는 그림 및 문구 확인. 미삽입 WebP 4개는 길이 불일치와 렌더링 실패를 확인해 시각 판정 불가로 처리 |
| 본문 81개 | A 3 · B 26 · C 18 · D 34. 재검 후 결정 대기 70개, 추가 검증 11개. 사용자 결정 대기는 여전히 81개 |
| 보관 자료 | 미삽입 28개에 별도 도표 제작. F103·F107·F111·F113은 원본 손상으로 관련 원고 및 보관 자료에서 재구성. 원본 복원이나 승인으로 취급하지 않음 |
| 파일 수와 용도 | 20개 새 이미지 파일을 각 원고 용도에 맞춰 배치. 각 그림의 설명과 승인 범위는 별개. 본문용 도표 29개와 보관용 28개 |
| 가독성 | Chromium 화면 폭 360·390px. 새 SVG 57개 × 2회. 글자 경계 초과 0건, 최소 약 14.35px. 반응형 검수본 109항목, 이미지 배치 53건 로딩, 가로 넘침 0건. 기존 이미지 내부에 박힌 글자나 실제 기기 전체를 같은 수치로 보장하지 않음 |
| 검증 도구 | Rust 단위시험 6개 통과. 보류된 F081 개별 검사 거절, F076 검토 허용, F074 복제본의 바이트가 바뀌면 거절. 승인 권한 없음 |

## 검수 중 제외한 표현

- 무릎 시연 첫 시안은 검사자의 손과 환자 발이 겹쳤습니다. 새로 만든 굽힘 시범과 지지 준비를 나눴습니다. 회전 수기 전체는 확인되지 않아 F075를 보류했습니다.
- 고립된 팔꿈치 모형은 요골과 척골 사이가 불명확해 제외했습니다. 반월상연골의 닫힌 고리처럼 생긴 새 그림도 제외했습니다. 수술 후 재건과 봉합 위치는 일반 해부 모형으로 판단하지 않습니다.
- 합성 MRI 창과 혈관 경로, 앞니 간 거리와 다른 자 위치를 제거했습니다. 검사법 전체를 보여 주지 못하는 그림은 준비 또는 기능 장면의 범위를 명시했습니다.

## 판단 근거와 한계

각 원고의 문헌 연결과 원래 캡션은 [항목별 기록](manifest.json)에 포함됩니다. 아래 자료는 임상적 구분과 용어 확인에 사용했습니다. AI 그림의 픽셀과 개별 인체 구조의 임상 정확성을 보증하지 않습니다.

- 무릎 감염 및 잠김 · [SANJO](https://jbji.copernicus.org/articles/8/29/2023/) · [급성 반월상연골 손상](https://www.aaos.org/globalassets/quality-and-practice-resources/acute-meniscal-pathology/amp-cpg.pdf) · [EBI](https://ebi.aomrc.org.uk/interventions/knee-mri-for-suspected-meniscal-tears/)
- 고관절 골절선 · [ARCO 병기](https://pubmed.ncbi.nlm.nih.gov/31866252/) · 허리 응급 단서 · [NICE NG127](https://www.nice.org.uk/guidance/ng127/chapter/recommendations-for-adults-aged-over-16)
- 검사와 부하 · [경추 신경근 검사](https://pubmed.ncbi.nlm.nih.gov/41680685/) · [반월상연골 재활 합의](https://pmc.ncbi.nlm.nih.gov/articles/PMC12310086/) · [DC/TMD 검사 절차](https://ubwp.buffalo.edu/rdc-tmdinternational/wp-content/uploads/sites/58/2017/01/DC-TMD-Protocol-2013_06_02.pdf)
- 해부 위치와 영상 한계 · [뒤꿈치](https://pmc.ncbi.nlm.nih.gov/articles/PMC4033723/) · [요골신경](https://pmc.ncbi.nlm.nih.gov/articles/PMC3619716/) · [힘줄 에코](https://pubmed.ncbi.nlm.nih.gov/3282264/)

새 후보는 AI로 제작한 교육용 재구성과 직접 작성한 문자 도표입니다. 이력에 남긴 기존 이미지의 외부 이용 권리는 최종 게시 전에 사용 범위별로 대조합니다. 보류 항목과 미삽입 항목은 승인 요청 대상에서 제외했습니다.
