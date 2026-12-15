# 4차 최종 음식 수집 데이터 사전

2026-10-30 · [보고서](<../../reports/위키백과 음식 4차 최종 수집.md>) · [검증 결과](validation_summary.json). 이 패키지는 기존 1,083개에 280개를 더한 **명명 구성 1,363개**와 별도 감사 적용 뷰다. 독립 음식군 1,363개, 안전한 룰렛 후보 1,363개, 전 세계 음식 수집 완료라는 뜻이 아니다. 모든 구성은 `partial`, `production_eligible=false`, 지도 질의는 `planned_untested`다.

## 원본 보존층과 적용 뷰의 권위가 다르다

**food_catalog.json은 누적 기술·역사 원본이다. 완전히 교정된 운영 데이터가 아니다.** 처음 1,083개 food 객체를 그대로 보존했으므로 원래 국가 연결과 dietary_findings에는 감사에서 관련형·보류·하향한 주장도 남아 있다. 이 필드만 읽어 국가 목록이나 식이 필터를 만들면 기존 보류를 되살리게 된다. 정체성·재료는 아래 감사층, 국가와 식이는 각각의 적용 뷰에 결합해야 한다.

| 파일 | 권위와 연결 방식 |
|---|---|
| [package_manifest.json](package_manifest.json) | 파일 역할·해시·권위층·원래119옵션/계약 연결과 최종 검증 상태를 읽는 기계용 입구. |
| [food_catalog.json](food_catalog.json) | 기존 1,083개 객체와 신규 280개 기술 원본. food_id·composition_id는 안정 키. raw 주장만으로 적용 결과를 만들지 않는다. |
| [baseline_audit_catalog.json](baseline_audit_catalog.json) | 기존 1,083개 정체성·국가·재료 감사의 정확한 사본. 기존 supported/corrected/unclear/unsupported/unavailable와 교정 제안을 보존한다. |
| [country_associations_reviewed.json](country_associations_reviewed.json) | food_id×country_code별 기존 감사 판단과 신규 직접 근거. 국가 적용 권위층이다. 원본 1,345건+신규 291건=1,636건, 직접 1,583·관련형 6·보류 47. |
| [country_coverage_reviewed.json](country_coverage_reviewed.json) | 위 관계를 73개 국가 문맥으로 집계. 선정 35개와 부수 38개를 구별한다. 기존 원본 수·감사 전후 직접 수·관련형·보류를 별도 필드로 둔다. |
| [ingredient_catalog.json](ingredient_catalog.json) | 정확 표기 용어 후보 1,939개와 20개 탐색 그룹. 재료 개념·동의어·자동 규칙 사전이 아니다. |
| [food_ingredient_links.json](food_ingredient_links.json) | 구성별 진술 7,090개, 선택군 131개, 신규 번역 관계 39개. 기존 5,872행·67선택군은 객체 그대로 보존한다. |
| [baseline_dietary_audit.json](baseline_dietary_audit.json) | 기존 FALSE 2,580행 전용 감사의 정확한 사본. 원 판정·finding·프로필·91하향/31접근보류/2,458유지를 보존한다. |
| [dietary_evaluations.json](dietary_evaluations.json) | 감사 적용 연구용 식이 결과의 권위층. 1,363구성×기존119옵션=162,197행. 원본 dietary_findings보다 우선한다. |
| [dietary_evaluations_summary.json](dietary_evaluations_summary.json) | 기존 원본·감사 적용 기준·신규·누적 결과를 구별한 집계. |
| [id_crosswalk.json](id_crosswalk.json) | 지역 파일+local_id+JSON pointer에서 글로벌 ID로 매핑. 원 파일에 ID가 없는 finding도 포인터로 연결한다. |
| [historical_reference_resolutions.json](historical_reference_resolutions.json) | 기존 큐에 남은 AO2 등 지역 ID를 원래 baseline_crosswalk로 해석한 파생 연결. 원 큐·실패 이력은 수정하지 않고 정확한 JSON pointer와 해석값을 기록했다. |
| [integration_adjustments.json](integration_adjustments.json) | ID 부여·URL 재사용·원어 term 키·감사 적용·분모 처리 등 통합 결정. 지역 원본은 수정하지 않았다. |
| [feasibility_summary.json](feasibility_summary.json) | 지역별 후보·경로·출처 관찰·채택·중복/관계·미확보 기록과 중단 이유. 서로 다른 단위를 합산하지 않는다. |
| [baseline_integrity.json](baseline_integrity.json) · [regional_integrity.json](regional_integrity.json) | 기존 132파일과 최종 지역 입력 14파일의 해시. 부모 작업에서도 별도 해시를 대조한다. |
| [merge_final.py](merge_final.py) · [validate_final.py](validate_final.py) | 인터넷 접근 없이 읽기 전용 입력에서 재생성·검증. 보고서·안내문은 수작업 작성이며 병합기가 덮어쓰지 않는다. |

