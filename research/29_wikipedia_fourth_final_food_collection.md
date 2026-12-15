# Wikipedia 음식 4차 최종 수집과 감사 적용 패키지

2026-10-30 · Codex. 기존 35개 선정국과 1,083개 음식·명명 구성을 기준으로 추가 여지를 확인하고, **마지막 표본 280개를 수집해 누적 1,363개**로 마감했다. [전체 보고서](<../reports/위키백과 음식 4차 최종 수집.md>)에서 결과와 국가별 비교를 먼저 읽는다. 자동 5차 수집은 없으며 남은 큐는 범위·실패·관련형 기록이다.

| 자료 | 내용 |
|---|---|
| [추가 280개 전체표](<../research_notes/위키백과 음식 4차 최종 수집/fourth_batch_foods.md>) | 신규 음식명·국가·scoped 재료·presence·Wikipedia 본문 링크 |
| [누적 1,363개 색인](<../research_notes/위키백과 음식 4차 최종 수집/food_catalog.md>) · [JSON](<../research_notes/위키백과 음식 4차 최종 수집/food_catalog.json>) | 원래 1,083개 객체를 보존하고 `WP_D1084`~`WP_D1363` 추가. **기술·역사 원본이며 교정 완료 뷰가 아님.** |
| [국가별 비교](<../research_notes/위키백과 음식 4차 최종 수집/country_coverage_reviewed.md>) · [관계별 적용 뷰](<../research_notes/위키백과 음식 4차 최종 수집/country_associations_reviewed.json>) | 선정35 직접 1,202→1,493, 범위27~56·중앙43. 전체73문맥 직접1,583·관련형6·보류47. |
| [재료 후보](<../research_notes/위키백과 음식 4차 최종 수집/ingredient_catalog.md>) · [구성별 연결](<../research_notes/위키백과 음식 4차 최종 수집/food_ingredient_links.json>) | 원재료 진술7,090, 안정 term 후보1,939, 동일20탐색그룹. 기존66분류충돌·23번역보류 유지; 누적분류충돌97·신규원어번역대기39문맥. |
| [식이 적용 평가표](<../research_notes/위키백과 음식 4차 최종 수집/dietary_evaluations.json>) · [집계](<../research_notes/위키백과 음식 4차 최종 수집/dietary_evaluations_summary.json>) | 1,363×119=162,197행: FALSE2,751·UNKNOWN159,446·TRUE0. 기존91하향·31접근보류를 UNKNOWN으로 적용. |
| [재료 옵션 준비안](<../research_notes/위키백과 음식 4차 최종 수집/ingredient_option_design.md>) · [데이터 사전](<../research_notes/위키백과 음식 4차 최종 수집/data_dictionary.md>) | 원어/번역·형태/역할·OR·감사 상태와 권위층, 119옵션과 개별 재료 요구의 분리 |
| [후보·방법 집계](<../research_notes/위키백과 음식 4차 최종 수집/feasibility_summary.json>) · [ID 교차표](<../research_notes/위키백과 음식 4차 최종 수집/id_crosswalk.json>) | 후보354는 지역별 기록 합계. 채택280·미채택74와 출처관찰178·경로·큐 단위를 구별. |
| [검증 결과](<../research_notes/위키백과 음식 4차 최종 수집/validation_summary.json>) · [기존132파일해시](<../research_notes/위키백과 음식 4차 최종 수집/baseline_integrity.json>) · [병합](<../research_notes/위키백과 음식 4차 최종 수집/merge_final.py>) · [검사](<../research_notes/위키백과 음식 4차 최종 수집/validate_final.py>) | ID·참조·정확프로필·core근거·국가표·원본보존·문서링크 재현 |

기존 정확성 감사는 [28](28_wikipedia_food_accuracy_audit.md), 이전 수집은 [27](27_wikipedia_third_food_expansion.md)에서 그대로 유지한다. 신규 원어 39개 진술은 38개 term으로 분리했고 영어 자동 동의어 병합·분류별 규칙 상속은 하지 않았다. 기존 OR67군·미분해126진술도 유지했으며 새 OR64군은 별도 추가했다.

누적 raw 국가 연결·dietary_findings를 직접 사용하면 기존 보류가 되살아날 수 있으므로 반드시 위 감사 적용 뷰와 결합한다. 모든 구성은 partial·production_eligible=false·maps_query planned_untested이며 독립 음식군·실제 메뉴·임상·지도 품질을 입증하지 않는다. 앱 구현·배포·커밋·push는 수행하지 않았다. 체크리스트와 Claude 검토·README 갱신 인계는 [STATUS](../STATUS.md)에만 둔다. 다음 조사 번호는 **30**, 다음 수요 근거 **193**은 유지한다.
