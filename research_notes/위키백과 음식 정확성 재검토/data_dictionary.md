# 음식 정확성 감사와 재료 분리 데이터 사전

2026-10-30 · 연구 감사 1.0. [보고서](<../../reports/위키백과 음식 정확성 재검토.md>)와 [검증 결과](validation_summary.json)를 함께 읽는다. 이 패키지는 기존 1,083개 음식의 주장과 기존 FALSE 2,580건에 붙인 별도 검토층이다. 원본 음식 카탈로그·128,877행 평가표·119개 옵션 목록·데이터 계약을 변경하지 않았다. 모든 음식 구성은 partial, 모든 산출물의 production_eligible은 false다.

## 파일과 분모

| 파일 | 단위와 내용 |
|---|---|
| audit_catalog.json | 음식 1,083개, 기존 국가 연결 1,345건, 재료 주장 5,872건의 감사; 정규화한 출처 관찰·근거·원 지역 리뷰·지역 메타데이터 |
| food_audit.md | 원래 food_id별 한 행으로 보여 주는 1,083개 전체표; 재료 교정/보류 수와 직접 URL·감사 근거 ID |
| ingredient_catalog.json / .md | 원문 영어 라벨 1,592개를 대소문자·공백만 정리한 1,591개 용어 후보와 20개 탐색 그룹 제안 |
| food_ingredient_links.json | 5,872개 원래 assertion의 구성별 연결. 원문·번역·형태·역할·presence·교정·개념/분류 제안과 선택군 |
| dietary_evaluation_audit.json | 기존 FALSE 2,580건만의 overlay. 원 평가, 원 프로필, 판단과 직접 원료 근거. 기존 248개 참조 프로필을 그대로 포함 |
| country_coverage_reviewed.json / .md | 선정 35개국과 부수 연결 38개 국가·지역을 구분한 원래 연결/직접 뒷받침/관련형/보류 비교 |
| ingredient_option_design.md | 음식·구성·재료·개념·사용자 옵션을 분리하는 설계 제안. UI·운영 필터 구현 아님 |
| asia_audit, europe_audit, other_regions_audit의 JSON/MD | 지역 연구자가 저장한 원문 대조 기록. 통합기가 변경하지 않는 안정 입력 |
| merge_audit.py | 세 지역의 명시된 audit JSON과 설계만 읽는 오프라인 병합·검증 도구. checkpoint/decision/helper는 병합 입력이 아님 |
| validate_package.py | 최종 보고서·표·로컬 링크·원 지역 객체/선택군·보존 해시를 대조하고 validation_summary의 최종 문서 검증을 갱신 |
| baseline_integrity.json | 이전 세 수집 폴더의 53파일과 보고서 3파일, 총 56파일의 SHA-256 기준 |
| validation_summary.json | 정확한 ID 집합·참조·분모·명시 근거·무변경·입력 해시 검사 결과 |

## 출처 응답과 주장 지원은 다른 상태다

`source_observations.observation_id`는 지역 원래 ID를 유지한다. 아시아의 source_id를 observation_id로, 유럽·기타 지역의 기존 observation_id는 그대로 사용했다. `access_status=body_read_partial`은 표시된 관련 문단을 읽었다는 뜻이며 문서 전체를 정독했다는 뜻이 아니다. `response_only_no_semantic_confirmation`은 응답은 있었지만 그 관찰에서 실질 본문 의미를 읽지 못했다는 뜻이다. 이후 성공한 별도 관찰이 있어도 최초 기록을 지우지 않는다. `unavailable`은 접근/실질 본문 확보 실패다. HTTP 응답이나 단어 발견만으로 어떤 주장에도 supported를 부여하지 않는다.

`evidence`는 observation ID, URL, 실제 위치(locator), 한국어 요약, 범위와 관찰 판본을 연결한다. 확인하지 못한 revision은 null이다. 요약은 Wikipedia contributors의 문장을 한국어로 정리한 것이며 독립 연구나 현실 검증이 아니다. `raw_observation`, `raw_evidence`, `raw_regional_review`, `raw_regional_assessment`, `raw_regional_staging`은 각 지역 입력 객체를 그대로 보존한다. 원 baseline의 WP_S/ WP_E ID는 변경하지 않은 이전 카탈로그로 해결하고, 유럽 보조문서의 QA_EW_ADDED 이름 3개는 `regional_source_aliases`를 통해 실제 관찰로 해결한다.

특수 정합성 메모가 있는 `QA_EW_E172`는 Hünkârbeğendi의 포괄 원 요약에 현대 튀르키예 연결 단정이 남아 있지만 같은 지역의 구체 국가 감사와 영문·터키어 보조 관찰은 현대 TR을 unclear로 보류한 경우다. **원 요약은 raw에 보존하고 표시 요약은 구체 감사에 맞춰 한정했다. 원 포괄 요약을 현대 TR의 supported 근거로 사용해서는 안 된다.** 이 기록을 포함해 요약보다 주장별 status·scope·reason과 직접 관찰을 우선한다.