## 기존 ID를 고정하고 원어판 경로와 관찰을 남긴다

신규 음식은 `WP_D1084`~`WP_D1363`, 구성은 `WP_C1084`~`WP_C1363`이다. 병합기가 실제 기존 최대값을 읽어 source는 `WP_S1135`, evidence는 `WP_E1197`, relationship은 `WP_REL074`, queue는 `WP_Q264` 뒤에 붙였다. 기존 ID는 바뀌지 않았다. 새 finding은 구성별 `WP_C…_F…`, 재료 진술은 `WP_C…_I…`, 선택군은 `WP_C…_OR…`다. 지역 source/evidence/food/composition/ingredient/staging/finding/choice/relationship/queue 모두 교차표가 있다. 과거 원본 내부의 local ID는 provenance이므로 과거 교차표를 함께 보존했다.

source 레지스트리는 canonical URL 기준 1,281개이며 이번에 처음 등록한 URL은 146개다. URL 정규화는 호스트/스킴 소문자, URL 경로 percent decoding, 공백·underscore 대응과 fragment 제거 수준이다. **같은 cuisine/list URL은 여러 명명 음식을 설명할 수 있으므로 URL 일치만으로 음식을 합치지 않는다.** 영어판과 다른 언어판의 호스트는 별도 URL로 유지한다.

이번 `source_observations` 178행은 해당 날짜의 읽기·미확보 기록이다. 각 행은 `raw_observation`과 `raw_source_record`를 그대로 보존하며 원래 상태 키가 서로 달라도 `observation_status`로 읽을 수 있다. 아시아 `read_body` 73, 유럽 `body_read_partial` 37·`blocked_or_unavailable` 10, 기타 지역 `confirmed_read_used` 37·`read_for_discovery_not_admitted` 5·`unavailable` 16이다. 읽힌 관찰 152행 중 신규 음식에 쓴 source는 136개이고, 나머지 읽기는 후보·관련형·배제 판단용이다. 아시아 미채택 경로는 별도 큐에 있어 178을 모든 HTTP 요청·모든 시도 URL 수라고 부르지 않는다. Other 원 fetch helper가 반환한 몸체도 최종 delta에서 사용/발견/404로 구별되며, 반환 성공만으로 읽은 출처를 늘리지 않았다.

신규 음식에 쓴 source 언어는 영어 130, 우크라이나어 2, 한국어·인도네시아어·포르투갈어·스페인어 각 1개다. 이는 136개 source의 언어 분포이며 원어 음식명 개수나 모든 언어판 검증 범위가 아니다. 새 descriptive evidence는 300개, 누적 1,497개이며 기존 감사 근거 1,074개는 별도 네임스페이스와 감사 사본에 남아 있다. 근거는 원문 위치와 연구자 한국어 요약이며 직접 인용으로 취급하지 않는다. 관찰된 revision 값만 보존하고 없는 것은 null/미기재 그대로 둔다.

## 국가 직접 연결은 기존 감사를 기준으로 늘린다

