# 2차 확장 자료의 필드와 사용 경계

작성: Codex · 2026-10-29. 이 폴더는 Wikipedia 음식 사실의 연구 자료이며 앱의 규칙 엔진이나 출시용 데이터 계약 구현이 아니다. [24의 옵션 목록](<../음식 룰렛 식이 규칙과 데이터/option_catalog.json>)과 [원래 데이터 계약](<../음식 룰렛 식이 규칙과 데이터/food_data_contract.json>)을 재사용했으며 119개 옵션의 정의를 바꾸지 않았다.

| 파일/필드 | 의미 |
|---|---|
| `food_catalog.json` | 기존150개와 새 확장 음식·음식유형·명시 지역형 레코드의 누적 자료. 독립적인 세계 음식군의 총수는 아님 |
| `food_id`, `composition_id` | 기존 WP_D001~150/WP_C001~150의 의미를 보존. 신규 ID는151부터. 구성은 문서에 서술된 범위이며 실제 메뉴·모든 레시피가 아님 |
| `sources`, `observations` | URL 단위 출처와 각 열람 관찰. 같은 URL의 과거 실패·성공·날짜·판본을 덮어쓰지 않음. 큐의 실패 URL도 출처로 등록 |
| `verification_status` | 원래 등록 당시의 상태. 현재까지 성공 유무는 `ever_directly_read`, 실패 이력은 `has_failed_access_observation`, 마지막 관찰은 `latest_observation_status`로 구별 |
| `revision_id`, `observed_license` | 직접 관찰값만 저장. 미관찰은 null. `license_note`는 연구자의 주의/귀속 메모이며 페이지별 라이선스 확인과 다름 |
| `evidence` | 출처·위치·적용 범위가 있는 짧은 한국어 요약/번역. 음식 사실·국가 연결 근거이며 수요 근거나 독립적인 임상 검증이 아님 |
| `ingredients`, `ingredient_assertion_id` | 음식별 재료 진술. 여러 음식의 같은 재료를 반복 기록하므로 레코드 수가 고유 식재료 수는 아님 |
| `presence` | core=해당 서술 구성의 핵심, typical=전형, optional=선택, variant_only=별도 변형. or/또는 선택군을 동시 재료로 해석하지 않음 |
| `composition_completeness` | 모두 partial. 언급되지 않은 성분이 없다고 추정하지 않음 |
| `dietary_findings` | 지역 수집자가 실제 기록한 원료 제외 참조 판단과 원매개변수·이유·근거. `raw_scope`와 원파일 위치를 보존 |
| `dietary_evaluations.json` | 각 구성×119옵션 연구 참조표. 실제 사용자 요구 인스턴스는 한 옵션당 여러 개일 수 있어 이 표의 행 완전성이 런타임 완전성을 보장하지 않음 |
| `reference_profiles` | 기존 REF_*_v1을 보존하고 새 배치의 실제 매개변수 조합을 REF2_*로 구별. 같은 옵션 ID라도 대상 견과·생선·형태 등이 다르면 동일 프로필로 합치지 않음 |
| `FALSE` | 명시된 원료 제외 하위조건과 문서상 핵심 재료의 충돌. 다른 변형·전체 음식명·환자의 임상 적합성·실제 업소 적합성을 뜻하지 않음 |
| `UNKNOWN` | 원자료에 검토가 없거나 필요한 정보·대상·선택이 미정. `REVIEW_NOT_RECORDED`를 통과로 처리하지 않음. TRUE는 생성하지 않음 |
| `accepted_finding_ids` | 해당 FALSE가 채택한 원판정. 조건부 P010 예시·육상동물 구분 불충분 같은 조정은 `reference_qa_adjustments`에 보존 |
| `country_associations` | 독점 기원 주장이 아닌 문서상 음식 문화 연결. 공유 음식은 한 ID에 여러 국가를 연결 |
| `coverage`, `country_coverage.json/md` | 선정35개 나라를 같은 ‘국가에 연결된 고유 food_id’ 기준으로 비교. 부수적으로 연결된 다른 나라를 신규 조사완료국으로 세지 않음 |
| `identity_relationships` | 일반형/구체 지역형/유사 계열의 검토 표시. 같은 음식 확정이나 새 재료 근거가 아님. 부모·자식·지역형의 추첨 가중치 결정은 후속 |
| `deduplication_decisions` | 정규화 이름·문서 정체성 검토 기록. 같은 cuisine 문서라는 이유만으로 별개 음식을 합치지 않음 |
| `crosswalk` | 음식·구성·출처·근거와 원파일 JSON 포인터별 재료·판정·프로필 연결. 원본은 별도 보존 |
| `discovery_queue` | 실패 경로와 보류 후보. 기존 Boil-up/Anzac biscuit/Basbousa가 새 음식으로 구조화되면 `resolution`을 추가하고 과거 상태·실패 이유는 유지 |
| `maps_query` | planned_untested. 나라 선택은 음식 문화 맥락이며 실제 사용자 위치·검색 결과·메뉴 판매·식이 적합성은 확인하지 않음 |
| `production_eligible` | 모두 false. 자료 수·FALSE 수가 출시 준비나 안전 검증을 뜻하지 않음 |
| `build_catalog.py`, `id_registry.json` | 네트워크 없는 연구 병합과 지속 ID 대장. 기존 폴더를 읽기만 하며 새 파일은 이 폴더 안에만 생성 |
| `baseline_integrity.json` | 1차 폴더의 모든 파일과 1차 보고서 SHA-256. 재실행 시 일치하지 않으면 중단 |
| `validation_summary.json` | JSON·ID·참조·119행 집합·기존 의미/해시 보존·출력 집계 구조 검사. 전체 JSON Schema·원문 의미 전수·임상/업소/지도 검증은 아님 |

A계열 고정 회피 참조는 실제 환자의 진단·원인종·단백질 잔존·개인 가열 예외를 생성하지 않는다. 우유/달걀·견과·생선 등의 포함 사실과 개인의 실제 위험은 구별한다. 종교 인증·도축·공정, 교차접촉, 임상 식단·정량·섭취 상황을 Wikipedia 일반 음식 구성에서 확정하지 않는다.

출처 귀속은 Wikipedia contributors이고 요약·번역·구조화 변경을 표시했다. 원문 전체·이미지를 복제하지 않았다. 모든 페이지의 고정 판본·라이선스·추가 약관을 직접 대조한 것은 아니며 공개 재배포 전 남은 확인이 필요하다.