| 주장 status | 의미 |
|---|---|
| supported | 실제 읽은 관련 본문이 해당 명명 구성·관계 범위를 뒷받침함 |
| corrected | 이름·포함 범위·형태·번역·관계의 교정 제안. 원본에 자동 적용하지 않음 |
| unclear | 읽은 문맥에서 범위·귀속·정체성 등을 결정하기에 부족함 |
| unsupported | 현재 읽은 근거가 해당 주장에 충분하지 않음. 실제로 거짓이거나 성분이 없다는 반증 아님 |
| unavailable | 접근 또는 실질 본문 확보 실패로 재확인 보류. 과거 오류 확정 아님 |

현재 본문과 과거 수집 당시의 revision을 비교한 것은 아니므로 차이를 전부 과거 추출 오류로 부르지 않는다. 음식 정체성, 국가 연결, 개별 재료를 별도로 판단한다. `derived_overall_status`는 표 탐색을 위한 집계일 뿐 새로운 원문 의미 판정이 아니다. 정체성 unavailable → unavailable, 어떤 주장이라도 unclear/unsupported/unavailable → has_unresolved_claims, 나머지에서 교정 또는 related_variant → has_correction_proposals, 그 외 → supported_within_recorded_scope 순으로 파생한다. 원 지역 종합 상태도 보존한다.

## 국가 연결은 비독점 관계이며 관련 변형을 따로 센다

`country_assessments.status`는 지역 연구자의 원래 판단을 유지했다. `derived_relation_class`는 recommended_relation에서만 도출했다. related_로 시작하는 관계는 related_variant, supported/corrected이면서 관련형이 아닌 관계는 direct_culinary_association, 나머지는 held다. 음식군에 직접 연결되는 여러 국가가 있더라도 그 나라들에서 같은 배합을 쓴다는 뜻이 아니다. origin으로 바꾸거나 현대 영토를 추정하지 않았다.

원래 국가 주장 수는 supported 1,295·corrected 3·unclear 25·unavailable 22다. 그중 아시아의 supported 관련형 3건과 유럽의 corrected 관련형 3건을 합한 **related_variant 6건은 같은 음식의 직접 연결에서 제외**한다. 따라서 파생 집계는 직접 1,292·관련형 6·보류 47이다. 서로 다른 집계 축이므로 두 숫자를 더하지 않는다. 국가 비교의 direct는 기재 음식/음식군에 관한 관계만을 세며 음식별 모든 구성의 지원을 보장하지 않는다.

35개국은 기존 조사 선정 범위다. 기존 전체 연결은 73개 국가·지역이며 이 안에 부수 연결 38개가 포함된다. 73개를 추가 선정 국가 또는 조사완료 국가로 표현하지 않는다. country 표의 각 버킷에는 food_id 목록이 있고, 원래 수는 해당 국가에 연결된 고유 ID 수와 일치한다.

## 용어 ID는 재료 개념 승인이 아니다

`QA_TERM_0001`부터의 term_id는 영어 원 라벨을 소문자·공백 정리한 정확한 문자열별 ID다. 동의어·단복수·형태·번역·종·부분을 자동 통합하지 않았다. 정렬된 라벨 집합에서 결정적으로 생성되므로 향후 새 용어 추가 시에는 이 연구 ID를 재번호하지 않는 별도 지속 ID 정책이 필요하다. 현재 1,591개는 **용어 후보 수**이며 검증된 서로 다른 재료 수가 아니다. `aliases`에는 대소문자·공백 범위의 영어 표기만 들어간다. 한국어는 `korean_context_labels`와 음식별 연결에 보존하고 전역 동의어로 승인하지 않는다.

각 link는 원래 ingredient_assertion_id, food_id, composition_id를 유지하며 한 원래 주장에 정확히 한 행이다. `original_assertion`에는 원 이름·presence·form·role·기존 근거가 있다. `proposed_*`는 원문 기반 교정안 또는 편집 제안이며 원본을 덮어쓰지 않는다. `form_proposal`은 기본 재료와 부위·가루/잎 등 형태·가공 제안을 구분하고, `role_proposal`은 반죽/속/고명/곁들임 등의 음식 내 역할이다. 원문에 없는 정보를 추가하지 않는다. 같은 영어 용어에도 음식마다 제안 기본 개념·역할·형태·한글 범위가 다르면 그대로 보존한다.

`concept_resolution_status=exact_label`은 원 라벨 보존 상태이지 전역 개념 검증 완료가 아니다. proposed_alias도 검토 전 제안이다. term 수준은 모두 contextual_proposals_pending_review로 유지한다. `broad_group_proposals`는 지역 staging의 20개 탐색 그룹을 모은 것이며, 같은 term에 여러 분류가 있으면 conflict_requires_context_review로 표시한다. 한 그룹만 나와도 검증된 분류라고 부르지 않는다. 우유와 코코넛밀크, flour와 wheat flour, 일반 meat와 구체 동물종, 미상 oil, 복합 sauce/stock은 독립 표기를 유지하며 자동 분해·규칙 상속을 하지 않는다.

