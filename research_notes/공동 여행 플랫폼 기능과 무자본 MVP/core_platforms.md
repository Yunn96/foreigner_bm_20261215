# 가까운 공동 여행 플랫폼 4개의 25기능 대조

## 1. 25개 기능을 모두 제공하는 기존 서비스가 있는가?

### Takeaway

이 4개에서 사용자가 뜻한 깊이로 25개를 모두 완결한다고 입증된 제품은 없다. 이는 기능의 절대 부재·시장 공백을 입증하지 않는다. Rondinello·Tripwave의 넓은 통합 흐름은 공식 소개와 과거 실행으로 확인됐지만, 개인별 식사 적합성·전조건 동선·실시간 가격/리뷰·예약인계 완결은 별도 검증이 필요하다. [R1](https://www.rondinello.com/) [T2](https://www.tripwave.co/faq) [HR](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md) [HT](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md)

### Cited Findings

확인일은 2026-10-21(Asia/Seoul). 오늘은 공개페이지 읽기만 했다. `C` 공식 주장, `P` 부분/수동대안, `H` 10/18–19 과거 직접시험, `U` 미확인(없음 아님). 한 셀에 여러 기호가 있으면 기능설명과 관찰결과가 혼재하므로 내용까지 읽는다. 품질기준과 기능존재를 분리한 전체 100개 셀은 [core_matrix.json](core_matrix.json)에 있다.

| 번호·기능 | 충족판정 기준 |
|---|---|
| 1. 여행 구성원별 독립 입력 | 각 사람이 자신의 조건·희망을 직접 제출하고 사람별로 구별한다. |
| 2. 걷기 선호 입력 | 걷기 선호/허용량을 명시적으로 저장한다. 자유메모만 있으면 부분. |
| 3. 활동·여행 페이스 입력 | 활동 강도와 느린 일정·휴식 희망을 입력한다. |
| 4. 꼭 가고 싶은 장소 입력 | 구체 장소를 개인의 필수희망으로 남긴다. 일반 관심만 있으면 부분. |
| 5. 먹고 싶은 음식 입력 | 구체 음식/음식 경험 희망을 남긴다. 비건 선택만으로 충족 아님. |
| 6. 여행의 우선순위 입력 | 음식 중심·가성비·휴식 등 여행 우선순위를 남긴다. |
| 7. 예산·한도 입력 | 개인 예산 범위/상한을 입력한다. 실제 가격검증과 구별. |
| 8. 식이 조건 입력 | 개인별 식생활 제한·알레르기 요구를 기록한다. 안전판정과 구별. |
| 9. 일행 전체 조건 통합 | 여러 사람의 입력이 공동 판단/계획에 전달된다. 한 명만 시험하면 다인통합 미검증. |
| 10. 서로 다른 요구 조정 | 충돌을 드러내고 조정/선택 경로를 준다. 투표만으로 필수조건 보호 입증 안 됨. |
| 11. 개인별 희망 반영 | 누구의 무엇이 반영/미충족인지 추적한다. 모든 희망 동시충족 보장은 아님. |
| 12. 함께 식사할 수 있는 식당·메뉴 찾기 | 같은 업소에서 각자 적합한 구체 메뉴와 현재 근거·불확실성을 확인한다. 식이입력/식당라벨만으론 부분. |
| 13. 조건에 맞는 여행 장소 추천 | 입력 조건으로 방문장소 후보를 추천한다. |
| 14. 맛집 중심 탐색 | 음식 우선순위로 식당 후보/일정을 구성한다. 일반 관광명소만으론 미충족. |
| 15. 가성비 비교 | 비교 가능한 날짜·인원·상품조건으로 가격과 편의를 비교한다. 예산입력/AI추정만으론 부분. |
| 16. 리뷰를 고려한 후보 평가 | 리뷰 출처·평가가 후보선정에 쓰였음을 확인한다. 점수·자체신뢰표시만으론 미확인. |
| 17. 여행 루트 자동 구성 | 장소를 방문 순서·시간·이동으로 자동 연결한다. 수동일정표는 부분. |
| 18. 일행 조건을 반영한 루트 최적화 | 여러 조건을 반영해 동선을 조정하고 위반·양보를 드러낸다. 최적/완전충족 결과는 별도 검증. |
| 19. 실행할 최종 일정 제시 | 시간·장소·이동·식사 등 따라갈 일정이 남는다. 생성텍스트와 현장실행 검증 구분. |
| 20. 조건에 맞는 항공편 검색·비교 | 일행 출발지·날짜·인원·요금조건으로 실제 항공편을 조회/비교한다. 검색 링크만은 부분. |
| 21. 예약 링크 제공 | 추천 대상에 맞는 외부예약 경로. 목적지만 전달하면 부분, 예약확정/결제는 별도. |
| 22. 숙박 검색·예약 통합 | 조건에 맞는 숙소 검색·예약경로와 계획이 이어진다. 숙박성향/수동예약메모만은 부분. |
| 23. 빠르고 쉬운 이용 흐름 | 참여 진입·입력 흐름과 실제 완료시간/부담을 구분한다. 빠르다는 홍보는 효과검증 아님. |
| 24. 여행 준비의 통합 관리 | 조건→추천→합의→일정→예약준비를 연결한다. 일부만 연결되면 부분. |
| 25. 한국 외 목적지 지원 | 한국 밖 목적지로 계획을 구성한다. 모든나라 동등한 데이터 품질을 뜻하지 않음. |

| 번호 | Rondinello | Tripwave.co | Trippal.app | Let's Jetty |
|---|---|---|---|---|
| 1 | **C+H** 무가입 A/B 입력. 기존 가상2명 시험; 실사용자 효과 미검증. [HR](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md) [R1](https://www.rondinello.com/) | **C+P+H** 정식프로필·게스트투표. 정식1명만 시험; 2정식프로필 미검증. [HT](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md) [T2](https://www.tripwave.co/faq) | **C** 링크별 개인희망. 실행 미검증. [P1](https://www.trippal.app/) | **C** 개인 설문응답. 실사용 미검증. [J1](https://www.letsjetty.com/) [J3](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) |
| 2 | **C+H** 걷기 입력. 입력 존재와 경로준수 구분. [HR](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md) [R1](https://www.rondinello.com/) | **C+H** 도보범위 입력. 일정 초과 경고 관찰. [HT](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md) [T2](https://www.tripwave.co/faq) | **P** Easy walking·must-have. 구조화 보행한도 미검증. [P1](https://www.trippal.app/) | **P** 사용자정의 설문 활용. 보행전용 필드 미확인; 수동질문. [J3](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) |
| 3 | **C+H** 페이스·휴식 입력. 45분 휴식은 공원으로 대체. [HR](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md) [R1](https://www.rondinello.com/) | **C+H** 활동수준·휴식기술. 45분 카페 생성·저장 관찰. [HT](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md) [T3](https://www.tripwave.co/use-cases/friends) | **C** 개인페이스·쉬는아침. 실행 미검증. [P1](https://www.trippal.app/) | **P** 활동·자유시간 설문. 자동일정 반영 미확인. [J3](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) |
| 4 | **C+H** Required places. 경복궁·홍대 반영. [HR](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md) [R2](https://www.rondinello.com/about) | **P+H** Hard no로 장소입력. 전용필수장소 입력 미확인. [HT](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md) | **P** must-have 자유요구. 구체장소 보존 미검증. [P1](https://www.trippal.app/) | **P** must-do 설문. 수집후 운영자가 조정. [J3](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) |
| 5 | **P+H** 자유기술 음식희망. 개인메뉴 결과 미완성. [HR](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md) | **P+H** Hard no·방향문장. B 요구는 운영자 입력; 실제고기 누락. [HT](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md) | **P** 음식희망 예시. 구체요리 입력/보존 미검증. [P1](https://www.trippal.app/) | **P** 음식희망 질문으로 수집. 전용 요리입력·추천 미확인. [J3](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) |
| 6 | **C+H** Foodie 등 스타일. 음식중심 완성도 미검증. [HR](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md) [R2](https://www.rondinello.com/about) | **C+H** 여행스타일·관심. 음식희망 전부반영 아님. [HT](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md) [T3](https://www.tripwave.co/use-cases/friends) | **C** 음식·휴식 등 관심. 실행 미검증. [P1](https://www.trippal.app/) | **P** 여행성향 설문. 수동해석 필요. [J1](https://www.letsjetty.com/) [J3](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) |
| 7 | **C+H** 개인 예산범위. 실제가격 대조 미검증. [HR](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md) [R1](https://www.rondinello.com/) | **C+H** 개인일일/여행예산. 프로필일일예산과 익명여행예산 구분. [HT](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md) [T2](https://www.tripwave.co/faq) [T3](https://www.tripwave.co/use-cases/friends) | **C** 개인예산. 가격 대조 미검증. [P1](https://www.trippal.app/) | **C** 예산범위 설문. 자동한도 적용 미확인. [J3](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) |
| 8 | **C+H** 식이 선택·상세기술. 성분·현장안전 검증 아님. [HR](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md) [R1](https://www.rondinello.com/) | **C+H** 식이·Hard no. 메뉴적합성 증거 아님. [HT](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md) [T3](https://www.tripwave.co/use-cases/friends) | **U** 식이/알레르기 전용 미확인. 일반must-have를 식이엔진으로 세지 않음. [P1](https://www.trippal.app/) | **C** 식이·알레르기 설문. 적합메뉴 자동매칭 미확인. [J3](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) |
| 9 | **C+H** 2명 요약→생성. 다인수집 관찰; 전조건 준수 미검증. [HR](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md) [R1](https://www.rondinello.com/) | **C+P+H** 그룹프로필→초안. 2정식프로필 통합 미검증. [HT](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md) [T2](https://www.tripwave.co/faq) | **C** 그룹적합 비교. 실행 미검증. [P1](https://www.trippal.app/) | **P** 응답을 모아 공동계획. 자동그룹 최적화 미확인. [J1](https://www.letsjetty.com/) [J3](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) |
| 10 | **C+P+H** 조건설명·대체. 식사 미정; 카페 대신 공원. [HR](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md) [R2](https://www.rondinello.com/about) | **C+P+H** 충돌·감사·투표. 걷기초과 경고; 필수조건 해결 미완. [HT](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md) [T2](https://www.tripwave.co/faq) | **C** 빠진희망·타협·투표. 공개 예시; 실사용 아님. [P1](https://www.trippal.app/) | **P** 설문·의사결정 질문. 사람의 조정; 자동충돌해결 미확인. [J3](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) |
| 11 | **C+P+H** 필수장소·조건표시. 고기희망 포함 개인별 충족 미완. [HR](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md) [R2](https://www.rondinello.com/about) | **C+P+H** 그룹적합 설명. 11시시작·B고기희망 미반영. [HT](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md) [T2](https://www.tripwave.co/faq) | **C** 개인별 미충족 표시. 공개 예시; 보존품질 미검증. [P1](https://www.trippal.app/) | **P** 희망수집·공동편집. 개인별 자동추적 미확인. [J3](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) [J4](https://www.letsjetty.com/blog/plan-the-perfect-trip-with-our-free-travel-itinerary-maker) |
| 12 | **P+H** 식이 계획 주장. 10/19 식사 전체 미정; 메뉴쌍 미확보. [HR](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md) [R1](https://www.rondinello.com/) | **P+H** 혼합옵션 후보 설명. 개인메뉴/성분/현장증거 미확인. [H19](/Users/jeongyun_shin/foreigner_bm/research/19_trip_planner_hands_on_comparison.md) [HT](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md) | **U** 같은업소 메뉴쌍 미확인. 함께저녁 예시는 적합성 증거 아님. [P1](https://www.trippal.app/) | **U** 적합한 메뉴쌍 미확인. 식이질문과 메뉴검증 구분. [J3](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) |
| 13 | **C+H** 명소 추천. 현행영업 대조 미검증. [HR](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md) [R2](https://www.rondinello.com/about) | **C+H** 장소 포함 초안. 업소·메뉴 일부 현행확인 공백. [HT](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md) [T2](https://www.tripwave.co/faq) | **C** 목적지 추천·비교. 구체 POI 수준은 미검증. [P1](https://www.trippal.app/) | **U** 조건기반 자동추천 미확인. 자체여행블로그 존재와 구별. [J1](https://www.letsjetty.com/) [J4](https://www.letsjetty.com/blog/plan-the-perfect-trip-with-our-free-travel-itinerary-maker) |
| 14 | **C+P+H** 음식 스타일 입력. 10/19 식당추천 결과 없음. [HR](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md) [R1](https://www.rondinello.com/) | **C+P+H** 음식관심·식사초안. 음식중심 경로품질 미검증. [HT](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md) [T3](https://www.tripwave.co/use-cases/friends) | **P** Food-first 예시. 실제 맛집탐색 결과 미검증. [P1](https://www.trippal.app/) | **P** 맛집/식사 수동일정. 자동 맛집중심탐색 미확인. [J3](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) [J4](https://www.letsjetty.com/blog/plan-the-perfect-trip-with-our-free-travel-itinerary-maker) |
| 15 | **P** 예산·선택제휴링크. 동일조건 실시간 가격비교 미확인. [R2](https://www.rondinello.com/about) | **P** 예산대조·비용추정. 실시간 동일상품 가격비교 미확인. [T2](https://www.tripwave.co/faq) [T3](https://www.tripwave.co/use-cases/friends) | **P** 총비용 AI추정. 실시간 가성비 비교 미검증. [P1](https://www.trippal.app/) | **U** 자동 가격비교 미확인. 예산설문·예약입력과 구별. [J3](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) [J4](https://www.letsjetty.com/blog/plan-the-perfect-trip-with-our-free-travel-itinerary-maker) |
| 16 | **U** 리뷰 반영 미확인. 신뢰표시를 리뷰분석으로 세지 않음. [R2](https://www.rondinello.com/about) | **U** 리뷰 반영 미확인. 그룹Fit Score는 리뷰점수 아님. [T2](https://www.tripwave.co/faq) [T3](https://www.tripwave.co/use-cases/friends) | **U** 리뷰 반영 미확인. 공개소개 범위. [P1](https://www.trippal.app/) | **U** 리뷰기반 평가 미확인. 공개설명 범위. [J1](https://www.letsjetty.com/) [J4](https://www.letsjetty.com/blog/plan-the-perfect-trip-with-our-free-travel-itinerary-maker) |
| 17 | **C+H** 순서·시간·이동 생성. 서울 외부도보 링크 바로 사용 실패. [HR](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md) [R2](https://www.rondinello.com/about) | **C+H** 일별 자동초안. 저장 시간표 관찰; 경로최적성 미검증. [HT](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md) [T2](https://www.tripwave.co/faq) | **C** 일별일정 생성 주장. 실행·이동경로 미검증. [P1](https://www.trippal.app/) | **P** 그룹이 직접 일정입력. 자동경로 생성 미확인. [J4](https://www.letsjetty.com/blog/plan-the-perfect-trip-with-our-free-travel-itinerary-maker) |
| 18 | **C+P+H** 조건별 동선·휴식. 식사 미정인데4/4; 최적해 입증 아님. [HR](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md) [R1](https://www.rondinello.com/) | **C+P+H** 프로필계획·규칙감사. 초과도보·시간조건충돌; 수정2회 반영 미확인. [HT](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md) [T2](https://www.tripwave.co/faq) | **C+P** 그룹페이스 조정 주장. 수학적최적·필수조건준수 미검증. [P1](https://www.trippal.app/) | **U** 조건별 자동경로 미확인. 수동편집 가능. [J3](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) [J4](https://www.letsjetty.com/blog/plan-the-perfect-trip-with-our-free-travel-itinerary-maker) |
| 19 | **P+H** 공유 일정 생성. 식사 미정·지도인계 한계로 실행완료 미검증. [HR](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md) | **P+H** 투표→저장 일정. 카페1항목 연결; 두사람 현장실행 미검증. [HT](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md) [T2](https://www.tripwave.co/faq) | **C** 수정가능 일별계획. 실행 미검증. [P1](https://www.trippal.app/) | **C+P** 날짜/시간별 공동일정. 수동완성; 실제사용 미검증. [J4](https://www.letsjetty.com/blog/plan-the-perfect-trip-with-our-free-travel-itinerary-maker) |
| 20 | **U** 항공 실시간검색 미확인. 시험 하루계획에서 항공링크도 미발견; 없음 단정 불가. [HR](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md) [R2](https://www.rondinello.com/about) | **P+H** Google Flights 링크. 목적지만 전달; 실제항공비교 아님. [HT](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md) | **U** 항공검색 미확인. 예약/확약은 제공하지 않는다고 명시. [P1](https://www.trippal.app/) [PX](https://www.trippal.app/room) | **U** 항공검색 미확인. 항공정보 수동입력은 있음. [J4](https://www.letsjetty.com/blog/plan-the-perfect-trip-with-our-free-travel-itinerary-maker) |
| 21 | **C+P+H** Booking 서울 링크. 날짜 공란·인원전달 미확인. [HR](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md) [R2](https://www.rondinello.com/about) | **P+H** 외부검색/수동 URL. 확정날짜·인원 자동전달 미확인. [HT](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md) [T2](https://www.tripwave.co/faq) | **U** 예약링크 미확인. Book & Prepare 검색표시만; 예약확약과 구별. [P1](https://www.trippal.app/) [PX](https://www.trippal.app/room) | **P** 예약정보 수동정리. 자동예약추천/링크생성 미확인. [J4](https://www.letsjetty.com/blog/plan-the-perfect-trip-with-our-free-travel-itinerary-maker) |
| 22 | **P+H** 외부 숙소검색 연결. 목적지 전달; 현행재고·예약연결 완결 미검증. [HR](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md) | **P** 숙박성향·링크/정보보관. 숙박재고검색·예약완결 미확인. [T2](https://www.tripwave.co/faq) [T3](https://www.tripwave.co/use-cases/friends) | **U** 숙박통합 미확인. 한숙소 예시는 재고검색 증거 아님. [P1](https://www.trippal.app/) [PX](https://www.trippal.app/room) | **P** 숙소성향·예약일정 정리. 실시간숙소검색 미확인. [J3](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) [J4](https://www.letsjetty.com/blog/plan-the-perfect-trip-with-our-free-travel-itinerary-maker) |
| 23 | **P+H** 무가입 링크 진입. 실제여행자 입력시간/완료율 미검증. [HR](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md) | **C+P+H** 프로필 재사용·이메일인증. 게스트 목적지투표와 정식참여 다름; 효과 미검증. [HT](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md) [T3](https://www.tripwave.co/use-cases/friends) | **C** 무가입 친구참여 주장. 진입직접읽기 실패; 편의 미검증. [P1](https://www.trippal.app/) | **C** 웹앱·초대·RSVP. 실제완료시간/참여율 미검증. [J1](https://www.letsjetty.com/) [J2](https://www.letsjetty.com/faqs) |
| 24 | **P+H** 조건→일정→지도/링크. 식사·수정·날짜전달 미완. [HR](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md) [R2](https://www.rondinello.com/about) | **C+P+H** 프로필→투표→일정·준비. 예약실행·조건보존 전체완료 미검증. [HT](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md) [T2](https://www.tripwave.co/faq) | **P** 희망→비교→투표→일정 주장. 예약실행 미검증; 예약/확약 제외명시. [P1](https://www.trippal.app/) [PX](https://www.trippal.app/room) | **P** 설문→공동일정·예약정보. 검색·자동조율·예약완결 미확인. [J1](https://www.letsjetty.com/) [J4](https://www.letsjetty.com/blog/plan-the-perfect-trip-with-our-free-travel-itinerary-maker) |
| 25 | **C** 여러대륙 도시. 국가별 품질 미검증. [R3](https://www.rondinello.com/destinations) | **C** 해외목적지 투표/계획. 목적지별 품질 미검증. [T1](https://www.tripwave.co/) [T2](https://www.tripwave.co/faq) | **C** 일본·미국·유럽 예시. 실제 생성품질 미검증. [P1](https://www.trippal.app/) | **C** 해외여행 설문예시. 지역데이터 추천품질과 구별. [J3](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) |

### Inferences

- 입력을 받는 1–8번은 널리 겹친다. 독창성을 판단할 부분은 9–12·18–19·21–24의 연결 품질이다. 식이 입력을 메뉴 적합성, 예산을 최저가, 일정텍스트를 실제 이동, 링크를 예약확정으로 바꾸어 세면 잘못된 비교가 된다.
- 12·18·19·23은 품질의 정도가 핵심이다. 한 번의 성공/실패나 마케팅 체크표로 “완벽”, “최적”, “빠름”을 판정하지 않는다. 만족·시간감소·현장실행은 별도 사용자 실험이 필요하다.

### Gaps

- 네 제품 모두 오늘 새 계정·여행 생성·결제·예약을 시험하지 않았다. Trippal·Jetty는 기존에도 로그인 후 공동작성 흐름을 직접 시험하지 않았다. [H18](/Users/jeongyun_shin/foreigner_bm/research/18_collaborative_dietary_trip_planning.md) [HR](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md) [HT](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md)
- 실제메뉴 성분·당일판매·교차접촉·현장 식사, 실제여행자 시간절감·지불의사는 검증하지 않았다. 과거 Rondinello는 같은브라우저 가상2명, Tripwave는 정식1명+게스트목적지투표였다. [HR](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md) [HT](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md)

## 2. 현실적인 장점·단점과 우리 MVP에 주는 시사점은?

### Takeaway

따라 만들 수 있는 장점은 짧은 참여 진입·개인조건 보존·공동결정·계획 저장이다. 어려운 부분은 조건을 실제 공급자료·영업·이동·가격까지 연결하는 품질이다. 조사된 제한을 경쟁사 전체 결함으로 단정하지 말고, 우리도 같은 사례를 해결하는지 시험해야 한다.

### Cited Findings

| 제품 | 관찰/공식설명에서 인정할 장점 | 실제 한계와 해석경계 |
|---|---|---|
| Rondinello | 과거 무가입 A/B 입력과 생성이 작동. 10/19에는 근거부족을 설명하고 카페를 공원으로 대체. [HR](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md) | 식사 미정인데 vegan 포함4/4. 10/19 수정1회 오류, 10/18 수정2회 오류는 별개. 지도링크는 서울도보 서비스범위 오류, 숙박링크는 날짜공란. 전서비스 실패율 아님. [HR](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md) [H19](/Users/jeongyun_shin/foreigner_bm/research/19_trip_planner_hands_on_comparison.md) |
| Tripwave | 상세프로필→45분카페→찬성→저장 연결 관찰. 자체감사는 보행초과 경고. [HT](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md) | 11시시작·B실제고기희망 누락, 정상199자/134자 수정2회 반영 미확인. 상세Hard no가 있어 “80자로 상세입력 불가”라는 과거해석은 정정. [HT](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md) |
| Trippal | 개인별 누락희망과 타협·재합류를 설명하는 설계가 구상과 가깝다. [P1](https://www.trippal.app/) | 홈페이지는 예시임을 명시. 앱진입 원문 미확보이므로 작동성·가격·완성도 평가는 유보. [P1](https://www.trippal.app/) [PX](https://www.trippal.app/room) |
| Let's Jetty | 초대·설문·RSVP·공동일정·변경알림으로 정보 수집/공유를 정돈. [J1](https://www.letsjetty.com/) [J4](https://www.letsjetty.com/blog/plan-the-perfect-trip-with-our-free-travel-itinerary-maker) | 공개설명은 사람이 질문하고 일정을 입력하는 흐름. 자동검색·충돌해결·예약연결의 깊이는 미확인. [J3](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) [J4](https://www.letsjetty.com/blog/plan-the-perfect-trip-with-our-free-travel-itinerary-maker) |

### Inferences

- 우리 초기 설계의 핵심은 “가장 적은 클릭으로 모두에게 성립하는 한 가지안”이다. 별도 AI 추천문보다 **각자의 필수조건/희망 → 후보별 반영·미반영 → 각자 동의 → 변경시 재확인**을 닫는 것이 더 측정 가능하다.
- 식사 자체가 비어 있으면 식이조건을 충족으로 세지 않는 상태 모델이 필요하다. 조건별로 충족/불충족/자료부족을 보존하고, 해당식사가 미정이면 전체계획도 미완으로 표시한다.
- 다수결로 위치·시간을 선택할 수 있어도 알레르기나 필수제외를 상쇄하면 안 된다. “모두에게 가능한 후보가 없음”은 정상결과이며 어떤 조건을 조정하면 되는지 사용자에게 보여준다.
- 링크가 싸고 구현하기 쉽더라도 목적지·날짜·인원 인계는 실제 도착화면에서 점검한다. 항공/호텔 API가 없어도 확인할정보 복사, 공식예약링크, 예약완료 직접표시로 명확한 범위의 준비관리 MVP는 가능하다. “최저가 자동예약”이라고 부르지 않는다.
- 순수 정보수집만 만들면 Jetty 등과 겹친다. 서울 좁은지역의 소수 근거 있는 메뉴쌍과 이동/휴식 후보로 제한해 음식조건과 동행희망이 끝까지 유지되는지 검증하는 편이 이번 관찰에서 도출되는 실행가설이다. 기술·무료API 한도·법률은 다른 조사 담당 범위이며 여기서 확정하지 않는다.

### Gaps

- 위 제안은 경쟁기능 관찰에서 나온 설계 가설이다. 경쟁우위·고객수요·지불의사·사업성 입증이 아니다. 사용자연구로 계획담당자 시간, 왕복질문 수, 각자입력완료율, 실제합의/방문 가능성을 비교해야 한다.

## 3. 요금·출처·접근 제한은 어떻게 해석해야 하는가?

### Takeaway

Rondinello·Tripwave는 무료 핵심기능을 내세운다. Jetty는 유료확장이 있고 Trippal 공개가격은 확인하지 못했다. 무료 경쟁자가 있다는 사실은 운영비가0이라는 뜻이 아니다. [R2](https://www.rondinello.com/about) [T2](https://www.tripwave.co/faq) [J2](https://www.letsjetty.com/faqs) [P1](https://www.trippal.app/)

### Cited Findings

| 제품 | 오늘 확인한 요금/제약 |
|---|---|
| Rondinello | 핵심계획 생성·열람·공유·사용 무료, 선택 제휴수익. 공개 수치한도 미확보. [R2](https://www.rondinello.com/about) |
| Tripwave | 무료, 여행/참여인원 제한없음 표방. AI는 **성공10회/24시간**; 실패생성은 한도차감하지 않는다고 설명. 무제한 AI로 쓰면 오류. [T2](https://www.tripwave.co/faq) |
| Trippal.app | 공개홈에서 금액·무료한도 미확보. 예약·확약 제외 명시. [P1](https://www.trippal.app/) |
| Let's Jetty | 무료가입/사용+프리미엄. 무제한설문·맞춤초대가 First Class. 가격과 무료설문 수량 미확보. [J2](https://www.letsjetty.com/faqs) [J5](https://www.letsjetty.com/blog/introducing-first-class-trips-with-more-planning-power) |

#### 출처 대장

| ID | URL·자료 유형·열람일 | 정확한 쓰임 | 제한 |
|---|---|---|---|
| R1 | [R1](https://www.rondinello.com/) · current_official_read · 2026-10-21 | 개인 예산·음식·보행·must-do 수집, 조건별 경로, 무료 생성·공유, 선택적 예약 링크. 영업·재고·식이 세부 재확인 필요. | 공식 공급 주장; 현재 실행·품질 검증 아님 |
| R2 | [R2](https://www.rondinello.com/about) · current_official_read · 2026-10-21 | 무료 핵심계획, 선택 제휴 수익, 위치·시간 기반 일정, 가능한 범위의 신뢰·조건 점검과 현행정보 재확인. | 웹도구 캐시 표시 2개월 전; 오늘 읽은 공식 원문, 오늘 배포상태 증명 아님 |
| R3 | [R3](https://www.rondinello.com/destinations) · current_official_read · 2026-10-21 | 유럽·미주·아시아·오세아니아·아프리카 도시 가이드 목록. | 웹도구 캐시 표시 3개월 전; 도시별 품질 동등성 미검증 |
| T1 | [T1](https://www.tripwave.co/) · current_official_read · 2026-10-21 | 그룹 날짜·목적지·비공개예산, Smart Plan과 투표. 모든기능 무료 표방. | 같은 페이지에 iPhone coming soon과 App Store 이용가능 설명이 공존 |
| T2 | [T2](https://www.tripwave.co/faq) · current_official_read · 2026-10-21 | 참석자 프로필 기반 생성·투표승격·하루수정·규칙감사, 10회 성공생성/24시간. 링크·예약정보 수동보관. | 공식 기능 설명, 실제 다수 참석자·모든 조건 충족 재시험 없음 |
| T3 | [T3](https://www.tripwave.co/use-cases/friends) · current_official_read · 2026-10-21 | 개인프로필 재사용, 식이요약·활동차이·숙박성향 충돌, 출발공항·개인일일예산 맥락. | 웹도구 캐시 4주 전; 항공·호텔 실시간 검색/발권 증거 아님 |
| P1 | [P1](https://www.trippal.app/) · current_official_read · 2026-10-21 | 링크별 개인 입력·목적지 비교·개인별 빠진 희망·타협·투표·일별계획 주장. AI추정이며 예약/확약 아님 명시. | 공개 예시는 실제 여행자 답변 아님; 실행 미검증 |
| J1 | [J1](https://www.letsjetty.com/) · current_official_read · 2026-10-21 | 웹기반 초대·설문·RSVP·공동 일정. | 가입 후 실사용 미검증 |
| J2 | [J2](https://www.letsjetty.com/faqs) · current_official_read · 2026-10-21 | 무료 가입/이용, 프리미엄 업그레이드. 모바일 홈화면 추가 방식. | 유료가격/무료설문 수량 미기재 |
| J3 | [J3](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) · current_official_read · 2026-10-21 | 자사 설문에 예산·필수활동·이동·휴식·의사결정·알레르기/식이 질문을 넣도록 안내. | 질문 수집이며 자동해결/성분검증 아님 |
| J4 | [J4](https://www.letsjetty.com/blog/plan-the-perfect-trip-with-our-free-travel-itinerary-maker) · current_official_read · 2026-10-21 | 그룹이 일정을 직접 입력·수정하고 항공·예약·활동을 날짜/시간별 정리, 변경 알림. | 자동경로·실시간예약 검색 설명 아님 |
| J5 | [J5](https://www.letsjetty.com/blog/introducing-first-class-trips-with-more-planning-power) · current_official_read · 2026-10-21 | First Class 유료 업그레이드의 무제한 설문·맞춤 초대·신기능 조기 접근. | 공개 가격 미기재 |
| HR | [HR](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md) · prior_direct_test_reused · 2026-10-21; 관찰 2026-10-19 | 가상 A/B 무가입 입력·신규 생성, 식사 미정·카페 공원대체·4/4 표시, 재계획 오류, 지도/숙박 링크 결과. | 두 사람 실사용/별도기기 시험 아님; 오늘 재실행 아님 |
| HT | [HT](/Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md) · prior_direct_test_reused · 2026-10-21; 관찰 2026-10-19 | 정식1명+게스트 목적지 투표. 상세Hard no 및200자수정 확인, 67자정상생성·카페투표저장, 시작시각/고기희망 누락, 항공목적지전달. | 두 정식계정 통합/별도기기 동기화 미검증; 오늘 재실행 아님 |
| H19 | [H19](/Users/jeongyun_shin/foreigner_bm/research/19_trip_planner_hands_on_comparison.md) · prior_direct_test_reused · 2026-10-21; 관찰 2026-10-18 | Rondinello 최초입력·계획, Tripwave 제한된조건의 혼합메뉴 후보·투표저장. | 80자 때문에 상세요구 입력불가라는 해석은10/19 정정으로 대체; 최초 부정확입력은 성능비교 제외 |
| H18 | [H18](/Users/jeongyun_shin/foreigner_bm/research/18_collaborative_dietary_trip_planning.md) · prior_research_reused · 2026-10-21; 관찰 2026-10-18 | 공급 설명·사용관찰·수요의 구분 및 기존 비교 범위. | 새로운 소비자 효과 검증 아님 |
| PX | [PX](https://www.trippal.app/room) · current_search_only_direct_fetch_failed · 2026-10-21 | 검색 반환에는 5단계와 Book & Prepare가 보임. | 직접 열기/홈링크/후행슬래시 모두 Cache miss; 이를 기능 실행 증거로 쓰지 않음 |
| RX | [RX](https://www.rondinello.com/pricing) · current_fetch_failed · 2026-10-21 | 직접 읽기 실패. | 무료 정책은 읽힌 홈/about으로만 판단 |

### Inferences

- 검색결과에만 보이는 Trippal Book & Prepare는 단계 이름의 존재 단서다. 실제항공·호텔 가격조회 또는 외부예약 정보전달로 인정할 수 없다.
- Tripwave 웹은 기존 실행자료가 있지만 iOS는 homepage의 coming soon과 FAQ의 출시완료 주장이 상충한다. 이번 표는 네이티브 앱 설치/출시를 검증한 표가 아니다.

### Gaps

- 접근실패: Rondinello /pricing, 홈페이지의 Athens allergy 페이지 링크, Trippal /room(홈링크·직접·슬래시형)에서 원문 실패. 우회하지 않았다. 폐쇄/기능없음 증거로 해석하지 않는다.
- 동일이름의 gettrippal.app·TrippApp·TripalC 검색결과는 trippal.app과 동일 서비스임을 입증하지 못해 섞지 않았다.
- 이번 노트는 기능·실행가능성 공급조사이며 신규 수요근거를 수집하지 않았다. 대장/기존보고서/계정/코드/배포는 변경하지 않았다.
