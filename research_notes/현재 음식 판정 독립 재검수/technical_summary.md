# 42 현재 음식 판정 독립 재검수 — 기술 인계

## 1·2단계: 현재 의미 입력과 독립 참조를 어떻게 구별했는가

### Takeaway
현재 앱을 그대로 보존하고 35대기사례 전체의 315조건을 두 AI의 눈가림 원문 참조와 재판정했다. 최초 판독 도구의 범위 누락도 발견했으므로 원본 참조와 동일 범위 재판정을 분리해야 한다.

### Cited Findings
- 동결 현행 입력56파일, 과거 research/research_notes830파일. 실제 합성 순서는 catalog→meal-scope-country→dining-scope-census→dietary-corrections→ingredient-guards→ingredient-details이며2244음식/83국/한끼1315음식·1529연결이다. [동결](</Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수/freeze_manifest.json>)·[무필터](</Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수/unfiltered_baseline.json>)
- 과거26 gate신호 중21탐색노출은 현행16노출/5보류로 바뀌었다.5보류는41단계Waterzooi 효과다. 과거과잉제외의심5는 현행fail 그대로였다. 이는 이전 참조를 고정한 시간 비교이며 확정결함 수가 아니다. [비교](</Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수/historical_gate_current_private.json>)
- 최초 판독 주35×9=315,겹침8×9=72. A주18+겹침5,B주17+겹침3. 총43읽기·387조건·출처레코드79(직접읽음76/실패3; 고유URL 수 아님). 겹침은58동일/14차이. 원문 참조와 판독자 원본을 SHA256 고정했다. [참조동결](</Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수/reference_freeze.json>)·[비교](</Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수/reference_current_comparison_private.json>)
- 모든35패킷에 verbatim food.scope가 빠졌다. 의미 점검에서3실질영향(Kulish/Nigerian chicken/Romanian shawarma),2범위애매(Dwida/Paprikás),5구체범위독립회복,25일반경계동등을 구분했다. 이것은 감사도구 결함이며 앱과잉제외로 세지 않는다. [범위감사](</Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수/scope_packet_audit.json>)·[별도범위설명A](</Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수/reader_a/scope_clarification.md>)·[B](</Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수/reader_b/scope_clarification.json>)
- 315재판정은확정101/가능89/읽은범위충돌미기재104/미평가21. 확정제외연결공백37쌍은현재노출9/이미보류28. 이9는Kulish5,Kānga waru2,Maeun-tang1,Paprikás P0081이다. 범위precision미해결6쌍(Dwida5/Romanian E0051)은확정과잉제외가아니다. Ohn P003/P008는LLM텍스트경고 출처품질 문제로확정결함에포함하지않았다. [재판정315](</Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수/adjudication.json>)·[통합자직접열람17URL](</Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수/adjudication_source_reads.json>)

### Inferences
- 확인된 직접 성분의 판정연결 누락과 안전하게 보류된 판정범위 부족은 다른 단위다.9노출과37누락을 섞지 않는다.
- Romanian 육류형은기존scope에이미있어E001–E004제외를유지했다. 보지못한범위를사후에추가해앱을맞춘것이아니다.

### Gaps
- 최초판독은범위전달결함이있고두AI가같은도구/지식계열을사용한다. 사람·기관인증이아니다.
- 원문판본변화는확립하지못했다. 새판독/범위/분류변화를기록했지만출처가바뀌어생긴차이라고단정하지않는다.

## 3단계: 교정 후보가 실제 추첨 후보에 미치는 영향은 무엇인가

### Takeaway
수정은사용자5194앱에적용하지않은별도후보층이다.31음식99운용결정이며99결함이아니다.

