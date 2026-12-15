# 위키백과 음식 3차 누적 데이터 사전

2026-10-29 · 연구 단계 0.3.0. [보고서](<../../reports/위키백과 음식 3차 다양성 확장.md>)와 [구조 검사](validation_summary.json)를 함께 읽는다. 실제119개 옵션 목록은 [기존 option_catalog.json](<../음식 룰렛 식이 규칙과 데이터/option_catalog.json>)을 그대로 참조한다.

## 파일과 기준

| 파일 | 내용 |
|---|---|
| food_catalog.json | 기존627+신규456=1,083개 음식·명명 구성, 출처·관찰·근거·교차표·관계·대기열 |
| dietary_evaluations.json | 1,083×119=128,877행 연구 참조표, 프로필248개, 사유 사전 |
| food_catalog.md | 누적1,083개를 나라별 주 배치로 한 번씩 보여주는 전체표 |
| third_batch_foods.md | 이번에 추가한456개만 같은 형식으로 보여주는 별도 목록 |
| country_coverage.json / country_coverage.md | 선정35개국의 1차·2차 누적·3차 추가·3차 누적 연결 수 |
| asia_delta.json / europe_delta.json / other_regions_delta.json | 수정하지 않은 지역별 원자료; 같은 이름의 과거 파일과 별개 배치 |
| 각 지역 md·보조 py·관찰 json | 지역 조사 메모·추출 과정·접근 관찰 원본 |
| id_registry.json | 이전 대장을 이어받은 지속ID와 새 batch3 이름공간 |
| baseline_integrity.json | 두 이전 폴더와 보고서31개 파일의 빌드 직전SHA-256 |
| build_catalog.py | 외부 통신 없이 기존 자료와 지역 원자료를 병합·전체표/검사를 재생성 |
| validation_summary.json | 집계·구조검사 결과·입력 해시·기존 객체 해시·검증하지 않은 범위 |

## 음식·재료·근거

food_id는 명명된 음식/음식군/지역 조리 구성의 지속 ID다. composition_id는 그 문서에 서술된 부분 구성이다. 이름이 다른 두 행을 독립 음식군이나 같은 추첨 가중치로 인정하는 단위가 아니다. name_en·name_ko·name_local·aliases의 원자료 형식을 보존했다. name_local은 일부 배치에서 문자열 목록, 다른 배치에서 근거를 포함한 객체 목록이므로 소비자는 형식을 확인해야 한다. 한국어 번역·음역과 지도 질의는 현지 검수·실행 전이다. reported_dietary_labels는 출처가 붙인 라벨이며 식이 평가 TRUE가 아니다.

country_associations는 문서에 기재된 요리·제공 지역의 비배타적 연결이다. 주권·독점 기원 판단을 하지 않는다. primary_collection_country_code는 전체표에 한 번 배치하기 위한 편집 필드다. 나라별 연결은 각 국가와 연결된 고유 food_id 수이며, 공유 음식은 해당 국가들에 각각 한 번 연결하되 전체1,083개에서는 한 번 센다. 누적73개 국가·지역 연결을73개국 조사 완료로 해석하지 않는다.

ingredients의 presence는 core(해당 서술 구성의 핵심), typical(전형), optional(선택), variant_only(별도 변형)다. core도 모든 레시피의 필수 재료라는 보증은 아니다. 또는/or군은 동시에 포함된 원료가 아니다. ingredient_assertion_id는 재료 종류가 아닌 해당 구성의 진술 ID다. 5,872건은 고유 식재료 수가 아니다. 가공 보조제·복합 원료의 미기재 하위 성분·유래·함량을 추정하지 않으며, 모든 composition_completeness는partial이다.

sources는 URL별 대장이고 observations는 출처 등록·실제 열람 로그·실패·불일치·후보 검토 기록을 보존한다. 중첩 원본 로그가 대장과 메타데이터 양쪽에 있을 수 있으므로 관찰 행 수를 독립 열람 횟수로 합산하지 않는다. source_id별 ever_directly_read, has_failed_access_observation, has_mismatch_observation은 누적 이력이고 서로 배타적이지 않다. 최신 관찰도 음식 사실을 확보했다는 뜻은 아니다. 출처 최상위 verification_status는 최초 등록 맥락을 보존할 수 있으므로 판정 시 observations와 사용한 evidence를 읽는다. used_for_third_batch_food_evidence는 새 음식의 source_ids에 연결된 URL이다. 직접 열람 후보·관계 확인·실패를 포함한492개 URL과 새 음식에 근거로 연결된305개 URL, 새 음식의 주 출처301개 URL은 서로 다른 분모다.

evidence는 source_id·locator·paraphrase_ko·claim_type·scope를 갖춘 연구자의 짧은 한국어 요약/번역이다. 구성·국가 연결·정체성 근거를 구별한다. Wikipedia 진술의 직접 확인은 독립적인 현실 검증이 아니다. revision_id·observed_license는 관찰하지 못하면null이다. 확인된 판본을 일부 보존했지만 고정판본·추가 약관·재배포 조건의 전수 검토는 하지 않았다. Wikipedia contributors 귀속과 변경 사실을 표시하며 원문 전체·이미지를 복제하지 않았다.