`country_associations_reviewed.json`의 `effective_category=supported_direct`만 같은 명명 음식의 직접 연결 집계에 들어간다. 기존 `related_variant` 6개는 관계를 남기되 직접 집계에서 제외했다. `unclear` 25·`unavailable` 22는 47개 보류로 유지하며 이번 신규 수록이 자동 해제하지 않는다. 기존 국가 판단 사본과 `assessment_ref`를 food_id×country_code로 연결했다. 정체성 교정·불명확 여부는 이 국가 집계와 별도로 확인한다.

선정 35개국은 기존 원본 1,254건에서 감사 직접 1,202·관련형 5·보류 47이었고, 이번 직접 291건을 추가해 **직접 1,493건, 국가별 27~56개, 중앙값 43**이 됐다. 부수 38개 문맥의 직접 90·관련형 1은 유지된다. 따라서 전체 73개 문맥의 직접은 1,583건이다. 하나의 음식이 여러 국가와 연결될 수 있어 국가 연결 건수는 고유 음식 수와 다르고, 비독점 음식권·제공 관계는 독점 기원이나 실제 현재 판매와도 다르다.

## 재료 정확 표기는 후보 사전이며 문맥을 지우지 않는다

기존 `QA_TERM_0001`~`QA_TERM_1591`과 `term_key`는 그대로다. 각 기존 term에는 정확한 이전 객체를 `baseline_term`으로 보관하고, 누적 목록·집계에 새 문맥을 덧붙였다. 신규 348개는 `QA_TERM_1592`~`QA_TERM_1939`다. 영어는 소문자·공백 정리만으로 기존 exact term에 연결하며 단복수·동의어·어종·가공품·기본 원료를 자동 병합하지 않는다. `name_en`이 같아도 source language가 다른 원어는 `ko::콩나물`처럼 언어+원표기 키를 만든다. 신규 비영어 진술 39건은 38개 원어 term 후보와 번역 검토 관계로 연결했으며 영문 후보 term이 있더라도 `merge_approved=false`다. 후보 영문 term이 없으면 null이며 추측으로 만들지 않는다.

원래 재료 링크의 `assessment_status`·교정·보류와 `original_assertion`은 유지한다. 신규 링크의 `assessment_status=new_source_supported_not_independently_reaudited`는 지역 연구자의 직접 읽기 근거가 있는 부분 구성이라는 뜻이며, 앞선 전수 감사와 같은 독립 재검토를 했다는 뜻은 아니다. `concept_resolution_status`는 별도로 미검토 용어 후보 상태다. 같은 term의 오래된 지원 문맥과 새 미검토 문맥을 하나의 검증된 개념으로 승격하지 않는다.

`raw_name`/`source_language`는 원어 추출·편집 축약 라벨, `raw_name_en`은 원 영어 라벨 또는 편집 영어 번역, `raw_name_ko`는 한국어 편집 라벨이다. 원어를 문법적으로 축약한 라벨은 직인용이 아니다. 원래 `presence`, `form`, `role`, 구성 범위와 source evidence를 음식별 연결에서 읽는다. 한 term의 형태·부위·역할을 다른 음식에 복사하지 않는다. 새 한글 번역·음역은 현지 전문가 검수를 거치지 않았다.

기존 번역 연결 보류 23건은 그대로이며, 신규 비영어 번역 검토 대기 39건과 합쳐 “확인된 번역 오류”로 세지 않는다. 기존 탐색 분류 충돌 66개는 모두 남아 있고 누적 충돌은 **97개**다. 분류 충돌은 문맥별 편집 그룹의 차이로, 음식 사실 오류 97개를 뜻하지 않는다. 동일한 20개 그룹을 유지하며 이 그룹이나 영문 라벨은 식이·의학·종교 규칙을 자동 상속하지 않는다.