### Cited Findings
- core33/필수완결OR4/가능60/출처품질UNKNOWN2,근거진술77개. 원본dataset과코드는불변이고별도runtime으로검사했다. [후보](</Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수/candidate_corrections.json>)·[적용기](</Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수/apply_candidate.mjs>)·[후보동결](</Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수/candidate_freeze.json>)
- 전체20196음식–조건쌍검사에서기존제외/보류8752쌍모두차단유지,새차단65·새FALSE37·새TRUE0. 기존fail6은UNKNOWN보류로내렸다. 따라서'과거모든FALSE불변'이라고쓰면안된다. 과거180음식766명시교정결정은동일하다. [검증](</Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수/candidate_validation.json>)
- 무필터83×2=166풀동일. 실제getPool/getDrawCandidates 단일468·복수3744검사,서로다른풀3468실행. 기존111검사는동결된현행기준111통과이며새후보99결정을적용한111검사라고주장하지않는다. [검증](</Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수/candidate_validation.json>)·[기존검사로그](</Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수/current111_tests.log>)
- 선택35재검수의후보확정/가능참조노출은0이지만미평가21중17은UNKNOWN탐색노출이다. 모든미평가노출을실패로세는엄격기준은이미실패다. 식이신뢰도준비완료로표현하지않는다. [선택사례결과](</Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수/selected_revisit_results.json>)·[새결과전엄격해석동결](</Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수/fresh_acceptance_interpretation.json>)

### Inferences
- 실제후보차단과FALSE정밀도는같지않다.6건하향도추천복원은아니며UNKNOWN보류가유지된다.

### Gaps
- 후보는로컬감사용제안이며5194에는반영하지않았다. 원격배포/커밋/push없음.
- 사용자별도여행자시험은진행중이고참여자수/결과는아직전달받지못했다. 이번데이터감사에서사람검수는없다. 이전사람0명기록을현재상태에소급일반화하지않는다.

## 4단계: 새 표본을 어떻게 동결했고 남은 한계는 무엇인가

### Takeaway
후보동결후1회추출한계획표본은확률48+위험12이다. 첫자료노출과패킷단서사고를결과열람전에발견해엄격한분석대상은확률39+위험10으로줄었으며계획60전체도함께보고한다.

### Cited Findings
- 28단계1083감사,35–38감사/교정노출,41실제재료의미판독,이번35 및정체성/문서/이름/가족관계겹침을합쳐1913제외·331틀을확정했다. 공유cuisine문서만있어문단누출미해결251개를격리했고독립음식문서로제한한15개를구분했다. [제외틀](</Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수/holdout_exclusions_prepared.json>)
- seed고정·수집wave×음식type10층·단일표본층1·지역/국가정렬계통추출. 확률48은33국,위험12는12국,합43국문맥이다. 두판독자각주30+겹침3,총66읽기/594조건 완료. [표본](</Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수/fresh_sample_manifest.json>)·[동결](</Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수/fresh_freeze.json>)
- freshscope를정확히주려다기존재료분류/추출/보류상태단서가노출됐다. 의미전수점검과판독자자기보고로11사례를엄격집계에서제외했고원본60·패킷·참조는보존,재추출없음. 최초 자동검색 '0표식'은 정규식이 좁아 실패한 검사로 정정했다. 최초 10건 동결 뒤 B가 추가 자기보고한 F42_016의 대안 해석 단서를 결과 비교 전에 11번째로 기록했다. 동결 원본은 유지하고 v3 대장·별도 해시 보충으로 남겼다. [사고대장](</Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수/fresh_contamination_ledger.v3.json>)·[66범위의미검사](</Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수/fresh_scope_semantic_review.json>)·[결과전사고동결](</Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수/fresh_exposure_freeze.json>)
- 새 원장 합계는 76레코드(직접 읽음 74·실패 2), 고유 직접 읽은 URL 68개다. 66판독의 사례별 출처 연결은 78개이며, 주판독 60사례만의 연결 72개(읽음 70·실패 2)와 다른 단위다. 원장 정의 URL 5개는 과거 정의와 공유됨을 밝혔고, 허용 음식 본문 URL의 추가 직접 겹침은 0이다. 이는 모든 별칭·옆 문단 노출 부재를 보증하지 않는다. [출처 대조](</Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수/fresh_source_overlap_postread_check.json>)
- 새 주판독 60×9=540와 겹침 6×9=54를 검증했다. 겹침 54 중 53동일·1차이, 엄격 부분집합 겹침 45 중 44동일·1차이다. [참조 동결](</Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수/fresh_reference_freeze.json>)