## 119행 참조표와 실제 사용자 판정의 차이

각 음식에는 실제 목록의119개 option_id가 정확히 한 행씩 존재한다. 이119는 독립 식단 수나 제품 지원 수가 아니다. 행은 고정 연구 프로필의 명시 원료 회피 하위조건을 나타내며, 실제 사용자가 같은 옵션에서 여러 재료·형태·기간·분량 요구를 선택한 인스턴스 전체를 평가한 결과가 아니다. 임상/종교/정량/인증/접촉/업소 정보가 없으면UNKNOWN이고, 없는 근거를FALSE의 반대인TRUE로 바꾸지 않는다.

FALSE는 raw dietary_findings의 원문 기반 사유, 고정 reference_parameters, 해당 composition 범위, 명시된 core 재료와 evidence에 연결되는 경우만 채택한다. 이번1,238개의 새FALSE는 matched_core_ingredient_assertion_ids로 사유에 실제 명명된 핵심 원료를 추적한다. 이 연결은 원문 의미의 독립 재검토를 대신하지 않는다. A계열도 임상 안전이나 개인 가열 예외·단백질 잔존을 판정하지 않는다. P005는 선언된 조리 원료 사용 회피이며 가열 뒤 알코올 잔류량을 판정하지 않는다. P008·P009·P016·A015는 각 프로필에 적힌 대상만의 하위조건이며 포괄 종교·질환 판정으로 확대하지 않는다.

기존178개 프로필과74,613행을 보존했다. 새로운70개 매개변수 조합은REF3_001부터 별도 발급한다. 검토 기록이 없는 새 옵션은 원래REF_옵션ID_v1를 참조하며 기존REF2의 마지막 개인화 매개변수를 기본값으로 가져오지 않는다. 같은 옵션에 여러 finding이 생기면 모두 보존한다. 서로 다른 프로필이면 단일행은UNKNOWN/REFERENCE_PROFILE_CONFLICT이며 ambiguous_reference_profile_ids를 남긴다. 같은 프로필의 여러 근거는 모두 보존하고 명시 충돌을 채택할 수 있다. 이번 원자료에는 같은 음식/옵션 중복finding이 없다. P010의 음식별 임의 회피 예시를 새FALSE로 늘리지 않으며 E005의 육상동물 범위를 일반 meat로 추정하지 않는다.

누적 결과는FALSE2,580·UNKNOWN126,297·TRUE0이다. 신규54,264행 중FALSE1,238·UNKNOWN53,026이다. 원자료의 구체UNKNOWN1,211건과 미검토 옵션을 확장한UNKNOWN51,815건은 의미가 다르므로 최종 표는 source_finding_ids로 원검토 여부를 구분한다. 모든 식이행과 음식은production_eligible=false다.

## 보존·ID·관계·재현

1·2차 음식627개 객체, 평가74,613행, 프로필178개, 기존 근거·대기열·관계6개·QA 조정과 교차표를 그대로 유지했다. 출처에는 새 관찰만 덧붙이고 과거 성공·실패를 지우지 않는다. 이번 음식/구성은WP_D628/WP_C628, 새URL은WP_S666, 근거는WP_E732, 대기열은WP_Q095, 관계는WP_REL007부터 이어 발급했다. 자릿수는1,000부터 자연스럽게 늘어난다. 식이 평가 ID는composition_id와option_id의 조합이다.

새 교차표·출처 관찰·행 provenance·대기열·프로필 키는batch3/파일명#경로 또는batch3/파일명|매개변수로 구별한다. 같은 asia_delta.json 등의 이름을 쓴2차 키를 덮어쓰지 않는다. 원래 관계 후보는raw_identity_relationship_candidates/raw_candidate에 보존하고 정규 필드의 새 음식·근거ID는 재매핑했다. 이름만 있고 대상ID가 없는Şakşuka–Shakshouka 관계는unresolved_related_name으로 남기며 임의로 특정 음식에 연결하지 않는다. 새68개 관계 후보와 기존6개를 독립 음식군 수나 동의어 확정으로 세지 않는다. 같은cuisine URL의 서로 다른 명명 음식은 페이지 단위로 병합하지 않는다.

프로젝트 루트에서 `python3 'research_notes/위키백과 음식 3차 다양성 확장/build_catalog.py'`를 실행하면 네트워크 없이 누적JSON·표·나라 비교·ID대장·구조검사를 재생성한다. 기존 폴더·보고서 해시가 달라졌으면 중단한다. 원자료가 바뀌면 입력 해시에 반영되며, 새 식품의 추가·삭제/순서 변경에 관한 의미적 검토는 사람이 해야 한다. 보고서·이 사전·STATUS는 집계와 대조해 별도로 갱신한다. 기존31개 파일은 이 스크립트의 쓰기 대상이 아니다.

검사는JSON읽기·ID/참조·정확한119옵션집합·명시FALSE 연결·원자료해시·기존객체불변·전체/신규표 행수·35개국 비교를 다룬다. 전체food_data_contract Schema, 원문 의미와 번역 전수, 독립음식군·실제사용자·업소·임상·지도·라이선스 전수 검증은 수행하지 않았다.
