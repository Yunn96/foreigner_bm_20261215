# 기존 Wikipedia 음식 정확성 재검토와 재료 분리

2026-10-30 · Codex. 사용자 요청은 기존 1~3차 음식 1,083개의 국가 관계·이름·명명 구성·재료를 Wikipedia와 다시 대조하고, 앞으로 재료 선택/제외 옵션에 쓸 음식별 구성과 공통 재료 용어를 분리하는 것이다. 새 음식 수집이나 앱 구현은 하지 않았다.

먼저 [전체 보고서](<../reports/위키백과 음식 정확성 재검토.md>)와 [1,083개 전체 검토표](<../research_notes/위키백과 음식 정확성 재검토/food_audit.md>)를 읽는다. 음식 정체성은 supported 1,034·corrected 18·unclear 11·unavailable 20이다. 기존 국가 연결 1,345건은 직접 연결 1,292·관련 변형 6·보류 47로 나눴으며, 선정 35개국의 직접 연결은 1,202건이다. 재료 주장 5,872건은 supported 5,565·corrected 75·보류 232건이다. 보류나 현재 차이를 과거 오류로 단정하지 않는다.

| 자료 | 역할 |
|---|---|
| [audit_catalog.json](<../research_notes/위키백과 음식 정확성 재검토/audit_catalog.json>) | 전체 음식·국가·재료 감사와 원 지역 기록, 출처·근거 |
| [국가 비교](<../research_notes/위키백과 음식 정확성 재검토/country_coverage_reviewed.md>) | 원래 수와 현재 직접 연결·관련형·보류; 35개 선정국과 38개 부수 국가 구별 |
| [공통 재료 목록](<../research_notes/위키백과 음식 정확성 재검토/ingredient_catalog.md>) · [JSON](<../research_notes/위키백과 음식 정확성 재검토/ingredient_catalog.json>) | 정확 표기 기반 1,591개 용어 후보·20개 탐색 그룹·분류 충돌 66건 |
| [food_ingredient_links.json](<../research_notes/위키백과 음식 정확성 재검토/food_ingredient_links.json>) | 원래 재료 진술 5,872개와 구성별 이름·형태·역할·presence·선택군·근거 |
| [dietary_evaluation_audit.json](<../research_notes/위키백과 음식 정확성 재검토/dietary_evaluation_audit.json>) | 기존 FALSE 2,580건만의 별도 감사층; 유지 2,458·하향 제안 91·접근 보류 31 |
| [설계 제안](<../research_notes/위키백과 음식 정확성 재검토/ingredient_option_design.md>) · [데이터 사전](<../research_notes/위키백과 음식 정확성 재검토/data_dictionary.md>) | 정규화·상태·분모·재료 설정과 기존 옵션의 분리 원칙 |
| [검증 결과](<../research_notes/위키백과 음식 정확성 재검토/validation_summary.json>) · [기존 56파일 해시](<../research_notes/위키백과 음식 정확성 재검토/baseline_integrity.json>) · [병합기](<../research_notes/위키백과 음식 정확성 재검토/merge_audit.py>) | 정확 ID·참조·표 집계·입력 해시·무변경 검사와 재현 |

원래 음식·128,877행 평가표·119개 옵션·기존 데이터 계약은 불변이다. retain만 FALSE로 적용하는 제안 뷰에서는 FALSE 2,458·UNKNOWN 126,419·TRUE 0이지만 원본은 수정하지 않았다. 1,591개는 고유 식재료가 아닌 용어 후보이며 분류·동의어·번역·OR 관계는 검토 상태를 보존한다. 모든 구성은 partial·production_eligible=false다. 실제 메뉴·임상·교차접촉·인증·정량·지도 검색은 이번 검증 범위 밖이다.

Claude는 명명 구성과 관련 변형, 보류/교정의 의미, 재료 옵션 분리 설계를 검토하고 담당 README를 갱신할 수 있다. 체크리스트와 인계는 [STATUS](../STATUS.md)에만 둔다. 다음 조사 29, 수요 근거 193은 그대로다.