| 새 표본 집계 | 음식 | 참조 확정충돌 | 제외 누락 | 그중 이미 보류 | 전체 탐색 노출 | 한끼 노출/범위 | 가능참조인데 fail | 미평가 탐색 노출 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 계획 확률 | 48 | 159 | 29 | 24 | 5 | 2/125 | 3 | 4/10 |
| 엄격 확률 | 39 | 140 | 29 | 24 | 5 | 2/106 | 3 | 3/9 |
| 계획 위험 | 12 | 35 | 8 | 8 | 0 | 0/27 | 1 | 2/9 |
| 엄격 위험 | 10 | 30 | 8 | 8 | 0 | 0/22 | 1 | 2/9 |

- 네 집계 모두 준비 기준 FAIL이다. 확정참조 탐색 노출 5쌍은 Bifes de cebolada P008, Sagamité E003/E004, Butter chicken P008, Thịt kho tàu P003다. 아직 원문·정확 범위의 통합 재판정 전이므로 확정결함으로 쓰지 않는다. 가능참조 탐색 노출도 엄격 확률 41/95·위험 14/19를 숨기지 않는다. [최종 지표](</Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수/fresh_metrics.json>)·[읽기용 표](</Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수/fresh_metrics.md>)·[준비도](</Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수/readiness_assessment.json>)
- Sopa de fideo(F002) 출처 접근실패 9미평가와 Chashushuli(F045) 운영범위·허용출처 불일치 9미평가를 표본에서 빼지 않았다. 엄격 미평가 노출은 각각 3·2다. 후속 대기는 41음식(엄격 34·사고 7)이며 새 결과로 후보를 수정하지 않았다. [다음 재판정 대기](</Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수/next_review_queue.json>)

### Inferences
- 엄격49는사후노출제외로줄인기술표본이며원래선정확률로전체정확도나신뢰구간을계산하면안된다.331틀을넘어2244전체/83국정확도로일반화하지않는다.
- 원래음식수집과일러스트자료노출은전음식에있다. 여기서새로움은기존식이감사/교정튜닝에사용하지않은자료를최대한보류한뜻이며전혀몰랐던음식이라는뜻이아니다.

### Gaps
- 새 참조와 비교는 완료했다. 후보는 새 결과로 다시 고치지 않았고 추가 검토 대기 목록만 작성했다. 무필터 수량·5194 의미 입력 56개·과거 파일 830개·동결 참조를 끝까지 재확인했다. [최종 무결성](</Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수/final_validation.json>)
- 미평가의 모든 조건별 노출을 실패로 세는 보수적 해석은 새 판독 진행 중인 14:33에, 결과 수신·열람 전에 명시했다. 모든 해석이 새 원문 읽기 전에 사전등록됐다고 주장하지 않는다. 전체 출처/범위 실패만 세는 종전 보조 해석으로도 이번 준비 기준은 실패다.
- 옛다국어별칭/같은문단의모든잠재노출을완전히발견했다고주장하지않는다. 전체60가깨끗한완전눈가림이었다고표현하지않는다.

## 재현과 다음 담당 인계

### Takeaway
현행 앱과 후보를 분리한 검증을 재현할 수 있다. 같은 검증 표본으로 후보를 다시 고친 뒤 신선 검증 성공이라고 부르면 안 된다.

### Cited Findings
- `runtime.mjs`는 스냅샷의 여섯 데이터 층을 실제 순서로 합성한다. 저장된 JSON만 평가하면 재료 증명 WeakMap이 유실되므로 항상 `loadRuntime()`을 쓴다.
- `trace_current.mjs`는 현재 35사례와 과거 신호를 비교한다. `validate_and_compare_references.mjs`는 최초 참조 검증, `build_adjudication_candidate.mjs`는 315 재판정과 후보 생성, `validate_candidate.mjs`는 후보 실제 풀 검증을 구현한다.
- 새 샘플 생성 `freeze_fresh.mjs --freeze`는 이미 한 번 실행했으므로 다시 추출하지 않는다. 새 결과 비교 `compare_fresh.mjs`와 최종 해시 검사 `final_verify.py`는 결과를 재생성할 수 있다. 참조·후보를 바꾸면 오류로 종료한다.

### Gaps
- 기준 문서42·최종 보고서·STATUS·AGENTS 갱신은 상위 조정자와 보고서 담당에게 인계했다. 기존 조사 번호와 원본을 덮어쓰지 않는다. 다음 신규 조사는43이며 수요 근거193은 이번 음식 감사로 늘지 않는다.
