# 공동 여행 플랫폼 기능과 무자본 MVP

2026년 10월 21일 · Codex · 기존 13개 서비스의 25개 기능 대조와 1인·추가 현금 0원 실행 검토

**기존에 조사한 13개 서비스 중 사용자가 말한 25개 기능을 원하는 깊이로 모두 연결해 완성한다고 입증된 제품은 없었다. 그러나 공동 입력·AI 일정·가격 비교·예약 연결은 이미 폭넓게 제공되므로, ‘모두 한 앱에 넣는다’는 설명만으로 차별화하기는 어렵다.** 이번 검토에서 가장 넓게 겹치는 Mindtrip은 실시간 항공 검색까지 현재 기능으로 설명하고, Rondinello·Tripwave는 개인 조건을 모아 일정으로 옮기는 동작이 과거 직접 시험에서 작동했다. 우리에게 시험할 여지는 **각자의 조건과 음식 희망이 끝까지 보존되고, 남은 양보와 확인이 드러나며, 한 사람의 계획 부담이 실제로 줄어드는가**에 있다. 1인+AI·추가 지출 0원·약 42시간으로는 기존 2인 식사방을 활용한 **3인·서울 한 지역·반나절·한 끼와 주변 1~2곳의 운영자 보조 MVP**를 조건부로 제안한다. 이것은 자동 여행 완성 기능과 다른 단계이며, 같은 범위의 자동 추천은 더 많은 개발·자료 검증 시간이 필요하다. 완성형 플랫폼은 단계적으로 만들 수 있지만 모든 사람의 완전 만족, 모든 알레르기 안전, 세계 최저가와 완벽한 여행을 보증하는 제품으로 설계할 수는 없다. ([Mindtrip 항공](https://mindtrip.ai/flights), [Rondinello 직접 시험](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md>), [Tripwave 직접 시험](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md>))

## 1. 25개 기능은 이미 넓게 겹치며 차이는 연결의 깊이에 있다

### 표는 기능의 존재와 실제 성공을 나누어 읽어야 한다

검토 대상은 기존 조사에 등장한 **Rondinello, Tripwave.co, Trippal.app, Let's Jetty, Mindtrip, Wanderlog, Stippl, Pilot, Trip Out The Chat, HappyCow, Foodcrew, Stardrift, Chefi**다. 25개 기능 × 13개 제품으로 **325개 비교 셀**을 작성했다. 이는 325개 기능을 직접 실행했다는 뜻이 아니다. 10월 21일에는 공개 공식 설명을 다시 읽었고, Rondinello·Tripwave의 작동 관찰은 **10월 18~19일 시험을 재사용**했다. 다른 11개 서비스의 로그인 후 전체 흐름·예약·현장 여행은 이번에 실행하지 않았다. 상세 근거와 접근 제한은 [가까운 4개 서비스 노트](</Users/jeongyun_shin/foreigner_bm/research_notes/공동 여행 플랫폼 기능과 무자본 MVP/core_platforms.md>)와 [범용·인접 9개 서비스 노트](</Users/jeongyun_shin/foreigner_bm/research_notes/공동 여행 플랫폼 기능과 무자본 MVP/broader_platforms.md>)에 있다.

| 기호 | 의미 | 읽을 때의 주의점 |
|---|---|---|
| C | 현재 공식 원문에서 기능을 설명함 | 작동·정확도·사용자 효과 검증은 아님 |
| P | 부분 지원, 수동 입력, 자유문장 또는 다른 범위의 대안 | 원래 기능 전체가 완성됐다는 뜻이 아님 |
| H | 10월 18~19일 직접 동작 관찰을 재사용 | 오늘의 재시험이 아니며, 가상 조건·제한된 계정의 관찰 |
| U | 확보한 근거로 미확인 | 기능이 없다는 판정이 아님 |
| $ | 해당 기능에 유료 또는 횟수 제한이 있음 | 제품 전체가 유료라는 뜻이 아님 |
| X예정 | 공식 문서가 출시 예정으로 구분함 | 현재 기능에 합산하지 않음 |
| C이전 | 이전에 읽은 공식 설명을 재사용 | 이번 현재 상태 재확인 아님 |

여러 기호가 붙은 셀은 설명된 범위와 직접 관찰된 부분이 함께 있다는 뜻이다. 각 기호의 링크는 해당 셀의 주요 근거이며, 복수 근거·결과 한계는 상세 노트와 [100셀 원본](</Users/jeongyun_shin/foreigner_bm/research_notes/공동 여행 플랫폼 기능과 무자본 MVP/core_matrix.json>), [225셀 원본](</Users/jeongyun_shin/foreigner_bm/research_notes/공동 여행 플랫폼 기능과 무자본 MVP/broader_matrix.json>)에서 추적할 수 있다. **C·P·H를 더해 ‘완성한 기능 수’로 순위를 매기지 않았다.**

특히 8번 식이 입력은 12번 각자 먹을 메뉴의 확인과 다르다. 7번 예산 입력은 15번 같은 조건의 실제 가격 비교가 아니다. 17번 일정 생성은 18번 일행의 필수조건을 지킨 최적 경로와 다르며, 21번 예약 링크는 예약 확정이 아니다. 19번 일정표가 있어도 현장에서 실행됐는지는 별도다. 23번 빠르고 쉬운 이용은 실제 입력 시간·중도 이탈·계획 부담을 측정해야 판단할 수 있어, 어느 서비스에도 이번 연구만으로 사용성 우위를 부여하지 않았다.

### 개인 조건 조율에 가까운 4개 서비스

| 번호·기능 | Rondinello | Tripwave.co | Trippal.app | Let's Jetty |
|---|---|---|---|---|
| 1. 여행 구성원별 독립 입력 | [C+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md>) 무가입 A/B 입력 | [C+P+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md>) 정식프로필·게스트투표 | [C](https://www.trippal.app/) 링크별 개인희망 | [C](https://www.letsjetty.com/) 개인 설문응답 |
| 2. 걷기 선호 입력 | [C+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md>) 걷기 입력 | [C+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md>) 도보범위 입력 | [P](https://www.trippal.app/) Easy walking·must-have | [P](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) 사용자정의 설문 활용 |
| 3. 활동·여행 페이스 입력 | [C+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md>) 페이스·휴식 입력 | [C+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md>) 활동수준·휴식기술 | [C](https://www.trippal.app/) 개인페이스·쉬는아침 | [P](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) 활동·자유시간 설문 |
| 4. 꼭 가고 싶은 장소 입력 | [C+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md>) Required places | [P+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md>) Hard no로 장소입력 | [P](https://www.trippal.app/) must-have 자유요구 | [P](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) must-do 설문 |
| 5. 먹고 싶은 음식 입력 | [P+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md>) 자유기술 음식희망 | [P+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md>) Hard no·방향문장 | [P](https://www.trippal.app/) 음식희망 예시 | [P](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) 음식희망 질문으로 수집 |
| 6. 여행의 우선순위 입력 | [C+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md>) Foodie 등 스타일 | [C+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md>) 여행스타일·관심 | [C](https://www.trippal.app/) 음식·휴식 등 관심 | [P](https://www.letsjetty.com/) 여행성향 설문 |
| 7. 예산·한도 입력 | [C+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md>) 개인 예산범위 | [C+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md>) 개인일일/여행예산 | [C](https://www.trippal.app/) 개인예산 | [C](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) 예산범위 설문 |
| 8. 식이 조건 입력 | [C+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md>) 식이 선택·상세기술 | [C+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md>) 식이·Hard no | [U](https://www.trippal.app/) 식이/알레르기 전용 미확인 | [C](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) 식이·알레르기 설문 |
| 9. 일행 전체 조건 통합 | [C+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md>) 2명 요약→생성 | [C+P+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md>) 그룹프로필→초안 | [C](https://www.trippal.app/) 그룹적합 비교 | [P](https://www.letsjetty.com/) 응답을 모아 공동계획 |
| 10. 서로 다른 요구 조정 | [C+P+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md>) 조건설명·대체 | [C+P+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md>) 충돌·감사·투표 | [C](https://www.trippal.app/) 빠진희망·타협·투표 | [P](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) 설문·의사결정 질문 |
| 11. 개인별 희망 반영 | [C+P+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md>) 필수장소·조건표시 | [C+P+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md>) 그룹적합 설명 | [C](https://www.trippal.app/) 개인별 미충족 표시 | [P](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) 희망수집·공동편집 |
| 12. 함께 식사할 수 있는 식당·메뉴 찾기 | [P+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md>) 식사 미정·메뉴 쌍 미확보 | [P+H](/Users/jeongyun_shin/foreigner_bm/research/19_trip_planner_hands_on_comparison.md) 혼합옵션 후보 설명 | [U](https://www.trippal.app/) 같은업소 메뉴쌍 미확인 | [U](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) 적합한 메뉴쌍 미확인 |
| 13. 조건에 맞는 여행 장소 추천 | [C+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md>) 명소 추천 | [C+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md>) 장소 포함 초안 | [C](https://www.trippal.app/) 목적지 추천·비교 | [U](https://www.letsjetty.com/) 조건기반 자동추천 미확인 |
| 14. 맛집 중심 탐색 | [C+P+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md>) 음식 스타일 입력 | [C+P+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md>) 음식관심·식사초안 | [P](https://www.trippal.app/) Food-first 예시 | [P](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) 맛집/식사 수동일정 |
| 15. 가성비 비교 | [P](https://www.rondinello.com/about) 예산·선택제휴링크 | [P](https://www.tripwave.co/faq) 예산대조·비용추정 | [P](https://www.trippal.app/) 총비용 AI추정 | [U](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) 자동 가격비교 미확인 |
| 16. 리뷰를 고려한 후보 평가 | [U](https://www.rondinello.com/about) 리뷰 반영 미확인 | [U](https://www.tripwave.co/faq) 리뷰 반영 미확인 | [U](https://www.trippal.app/) 리뷰 반영 미확인 | [U](https://www.letsjetty.com/) 리뷰기반 평가 미확인 |
| 17. 여행 루트 자동 구성 | [C+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md>) 순서·시간·이동 생성 | [C+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md>) 일별 자동초안 | [C](https://www.trippal.app/) 일별일정 생성 주장 | [P](https://www.letsjetty.com/blog/plan-the-perfect-trip-with-our-free-travel-itinerary-maker) 그룹이 직접 일정입력 |
| 18. 일행 조건을 반영한 루트 최적화 | [C+P+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md>) 조건별 동선·휴식 | [C+P+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md>) 프로필계획·규칙감사 | [C+P](https://www.trippal.app/) 그룹페이스 조정 주장 | [U](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) 조건별 자동경로 미확인 |
| 19. 실행할 최종 일정 제시 | [P+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md>) 공유 일정 생성 | [P+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md>) 투표→저장 일정 | [C](https://www.trippal.app/) 수정가능 일별계획 | [C+P](https://www.letsjetty.com/blog/plan-the-perfect-trip-with-our-free-travel-itinerary-maker) 날짜/시간별 공동일정 |
| 20. 조건에 맞는 항공편 검색·비교 | [U](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md>) 항공 실시간검색 미확인 | [P+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md>) Google Flights 링크 | [U](https://www.trippal.app/) 항공검색 미확인 | [U](https://www.letsjetty.com/blog/plan-the-perfect-trip-with-our-free-travel-itinerary-maker) 항공검색 미확인 |
| 21. 예약 링크 제공 | [C+P+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md>) Booking 서울 링크 | [P+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md>) 외부검색/수동 URL | [U](https://www.trippal.app/) 예약링크 미확인 | [P](https://www.letsjetty.com/blog/plan-the-perfect-trip-with-our-free-travel-itinerary-maker) 예약정보 수동정리 |
| 22. 숙박 검색·예약 통합 | [P+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md>) 외부 숙소검색 연결 | [P](https://www.tripwave.co/faq) 숙박성향·링크/정보보관 | [U](https://www.trippal.app/) 숙박통합 미확인 | [P](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) 숙소성향·예약일정 정리 |
| 23. 빠르고 쉬운 이용 흐름 | [P+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md>) 무가입 링크 진입; 속도·부담 미측정 | [C+P+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md>) 프로필 재사용·이메일인증; 속도·부담 미측정 | [C](https://www.trippal.app/) 무가입 친구참여 주장; 속도·부담 미측정 | [C](https://www.letsjetty.com/) 웹앱·초대·RSVP; 속도·부담 미측정 |
| 24. 여행 준비의 통합 관리 | [P+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md>) 조건→일정→지도/링크 | [C+P+H](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md>) 프로필→투표→일정·준비 | [P](https://www.trippal.app/) 희망→비교→투표→일정 주장 | [P](https://www.letsjetty.com/) 설문→공동일정·예약정보 |
| 25. 한국 외 목적지 지원 | [C](https://www.rondinello.com/destinations) 여러대륙 도시 | [C](https://www.tripwave.co/) 해외목적지 투표/계획 | [C](https://www.trippal.app/) 일본·미국·유럽 예시 | [C](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning) 해외여행 설문예시 |

### 여행 검색·일정·예약을 넓게 묶는 4개 서비스

| 번호·기능 | Mindtrip | Wanderlog | Stippl | Pilot |
|---|---|---|---|---|
| 1. 여행 구성원별 독립 입력 | [P](https://resources.mindtrip.ai/travelers/help/traveler-faqs) 친구 협업; 독립 설문 미확인 | [P](https://wanderlog.com/) 각자 장소 추가·공동편집 | [P](https://www.stippl.io/itinerary-planner) 공동 제안/편집; 독립 설문 미확인 | [P](https://www.pilotplans.com/pricing) 초대·공동편집; 독립 개인 설문 미확인 |
| 2. 걷기 선호 입력 | [U](https://resources.mindtrip.ai/travelers/help/traveler-faqs) 전용 입력/반영 미확인 | [U](https://wanderlog.com/) 개인 걷기 한도 입력 미확인 | [U](https://www.stippl.io/ai-travel-planner) 걷기 한도 개인 입력 미확인 | [U](https://www.pilotplans.com/ai-trip-planner) 개인 걷기 제한 미확인 |
| 3. 활동·여행 페이스 입력 | [P](https://resources.mindtrip.ai/travelers/help/traveler-faqs) 일반 여행 스타일 채팅 | [U](https://wanderlog.com/) 개인 활동/휴식 선호 조율 미확인 | [C](https://www.stippl.io/ai-travel-planner) 느림/빽빽함·휴양/모험 등 스타일 | [P](https://www.pilotplans.com/ai-trip-planner) 여행스타일·관심사 프롬프트 |
| 4. 꼭 가고 싶은 장소 입력 | [P](https://resources.mindtrip.ai/travelers/help/traveler-faqs) 장소·컬렉션 저장; 필수 고정 미확인 | [P](https://wanderlog.com/) 장소 저장; 반드시 포함 규칙 미확인 | [P](https://www.stippl.io/ai-travel-planner) must-do 추가; 개인별 필수검사 미확인 | [P](https://www.pilotplans.com/pricing) shortlist/wishlist; 필수포함검사 미확인 |
| 5. 먹고 싶은 음식 입력 | [P](https://mindtrip.ai/) 음식 취향 표현·추천 | [P](https://wanderlog.com/) 식당 추가; 개인별 음식 희망 아님 | [P](https://www.stippl.io/ai-travel-planner) 식당 교체·음식여행 취향 | [P](https://www.pilotplans.com/pricing) 식당 탐색/추가; 개인 음식희망보존 미확인 |
| 6. 여행의 우선순위 입력 | [C](https://resources.mindtrip.ai/travelers/help/traveler-faqs) 좋아함/피할 것·취향 | [U](https://wanderlog.com/) 개인별 우선순위 수집 미확인 | [C](https://www.stippl.io/ai-travel-planner) 여행스타일 선택 | [P](https://www.pilotplans.com/ai-trip-planner) 관심사/스타일 프롬프트 |
| 7. 예산·한도 입력 | [P](https://resources.mindtrip.ai/travelers/help/traveler-faqs) 예산 전달; 개인별 강제 상한 미확인 | [P](https://wanderlog.com/) 예산·비용·정산; 제약 추천 미확인 | [P](https://www.stippl.io/ai-travel-planner) 예산 프롬프트·추적; 상한검사 미확인 | [P](https://www.pilotplans.com/ai-trip-planner) AI 예산 입력; 개인별강제상한 미확인 |
| 8. 식이 조건 입력 | [U](https://resources.mindtrip.ai/travelers/help/traveler-faqs) 구조화 식이/알레르기 입력 미확인 | [U](https://wanderlog.com/) 개인별 식이/알레르기 미확인 | [P](https://www.stippl.io/ai-travel-planner) diet 자유입력; 알레르기별 검증 미확인 | [U](https://www.pilotplans.com/pricing) travel profile 식이/알레르기 필드 미확인 |
| 9. 일행 전체 조건 통합 | [P](https://resources.mindtrip.ai/travelers/help/traveler-faqs) 모두 취향 균형 추천 주장 | [P](https://wanderlog.com/) 공유 일정 통합; 제약 합성 미확인 | [P](https://www.stippl.io/itinerary-planner) 공동 일정·제안/편집; 개인제약 합성 미확인 | [P](https://www.pilotplans.com/ai-trip-planner) 그룹 취향 학습 추천 주장 |
| 10. 서로 다른 요구 조정 | [P](https://mindtrip.ai/) tradeoff 비교; 충돌 해소 절차 미확인 | [U](https://wanderlog.com/) 자동 상충조건 해결 미확인 | [P](https://www.stippl.io/itinerary-planner) 활동 투표; 자동 제약 충돌해결 미확인 | [P](https://www.pilotplans.com/pricing) 하트투표·채팅; 자동충돌해결 미확인 |
| 11. 개인별 희망 반영 | [P](https://mindtrip.ai/) 취향 기억; 사람별 누락 검사 미확인 | [P](https://wanderlog.com/) 수동으로 본인 장소 저장 | [P](https://www.stippl.io/itinerary-planner) 각자 아이디어 추가; 반영누락 검사 미확인 | [P](https://www.pilotplans.com/pricing) 개인 제안 가능; 누락감지 미확인 |
| 12. 함께 식사할 수 있는 식당·메뉴 찾기 | [U](https://resources.mindtrip.ai/travelers/help/traveler-faqs) 일행별 메뉴 적합성 연결 미확인 | [U](https://wanderlog.com/) 사람별 메뉴 매칭 미확인 | [U](https://www.stippl.io/ai-travel-planner) 같은식당 사람별 메뉴 검증 미확인 | [U](https://www.pilotplans.com/ai-trip-planner) 혼합 식이 개인메뉴 검증 미확인 |
| 13. 조건에 맞는 여행 장소 추천 | [C](https://resources.mindtrip.ai/travelers/help/traveler-faqs) 개인화 장소·활동 추천 | [C](https://wanderlog.com/) 일정 기반 추천·명소 | [C](https://www.stippl.io/ai-travel-planner) 활동·식당 추천 | [C](https://www.pilotplans.com/ai-trip-planner) 활동·식당·목적지 AI추천 |
| 14. 맛집 중심 탐색 | [C](https://mindtrip.ai/) 음식 취향에 따른 식당 추천 | [P](https://wanderlog.com/) 식당 추천; 음식 우선 동선 미확인 | [P](https://www.stippl.io/ai-travel-planner) slow food 여행 프롬프트·식당 추천 | [P](https://www.pilotplans.com/pricing) Eats카테고리·AI식당; 음식중심루트 미확인 |
| 15. 가성비 비교 | [C](https://mindtrip.ai/flights) 항공 가격·시간·경유 등 비교 | [C](https://wanderlog.com/hotels) 여러 호텔사이트 총액 비교 | [P](https://www.stippl.io/itinerary-planner) 여러숙소사이트 검색; 총액비교 미확인 | [P](https://www.pilotplans.com/pricing) 회원숙박요금·필터; 다중사이트비교 미확인 |
| 16. 리뷰를 고려한 후보 평가 | [P](https://resources.mindtrip.ai/travelers/help/traveler-faqs) 인적 여행자료·제휴자료; 리뷰 순위 미확인 | [C](https://wanderlog.com/hotels) 숙소 가격·평점 순위 | [U](https://www.stippl.io/itinerary-planner) 리뷰 기반 순위 공식설명 미확보 | [P](https://www.pilotplans.com/pricing) 리뷰/평점 제공; 평가순위 적용 미확인 |
| 17. 여행 루트 자동 구성 | [C](https://resources.mindtrip.ai/travelers/help/traveler-faqs) AI 여행 일정 생성 | [C$](https://wanderlog.com/) 기존 장소 순서 최적화는 Pro | [C$](https://www.stippl.io/ai-travel-planner) 첫 AI일정 무료·무제한/최적화Pro | [C](https://www.pilotplans.com/ai-trip-planner) AI일정·다중목적지 경로생성 |
| 18. 일행 조건을 반영한 루트 최적화 | [U](https://resources.mindtrip.ai/travelers/help/traveler-faqs) 걷기/식이 등 그룹제약 최적화 미확인 | [P$](https://wanderlog.com/) 거리 동선 최적화; 그룹제약 미확인 | [P$](https://www.stippl.io/ai-travel-planner) 순서최적화; 그룹제약 보장 미확인 | [P](https://www.pilotplans.com/ai-trip-planner) 경로·그룹취향; 조건강제 최적화 미확인 |
| 19. 실행할 최종 일정 제시 | [C](https://resources.mindtrip.ai/travelers/help/traveler-faqs) 수정 가능한 일정 제공; 현장성능 미시험 | [C](https://wanderlog.com/) 날짜·장소·이동·예약 일정표 | [C](https://www.stippl.io/itinerary-planner) 일별 편집·지도·교통·숙소 | [C](https://www.pilotplans.com/pricing) 편집 가능한 일정·지도·문서 |
| 20. 조건에 맞는 항공편 검색·비교 | [C](https://mindtrip.ai/flights) 실시간 가격/재고·500+항공사 주장 | [P$](https://wanderlog.com/) 항공딜 알림·예약수집; 맞춤항공비교 미확인 | [U](https://www.stippl.io/itinerary-planner) 항공 기록은 확인; 검색/운임비교 미확인 | [X예정](https://www.pilotplans.com/pricing) 항공 제안 Coming Soon |
| 21. 예약 링크 제공 | [C](https://resources.mindtrip.ai/travelers/help/traveler-faqs) 항공/숙소/식당/활동 예약 안내 | [P](https://wanderlog.com/) 숙소 검색/공식링크; 일정조건 전달 미시험 | [C](https://www.stippl.io/itinerary-planner) 숙소 예약 연결 설명; 실제결제 미시험 | [C](https://www.pilotplans.com/pricing) 숙소 예약·링크 첨부 |
| 22. 숙박 검색·예약 통합 | [C](https://mindtrip.ai/) 숙소 비교·직접예약 주장 | [C](https://wanderlog.com/hotels) 숙소 검색·예약자료 통합 | [C](https://www.stippl.io/itinerary-planner) Booking/Airbnb/Hostelworld 검색 | [C](https://www.pilotplans.com/pricing) 숙소 검색·예약 |
| 23. 빠르고 쉬운 이용 흐름 | [U](https://resources.mindtrip.ai/travelers/help/traveler-faqs) 쉬움·속도 실제 측정 없음 | [U](https://wanderlog.com/) 혼합식이 일행의 실제 수고 미측정 | [U](https://www.stippl.io/ai-travel-planner) 2분 생성 주장; 일행 참여부담 미측정 | [U](https://www.pilotplans.com/ai-trip-planner) 빠름/쉬움 주장; 직접 실측 없음 |
| 24. 여행 준비의 통합 관리 | [C](https://resources.mindtrip.ai/travelers/help/traveler-faqs) 아이디어·일정·예약·영수증 통합 | [C](https://wanderlog.com/) 일정·지도·예약·예산·준비물 | [C](https://www.stippl.io/ai-travel-planner) 일정·예산·짐·기록·동행 통합 | [C](https://www.pilotplans.com/pricing) 공동일정·채팅·예약·문서 |
| 25. 한국 외 목적지 지원 | [C](https://resources.mindtrip.ai/travelers/help/traveler-faqs) 전세계 여행 목적지 | [C](https://wanderlog.com/) 해외 목적지 일정·가이드 | [C](https://www.stippl.io/ai-travel-planner) 190+국가 주장 | [C](https://www.pilotplans.com/ai-trip-planner) 다중국가 여행 지원 설명 |

### 목적지 합의·식사·그룹 여행의 특정 부분을 깊게 다루는 5개 서비스

| 번호·기능 | Trip Out The Chat | HappyCow | Foodcrew | Stardrift | Chefi |
|---|---|---|---|---|---|
| 1. 여행 구성원별 독립 입력 | [C](https://tripoutthechat.com/) 링크로 각자 비공개 답변 | [U](https://www.happycow.net/mobile) 일행별 독립 조건 수집 미확인 | [C](https://foodcrew.net/help) 초대링크·개인별 선호/참석 입력 | [P](https://stardrift.ai/resources/best-ai-trip-planner-family-group-travel) 한 사람이 여러가구 설명; 독립참가 미확인 | [P](https://play.google.com/store/apps/details?hl=en_US&id=biz.chefi.chefi) 개인 음식검색; 친구공동입력 미확인 |
| 2. 걷기 선호 입력 | [U](https://tripoutthechat.com/) 걷기 입력 미확인 | [U](https://www.happycow.net/mobile) 걷기 선호 미확인 | [U](https://foodcrew.net/help) 걷기선호 미확인 | [P](https://stardrift.ai/resources/best-ai-trip-planner-family-group-travel) mobility/거리 조건 프롬프트 | [U](https://chefi.biz/about-us/) 걷기선호 미확인 |
| 3. 활동·여행 페이스 입력 | [P](https://tripoutthechat.com/) 활동 vibe/relaxation; 구체 보행/휴식 아님 | [U](https://www.happycow.net/mobile) 활동/휴식 선호 미확인 | [P](https://foodcrew.net/help) trip type/조리역량; 관광페이스 아님 | [C](https://stardrift.ai/resources/best-ai-trip-planner-family-group-travel) 나이·에너지·낮잠·휴식 반영 주장 | [U](https://chefi.biz/about-us/) 활동/휴식 미확인 |
| 4. 꼭 가고 싶은 장소 입력 | [P](https://tripoutthechat.com/) 목적지 후보; 특정 방문장소 입력 미확인 | [P](https://www.happycow.net/members/faq) 즐겨찾기/Trip list 저장 | [U](https://foodcrew.net/help) 방문장소 must-do 미확인 | [P](https://stardrift.ai/) 희망장소·저장; 필수포함검사 미확인 | [U](https://chefi.biz/about-us/) 방문희망 관광장소 미확인 |
| 5. 먹고 싶은 음식 입력 | [P](https://tripoutthechat.com/) great food 취향; 구체 음식 미확인 | [P](https://www.happycow.net/mobile) 음식/식당 필터; 공동 개인희망 아님 | [P](https://foodcrew.net/help) 식사희망 notes·AI지침; 외식음식 아님 | [P](https://stardrift.ai/resources/best-ai-trip-planner-family-group-travel) street food/식당 취향 프롬프트 | [C](https://play.google.com/store/apps/details?hl=en_US&id=biz.chefi.chefi) 원하는 요리/음식 검색 |
| 6. 여행의 우선순위 입력 | [C](https://tripoutthechat.com/) beach/city/nightlife 등 선호 | [P](https://www.happycow.net/mobile) 식당 유형 필터; 여행우선순위 아님 | [P](https://foodcrew.net/help) 조리난도·여행형태; 여행우선순위 아님 | [P](https://stardrift.ai/info) 프로필·취향; 개인별우선순위 구조 미확인 | [P](https://play.google.com/store/apps/details?hl=en_US&id=biz.chefi.chefi) 식생활/영양목표; 여행우선순위 아님 |
| 7. 예산·한도 입력 | [C](https://tripoutthechat.com/) 개인 비공개 예산·그룹범위 | [U](https://www.happycow.net/mobile) 개인 여행예산 상한 미확인 | [P](https://foodcrew.net/help) 지출 추적/정산; 추천예산상한 미확인 | [P](https://stardrift.ai/resources/best-ai-trip-planner-family-group-travel) 그룹 예산대/숙소검색; 상한강제 미확인 | [U](https://play.google.com/store/apps/details?hl=en_US&id=biz.chefi.chefi) 예산 상한 미확인 |
| 8. 식이 조건 입력 | [U](https://tripoutthechat.com/) 식이/알레르기 입력 미확인 | [P](https://www.happycow.net/members/faq) 식이필터; 개인 알레르기 완전프로필 아님 | [C](https://foodcrew.net/help) 알레르기/식이제약과 dislikes 분리 | [P](https://stardrift.ai/resources/best-ai-trip-planner-family-group-travel) 가구별 diet 설명; 알레르기구조 미확인 | [P](https://chefi.biz/about-us/) 식이 검색·알레르기 데이터; 알레르기 입력필드 미확인 |
| 9. 일행 전체 조건 통합 | [C](https://tripoutthechat.com/) 각자 응답 합산 목적지 매칭 | [U](https://www.happycow.net/mobile) 개인제약 자동통합 미확인 | [C$](https://foodcrew.net/help) 그룹식이·참석·조리제약 식단; AI유료 | [C](https://stardrift.ai/resources/best-ai-trip-planner-family-group-travel) 복수프로필 조건 일정 통합 주장 | [U](https://play.google.com/store/apps/details?hl=en_US&id=biz.chefi.chefi) 그룹조건 자동교집합 미확인 |
| 10. 서로 다른 요구 조정 | [P](https://tripoutthechat.com/) 선호 교집합/점수; 필수충돌해결 미확인 | [U](https://www.happycow.net/mobile) 개인취향 충돌해결 미확인 | [P$](https://foodcrew.net/help) 식단·조리분담 조율; 여행요구전체 아님 | [P](https://stardrift.ai/resources/best-ai-trip-planner-family-group-travel) 분리·합류 일정 제안; 충돌진단 미확인 | [U](https://play.google.com/store/apps/details?hl=en_US&id=biz.chefi.chefi) 여러사람 요구 충돌해결 미확인 |
| 11. 개인별 희망 반영 | [P](https://tripoutthechat.com/) 조용한멤버 참여; 희망누락 표시 미확인 | [P](https://www.happycow.net/members/faq) 개인이 저장; 공동 희망 추적 미확인 | [P](https://foodcrew.net/help) 개인제약/notes; 음식희망 보존검사 미확인 | [P](https://stardrift.ai/resources/best-ai-trip-planner-family-group-travel) 사람별 욕구 반영 주장; 누락감지 미확인 | [P](https://play.google.com/store/apps/details?hl=en_US&id=biz.chefi.chefi) 각자 음식취향 검색; 공동누락검사 미확인 |
| 12. 함께 식사할 수 있는 식당·메뉴 찾기 | [U](https://tripoutthechat.com/) 식당·개인메뉴 기능 미확인 | [P](https://www.happycow.net/members/faq) 혼합메뉴 Options; 사람별메뉴 매칭 아님 | [P$](https://foodcrew.net/help) 함께조리할 식단; 외식당 개인메뉴 아님 | [P](https://stardrift.ai/resources/best-ai-trip-planner-family-group-travel) 여러조건 맞는 식당 주장; 개인메뉴 미확인 | [P](https://play.google.com/store/apps/details?hl=en_US&id=biz.chefi.chefi) 각자 음식검색; 같은식당 공동매칭 미확인 |
| 13. 조건에 맞는 여행 장소 추천 | [P](https://tripoutthechat.com/) 여행 목적지 추천; 동네 장소 아님 | [P](https://www.happycow.net/members/faq) 식당/관련업소; 일반관광 추천 미확인 | [U](https://foodcrew.net/help) 관광지/식당 장소추천 미확인 | [C](https://stardrift.ai/) 활동·장소 연구·추천 | [P](https://play.google.com/store/apps/details?hl=en_US&id=biz.chefi.chefi) 식당추천; 일반관광 미확인 |
| 14. 맛집 중심 탐색 | [P](https://tripoutthechat.com/) 음식 destination score; 맛집탐색 미확인 | [C](https://www.happycow.net/mobile) 식이별 식당검색·지도 | [U](https://foodcrew.net/help) 맛집탐색 미확인 | [P](https://stardrift.ai/resources/best-ai-trip-planner-family-group-travel) 식당/음식 활동 추천; food-first엔진 미확인 | [C](https://play.google.com/store/apps/details?hl=en_US&id=biz.chefi.chefi) 식당보다 요리부터 탐색 |
| 15. 가성비 비교 | [P](https://tripoutthechat.com/) 목적지 예산적합도; 실시간가격비교 아님 | [U](https://www.happycow.net/mobile) 조건별 총액·가성비 자동비교 미확인 | [U](https://foodcrew.net/help) 식당/숙소 가격비교 미확인 | [P](https://stardrift.ai/info) 예산조건 항공/호텔검색; 비교 범위 미확인 | [U](https://play.google.com/store/apps/details?hl=en_US&id=biz.chefi.chefi) 가격/가성비 비교 미확인 |
| 16. 리뷰를 고려한 후보 평가 | [U](https://tripoutthechat.com/) 리뷰를 통한 후보평가 미확인 | [P](https://www.happycow.net/mobile) 식당 리뷰평점 확인; 개인조건 순위 아님 | [U](https://foodcrew.net/help) 외부리뷰 후보평가 미확인 | [U](https://stardrift.ai/) 리뷰는 자사선정후기; ranking근거 미확보 | [P](https://chefi.biz/about-us/) 여러리뷰 취합/요약; 순위알고리즘 미확인 |
| 17. 여행 루트 자동 구성 | [U](https://tripoutthechat.com/) 자동 일별 동선 미확인 | [P](https://www.happycow.net/mobile) 길찾기; 다중방문 순서 생성 미확인 | [U](https://foodcrew.net/help) 여행루트 자동구성 미확인 | [C](https://stardrift.ai/resources/best-ai-trip-planner-family-group-travel) AI일정·활동순서 생성 | [U](https://chefi.biz/about-us/) 루트 자동구성 미확인 |
| 18. 일행 조건을 반영한 루트 최적화 | [U](https://tripoutthechat.com/) 자동 그룹 동선 미확인 | [U](https://www.happycow.net/mobile) 일행조건 동선 최적화 미확인 | [U](https://foodcrew.net/help) 그룹동선 최적화 미확인 | [P](https://stardrift.ai/resources/best-ai-trip-planner-family-group-travel) 식이/이동/그룹조건 순서 주장; 최적보장 아님 | [U](https://chefi.biz/about-us/) 그룹동선 최적화 미확인 |
| 19. 실행할 최종 일정 제시 | [P$](https://tripoutthechat.com/) $8 PDF 직접작성; 생성된 일정 아님 | [P](https://www.happycow.net/members/faq) Trip목록; 시간포함 전체일정 미확인 | [P](https://foodcrew.net/help) 식사/조리표; 전체여행일정 아님 | [C](https://stardrift.ai/) 일정·교통·알림·예약 정리 | [U](https://chefi.biz/about-us/) 여행일정 미확인 |
| 20. 조건에 맞는 항공편 검색·비교 | [U](https://tripoutthechat.com/) 비행허용시간 수집만; 항공검색 미확인 | [U](https://www.happycow.net/mobile) 항공검색 미확인 | [U](https://foodcrew.net/help) 항공검색 미확인 | [C](https://stardrift.ai/info) 항공/철도 검색 조건반영 주장 | [U](https://chefi.biz/about-us/) 항공검색 미확인 |
| 21. 예약 링크 제공 | [U](https://tripoutthechat.com/) 조건전달 예약연결 미확인 | [U](https://www.happycow.net/mobile) 예약정보 자동전달 미확인 | [U](https://foodcrew.net/help) 외식/여행 예약연결 미확인 | [U](https://stardrift.ai/) 예약가져오기와 신규예약 링크 분리 미확인 | [P](https://chefi.biz/about-us/) 식당용 예약 기능 설명; 소비자흐름 미검증 |
| 22. 숙박 검색·예약 통합 | [P$](https://tripoutthechat.com/) PDF숙소기록; 검색/예약통합 미확인 | [P](https://www.happycow.net/members/faq) 관련 B&B목록; 재고/예약검색 미확인 | [U](https://foodcrew.net/help) 숙박검색/예약 미확인 | [P](https://stardrift.ai/) 호텔검색+기존예약 수집; checkout 미확인 | [U](https://chefi.biz/about-us/) 숙박검색/예약 미확인 |
| 23. 빠르고 쉬운 이용 흐름 | [U](https://tripoutthechat.com/) 가입없는링크·2분 주장; 실측 없음 | [U](https://www.happycow.net/mobile) 빠른선택 홍보; 그룹참여시간 미측정 | [U](https://foodcrew.net/help) 링크·실시간; 참여부담 실측없음 | [U](https://stardrift.ai/) 빠름·편함 사용자 실측없음 | [U](https://play.google.com/store/apps/details?hl=en_US&id=biz.chefi.chefi) 검색부담완화 주장; 참여시간 미측정 |
| 24. 여행 준비의 통합 관리 | [P$](https://tripoutthechat.com/) 목적지합의+별도 PDF; 자동종단통합 아님 | [P](https://www.happycow.net/mobile) 식당발견·저장; 전체여행준비 아님 | [P](https://foodcrew.net/help) 식사·장보기·조리·정산 통합 | [C](https://stardrift.ai/) 조사·일정·저장·예약관리 통합 | [P](https://chefi.biz/about-us/) 외식검색; 전체여행준비 통합 미확인 |
| 25. 한국 외 목적지 지원 | [C](https://tripoutthechat.com/) 여러 국가 목적지 매칭 | [C](https://www.happycow.net/mobile) 세계 여러 국가 | [P](https://foodcrew.net/help) 일반여행목적지 입력; 지역콘텐츠상품 아님 | [C](https://stardrift.ai/resources/best-ai-trip-planner-family-group-travel) 해외 여행 사례·다중국가 | [C이전](https://il.linkedin.com/company/chef-i) 미국서비스 공식설명(10/13); 세계전체 아님 |

### 기존 서비스의 장점은 계획자의 어떤 일을 줄이는가

아래에서 **직접 관찰**은 특정 시험에서 작동하거나 남은 문제를 본 것이고, **공식 설명 기반 평가**는 그 기능이 잘 작동할 때 줄일 수 있는 수고를 해석한 것이다. 공식 설명만으로 성공률이나 모든 이용자의 장단점을 확정하지 않는다.

| 서비스 | 줄일 수 있는 실제 수고·인정할 장점 | 여전히 남는 확인·이번 목표에 대한 한계 | 초기 설계에서 참고할 것 |
|---|---|---|---|
| Rondinello | **직접 관찰:** 계정 없이 A·B가 조건을 제출하고 일정 생성. 별도 설문을 만드는 일이 줄어듦 | 10/19 식사는 미정인데 vegan 포함 4/4 충족 표시. 수정 1회 오류, 지도·숙소 인계의 제약이 남음 | 가벼운 친구 참여와 근거 부족 설명. 미정 상태를 완료로 표시하는 부분은 피해야 함. [시험 기록](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/rondinello.md>) |
| Tripwave | **직접 관찰:** 상세 프로필의 45분 휴식이 생성→투표→저장으로 연결. 도보 상한 초과를 스스로 경고 | 같은 결과에서 11시 시작·B의 실제 고기 희망 누락. 두 정식 프로필 통합은 미시험이고 수정 두 번의 반영을 확인 못함 | 조건 수집 뒤 공동 일정으로 넘기는 흐름과 조건 감사. 미충족 설명을 더 명확히 할 필요. [시험 기록](</Users/jeongyun_shin/foreigner_bm/research_notes/여행 플랫폼 연결성과 이용 규모/tripwave.md>) |
| Trippal | **공식:** 개인별 빠진 희망·타협·투표를 설명해 ‘누가 무엇을 양보하나’의 대화를 도울 수 있음 | 홈페이지 예시는 실제 여행자 결과가 아니며 앱 진입 본문을 확보 못함. 예약·확약은 제공 범위 밖이라고 명시 | 추천 이유와 개인별 미충족을 같이 보여주는 패턴. [공식 소개](https://www.trippal.app/) |
| Let's Jetty | **공식:** 초대·설문·RSVP·공동 일정·변경 알림을 모아 반복 질문과 최신본 전달을 줄임 | 수집 뒤 장소 선택과 일정 작성은 사람의 역할. 자동 검색·조건 충돌 해결은 미확인 | 필요한 질문을 짧게 모으고 한 일정의 최신본을 공유. [설문](https://www.letsjetty.com/blog/planning-a-group-trip-here-are-12-questions-to-ask-your-group-before-itinerary-planning), [일정](https://www.letsjetty.com/blog/plan-the-perfect-trip-with-our-free-travel-itinerary-maker) |
| Mindtrip | **공식:** 취향·대화→장소/일정→실시간 항공과 숙소 비교·예약 관리까지 넓게 연결. 가격뿐 아니라 시간·경유 조건을 비교할 수 있음 | 각자 독립 입력·필수조건 보존·혼합 식이 메뉴·한국 출발 항공 결과·발권까지는 직접 시험 안 함 | 가장 넓은 비교 대상으로 유지. 항공 연결 자체를 우리만의 기능으로 주장할 수 없음. [항공](https://mindtrip.ai/flights), [FAQ](https://resources.mindtrip.ai/travelers/help/traveler-faqs) |
| Wanderlog | **공식:** 지도와 일정·예약·비용을 함께 보며 편집. 숙소 총액·평점·일정상 위치 비교로 탭 이동을 줄임 | 공동 편집과 개인 제약 자동 조율은 다름. 경로 최적화는 Pro이고 그룹 제약 검사는 미확인 | 일정 옆에 비용·이동·예약을 같은 맥락으로 표시. [기능](https://wanderlog.com/), [호텔 비교](https://wanderlog.com/hotels) |
| Stippl | **공식:** 첫 AI 초안에서 편집·공동 제안·투표·지도·예산까지 이어져 처음 일정을 쓰는 수고를 줄임 | diet 입력은 개인별 메뉴 검증과 다름. 무제한 생성·경로 최적화는 유료, AI Chat은 예정 | 수정 가능한 초안과 한 부분만 바꾸는 흐름. [AI 설명](https://www.stippl.io/ai-travel-planner), [공동 계획](https://www.stippl.io/itinerary-planner) |
| Pilot | **공식:** 무료 AI 초안·하트 투표·채팅·공유 자료·숙소 예약을 한곳에서 관리 | 하트 수는 한 사람의 필수조건 보호를 보장하지 않음. 항공 제안은 예정 | 자유로운 아이디어 제안과 필수조건 검사 역할을 구분. [요금·기능](https://www.pilotplans.com/pricing), [AI](https://www.pilotplans.com/ai-trip-planner) |
| Trip Out The Chat | **공식:** 각자가 비공개 예산·취향을 제출하고 그룹 결과를 봄. 예산을 일일이 공개·협상하는 부담을 줄일 여지 | 목적지 매칭 이후 세부 일정·예약은 별도. PDF 일정관리는 사람이 작성 | 개인 원금액 대신 공통 가능 범위만 공유하는 선택. [공식 소개](https://tripoutthechat.com/) |
| HappyCow | **공식:** 식이별 식당·리뷰·지도·저장 목록이 이미 있어 음식 후보 조사 부담을 줄임. 고기를 함께 파는 Options도 포함 | 업소 라벨은 각자의 실제 주문 메뉴와 당일 성분·교차접촉 확인을 대신하지 않음 | 기존의 HappyCow+지도+채팅도 비교 대상. [회원 FAQ](https://www.happycow.net/members/faq), [앱](https://www.happycow.net/mobile) |
| Foodcrew | **공식:** 개인 알레르기/제약과 싫어함을 구분하고 식단→장보기→조리 분담·정산으로 이어짐 | 공동 조리 제품이므로 외식당·관광 동선·항공을 해결하는 범위는 아님 | 입력이 실제 행동의 어느 부분에 쓰이는지 연결하는 구조. [사용 안내](https://foodcrew.net/help) |
| Stardrift | **공식:** 가구별 식이·이동·예산·낮잠/휴식을 일정과 분리·합류 활동에 반영한다고 설명 | 주최자가 여러 사람 조건을 적는 예시. 독립 참여·공동 수정·메뉴 확인·예약 연결 품질은 미확인 | 여행 페이스 차이를 무조건 평균내지 않는 방법. 분리 활동은 당사자 허용이 필요. [그룹 설명](https://stardrift.ai/resources/best-ai-trip-planner-family-group-travel) |
| Chefi | **공식:** 식당명보다 먹고 싶은 요리부터 검색하고 식이 자료·리뷰와 연결 | 개인 음식 검색은 공동 식사방·전원 조건 교집합·합의와 다름. AI 오류와 재료 변경에 대한 직접 확인을 안내 | 메뉴에서 시작하는 흐름도 기존 대안과 비교해야 함. [소개](https://chefi.biz/about-us/), [정확한 앱 등록](https://play.google.com/store/apps/details?hl=en_US&id=biz.chefi.chefi) |

Rondinello의 10/19 결과는 비건 카페 근거를 확보하지 못했다고 설명하고 공원 휴식으로 바꾸었다. 불확실한 정보를 인정한 점은 유용하지만 카페 희망을 해결한 것은 아니다. Tripwave도 10/18에는 혼합 식이 식당 후보를 냈고 10/19의 상세 조건에서는 두 끼가 비건식으로 나왔다. 따라서 한 결과만으로 ‘일반식 동행을 전혀 고려하지 않는다’고 해석할 수 없다. **경쟁사의 장점을 인정하면서도, 입력한 조건이 최종 결과에 얼마나 남는지는 동일한 시나리오로 비교해야 한다.** ([10/18 직접 비교](</Users/jeongyun_shin/foreigner_bm/reports/서울 하루 여행 직접 비교.md>), [10/19 후속 비교](</Users/jeongyun_shin/foreigner_bm/reports/여행 플랫폼 연결성과 이용 규모.md>))

무료 경쟁자도 존재한다. Rondinello는 핵심 계획을 무료로 설명하고, Tripwave는 여행·참여 인원 무제한과 별개로 **성공한 AI 생성 10회/24시간**을 안내한다. Tripwave의 상세 조건도 80자 방향 입력만 있는 것이 아니라 여러 Hard no와 200자 수정 경로가 있어, 과거의 ‘80자로 전체 요구를 넣어야 한다’는 해석은 정정했다. Stippl은 첫 AI 일정 무료, 무제한·최적화는 Pro €4.99/월부터이며 Pilot은 무제한 무료 AI 일정을 안내한다. Foodcrew의 무료 범위는 1여행/6명과 수동 식단 등이고 AI는 유료다. HappyCow의 미국 iOS 가격은 $4.99였지만 Android·다른 국가에 같은 가격을 적용하지 않는다. Let's Jetty 일부 설문 확장은 프리미엄, Wanderlog의 최적화는 Pro이고 정확한 현행 가격은 이번에 확보하지 못했다. **사용자가 무료로 쓰는 앱이 있다는 사실은 우리도 같은 자료와 서비스를 비용 없이 운영할 수 있다는 근거가 아니다.** ([Rondinello](https://www.rondinello.com/about), [Tripwave FAQ](https://www.tripwave.co/faq), [Stippl](https://www.stippl.io/ai-travel-planner), [Pilot](https://www.pilotplans.com/ai-trip-planner), [Foodcrew 요금](https://foodcrew.net/pricing), [HappyCow 미국 iOS](https://apps.apple.com/us/app/happycow-vegan-food-near-you/id435871950), [Jetty](https://www.letsjetty.com/faqs), [Wanderlog](https://wanderlog.com/))

## 2. 추가 현금 0원으로는 3인의 반나절 조율부터 시험할 수 있다

### 현재 자산을 재사용하되 3인·여행 기능은 새 작업이다

현재 Same Table에는 **2인 URL 초대, 각자 식이·음식 희망 입력, 같은 식당의 각자 메뉴 선택, 본인 수정 권한, 각자 동의와 변경 후 재동의**가 로컬에 구현돼 있다. 자료는 **홍대·연남·망원 7곳, 메뉴·구성안 19개**이며 문의·보류 대상도 포함한다. 모두 현재 판매·조건 적합성이 확인된 19개 메뉴가 아니다. 10월 21일 기존 검사 **41개 통과**는 이 구현의 자동 검사 결과이지, 실제 여행·3인 사용 검증이 아니다. 10월 19일 배포 기록상 서버에는 주변 탐색과 위치 진단이 있고 공동 방 API는 로컬에 있다. 이번 조사에서는 서버 접속·재배포·현재 가동 상태 재검증을 하지 않았다. ([현재 구현 설명](/Users/jeongyun_shin/.codex/worktrees/meal-together-mobile/foreigner_bm/mvp/meal-together/README.md), [현재 상태](/Users/jeongyun_shin/foreigner_bm/STATUS.md))

3인 확장은 참가자 수 하나만 바꾸는 작업이 아니다. 서버 인원 제한과 고정 B 식별자, 두 메뉴 완료 조건·가격 합산, 동의·권한·중복 참여를 함께 고쳐야 한다. 현재 좌표 계산은 **직선거리**이고 여행 길찾기 시간이 아니다. 따라서 3인·걷기/휴식·예산·여행 순서·항공·숙박은 지금 제공 중인 것으로 세지 않는다. ([코드 확인과 영향 분석](</Users/jeongyun_shin/foreigner_bm/research_notes/공동 여행 플랫폼 기능과 무자본 MVP/solo_feasibility.md>))

여기서 **돈을 안 들인다**는 뜻은 이미 쓰는 컴퓨터·AI 도구·기존 서버의 비용을 그대로 두고 **이번 실험 때문에 추가 청구되는 돈이 0원**이라는 것이다. 개발 노동, 메뉴 재확인, 운영자 작성과 사용자 대응은 비용이다. 기존 서버 사용량과 계약상 초과 요금은 확인이 필요하고, 기존 AI 구독비와 과거 총 50만 원 상한의 분류 문제도 자동으로 해결된 것은 아니다. 새 유료 API·도메인·광고·모집·식사/교통비 없이 가능한 참여와 자료를 쓰는 범위로 제한한다.

### 25개 기능마다 첫 버전의 처리와 완료 근거가 다르다

아래는 **구현 제안**이다. `직접`은 좁은 기능을 앱에서 구현할 수 있다는 판단, `좁힘`은 소수 자료·운영자 검토·후속 규칙으로 원래 범위의 일부만 제공, `외부`는 다른 서비스가 수행하고 우리는 연결, `유보`는 초기 범위에서 제외한다는 뜻이다. 이 구분을 지원 기능 개수로 더하지 않는다. 각 행의 제한과 확인 방법까지 포함해야 실제 MVP 범위가 된다.

| 번호·원래 기능 | 초기 처리·실현 방법 | 한계·필요한 완료 근거 |
|---|---|---|
| 1. 여행 구성원별 독립 입력 | **직접:** 2인 방을 최대 3인으로 확장. 링크로 본인만 입력·수정 | A/B/C 별도 기기, 중복·초과 참가, 본인 권한, 새로고침 후 보존 시험. 실패하면 3인 수작업 중개 시험으로 명확히 낮춤 |
| 2. 걷기 선호 입력 | **직접:** 적게/보통/많이와 필요한 경우 한 구간·총 걷기 상한 | ‘싫음’을 임의의 정확한 거리로 바꾸지 않음. 상한을 본인이 확인하고, 실제 이동 근거가 없는 결과는 미확인 |
| 3. 활동·여행 페이스 입력 | **직접:** 휴식 중요도·러닝 등 하고 싶은 활동을 짧게 기록 | 러닝 전용 경로 생성은 유보. 선호가 결과에서 사라지지 않아야 하며 따로 움직이기는 별도 동의 필요 |
| 4. 꼭 가고 싶은 장소 입력 | **직접:** 등록 장소 선택 또는 이름·원문 링크, 반드시/가능하면 구분 | 자료 밖 장소는 분석 전. 선택/대체/미충족 이유가 원래 희망과 연결되는지 확인 |
| 5. 먹고 싶은 음식 입력 | **직접:** 기존 음식 선택과 원문 희망 재사용 | 불고기를 차돌비빔밥·대체육으로 바꾸고 충족 처리하면 실패. 대체는 희망 소유자의 확인 필요 |
| 6. 여행의 우선순위 입력 | **직접:** 음식·휴식·관광·가격 중 중요한 1~2개 | 선호 점수가 필수 제외를 덮지 않음. 우선순위를 바꿨을 때 제안 이유가 이해되는지 관찰 |
| 7. 예산·한도 입력 | **직접:** 1인 반나절 상한·통화·포함 항목 | 식사·카페·입장·교통의 알려진 합계와 미확인 비용을 분리. 모르는 금액을 0원으로 합산하지 않음 |
| 8. 식이 조건 입력 | **직접:** 기존 비건/일반식 중심, 추가 제외 조건 기록 | 입력할 수 있어도 모든 조건 판정 기능은 없음. 알레르기·숨은 성분·교차접촉 미확인은 그대로 유지 |
| 9. 일행 전체 조건 통합 | **직접:** 사람별 원문·필수·선호·입력 완료를 같은 방에 모음 | 무응답자를 ‘아무 제약 없음’으로 채우지 않음. 본인이 유연함을 선택했는지 구분 |
| 10. 서로 다른 요구 조정 | **좁힘:** 운영자가 작은 후보를 비교해 충돌 이유와 한 가지 변경 질문 제시. 이후 규칙 자동화 | 다수결로 필수조건 완화 금지. 후보 없음·자료 없음·당사자 거절을 구분하는 사례로 시험 |
| 11. 개인별 희망 반영 | **직접:** 원래 희망과 결과의 반영/대안 동의/미충족/미확인을 나란히 표시 | 사람별 누락이 없어야 함. 양보는 당사자가 승인하고 원래 희망은 남김 |
| 12. 함께 식사할 수 있는 식당·메뉴 찾기 | **좁힘:** 재검토한 일부 업소에서 3명이 각자 메뉴 후보·출처·가격·남은 질문을 봄 | 한 식당에서 전원 주문 후보가 없으면 식사 미정. 기존 19개 전체를 적합 메뉴로 사용하지 않음 |
| 13. 조건에 맞는 여행 장소 추천 | **좁힘:** 식당 주변 관광·휴식 장소 2~3개를 운영자가 선정 | 예시 작업 상한이며 아직 확보된 자료 수가 아님. 영업·비용·계단 등 중요한 공백은 표시 |
| 14. 맛집 중심 탐색 | **좁힘:** 원하는 식사를 중심에 놓고 주변 1~2곳을 연결 | 최고 맛집 평가가 아님. 음식 우선일 때 실제 희망 음식과 식사 시간이 계획의 중심인지 확인 |
| 15. 가성비 비교 | **좁힘:** 확인된 후보의 예상 총액·이동 부담·희망 반영을 비교 | 최저가 보장 없음. 가격 날짜·출처·빠진 비용과 ‘싼 숙소/식당 때문에 늘어난 이동비’를 구분 |
| 16. 리뷰를 고려한 후보 평가 | **외부:** 원문 리뷰 링크·사용자 메모. 운영자가 읽고 판단했다면 그 사실 표시 | 리뷰 자동 수집·분석·자체 평점 DB는 유보. 링크만 붙여 리뷰 기반 자동 추천 완료라고 하지 않음 |
| 17. 여행 루트 자동 구성 | **좁힘:** 최소안은 운영자가 순서와 시간을 작성. 다음 자동안은 2~3개 검토된 일정 틀에서 선택 | 최소안은 **자동 루트 기능 미완성**. 식사·체류·이동·종료 시간의 모순을 먼저 확인 |
| 18. 일행 조건을 반영한 루트 최적화 | **좁힘:** 알려진 필수 위반을 제거하고 남은 후보의 개인별 희망·이동·비용 비교 | 등록 후보 안의 추천이며 모든 장소의 절대 최적해 아님. 필수 이동 근거가 없으면 충족 확정 금지 |
| 19. 실행할 최종 일정 제시 | **직접:** 시간대·장소·각자 메뉴·비용/미확인·이유·남은 행동을 한 화면 | ‘일행 합의’와 ‘현장 정보 확인/예약 완료’ 분리. 미확인이 남은 안을 여행 준비 완료로 표시하지 않음 |
| 20. 조건에 맞는 항공편 검색·비교 | **유보:** 첫 실험은 이미 한국에 있거나 항공이 정해진 일행 | 일반 검색 연결은 가능하나 실시간 운임 비교가 아님. 다음 단계에 출발지·날짜·인원·수하물·취소조건·재고 접근 필요 |
| 21. 예약 링크 제공 | **외부:** 확인한 공식 예약/정보 페이지와 일시·인원·요구 요약 복사 | 자동 전달 가능한 필드만 전달. 도착 화면에서 확인하고 클릭·본인 완료 표시·제공자 예약 확정을 구별 |
| 22. 숙박 검색·예약 통합 | **유보:** 확정 숙소 위치를 만남/출발점 메모로 받는 정도 | URL 저장은 숙박 통합 완료가 아님. 객실 인원·세금·취소·재고 검색은 후속 |
| 23. 빠르고 쉬운 이용 흐름 | **직접:** 짧은 필수 질문·선택 항목 생략·추천안 하나·바꿀 부분만 묻기 | 빠름은 구현 선언이 아니라 결과. 실제 입력 시간·완료율·대신 입력 요청·왕복 질문·이탈을 측정 |
| 24. 여행 준비의 통합 관리 | **직접:** 입력→추천→수정/각자 동의→외부 연결의 반나절 흐름 | 전 여행 자동 관리가 아님. 최신 계획 버전·미완료 항목·동의가 재입장에도 일치해야 함 |
| 25. 한국 외 목적지 지원 | **유보:** 데이터에 언어·통화·시간대·지역 필드를 미리 분리 | 번역만으로 국가 지원 완료가 아님. 두 번째 지역 자료와 실제 사례로 별도 확인 |

이 표의 기술·작업량 근거는 [1인 실행 노트](</Users/jeongyun_shin/foreigner_bm/research_notes/공동 여행 플랫폼 기능과 무자본 MVP/solo_feasibility.md>)다. 1~9번 입력은 비교적 작게 만들 수 있어도, **10~12·17~18번의 조율 결과는 실제 메뉴·장소·이동 자료가 있어야 한다.** 이 구분이 ‘간단한 설문+AI’와 쓸 수 있는 여행 도구 사이의 작업량 차이다.

### 42시간 최소안과 자동 추천안은 다른 실험이다

| 안 | 사용자가 받는 것 | 자동인 부분·사람이 하는 부분 | 평가용 시간 가정 |
|---|---|---|---|
| A. 운영자 보조 MVP | 3인·반나절 추천안 하나, 각자 메뉴·걷기/휴식·예산·미충족·각자 동의 | 입력·저장·권한·동의 처리는 자동. 자료 확인·일정 선택·충돌 설명은 운영자 수행이라고 명시 | 아래 **42시간** 목표 배분. 데이터·3인 확장·참여 조건에 따라 축소 또는 재산정 |
| B. 같은 자료의 자동 추천 | 등록된 2~3개 일정 틀에서 조건에 맞는 하나를 시스템이 선택하고 이유 표시 | 필수조건 필터·후보 순서·진단 자동. 자료 갱신·예외 처리는 운영자 | A에서 규칙 개발 6~10시간 추가, 수작업 첫 계획 3시간 대체 → **순증 3~7시간, 총 45~49시간** |
| B의 다른 산정법 | 동일한 자동 3인 반나절 범위를 작업별로 다시 계산 | 재사용·자료 난이도·검수에 따라 작업시간 변동 | **38~57시간**의 낙관/비관 작업 추정 합계. 통계적 신뢰구간이 아니며 42시간 안에 된다는 증명도 아님 |

A가 사용자 계획 시간을 줄였다고 B의 자동화가 검증된 것은 아니다. 다만 적은 시간으로 실제 합의가 필요한 지점과 반복 업무를 알아낸 뒤, 효과가 보인 부분을 자동화할 수 있다. 사용자가 첫 결과부터 자동 생성을 핵심으로 원한다면 B를 별도 범위로 정하고 시간 한도를 다시 판단해야 한다. **수작업으로 자동 기능을 대체해 놓고 같은 기능을 완성했다고 보고하지 않는다.**

| A의 작업 | 시간 | 포함 범위 |
|---|---:|---|
| 범위·3인 변경 영향 확인 | 2 | 반나절 가설·입력·완료 상태 확정 준비 |
| 3인 방·짧은 입력·권한/동의 | 7 | 2인 고정 처리, 합계, 참가 충돌, 변경 후 재동의 |
| 메뉴·장소·이동 구간 자료 확인 | 8 | 식당 2곳·비식사 2~3곳·순서 2~3개는 작업 상한 예시 |
| 운영자 작성안·사람별 반영·수정 버전 화면 | 4 | 결과 하나와 남은 결정 표시 |
| 첫 시험 계획 작성·확인 | 3 | 운영자 노동을 별도 비용으로 포함 |
| 지도/예약 링크·조건 요약 | 2 | 일반 링크와 복사 대안, 전달 필드 확인 |
| 기존 서버 배포 준비·저장·만료 정리 | 3 | 공동 API 배포 준비. 실제 배포는 사용자 요청 단계 |
| 권한·변경·실기기·미확인 검수 | 5 | 실제 대상 기기와 3인 처리·오류 사례 |
| 실제 대상 관찰·시간 기록 | 4 | 참여자가 있을 때만 효과 관찰. 없으면 기능 시연 |
| 오류 수정·예비 | 4 | 정보 공백을 임의 수치로 채우지 않음 |
| **합계** | **42** | 14일×3시간의 평가 환산. 새 착수일·마감일 아님 |

**첫 총 8시간에 계속할 근거를 확인하는 순서**를 제안한다. 위 배분 중 범위 2시간, 3인 기술 점검 3시간, 자료 확인 3시간을 먼저 쓴다. 이 시점에는 3인 변경 경로가 보이고, 최소 한 식당에서 세 사람의 메뉴 후보와 주변 장소 하나, 이동 부담을 판단할 공개 근거가 있는지 확인해야 한다. 8시간 만에 모든 자료·코드를 완성한다는 뜻은 아니다. 여기서 핵심 정보가 전부 문의 대기이거나 3인 변경이 예상보다 크면, 남은 시간을 투입하기 전에 장소 수를 줄이거나 운영자가 세 사람을 중개하는 시험으로 바꾸거나 전체 시간을 재산정한다. 사용자의 새 일정은 아직 정하지 않았다.

자료 점검에 배정한 총 8시간을 써도 실제 보행 근거가 없다면, **외부 길찾기 확인이 남은 계획 초안**까지만 제공한다. 걷기 한도 충족이나 자동 최적화 성공으로 세지 않는다. 같은 식당에서 전원의 후보를 만들 수 없으면 다른 후보를 찾거나 그 식사 상황은 미해결로 남긴다. 3인 기능이 안 되면 2인 코드의 성공을 A/B/C 조율 성공으로 바꾸지 않는다. 줄일 것은 장소 수·내장 지도·자유로운 자동 생성·항공/숙박·채팅·푸시이고, 원래 희망 보존·미확인 표시·본인 권한·수정 후 동의 검수는 유지한다.

## 3. 첫 제품은 조건을 잃지 않는 추천안 하나와 수정 흐름으로 설계한다

### 사용자는 짧게 입력하고 시스템은 남은 결정만 보여준다

첫 화면은 방을 만드는 사람이 **지역·날짜/시작과 종료·최대 3명·만날 지점**을 정하는 것으로 시작한다. 초대받은 사람은 식이 제한, 예산과 이동의 필수 한도, 꼭 원하는 음식·장소 1~2개, 쉬는 정도를 짧게 고른다. 상세 프로필 전체를 의무로 채우게 하기보다 선택 사항은 넘어가게 하고, 본인이 “나머지는 유연함”을 명시할 수 있게 한다. 60~90초 같은 입력 목표는 시험할 설계 목표일 뿐 이미 검증된 속도가 아니다. 답하지 않은 친구를 아무 제약 없는 사람으로 처리하면 실제 조율을 시작할 정보가 없는 것이다.

결과는 추천안 **하나**를 먼저 보여준다. 예를 들어 “이 식당에서 각자 메뉴 → 가까운 방문 장소 → 앉아서 쉬는 곳”이라는 순서와, 개인별로 반영한 것·못 맞춘 것·추가 확인이 필요한 것을 같이 둔다. 장소 목록을 길게 돌려주면 계획자가 다시 선택해야 한다. 바꾸고 싶을 때는 “더 적게 걷기”, “이 장소는 유지”, “식사만 바꾸기”처럼 **문제가 있는 부분 하나를 고르게** 한다. 대안은 필요할 때 펼치며, 바뀐 안에는 각자가 다시 동의한다. 초기 운영자 보조안은 결과에 그 작성 방식을 밝히고 즉시 생성 서비스처럼 보이게 하지 않는다.

A가 걷기 싫고 B가 러닝을 좋아하며 C가 적당히 걷고 싶다는 예시에서는, 모두에게 중간 거리 걷기를 권하는 것이 정답은 아니다. “걷기 싫음”이 취향인지 반드시 지켜야 할 이동 한도인지 먼저 구분한다. B의 러닝이 희망이면 결과에 미반영 희망으로 남길 수 있고, 반드시 해야 한다면 공동안에 넣을 수 있는지 다시 본다. 따로 움직일 의향이 모두 확인된 후에는 러닝과 휴식을 나누고 식사 때 합류하는 방법도 가능하다. **첫 MVP는 분리·합류 동선 자동화를 제외**하고 이 요구를 보존해 필요한 결정을 드러내는 데 그친다. 이런 처리는 어려운 충돌을 감추지 않으면서도 작은 범위로 조율의 가치를 시험한다.

### 필수조건과 선호는 다른 규칙으로 처리한다

필수조건은 당사자 확인 없이 낮출 수 없다. 제외 음식, 예산 상한, 이동 한도, 고정된 시간과 “러닝을 좋아함”, “사진을 찍고 싶음”을 한 점수에 섞지 않는다. 꼭 가고 싶은 장소도 본인이 반드시/가능하면을 선택한다. 평가 상태는 **충족 근거 있음 / 충돌 / 미확인 / 해당 없음**으로 나눈다. 계획에 식사가 없으면 식이 조건을 충족했다고 계산하지 않고, 미확인 가격을 0원으로 더하지 않는다.

자동 추천 단계에서는 알려진 필수 위반 후보를 먼저 제외하고, 핵심 필수조건의 근거가 없는 후보는 확정 추천에서 보류한다. 그 다음 가장 덜 반영된 사람의 희망을 개선하고, 전체 희망 반영·이동 부담·비용을 순서대로 비교하는 단순 규칙부터 시험할 수 있다. 이는 공정성을 증명한 공식이 아니라 검토할 설계안이다. 결과에는 숫자 하나보다 **“A의 이동은 줄었지만 B의 불고기 희망은 미충족”**처럼 실제 변화를 보여준다. 등록 자료가 부족해서 결과가 없다는 것과 현실에 가능한 식당이 없다는 것도 구분한다.

개인 희망을 대신 바꾸는 것은 합의가 아니다. B가 불고기를 원했는데 차돌비빔밥을 고른다면 원래 희망을 보존하고 B가 “이번에는 이 대안에 동의”했다고 남겨야 한다. 알레르기 같은 필수 제한은 다수결의 교환 대상으로 쓰지 않는다. 예산·일정 같은 수정 가능한 한도도 소유자가 직접 바꾼 뒤 새 안을 평가한다. 장소·메뉴·시간·가격 등 판단에 중요한 내용이 바뀌면 계획 버전을 올리고 기존 동의를 무효화한다. 초기에는 전원 재동의로 단순화할 수 있다.

### 기술 구조는 작은 웹앱과 하나의 공통 기록으로 시작한다

기존 화면과 서버를 재사용하는 작은 웹앱이면 된다. 브라우저는 개인 입력·결과·동의를 보여주고, 서버는 여행방·본인 권한·계획 버전·만료를 관리한다. 운영자는 파일 또는 작은 내부 화면에서 근거와 추천안을 등록한다. 후속 자동 추천도 같은 데이터에서 규칙으로 후보를 고르면 되므로 **고객이 사용할 때마다 생성 AI API를 호출할 필요가 없다.** AI는 개발·자료 정리 초안을 도울 수 있지만 확인되지 않은 메뉴·보행시간·가격의 사실 판정자가 되지 않는다. 자연어 입력 해석을 나중에 붙여도 정규화한 조건을 사용자가 확인하고 원문을 남기는 구조를 유지한다.

| 공통 기록 | 최소 항목 | 방지할 문제 |
|---|---|---|
| 여행방 | 지역·날짜·시작/종료·시간대·통화·인원·버전·만료 | 화면마다 날짜·인원이 달라지는 문제 |
| 구성원과 원래 요구 | 소유자·본인 수정 권한·원문·필수/선호·입력 완료·대안 허용 | 다른 사람이 조건을 완화하거나 무응답을 자유로움으로 간주 |
| 장소·메뉴와 근거 | 지점/메뉴 ID·출처 URL·주장 범위·게시/확인일·가격·미확인·상충·재사용 권리 | 업소 태그를 메뉴 성분이나 현재 판매로 확대 |
| 이동 구간 | 출발/도착·수단·시간/거리 범위·확인 방법·시점·미확인 | 직선거리와 실제 도보·활동 중 걷기의 혼동 |
| 일정안 | 계획 버전·순서·체류·각자 메뉴·비용·조건별 결과·미충족 이유 | 사람이 바뀌어도 같은 설명을 보여주거나 희망 누락 |
| 각자 동의 | 사람·계획 버전·동의 시점·대안 승인 | 예전 안의 동의를 새 안에 재사용 |
| 외부 연결 | 제공자·전달된 날짜/인원/장소/통화·미전달 항목·링크 확인일·상태 | 링크를 열기만 했는데 예약 완료로 간주 |

방의 진행은 `입력 대기 → 검토 중 → 제안 있음 → 수정 필요 또는 각자 동의 → 일행 합의`로 관리할 수 있다. **영업/메뉴 확인과 예약 준비는 별도의 상태**다. 계획에 합의했어도 외부 예약이 남으면 그 항목은 미완료다. 외부 링크를 열었는지, 사용자가 직접 완료로 표시했는지, 제공자가 예약을 확인했는지는 서로 다른 근거로 저장한다. 이 상태 구분은 지금 만든 2인 동의 구조를 여행 단계로 확장하는 제안이며 새 구현은 아니다.

처음에는 별명과 이번 여행에 필요한 조건만 받고 실명·여권·결제정보·불필요한 건강 상세는 수집하지 않는다. 식이 조건을 일행에게 어느 범위까지 보여주는지 입력 전에 알리고, 예산은 개인 원금액 대신 공통 가능 범위만 보여주는 선택도 검토한다. 링크 기반 참여는 공유가 쉬운 대신 링크 유출·분실에 대한 만료와 삭제가 필요하다. **현재 7일 만료는 재접근할 때 삭제되는 방식이며 주기적 전체 삭제가 구현된 상태는 아니다.** 7일 보관을 약속하려면 자동 정리와 저장본/로그 처리도 실제 확인해야 한다. ([현행 저장·만료 설명](/Users/jeongyun_shin/.codex/worktrees/meal-together-mobile/foreigner_bm/mvp/meal-together/README.md))

## 4. 지도와 예약은 단계별로 연결하고 완전한 보장은 제품 약속에서 뺀다

### 외부 링크, 실제 정보 조회, 예약 수행은 각각 다른 단계다

지도에는 장소 표시, 길찾기 앱 열기, 이동시간 조회, 방문 순서 최적화라는 서로 다른 일이 있다. **Google Maps URLs는 API 키 없이 외부 검색·길찾기 화면을 여는 방법**이며 앱 안으로 실제 경로시간을 돌려주는 무료 계산기가 아니다. 특히 Google의 개발자 커버리지 표에서 한국의 도보·자동차 Directions는 `—`이며 범례는 미지원 또는 낮은 품질/가용성이다. 소비자 Google Maps의 모든 기능이 안 된다는 뜻은 아니지만, 한국 도보 최적화를 당연히 Google Routes에 맡길 수 있다는 전제도 성립하지 않는다. ([Maps URLs](https://developers.google.com/maps/documentation/urls/get-started), [API 커버리지](https://developers.google.com/maps/coverage))

| 의존 기능 | 지금 가능한 방식 | 이후 필요한 것·남는 제한 |
|---|---|---|
| 장소·길찾기 열기 | 공식 지도 링크와 주소/장소명 복사. 한국은 네이버 앱 도보/대중교통 인계 후보 | 앱 설치·인앱 브라우저·도착지 유지 확인. URL 규격이 있다고 모든 기기에서 성공한 것은 아님. [네이버 URL Scheme](https://guide.ncloud-docs.com/docs/maps-url-scheme) |
| 한국 이동시간·경로 | 소수 구간의 적법한 자료·자체 확인, 없으면 최신 길찾기를 외부에서 확인하도록 표시 | 네이버 Directions 5는 자동차용. Kakao의 도보·대중교통 통합 길찾기는 제휴 목록이며 계약 필요. 무료 공개 도보 엔진을 확보했다고 볼 수 없음. [네이버](https://api.ncloud-docs.com/docs/ai-naver-mapsdirections-driving), [Kakao 제휴](https://developers.kakaomobility.com/affiliate/) |
| 장소 검색 | 처음에는 등록된 작은 목록 | Kakao Local은 장소·좌표 검색이며 메뉴 성분 DB가 아님. [Kakao Local](https://developers.kakao.com/docs/ko/local/dev-guide) |
| 경로 행렬 | 첫 버전에서 미사용 | Google Routes는 과금 활성화와 키가 필요하며 행렬은 출발×도착 요소로 계산. 무료 할당이 영구 무과금 보증은 아님. [과금](https://developers.google.com/maps/documentation/routes/usage-and-billing), [가격표](https://developers.google.com/maps/billing-and-pricing/pricing) |
| 무료 지도 인프라 | 첫 버전은 내장 지도 없이 링크로 충분 | OSM 데이터의 개방성과 공용 서버 무제한 이용은 다름. Nominatim은 앱 전체 1요청/초·자동완성/지역 전수 조회 제한, 공용 타일은 캐시·출처 요건과 무보장 운영. [Nominatim](https://operations.osmfoundation.org/policies/nominatim/), [타일](https://operations.osmfoundation.org/policies/tiles/) |
| 리뷰 | 원문 링크와 독립적으로 작성한 판단 메모 | Google Places는 저장·캐싱·출처 표시 제한을 둠. 공개 후기·사진을 자체 DB로 마음대로 복제하는 안을 기본으로 삼지 않음. [콘텐츠 정책](https://developers.google.com/maps/documentation/places/web-service/policies) |
| 항공 실시간 검색 | 첫 MVP 유보. 기존 검색 서비스로 직접 이동하는 보조 가능 | Skyscanner API는 상업 계약·파트너 승인 필요. 승인 전에 2주 일정의 필수 의존으로 잡지 않음. [접근 요건](https://skyscannerpartnersupport.zendesk.com/hc/en-us/articles/10881129136029-How-do-I-get-access-to-the-Travel-API) |
| 호텔 재고·예약 연계 | 공식 예약 페이지 연결과 여행 조건 요약 | Booking Demand API는 Managed Affiliate Partner·계약·담당자 발급 접근이 필요. 샌드박스 성공은 실제 재고/예약 성공이 아님. [접근 요건](https://developers.booking.com/demand/docs/getting-started/prerequisites), [샌드박스](https://developers.booking.com/demand/docs/getting-started/sandbox) |

외부 지도에서 얻은 값을 자동 수집·영구 저장할 권리가 있다고 가정하지 않는다. 구간마다 출처·확인 방법·날짜를 두고, **직선거리를 평균 보행속도로 나눈 숫자를 확인된 도보시간으로 표시하지 않는다.** 관광지 안에서 걷는 양과 대기·계단도 실제 부담에 들어간다. 첫 범위에서는 정보가 있는 짧은 구간만 쓰고, 부족하면 이동 상한 충족을 확정하지 않는 것이 현실적이다.

항공·숙박을 붙일 때는 목적지만 보내는 링크부터, 날짜·인원이 채워진 검색, 실시간 상품 비교, 예약 확정·변경/취소로 단계가 올라간다. 지원하는 공식 링크 규격만 쓰고 전달되지 않는 필드는 복사 가능한 요약으로 남긴다. 외부 사이트에 도착한 날짜·인원·통화가 일치하는지 실제로 확인해야 한다. **링크 클릭은 구매나 예약 완료의 증거가 아니다.** 과거 시험에서 날짜·인원 전달이 끊긴 경험은 이 검수의 필요성을 보여준다. ([예약 연결 직접 관찰](</Users/jeongyun_shin/foreigner_bm/reports/여행 플랫폼 연결성과 이용 규모.md>))

오래된 무료 API 추천도 그대로 쓰지 않는다. 예를 들어 Amadeus 공식 Python SDK가 2026년 7월 17일 아카이브된 표시는 읽었지만, 그 사실만으로 API 전체 종료를 확정하지 않았다. 현재 신규 접근·지원 원문을 충분히 확보하지 못했으므로 이번 0원 설계의 필수 공급자로 추천하지 않는다. ([공식 저장소](https://github.com/amadeus4dev/amadeus-python), [접근 한계 기록](</Users/jeongyun_shin/foreigner_bm/research_notes/공동 여행 플랫폼 기능과 무자본 MVP/solo_feasibility.md>))

### 가능한 기능과 불가능한 보장을 구분하면 확장 경로가 보인다

| 사용자 구상을 읽을 때의 약속 | 현실적 판단 | 제공할 수 있는 표현·방법 |
|---|---|---|
| 각자 조건을 모아 함께 갈 안을 찾기 | **가능:** 작은 범위부터 구현·검증 가능 | 원래 조건·희망을 보존하고 충돌과 대안을 제시 |
| 모든 사람의 모든 희망을 항상 충족 | **보장 불가:** 서로 모순되는 요구가 존재 | 가능한 안과 불가능/자료 부족인 조합을 구분하고 당사자에게 변경 선택 요청 |
| 최적의 루트 | **범위·목적을 정하면 가능:** 자료와 시간 제약 안의 좋은 후보 선정 | 등록 후보·비용·이동·희망 반영 기준과 미확인을 표시. 전 세계 절대 최적 보장은 제외 |
| 모든 알레르기에 안전한 음식 자동 보증 | **공개 자료·AI만으로 보장 불가** | 메뉴 근거·누락·질문을 제공하고 미확인 안전을 확정하지 않음 |
| 가장 저렴한 항공·숙소 | **연결한 공급자 안의 비교는 가능**, 전 세계 항상 최저가는 보장 불가 | 수하물·세금·취소·객실 인원 등 같은 조건으로 비교하고 예약 직전 재확인 |
| 앱 안에서 예약·결제까지 | **기술적으로 가능하나 초기 0원·무제휴 범위 밖일 수 있음** | 공급자 권한·계약·결제·실패 복구·환불·지원 준비 후 별도 단계 |
| 마지막까지 완벽한 여행 | **보장 불가:** 날씨·휴무·지연·개인의 선택은 바뀜 | 확인해야 할 일이 남았는지 보여주고 변경·대안을 지원 |
| 한국 밖까지 같은 경험 | **단계적으로 가능** | 지역별 메뉴·언어·시간대·통화·교통 자료와 운영 확인. 번역만으로 확장 완료 처리 안 함 |

이 경계는 구상을 축소해 버리기 위한 것이 아니라, **사용자에게 실제로 해줄 수 있는 일과 아직 외부에서 확인할 일을 정확히 나누기 위한 설계**다. 초기에는 한국 한 지역의 조율을 직접 만들고 기존 지도·예약 서비스가 잘하는 검색과 거래를 연결한다. 이후 사용자가 불편해하는 연결 지점이 실제로 드러나면 그 부분부터 안으로 가져올 수 있다.

### 완성형은 날짜보다 통과할 근거를 정해 확장한다

| 단계 | 제공할 결과 | 다음 단계로 갈 때 확인할 증거 | 비용·운영 전환점 |
|---|---|---|---|
| A. 운영자 보조 반나절 | 각자 입력→추천안 하나→수정/각자 동의→길찾기·정보/예약 연결 | 친구가 입력하고, 조건이 보존되며, 계획 담당자가 반복 검색·질문을 덜 하는지 | 추가 현금 0원 조건 확인. 계획마다 운영자 작성·검수 시간 기록 |
| B. 같은 지역의 자동 조율 | 소수 일정 틀에서 필수조건 필터·희망 비교·누락 설명·부분 수정 | 사람이 검토한 정상/불가능 사례와 비교해 핵심조건을 몰래 어기지 않고 운영자 개입이 줄어드는지 | 무료 규칙으로 가능. 자유로운 전 세계 생성으로 범위를 넓히지 않음 |
| C. 하루·인접 지역 | 여러 식사·활동·휴식·영업시간·교통을 연결 | 자료 밖 희망·잘못된 이동·수정 실패가 어디서 늘어나는지, 자료 갱신을 혼자 감당하는지 | 도보·교통 데이터의 권리·과금·장애 대안 필요 |
| D. 항공·숙박 실제 비교 | 날짜·출발지·인원·취소조건에 맞는 상품과 외부 예약 | 공급자 승인·자료 권리·요금 상한 확인, 실제 검색에서 여행 조건이 유지되는지 | 계약·API·재조회 비용을 쓸 이유가 있어야 함. 제휴가 무조건 성립한다고 가정하지 않음 |
| E. 예약 수행·사후 지원 | 필요하다면 앱에서 최종 가격 확인→사용자 승인→예약 결과→변경·취소 | 결제/발권 실패·중복·환불·고객지원 책임과 실제 확인 수단 확보 | 1인 지원 가능시간과 거래 형태의 공식 규정·전문 검토. 현 연구는 적용 법률 결론을 내리지 않음 |
| F. 다른 도시·국가 | 같은 조율 방식에 현지 자료·언어·통화·시간대를 연결 | 두 번째 지역에서도 기존 도구보다 결정 수고가 줄고 데이터 비용이 감당되는지 | 현지 자료·운영 인력·파트너가 필요할 수 있음. 전체 기간/금액은 현재 확정 불가 |

항공과 숙박은 마지막에 싼 링크를 덧붙이는 구조만으로 충분하지 않다. 항공 요금이 저렴한 날이 바뀌면 일정 날짜가 바뀌고, 싼 숙소가 멀면 매일 이동비·보행 부담이 늘어난다. 장기 제품에서는 **날짜↔총예산↔숙소 위치↔방문 장소가 서로 다시 조정**돼야 한다. 운임, 수하물, 공항 이동, 세금, 객실 구성, 취소조건과 현지 이동까지 비교해야 하므로 실제 공급 자료가 필요한 단계다. 초기 반나절 MVP가 이 전체 의존성을 해결했다고 주장하지 않는다.

## 5. 성공은 기능 수보다 일행과 운영자의 실제 수고로 판단한다

이번 제품의 이점은 구현 자체보다 **계획 책임을 맡던 사람의 반복 질문·검색·선택이 줄어드는가**에 달려 있다. 그러나 독립 입력을 부탁하고 기다리는 수고가 새로 생길 수 있고, 운영자가 대신 모두 찾아준다면 사용자 부담이 운영자에게 이동했을 뿐 자동화가 검증된 것은 아니다. 첫 시험은 동일한 작은 여행 범위를 평소 도구인 **지도+HappyCow+채팅**과 비교하고, 가능하다면 대표 AI 플래너의 결과와도 대조한다. 실제 여행자가 없으면 기능 시연과 자료 검토까지만 완료로 기록한다. 기존 도구 조합은 [앞선 동행 조사](</Users/jeongyun_shin/foreigner_bm/reports/친구와 함께하는 식이 여행 계획.md>)에서 확인한 대안이며, 이번에 새 수요를 조사한 것은 아니다.

| 관찰할 것 | 기록 방법 | 이 결과가 뜻하는 범위 |
|---|---|---|
| 각자의 참여 | 초대받은 사람별 입력 완료·소요시간·중도 이탈·대신 입력 요청 | 쉬운 참여가 실제 가능한지. 방 생성 수만으로 대신하지 않음 |
| 조건 보존 | 원래 희망과 결과를 대조해 충족·양보 동의·미충족·미확인 기록 | 누락과 모순을 드러내는 품질. 판정 수를 전체 만족률로 바꾸지 않음 |
| 계획 담당자 부담 | 검색·왕복 질문·후보 비교·수정에 든 시간과 외부 도구 사용 | 실제 수고 감소. 과거 기억 비교는 오차를 함께 기록 |
| 일행의 합의 | 전원 최신안 확인·수정 요청·무응답·대안 승인 | 클릭 한 번보다 공동 결정이 끝났는지 |
| 다음 행동·현장 결과 | 길찾기 확인, 예약 여부의 본인 진술, 실제 방문/주문과 실패 이유 | 계획 완료·예약 완료·현장 성공을 각각 구분 |
| 운영자 부담 | 후보 찾기·메뉴/영업/경로 확인·작성·수정·지원 시간 | 사용자 가치가 있어도 혼자 유지 가능한지 별도로 판단 |

예를 들어 사용자 시간을 30분 줄이기 위해 운영자가 90분을 썼다면, 사용자에게 도움이 되는 방식은 탐색했지만 운영 효율은 아직 검증하지 못한 것이다. 이 수치는 설명용 예시다. 자료 갱신도 별도로 잰다. 후보 5개를 주당 각각 10~20분 확인하고 오류·지원에 1~2시간을 쓰는 가정이면 **주 약 1.8~3.7시간**, 20개면 **주 약 4.3~8.7시간**이다. 이는 적절한 갱신 주기나 실측 운영비가 아니라, 하루 3시간 조건에서 자료 확장이 차지할 수 있는 부담을 보는 계산이다. 공개 자료가 바뀌지 않았다고 당일 판매·영업이 보장되는 것도 아니다. ([운영 시간 계산과 한계](</Users/jeongyun_shin/foreigner_bm/research_notes/공동 여행 플랫폼 기능과 무자본 MVP/solo_feasibility.md>))

일회성 여행은 재방문 없이도 가치가 있다. 여행자가 필요한 결정을 끝내고 실제로 함께 움직였다면 중요한 신호다. 반대로 좋은 반응·추천 클릭·많은 기능은 지불 의사나 수익성이 아니다. 첫 관찰에서는 임의의 성공률·최소 모집 인원을 보편적 기준으로 만들기보다, 실제 접근 가능한 일행의 문제와 어떤 일이 줄었는지를 먼저 기록한다. 참여자 모집·커뮤니티 게시·외부 문의·메시지는 프로젝트 규칙대로 사용자가 맡는다.

조사 범위에도 분명한 끝이 있다. 이번 13개 기능 감사는 **공급 설명과 기존 직접 시험의 재해석**이다. 새로운 해외 커뮤니티 수요·한국 여행 발생 비율·결제 의사·시장 규모를 검증하지 않았다. Rondinello는 같은 브라우저의 가상 2명, Tripwave는 정식 계정 1명과 목적지 투표 게스트를 시험했으므로 실제 3인 동기화·완전한 다인 프로필 처리와 동등하지 않다. Trippal 진입·일부 요금 페이지의 읽기 실패는 기능 부재가 아니고, Trip Out The Chat Plus의 검색상 출시 예정 정보는 현재 제공 기능으로 세지 않았다. Chefi의 한국 밖 서비스 표시는 10월 13일 미국 대상 공식 근거 재사용이며 전 세계 지원을 뜻하지 않는다. Mindtrip 항공의 한국 출발 재고·날짜/인원 유지·결제·발권은 후속 비교 대상이다. 웹 도구의 캐시 시점도 있으므로 ‘오늘 공식 문서를 읽음’과 ‘오늘 배포된 기능을 직접 실행함’을 구분했다. ([근거·접근 범위](</Users/jeongyun_shin/foreigner_bm/research_notes/공동 여행 플랫폼 기능과 무자본 MVP/broader_platforms.md>))

## 다음 판단은 자동화할 가치가 있는 조율을 찾는 데서 시작한다

이 구상에서 직접 쌓을 자산은 모든 여행 정보를 소유한 거대한 검색창보다 **누가 무엇을 원했고, 무엇 때문에 충돌했고, 어떤 대안에 동의했으며, 무엇을 아직 확인해야 하는지 이어지는 기록과 처리 방식**이다. 처음에는 한 끼와 주변 활동으로 좁혀도 그 연결이 일행의 부담을 줄이는지 시험할 수 있다. 성공하면 사람에게 맡겼던 반복 비교부터 자동화하고, 더 넓은 데이터와 예약 접근에 비용을 쓸 이유를 얻는다. 실패하면 기능을 더 쌓기 전에 입력 부담·자료 부족·실제 필요 중 어느 부분이 막혔는지 알 수 있다.

현재 권고는 **첫 8시간 가능성 점검을 포함한 3인 반나절 운영자 보조안 A를 다음 검토 대상으로 두고, 자동 추천 B의 시간과 완료 기준을 별도로 정하는 것**이다. 사용자가 자동 생성 자체를 첫 MVP의 필수로 택하면 그 선택에 맞춰 범위·시간을 다시 계산한다. 이 보고서는 최종 아이템·새 일정·개발·배포를 확정하지 않았으며, 전략 판단과 구체 명세는 Claude의 검토 및 사용자의 결정으로 넘긴다.
