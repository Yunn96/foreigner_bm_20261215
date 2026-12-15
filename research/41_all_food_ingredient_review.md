# 41. 전체 음식 재료 분리와 근거 검수

2026-11-05 · Codex 조사·구현. 현재 앱의 83개국·2,244개 음식에 대해 재료명·언어·출처·기본/흔한/선택/변형·대안·복합 정의를 분리하고 화면과 보수적 제외에 연결한다. 기존 다섯 입력 JSON과 역사 진술을 보존한다.

전체 기록의 구조 점검과 특정 음식 문단의 새 의미 검수는 다르다. 현재 범위는 전 세계 모든 음식의 완전 수집이나 모든 레시피의 전수 검증이 아니다. 38단계의 식이 신뢰도 기준 실패와 미재판정 신호는 유지한다.

[최종 보고서](</Users/jeongyun_shin/foreigner_bm/reports/전체 음식 재료 분리 검수.md>)에서 실제 반영·검증·한계를 함께 읽는다. [통합 집계](</Users/jeongyun_shin/foreigner_bm/research_notes/전체 음식 재료 분리 검수/ingredient-details-manifest.json>)와 [83개국 범위](</Users/jeongyun_shin/foreigner_bm/research_notes/전체 음식 재료 분리 검수/country-coverage.json>)는 현재 수량을, [공백 보강](</Users/jeongyun_shin/foreigner_bm/research_notes/전체 음식 재료 분리 검수/gap_review_additions.json>)·[기관 보강](</Users/jeongyun_shin/foreigner_bm/research_notes/전체 음식 재료 분리 검수/gap_review_supplement.json>)·[묶음 A](</Users/jeongyun_shin/foreigner_bm/research_notes/전체 음식 재료 분리 검수/expression_review_a_cases.json>)·[묶음 B](</Users/jeongyun_shin/foreigner_bm/research_notes/전체 음식 재료 분리 검수/expression_review_b_cases.json>)는 개별 판독과 처분을 기록한다.

[복합 재료 48개 정의](</Users/jeongyun_shin/foreigner_bm/research_notes/전체 음식 재료 분리 검수/component_definitions.json>)는 음식의 직접 재료와 별도다. [원저자 외 교차검수](</Users/jeongyun_shin/foreigner_bm/research_notes/전체 음식 재료 분리 검수/peer_review.md>)와 [교정 전후](</Users/jeongyun_shin/foreigner_bm/research_notes/전체 음식 재료 분리 검수/gap_review_peer_qc_receipt.json>)를 보존한다. [접근 대장](</Users/jeongyun_shin/foreigner_bm/research_notes/전체 음식 재료 분리 검수/source-retrieval-ledger.json>)에는 1,468개 URL의 확보·미확보를 구분한다.

사용자는 공공기관·전문 조리기관의 재료 자료도 허용했다. 이번 실제 채택은 공공기관 두 곳의 지역별 부분 구성 설명이며, [정확한 URL 승인 목록](</Users/jeongyun_shin/foreigner_bm/research_notes/전체 음식 재료 분리 검수/ingredient-recipe-source-policy.json>)으로 한정한다. 정의 하위 재료는 자동 전파하지 않고, 새 직접 재료에만 기존 정확 명칭 규칙을 적용해 UNKNOWN·탐색 보류를 추가한다. 새로운 TRUE/FALSE와 동의어 규칙은 만들지 않는다.

새 음식 수집·전체 일러스트 제작·테마 변경·실제 사람 사용시험·원격 배포·커밋·push는 하지 않았다. 다음 조사42, 수요 근거193. 최신 완료 상태와 인계는 [STATUS](</Users/jeongyun_shin/foreigner_bm/STATUS.md>)를 따른다.