`translation_link_hold=true` 23건은 개별 주장의 한글 범위 연결을 보류하는 표식이다. 원문에 의해 해소된 예외는 해소 상태를 그대로 유지한다. Key lime pie의 축약 영문 condensed milk는 해당 본문에 sweetened가 명시되어 있으므로 가당 연유라는 한글을 지지한 사례다. 이 23건은 전체 5,872개 번역을 현지 전문가가 검수했다는 분모가 아니다.

`original_presence`와 `proposed_presence`는 core/typical/optional/variant_only를 사용한다. 유럽의 unresolved 제안은 `proposed_presence=null`과 별도 resolution=unresolved로 정규화했다. core는 **원래 composition_scope에서 설명된 구성의 핵심**이며 모든 변형의 필수가 아니다. Amala의 얌가루형, Chakalaka의 통조림 콩·토마토 예시는 이미 좁힌 범위였으므로 다른 레시피의 존재만으로 오류로 바꾸지 않았다.

`composition_choices`는 presence와 독립적이다. 아시아가 제안한 choice_group_id/operator/requiredness/scope를 그대로 보존하고 동일 그룹의 assertion들을 members로 모았다. `chicken or quail`처럼 하나의 원 진술 자체가 대안이면 그 한 진술과 원 표현을 함께 보존한다. 선택군 회원을 모두 독립 필수 재료로 해석해서는 안 된다. 기타 지역의 alternative_group 문자열은 OR 표현 후보로 묶되 requiredness는 unresolved_editorial_candidate로 남겼다. 아직 그룹으로 분해하지 않은 원문 or 표현은 `raw_or_expression_unresolved`로 표시한다. 어떤 경우에도 원 대안을 임의로 동시 포함이나 필수로 바꾸지 않았다.

## 기존 FALSE에 붙이는 별도 감사층

`dietary_evaluation_audit.json`은 원래 FALSE 2,580건의 ID를 정확히 한 번씩 포함한다. original_result와 원 평가 전체, reference_profile_id를 보존하고 248개 프로필은 이전 평가표의 객체를 그대로 포함한다. 과거 food.dietary_findings를 교정 완료된 운영 카탈로그처럼 복제하지 않았다. 기존 UNKNOWN 126,297건은 새로 임상 재평가하지 않았고 원래 128,877행 파일은 그대로다.

retain 2,458건은 supported/corrected이고 해당 scope의 core로 남은 명시 원료가 기존 고정 프로필의 제외 범위와 직접 대응하는 경우다. `supporting_ingredient_assertion_ids`로 해당 원료를 추적하며 탐색용 staging 그룹을 사용하지 않는다. downgrade_to_unknown 91건은 읽은 본문의 정체성·핵심 포함·직접 원료 근거가 부족한 경우다. not_reassessed 31건은 접근 실패로 재평가를 보류한 것이며 기존 사실 오류와 다르다.

권장 감사 적용 뷰는 retain만 FALSE로 두고 나머지 두 상태를 UNKNOWN으로 둔다. 이 정책을 적용할 때만 유효 집계가 FALSE 2,458·UNKNOWN 126,419·TRUE 0이 된다. 이는 원본 수정 수치가 아니다. FALSE도 명시된 좁은 원료 충돌이며 의료·종교·실제 업소 적합성 전체가 아니다. 새 TRUE·production eligibility는 없다. exclude/require/prefer와 기존 식이 프리셋의 연결은 별도 설계안이며 앱에 적용하지 않았다.

## 재생성과 검증 경계

프로젝트 루트에서 `python3 'research_notes/위키백과 음식 정확성 재검토/merge_audit.py'`를 실행하면 명시된 안정 입력만 읽어 JSON과 세 전체표를 다시 만든다. 이전 56개 파일의 해시가 최초 manifest와 다르면 중단하며, 옵션/계약 해시와 원 프로필·119개 ID 집합, 세 지역 입력의 빌드 전후 해시도 검사한다. 보고서와 이 사전·STATUS는 생성된 집계에 맞춰 별도로 확인한다. 이어 `python3 'research_notes/위키백과 음식 정확성 재검토/validate_package.py'`로 최종 문서 검사를 실행한다. 이 검사는 보고서의 주장/국가 표와 JSON 일치, 새 문서 및 STATUS 현재 상태·이번 인계의 로컬 링크를 확인하며 이전 STATUS 보존 이력 전체를 재검증했다고 주장하지 않는다.

검증기는 정확한 1,083/1,345/5,872/2,580 범위, 중복·누락, staging 일대일 대응, 근거/관찰/프로필 참조, 유지 FALSE의 지원된 scoped core 근거, 선택군 분리, 국가 관계 분모, Markdown 행수와 무변경을 검사한다. 구조 검사가 각 본문의 의미를 다시 읽거나 접근 불가 주장을 검증한 것은 아니다. 실제 식당 배합·판매, 복합 원료 전 성분, 임상·교차접촉·인증·정량과 Google 지도 결과는 이 자료로 확정하지 않는다.