선택 관계는 기존 67군과 신규 64군(아시아 26·유럽 18·기타 20)을 나누어 총 131군으로 저장했다. 기존 미분해 raw OR 126개도 보존했고 신규 2개를 같은 미해결 표식으로 남겼다. `requiredness`와 OR/AND 표현은 원 지역 기록을 유지한다. `one_required`나 `required_one_of`는 그 구성에서 하나의 대안이 필요하다는 뜻이며 각 대안이 모두 필수라는 뜻이 아니다. 복합 소스·육수·반죽·소시지 이름만으로 하위 성분을 펼치지 않는다. 상세 정책은 [재료 옵션 준비 설계](ingredient_option_design.md)에 있다.

## 식이 적용 뷰는 원래 판정과 다른 필드를 사용한다

기존 128,877행과 248개 reference profile은 이전 파일에서 바뀌지 않았다. 새 적용 뷰는 원래 UNKNOWN 126,297행의 기존 필드를 그대로 보존한다. 원래 FALSE 2,580행에는 `original_result=FALSE`, 원 finding 참조, `audit_decision`, 감사 근거·supporting ingredient를 붙였다. `retain` 2,458건만 FALSE로 유지하고 `downgrade_to_unknown` 91건과 `not_reassessed` 31건은 UNKNOWN으로 적용했다. 이 122건의 `accepted_finding_ids`는 비우고 `original_accepted_finding_ids`와 `source_finding_ids`에 원 판정을 남겼다. 접근 보류는 과거 오류 확정과 다르다.

신규는 280×119=33,320행이며 원래의 정확한 reference profile 매개변수와 scoped core 재료가 충돌한 293행만 FALSE다. 그 밖의 33,027행은 UNKNOWN, 유럽 102개 구성의 12,138행은 모두 UNKNOWN이다. 적용 누적은 **FALSE 2,751·UNKNOWN 159,446·TRUE 0**이다. UNKNOWN은 음식 부재가 아니라 해당 조건을 뒷받침할 범위·매개변수·검토 기록이 부족하다는 뜻이다. 원문에 성분을 쓰지 않았다고 부재를 추정하지 않는다.

같은 option에도 서로 다른 reference profile이 있으므로 ID를 합치거나 참조 범위를 넓히지 않는다. 예를 들어 cashew만 선택한 참조와 almond/walnut/hazelnut/pine nut 참조는 다른 매개변수다. 돼지고기·어류·해산물 범위도 원 profile 그대로다. 기존 119옵션과 향후 개별 재료 exclude/require/prefer는 별도 층이다. 119행 완비는 실제 사용자 선택 인스턴스의 임상·종교·정량·인증·교차접촉·제공 상태까지 평가했다는 뜻이 아니다.

## 마지막 수집을 닫고 재현 범위를 한정한다

지역별 선별 후보 기록은 103+124+127=354건, 채택은 75+102+103=280건이다. 미채택 74건은 중복·관련형 14, 정체성/구성 등 근거 부족 29, 경로 미확보 31로 나뉜다. 이 합계는 지역별 후보 기록 단위이며 세계 고유 후보 전수 집계가 아니다. 83개 신규 큐 행에는 해결된 대체 경로도 들어 있어 74개 미채택 후보와 같은 단위가 아니다. 자세한 원 단위는 [실행 가능성 집계](feasibility_summary.json)와 불변 지역 노트에 남겼다. 이번 요청의 마지막 수집은 완료했고 자동 5차 수집은 없다.

재현은 프로젝트 루트에서 `python3 'research_notes/위키백과 음식 4차 최종 수집/merge_final.py'`와 `python3 'research_notes/위키백과 음식 4차 최종 수집/validate_final.py'`를 순서대로 실행한다. 구조 검사는 고유 ID·참조·119옵션 완비·core 근거·정확 프로필·원본 보존·국가 집계·문서 링크를 점검한다. 직접 의미 대조의 근거는 지역 연구 기록이며 검사 통과가 원문 전체·각주 전체·현지 번역·완전 레시피·실제 업소·지도 검색·전체 데이터 계약의 완전한 운영 구현을 인증하지 않는다. 앱·배포·커밋·push는 수행하지 않았다.
