# 범용·인접 공동 여행 플랫폼 9개의 25개 기능 점검

조사 기준일: **2026-10-21, Asia/Seoul**. 작성: Codex 조사 하위 에이전트. 조사 범위는 기존 공동 여행 확장 조사에 등장한 Mindtrip·Wanderlog·Stippl·Pilot·Trip Out The Chat·HappyCow·Foodcrew·Stardrift와 기존 직접 비교 대상 Chefi다. 한국/글로벌 식이 서비스 총람 전체 전수 비교가 아니다.

## 1. 기존 9개 서비스가 25개 기능을 모두 제공하는가?

### Takeaway

**읽은 공식 근거로 25개 전체를 완성형으로 제공한다고 확인할 수 있는 서비스는 없다. 이것은 시장에 없다는 증명이 아니다.** AI 일정·숙소검색·예약 관리뿐 아니라 **Mindtrip은 실시간 항공 가격/재고 검색까지 현재 기능으로 설명**하므로, 기존 서비스를 단순 링크 모음으로 축소해서 평가해서는 안 된다. [Mindtrip 항공](https://mindtrip.ai/flights), [홈](https://mindtrip.ai/)

각자 조건 입력·모두의 식사·그룹 제약 동선·예약의 **연결 품질**은 공개 기능표만으로 입증되지 않았다. 아래 225개 셀의 미확인을 기능 부재로 바꾸지 않는다.

### Cited Findings

#### 판정 기준

- **O**: 해당 범위의 현재 기능을 공식 본문에서 설명한다. 직접 실사용 검증이나 정확도 보장을 뜻하지 않는다.
- **P**: 일부 지원, 자유문장/수동/기록 수준, 또는 범위가 다른 대체 기능. 사용자 기능 전체와 같지 않다.
- **U**: 읽은 근거로 미확인. 언급되지 않았다고 미지원으로 단정하지 않는다.
- **X예정**: 공식적으로 Coming Soon 등 현재 미제공을 명시한 해당 기능.
- **$**: 관련 기능의 유료·횟수 제한이 공식 자료에 있다. 제품 전체가 유료라는 뜻은 아니다.
- **O이전**: 이전 직접 확인 근거를 재사용했으며 이번 현재 상태 재확인 아님.
- **D**: 프로젝트의 직접 사용 기록으로 해당 동작을 재현 확인한 경우에만 붙인다. 이번 9개 표에는 D가 없다. 기존 HappyCow 원문·식당 목록을 읽은 일도 앱 공동계획 사용 시험은 아니다.

8번의 식이 필터/프롬프트는 구성원별 알레르기 프로필과 구별한다. 12번은 같은 식당에서 A·B 각각의 실제 주문 후보와 원한 음식까지 연결해야 완전 지원이다. 18번의 일반 순서 최적화는 여러 사람의 보행·시간·식이·예산 동시충족이나 수학적 전역최적 증명이 아니다. 19번 O는 일정 산출물이 있다는 뜻이며 현장 실행 성공 아님. 23번은 광고의 '2분'이나 'easy'만으로 측정된 사용성을 판정하지 않는다.

#### Mindtrip

| 번호 | 사용자 기능 | 판정 | 실제 확인 범위·한계 |
|---:|---|---|---|
| 1 | 구성원별 독립 입력 | P | 친구 협업; 독립 설문 미확인. [M1](https://resources.mindtrip.ai/travelers/help/traveler-faqs) |
| 2 | 걷기 선호 입력 | U | 전용 입력/반영 미확인. [M1](https://resources.mindtrip.ai/travelers/help/traveler-faqs) |
| 3 | 활동·페이스·휴식 입력 | P | 일반 여행 스타일 채팅. [M1](https://resources.mindtrip.ai/travelers/help/traveler-faqs) |
| 4 | 꼭 가고 싶은 장소 | P | 장소·컬렉션 저장; 필수 고정 미확인. [M1](https://resources.mindtrip.ai/travelers/help/traveler-faqs) |
| 5 | 먹고 싶은 음식 | P | 음식 취향 표현·추천. [M3](https://mindtrip.ai/) |
| 6 | 여행 우선순위 | O | 좋아함/피할 것·취향. [M1](https://resources.mindtrip.ai/travelers/help/traveler-faqs) |
| 7 | 예산·한도 | P | 예산 전달; 개인별 강제 상한 미확인. [M1](https://resources.mindtrip.ai/travelers/help/traveler-faqs) |
| 8 | 식이·알레르기 입력 | U | 구조화 식이/알레르기 입력 미확인. [M1](https://resources.mindtrip.ai/travelers/help/traveler-faqs) |
| 9 | 일행 전체 조건 통합 | P | 모두 취향 균형 추천 주장. [M1](https://resources.mindtrip.ai/travelers/help/traveler-faqs) |
| 10 | 상충하는 요구 조정 | P | tradeoff 비교; 충돌 해소 절차 미확인. [M3](https://mindtrip.ai/) |
| 11 | 개인별 희망 보존 | P | 취향 기억; 사람별 누락 검사 미확인. [M3](https://mindtrip.ai/) |
| 12 | 같은 식당에서 개인별 조건·음식 충족 | U | 일행별 메뉴 적합성 연결 미확인. [M1](https://resources.mindtrip.ai/travelers/help/traveler-faqs) |
| 13 | 조건에 맞는 장소 추천 | O | 개인화 장소·활동 추천. [M1](https://resources.mindtrip.ai/travelers/help/traveler-faqs) |
| 14 | 맛집 중심 탐색·계획 | O | 음식 취향에 따른 식당 추천. [M3](https://mindtrip.ai/) |
| 15 | 가성비·가격 비교 | O | 항공 가격·시간·경유 등 비교. [M2](https://mindtrip.ai/flights) |
| 16 | 리뷰 반영 평가 | P | 인적 여행자료·제휴자료; 리뷰 순위 미확인. [M1](https://resources.mindtrip.ai/travelers/help/traveler-faqs) |
| 17 | 루트 자동 구성 | O | AI 여행 일정 생성. [M1](https://resources.mindtrip.ai/travelers/help/traveler-faqs) |
| 18 | 그룹 제약을 반영한 루트 최적화 | U | 걷기/식이 등 그룹제약 최적화 미확인. [M1](https://resources.mindtrip.ai/travelers/help/traveler-faqs) |
| 19 | 실행용 최종 일정 | O | 수정 가능한 일정 제공; 현장성능 미시험. [M1](https://resources.mindtrip.ai/travelers/help/traveler-faqs) |
| 20 | 항공편 검색·비교 | O | 실시간 가격/재고·500+항공사 주장. [M2](https://mindtrip.ai/flights) |
| 21 | 예약 링크 제공 | O | 항공/숙소/식당/활동 예약 안내. [M1](https://resources.mindtrip.ai/travelers/help/traveler-faqs) [M3](https://mindtrip.ai/) |
| 22 | 숙박 검색·예약 통합 | O | 숙소 비교·직접예약 주장. [M3](https://mindtrip.ai/) |
| 23 | 빠르고 쉬운 참여 | U | 쉬움·속도 실제 측정 없음. [M1](https://resources.mindtrip.ai/travelers/help/traveler-faqs) |
| 24 | 여행 준비 통합 관리 | O | 아이디어·일정·예약·영수증 통합. [M1](https://resources.mindtrip.ai/travelers/help/traveler-faqs) |
| 25 | 한국 밖 지원 | O | 전세계 여행 목적지. [M1](https://resources.mindtrip.ai/travelers/help/traveler-faqs) |

#### Wanderlog

| 번호 | 사용자 기능 | 판정 | 실제 확인 범위·한계 |
|---:|---|---|---|
| 1 | 구성원별 독립 입력 | P | 각자 장소 추가·공동편집. [W1](https://wanderlog.com/) |
| 2 | 걷기 선호 입력 | U | 개인 걷기 한도 입력 미확인. [W1](https://wanderlog.com/) |
| 3 | 활동·페이스·휴식 입력 | U | 개인 활동/휴식 선호 조율 미확인. [W1](https://wanderlog.com/) |
| 4 | 꼭 가고 싶은 장소 | P | 장소 저장; 반드시 포함 규칙 미확인. [W1](https://wanderlog.com/) |
| 5 | 먹고 싶은 음식 | P | 식당 추가; 개인별 음식 희망 아님. [W1](https://wanderlog.com/) |
| 6 | 여행 우선순위 | U | 개인별 우선순위 수집 미확인. [W1](https://wanderlog.com/) |
| 7 | 예산·한도 | P | 예산·비용·정산; 제약 추천 미확인. [W1](https://wanderlog.com/) |
| 8 | 식이·알레르기 입력 | U | 개인별 식이/알레르기 미확인. [W1](https://wanderlog.com/) |
| 9 | 일행 전체 조건 통합 | P | 공유 일정 통합; 제약 합성 미확인. [W1](https://wanderlog.com/) |
| 10 | 상충하는 요구 조정 | U | 자동 상충조건 해결 미확인. [W1](https://wanderlog.com/) |
| 11 | 개인별 희망 보존 | P | 수동으로 본인 장소 저장. [W1](https://wanderlog.com/) |
| 12 | 같은 식당에서 개인별 조건·음식 충족 | U | 사람별 메뉴 매칭 미확인. [W1](https://wanderlog.com/) |
| 13 | 조건에 맞는 장소 추천 | O | 일정 기반 추천·명소. [W1](https://wanderlog.com/) |
| 14 | 맛집 중심 탐색·계획 | P | 식당 추천; 음식 우선 동선 미확인. [W1](https://wanderlog.com/) |
| 15 | 가성비·가격 비교 | O | 여러 호텔사이트 총액 비교. [W2](https://wanderlog.com/hotels) |
| 16 | 리뷰 반영 평가 | O | 숙소 가격·평점 순위. [W2](https://wanderlog.com/hotels) |
| 17 | 루트 자동 구성 | O$ | 기존 장소 순서 최적화는 Pro. [W1](https://wanderlog.com/) |
| 18 | 그룹 제약을 반영한 루트 최적화 | P$ | 거리 동선 최적화; 그룹제약 미확인. [W1](https://wanderlog.com/) |
| 19 | 실행용 최종 일정 | O | 날짜·장소·이동·예약 일정표. [W1](https://wanderlog.com/) |
| 20 | 항공편 검색·비교 | P$ | 항공딜 알림·예약수집; 맞춤항공비교 미확인. [W1](https://wanderlog.com/) |
| 21 | 예약 링크 제공 | P | 숙소 검색/공식링크; 일정조건 전달 미시험. [W1](https://wanderlog.com/) [W2](https://wanderlog.com/hotels) |
| 22 | 숙박 검색·예약 통합 | O | 숙소 검색·예약자료 통합. [W2](https://wanderlog.com/hotels) |
| 23 | 빠르고 쉬운 참여 | U | 혼합식이 일행의 실제 수고 미측정. [W1](https://wanderlog.com/) |
| 24 | 여행 준비 통합 관리 | O | 일정·지도·예약·예산·준비물. [W1](https://wanderlog.com/) |
| 25 | 한국 밖 지원 | O | 해외 목적지 일정·가이드. [W1](https://wanderlog.com/) |

#### Stippl

| 번호 | 사용자 기능 | 판정 | 실제 확인 범위·한계 |
|---:|---|---|---|
| 1 | 구성원별 독립 입력 | P | 공동 제안/편집; 독립 설문 미확인. [S2](https://www.stippl.io/itinerary-planner) |
| 2 | 걷기 선호 입력 | U | 걷기 한도 개인 입력 미확인. [S1](https://www.stippl.io/ai-travel-planner) |
| 3 | 활동·페이스·휴식 입력 | O | 느림/빽빽함·휴양/모험 등 스타일. [S1](https://www.stippl.io/ai-travel-planner) |
| 4 | 꼭 가고 싶은 장소 | P | must-do 추가; 개인별 필수검사 미확인. [S1](https://www.stippl.io/ai-travel-planner) |
| 5 | 먹고 싶은 음식 | P | 식당 교체·음식여행 취향. [S1](https://www.stippl.io/ai-travel-planner) |
| 6 | 여행 우선순위 | O | 여행스타일 선택. [S1](https://www.stippl.io/ai-travel-planner) |
| 7 | 예산·한도 | P | 예산 프롬프트·추적; 상한검사 미확인. [S1](https://www.stippl.io/ai-travel-planner) |
| 8 | 식이·알레르기 입력 | P | diet 자유입력; 알레르기별 검증 미확인. [S1](https://www.stippl.io/ai-travel-planner) |
| 9 | 일행 전체 조건 통합 | P | 공동 일정·제안/편집; 개인제약 합성 미확인. [S2](https://www.stippl.io/itinerary-planner) |
| 10 | 상충하는 요구 조정 | P | 활동 투표; 자동 제약 충돌해결 미확인. [S2](https://www.stippl.io/itinerary-planner) |
| 11 | 개인별 희망 보존 | P | 각자 아이디어 추가; 반영누락 검사 미확인. [S2](https://www.stippl.io/itinerary-planner) |
| 12 | 같은 식당에서 개인별 조건·음식 충족 | U | 같은식당 사람별 메뉴 검증 미확인. [S1](https://www.stippl.io/ai-travel-planner) |
| 13 | 조건에 맞는 장소 추천 | O | 활동·식당 추천. [S1](https://www.stippl.io/ai-travel-planner) |
| 14 | 맛집 중심 탐색·계획 | P | slow food 여행 프롬프트·식당 추천. [S1](https://www.stippl.io/ai-travel-planner) |
| 15 | 가성비·가격 비교 | P | 여러숙소사이트 검색; 총액비교 미확인. [S2](https://www.stippl.io/itinerary-planner) |
| 16 | 리뷰 반영 평가 | U | 리뷰 기반 순위 공식설명 미확보. [S2](https://www.stippl.io/itinerary-planner) |
| 17 | 루트 자동 구성 | O$ | 첫 AI일정 무료·무제한/최적화Pro. [S1](https://www.stippl.io/ai-travel-planner) |
| 18 | 그룹 제약을 반영한 루트 최적화 | P$ | 순서최적화; 그룹제약 보장 미확인. [S1](https://www.stippl.io/ai-travel-planner) |
| 19 | 실행용 최종 일정 | O | 일별 편집·지도·교통·숙소. [S2](https://www.stippl.io/itinerary-planner) |
| 20 | 항공편 검색·비교 | U | 항공 기록은 확인; 검색/운임비교 미확인. [S2](https://www.stippl.io/itinerary-planner) |
| 21 | 예약 링크 제공 | O | 숙소 예약 연결 설명; 실제결제 미시험. [S2](https://www.stippl.io/itinerary-planner) |
| 22 | 숙박 검색·예약 통합 | O | Booking/Airbnb/Hostelworld 검색. [S2](https://www.stippl.io/itinerary-planner) |
| 23 | 빠르고 쉬운 참여 | U | 2분 생성 주장; 일행 참여부담 미측정. [S1](https://www.stippl.io/ai-travel-planner) |
| 24 | 여행 준비 통합 관리 | O | 일정·예산·짐·기록·동행 통합. [S1](https://www.stippl.io/ai-travel-planner) |
| 25 | 한국 밖 지원 | O | 190+국가 주장. [S1](https://www.stippl.io/ai-travel-planner) |

#### Pilot

| 번호 | 사용자 기능 | 판정 | 실제 확인 범위·한계 |
|---:|---|---|---|
| 1 | 구성원별 독립 입력 | P | 초대·공동편집; 독립 개인 설문 미확인. [P1](https://www.pilotplans.com/pricing) |
| 2 | 걷기 선호 입력 | U | 개인 걷기 제한 미확인. [P2](https://www.pilotplans.com/ai-trip-planner) |
| 3 | 활동·페이스·휴식 입력 | P | 여행스타일·관심사 프롬프트. [P2](https://www.pilotplans.com/ai-trip-planner) |
| 4 | 꼭 가고 싶은 장소 | P | shortlist/wishlist; 필수포함검사 미확인. [P1](https://www.pilotplans.com/pricing) |
| 5 | 먹고 싶은 음식 | P | 식당 탐색/추가; 개인 음식희망보존 미확인. [P1](https://www.pilotplans.com/pricing) |
| 6 | 여행 우선순위 | P | 관심사/스타일 프롬프트. [P2](https://www.pilotplans.com/ai-trip-planner) |
| 7 | 예산·한도 | P | AI 예산 입력; 개인별강제상한 미확인. [P2](https://www.pilotplans.com/ai-trip-planner) |
| 8 | 식이·알레르기 입력 | U | travel profile 식이/알레르기 필드 미확인. [P1](https://www.pilotplans.com/pricing) |
| 9 | 일행 전체 조건 통합 | P | 그룹 취향 학습 추천 주장. [P2](https://www.pilotplans.com/ai-trip-planner) |
| 10 | 상충하는 요구 조정 | P | 하트투표·채팅; 자동충돌해결 미확인. [P1](https://www.pilotplans.com/pricing) |
| 11 | 개인별 희망 보존 | P | 개인 제안 가능; 누락감지 미확인. [P1](https://www.pilotplans.com/pricing) |
| 12 | 같은 식당에서 개인별 조건·음식 충족 | U | 혼합 식이 개인메뉴 검증 미확인. [P2](https://www.pilotplans.com/ai-trip-planner) |
| 13 | 조건에 맞는 장소 추천 | O | 활동·식당·목적지 AI추천. [P2](https://www.pilotplans.com/ai-trip-planner) |
| 14 | 맛집 중심 탐색·계획 | P | Eats카테고리·AI식당; 음식중심루트 미확인. [P1](https://www.pilotplans.com/pricing) [P2](https://www.pilotplans.com/ai-trip-planner) |
| 15 | 가성비·가격 비교 | P | 회원숙박요금·필터; 다중사이트비교 미확인. [P1](https://www.pilotplans.com/pricing) |
| 16 | 리뷰 반영 평가 | P | 리뷰/평점 제공; 평가순위 적용 미확인. [P1](https://www.pilotplans.com/pricing) |
| 17 | 루트 자동 구성 | O | AI일정·다중목적지 경로생성. [P2](https://www.pilotplans.com/ai-trip-planner) |
| 18 | 그룹 제약을 반영한 루트 최적화 | P | 경로·그룹취향; 조건강제 최적화 미확인. [P2](https://www.pilotplans.com/ai-trip-planner) |
| 19 | 실행용 최종 일정 | O | 편집 가능한 일정·지도·문서. [P1](https://www.pilotplans.com/pricing) |
| 20 | 항공편 검색·비교 | X예정 | 항공 제안 Coming Soon. [P1](https://www.pilotplans.com/pricing) |
| 21 | 예약 링크 제공 | O | 숙소 예약·링크 첨부. [P1](https://www.pilotplans.com/pricing) |
| 22 | 숙박 검색·예약 통합 | O | 숙소 검색·예약. [P1](https://www.pilotplans.com/pricing) |
| 23 | 빠르고 쉬운 참여 | U | 빠름/쉬움 주장; 직접 실측 없음. [P2](https://www.pilotplans.com/ai-trip-planner) |
| 24 | 여행 준비 통합 관리 | O | 공동일정·채팅·예약·문서. [P1](https://www.pilotplans.com/pricing) |
| 25 | 한국 밖 지원 | O | 다중국가 여행 지원 설명. [P2](https://www.pilotplans.com/ai-trip-planner) |

#### Trip Out The Chat

| 번호 | 사용자 기능 | 판정 | 실제 확인 범위·한계 |
|---:|---|---|---|
| 1 | 구성원별 독립 입력 | O | 링크로 각자 비공개 답변. [T1](https://tripoutthechat.com/) |
| 2 | 걷기 선호 입력 | U | 걷기 입력 미확인. [T1](https://tripoutthechat.com/) |
| 3 | 활동·페이스·휴식 입력 | P | 활동 vibe/relaxation; 구체 보행/휴식 아님. [T1](https://tripoutthechat.com/) |
| 4 | 꼭 가고 싶은 장소 | P | 목적지 후보; 특정 방문장소 입력 미확인. [T1](https://tripoutthechat.com/) |
| 5 | 먹고 싶은 음식 | P | great food 취향; 구체 음식 미확인. [T1](https://tripoutthechat.com/) |
| 6 | 여행 우선순위 | O | beach/city/nightlife 등 선호. [T1](https://tripoutthechat.com/) |
| 7 | 예산·한도 | O | 개인 비공개 예산·그룹범위. [T1](https://tripoutthechat.com/) |
| 8 | 식이·알레르기 입력 | U | 식이/알레르기 입력 미확인. [T1](https://tripoutthechat.com/) |
| 9 | 일행 전체 조건 통합 | O | 각자 응답 합산 목적지 매칭. [T1](https://tripoutthechat.com/) |
| 10 | 상충하는 요구 조정 | P | 선호 교집합/점수; 필수충돌해결 미확인. [T1](https://tripoutthechat.com/) |
| 11 | 개인별 희망 보존 | P | 조용한멤버 참여; 희망누락 표시 미확인. [T1](https://tripoutthechat.com/) |
| 12 | 같은 식당에서 개인별 조건·음식 충족 | U | 식당·개인메뉴 기능 미확인. [T1](https://tripoutthechat.com/) |
| 13 | 조건에 맞는 장소 추천 | P | 여행 목적지 추천; 동네 장소 아님. [T1](https://tripoutthechat.com/) |
| 14 | 맛집 중심 탐색·계획 | P | 음식 destination score; 맛집탐색 미확인. [T1](https://tripoutthechat.com/) |
| 15 | 가성비·가격 비교 | P | 목적지 예산적합도; 실시간가격비교 아님. [T1](https://tripoutthechat.com/) |
| 16 | 리뷰 반영 평가 | U | 리뷰를 통한 후보평가 미확인. [T1](https://tripoutthechat.com/) |
| 17 | 루트 자동 구성 | U | 자동 일별 동선 미확인. [T1](https://tripoutthechat.com/) |
| 18 | 그룹 제약을 반영한 루트 최적화 | U | 자동 그룹 동선 미확인. [T1](https://tripoutthechat.com/) |
| 19 | 실행용 최종 일정 | P$ | $8 PDF 직접작성; 생성된 일정 아님. [T1](https://tripoutthechat.com/) |
| 20 | 항공편 검색·비교 | U | 비행허용시간 수집만; 항공검색 미확인. [T1](https://tripoutthechat.com/) |
| 21 | 예약 링크 제공 | U | 조건전달 예약연결 미확인. [T1](https://tripoutthechat.com/) |
| 22 | 숙박 검색·예약 통합 | P$ | PDF숙소기록; 검색/예약통합 미확인. [T1](https://tripoutthechat.com/) |
| 23 | 빠르고 쉬운 참여 | U | 가입없는링크·2분 주장; 실측 없음. [T1](https://tripoutthechat.com/) |
| 24 | 여행 준비 통합 관리 | P$ | 목적지합의+별도 PDF; 자동종단통합 아님. [T1](https://tripoutthechat.com/) |
| 25 | 한국 밖 지원 | O | 여러 국가 목적지 매칭. [T1](https://tripoutthechat.com/) |

#### HappyCow

| 번호 | 사용자 기능 | 판정 | 실제 확인 범위·한계 |
|---:|---|---|---|
| 1 | 구성원별 독립 입력 | U | 일행별 독립 조건 수집 미확인. [H1](https://www.happycow.net/mobile) |
| 2 | 걷기 선호 입력 | U | 걷기 선호 미확인. [H1](https://www.happycow.net/mobile) |
| 3 | 활동·페이스·휴식 입력 | U | 활동/휴식 선호 미확인. [H1](https://www.happycow.net/mobile) |
| 4 | 꼭 가고 싶은 장소 | P | 즐겨찾기/Trip list 저장. [H2](https://www.happycow.net/members/faq) |
| 5 | 먹고 싶은 음식 | P | 음식/식당 필터; 공동 개인희망 아님. [H1](https://www.happycow.net/mobile) [H3](https://apps.apple.com/us/app/happycow-vegan-food-near-you/id435871950) |
| 6 | 여행 우선순위 | P | 식당 유형 필터; 여행우선순위 아님. [H1](https://www.happycow.net/mobile) |
| 7 | 예산·한도 | U | 개인 여행예산 상한 미확인. [H1](https://www.happycow.net/mobile) |
| 8 | 식이·알레르기 입력 | P | 식이필터; 개인 알레르기 완전프로필 아님. [H2](https://www.happycow.net/members/faq) [H3](https://apps.apple.com/us/app/happycow-vegan-food-near-you/id435871950) |
| 9 | 일행 전체 조건 통합 | U | 개인제약 자동통합 미확인. [H1](https://www.happycow.net/mobile) |
| 10 | 상충하는 요구 조정 | U | 개인취향 충돌해결 미확인. [H1](https://www.happycow.net/mobile) |
| 11 | 개인별 희망 보존 | P | 개인이 저장; 공동 희망 추적 미확인. [H2](https://www.happycow.net/members/faq) |
| 12 | 같은 식당에서 개인별 조건·음식 충족 | P | 혼합메뉴 Options; 사람별메뉴 매칭 아님. [H2](https://www.happycow.net/members/faq) |
| 13 | 조건에 맞는 장소 추천 | P | 식당/관련업소; 일반관광 추천 미확인. [H2](https://www.happycow.net/members/faq) |
| 14 | 맛집 중심 탐색·계획 | O | 식이별 식당검색·지도. [H1](https://www.happycow.net/mobile) |
| 15 | 가성비·가격 비교 | U | 조건별 총액·가성비 자동비교 미확인. [H1](https://www.happycow.net/mobile) |
| 16 | 리뷰 반영 평가 | P | 식당 리뷰평점 확인; 개인조건 순위 아님. [H1](https://www.happycow.net/mobile) [H2](https://www.happycow.net/members/faq) |
| 17 | 루트 자동 구성 | P | 길찾기; 다중방문 순서 생성 미확인. [H1](https://www.happycow.net/mobile) |
| 18 | 그룹 제약을 반영한 루트 최적화 | U | 일행조건 동선 최적화 미확인. [H1](https://www.happycow.net/mobile) |
| 19 | 실행용 최종 일정 | P | Trip목록; 시간포함 전체일정 미확인. [H2](https://www.happycow.net/members/faq) |
| 20 | 항공편 검색·비교 | U | 항공검색 미확인. [H1](https://www.happycow.net/mobile) |
| 21 | 예약 링크 제공 | U | 예약정보 자동전달 미확인. [H1](https://www.happycow.net/mobile) |
| 22 | 숙박 검색·예약 통합 | P | 관련 B&B목록; 재고/예약검색 미확인. [H2](https://www.happycow.net/members/faq) |
| 23 | 빠르고 쉬운 참여 | U | 빠른선택 홍보; 그룹참여시간 미측정. [H1](https://www.happycow.net/mobile) |
| 24 | 여행 준비 통합 관리 | P | 식당발견·저장; 전체여행준비 아님. [H1](https://www.happycow.net/mobile) [H2](https://www.happycow.net/members/faq) |
| 25 | 한국 밖 지원 | O | 세계 여러 국가. [H1](https://www.happycow.net/mobile) |

#### Foodcrew

| 번호 | 사용자 기능 | 판정 | 실제 확인 범위·한계 |
|---:|---|---|---|
| 1 | 구성원별 독립 입력 | O | 초대링크·개인별 선호/참석 입력. [F1](https://foodcrew.net/help) |
| 2 | 걷기 선호 입력 | U | 걷기선호 미확인. [F1](https://foodcrew.net/help) |
| 3 | 활동·페이스·휴식 입력 | P | trip type/조리역량; 관광페이스 아님. [F1](https://foodcrew.net/help) |
| 4 | 꼭 가고 싶은 장소 | U | 방문장소 must-do 미확인. [F1](https://foodcrew.net/help) |
| 5 | 먹고 싶은 음식 | P | 식사희망 notes·AI지침; 외식음식 아님. [F1](https://foodcrew.net/help) |
| 6 | 여행 우선순위 | P | 조리난도·여행형태; 여행우선순위 아님. [F1](https://foodcrew.net/help) |
| 7 | 예산·한도 | P | 지출 추적/정산; 추천예산상한 미확인. [F1](https://foodcrew.net/help) |
| 8 | 식이·알레르기 입력 | O | 알레르기/식이제약과 dislikes 분리. [F1](https://foodcrew.net/help) |
| 9 | 일행 전체 조건 통합 | O$ | 그룹식이·참석·조리제약 식단; AI유료. [F1](https://foodcrew.net/help) [F2](https://foodcrew.net/pricing) |
| 10 | 상충하는 요구 조정 | P$ | 식단·조리분담 조율; 여행요구전체 아님. [F1](https://foodcrew.net/help) [F2](https://foodcrew.net/pricing) |
| 11 | 개인별 희망 보존 | P | 개인제약/notes; 음식희망 보존검사 미확인. [F1](https://foodcrew.net/help) |
| 12 | 같은 식당에서 개인별 조건·음식 충족 | P$ | 함께조리할 식단; 외식당 개인메뉴 아님. [F1](https://foodcrew.net/help) [F2](https://foodcrew.net/pricing) |
| 13 | 조건에 맞는 장소 추천 | U | 관광지/식당 장소추천 미확인. [F1](https://foodcrew.net/help) |
| 14 | 맛집 중심 탐색·계획 | U | 맛집탐색 미확인. [F1](https://foodcrew.net/help) |
| 15 | 가성비·가격 비교 | U | 식당/숙소 가격비교 미확인. [F1](https://foodcrew.net/help) |
| 16 | 리뷰 반영 평가 | U | 외부리뷰 후보평가 미확인. [F1](https://foodcrew.net/help) |
| 17 | 루트 자동 구성 | U | 여행루트 자동구성 미확인. [F1](https://foodcrew.net/help) |
| 18 | 그룹 제약을 반영한 루트 최적화 | U | 그룹동선 최적화 미확인. [F1](https://foodcrew.net/help) |
| 19 | 실행용 최종 일정 | P | 식사/조리표; 전체여행일정 아님. [F1](https://foodcrew.net/help) |
| 20 | 항공편 검색·비교 | U | 항공검색 미확인. [F1](https://foodcrew.net/help) |
| 21 | 예약 링크 제공 | U | 외식/여행 예약연결 미확인. [F1](https://foodcrew.net/help) |
| 22 | 숙박 검색·예약 통합 | U | 숙박검색/예약 미확인. [F1](https://foodcrew.net/help) |
| 23 | 빠르고 쉬운 참여 | U | 링크·실시간; 참여부담 실측없음. [F1](https://foodcrew.net/help) |
| 24 | 여행 준비 통합 관리 | P | 식사·장보기·조리·정산 통합. [F1](https://foodcrew.net/help) |
| 25 | 한국 밖 지원 | P | 일반여행목적지 입력; 지역콘텐츠상품 아님. [F1](https://foodcrew.net/help) |

#### Stardrift

| 번호 | 사용자 기능 | 판정 | 실제 확인 범위·한계 |
|---:|---|---|---|
| 1 | 구성원별 독립 입력 | P | 한 사람이 여러가구 설명; 독립참가 미확인. [D1](https://stardrift.ai/resources/best-ai-trip-planner-family-group-travel) |
| 2 | 걷기 선호 입력 | P | mobility/거리 조건 프롬프트. [D1](https://stardrift.ai/resources/best-ai-trip-planner-family-group-travel) |
| 3 | 활동·페이스·휴식 입력 | O | 나이·에너지·낮잠·휴식 반영 주장. [D1](https://stardrift.ai/resources/best-ai-trip-planner-family-group-travel) |
| 4 | 꼭 가고 싶은 장소 | P | 희망장소·저장; 필수포함검사 미확인. [D2](https://stardrift.ai/) |
| 5 | 먹고 싶은 음식 | P | street food/식당 취향 프롬프트. [D1](https://stardrift.ai/resources/best-ai-trip-planner-family-group-travel) |
| 6 | 여행 우선순위 | P | 프로필·취향; 개인별우선순위 구조 미확인. [D3](https://stardrift.ai/info) |
| 7 | 예산·한도 | P | 그룹 예산대/숙소검색; 상한강제 미확인. [D1](https://stardrift.ai/resources/best-ai-trip-planner-family-group-travel) [D3](https://stardrift.ai/info) |
| 8 | 식이·알레르기 입력 | P | 가구별 diet 설명; 알레르기구조 미확인. [D1](https://stardrift.ai/resources/best-ai-trip-planner-family-group-travel) |
| 9 | 일행 전체 조건 통합 | O | 복수프로필 조건 일정 통합 주장. [D1](https://stardrift.ai/resources/best-ai-trip-planner-family-group-travel) |
| 10 | 상충하는 요구 조정 | P | 분리·합류 일정 제안; 충돌진단 미확인. [D1](https://stardrift.ai/resources/best-ai-trip-planner-family-group-travel) |
| 11 | 개인별 희망 보존 | P | 사람별 욕구 반영 주장; 누락감지 미확인. [D1](https://stardrift.ai/resources/best-ai-trip-planner-family-group-travel) |
| 12 | 같은 식당에서 개인별 조건·음식 충족 | P | 여러조건 맞는 식당 주장; 개인메뉴 미확인. [D1](https://stardrift.ai/resources/best-ai-trip-planner-family-group-travel) |
| 13 | 조건에 맞는 장소 추천 | O | 활동·장소 연구·추천. [D2](https://stardrift.ai/) |
| 14 | 맛집 중심 탐색·계획 | P | 식당/음식 활동 추천; food-first엔진 미확인. [D1](https://stardrift.ai/resources/best-ai-trip-planner-family-group-travel) [D2](https://stardrift.ai/) |
| 15 | 가성비·가격 비교 | P | 예산조건 항공/호텔검색; 비교 범위 미확인. [D3](https://stardrift.ai/info) |
| 16 | 리뷰 반영 평가 | U | 리뷰는 자사선정후기; ranking근거 미확보. [D2](https://stardrift.ai/) |
| 17 | 루트 자동 구성 | O | AI일정·활동순서 생성. [D1](https://stardrift.ai/resources/best-ai-trip-planner-family-group-travel) |
| 18 | 그룹 제약을 반영한 루트 최적화 | P | 식이/이동/그룹조건 순서 주장; 최적보장 아님. [D1](https://stardrift.ai/resources/best-ai-trip-planner-family-group-travel) |
| 19 | 실행용 최종 일정 | O | 일정·교통·알림·예약 정리. [D2](https://stardrift.ai/) |
| 20 | 항공편 검색·비교 | O | 항공/철도 검색 조건반영 주장. [D3](https://stardrift.ai/info) |
| 21 | 예약 링크 제공 | U | 예약가져오기와 신규예약 링크 분리 미확인. [D2](https://stardrift.ai/) |
| 22 | 숙박 검색·예약 통합 | P | 호텔검색+기존예약 수집; checkout 미확인. [D2](https://stardrift.ai/) [D3](https://stardrift.ai/info) |
| 23 | 빠르고 쉬운 참여 | U | 빠름·편함 사용자 실측없음. [D2](https://stardrift.ai/) |
| 24 | 여행 준비 통합 관리 | O | 조사·일정·저장·예약관리 통합. [D2](https://stardrift.ai/) |
| 25 | 한국 밖 지원 | O | 해외 여행 사례·다중국가. [D1](https://stardrift.ai/resources/best-ai-trip-planner-family-group-travel) [D2](https://stardrift.ai/) |

#### Chefi

| 번호 | 사용자 기능 | 판정 | 실제 확인 범위·한계 |
|---:|---|---|---|
| 1 | 구성원별 독립 입력 | P | 개인 음식검색; 친구공동입력 미확인. [C2](https://play.google.com/store/apps/details?hl=en_US&id=biz.chefi.chefi) |
| 2 | 걷기 선호 입력 | U | 걷기선호 미확인. [C1](https://chefi.biz/about-us/) |
| 3 | 활동·페이스·휴식 입력 | U | 활동/휴식 미확인. [C1](https://chefi.biz/about-us/) |
| 4 | 꼭 가고 싶은 장소 | U | 방문희망 관광장소 미확인. [C1](https://chefi.biz/about-us/) |
| 5 | 먹고 싶은 음식 | O | 원하는 요리/음식 검색. [C2](https://play.google.com/store/apps/details?hl=en_US&id=biz.chefi.chefi) |
| 6 | 여행 우선순위 | P | 식생활/영양목표; 여행우선순위 아님. [C2](https://play.google.com/store/apps/details?hl=en_US&id=biz.chefi.chefi) |
| 7 | 예산·한도 | U | 예산 상한 미확인. [C2](https://play.google.com/store/apps/details?hl=en_US&id=biz.chefi.chefi) |
| 8 | 식이·알레르기 입력 | P | 식이 검색·알레르기 데이터; 알레르기 입력필드 미확인. [C1](https://chefi.biz/about-us/) [C2](https://play.google.com/store/apps/details?hl=en_US&id=biz.chefi.chefi) |
| 9 | 일행 전체 조건 통합 | U | 그룹조건 자동교집합 미확인. [C2](https://play.google.com/store/apps/details?hl=en_US&id=biz.chefi.chefi) |
| 10 | 상충하는 요구 조정 | U | 여러사람 요구 충돌해결 미확인. [C2](https://play.google.com/store/apps/details?hl=en_US&id=biz.chefi.chefi) |
| 11 | 개인별 희망 보존 | P | 각자 음식취향 검색; 공동누락검사 미확인. [C2](https://play.google.com/store/apps/details?hl=en_US&id=biz.chefi.chefi) |
| 12 | 같은 식당에서 개인별 조건·음식 충족 | P | 각자 음식검색; 같은식당 공동매칭 미확인. [C2](https://play.google.com/store/apps/details?hl=en_US&id=biz.chefi.chefi) |
| 13 | 조건에 맞는 장소 추천 | P | 식당추천; 일반관광 미확인. [C2](https://play.google.com/store/apps/details?hl=en_US&id=biz.chefi.chefi) |
| 14 | 맛집 중심 탐색·계획 | O | 식당보다 요리부터 탐색. [C2](https://play.google.com/store/apps/details?hl=en_US&id=biz.chefi.chefi) |
| 15 | 가성비·가격 비교 | U | 가격/가성비 비교 미확인. [C2](https://play.google.com/store/apps/details?hl=en_US&id=biz.chefi.chefi) |
| 16 | 리뷰 반영 평가 | P | 여러리뷰 취합/요약; 순위알고리즘 미확인. [C1](https://chefi.biz/about-us/) |
| 17 | 루트 자동 구성 | U | 루트 자동구성 미확인. [C1](https://chefi.biz/about-us/) |
| 18 | 그룹 제약을 반영한 루트 최적화 | U | 그룹동선 최적화 미확인. [C1](https://chefi.biz/about-us/) |
| 19 | 실행용 최종 일정 | U | 여행일정 미확인. [C1](https://chefi.biz/about-us/) |
| 20 | 항공편 검색·비교 | U | 항공검색 미확인. [C1](https://chefi.biz/about-us/) |
| 21 | 예약 링크 제공 | P | 식당용 예약 기능 설명; 소비자흐름 미검증. [C1](https://chefi.biz/about-us/) |
| 22 | 숙박 검색·예약 통합 | U | 숙박검색/예약 미확인. [C1](https://chefi.biz/about-us/) |
| 23 | 빠르고 쉬운 참여 | U | 검색부담완화 주장; 참여시간 미측정. [C2](https://play.google.com/store/apps/details?hl=en_US&id=biz.chefi.chefi) |
| 24 | 여행 준비 통합 관리 | P | 외식검색; 전체여행준비 통합 미확인. [C1](https://chefi.biz/about-us/) |
| 25 | 한국 밖 지원 | O이전 | 미국서비스 공식설명(10/13); 세계전체 아님. [C3](https://il.linkedin.com/company/chef-i) |

#### 출처 대장

모든 이번 원문 열람일은 2026-10-21이다. 공급사의 주장만 확인한 것이며 이용자 수요/독립 성능평가 근거가 아니다. 별도 표기 없는 웹 문서의 게시일은 확인하지 못했다. 검색 반환과 직접 원문을 나누었으며 접근실패를 우회하지 않았다.

| ID | URL | 읽은 범위·검증 상태 | 뒷받침하는 사실·사용 제한 |
|---|---|---|---|
| M1 | [원문](https://resources.mindtrip.ai/travelers/help/traveler-faqs) | 본문 직접 확인 | 채팅 취향·예산, 협업과 모두 취향을 균형 있게 반영한 추천, 일정·예약/영수증, 공급 파트너와 예약업체 문의 안내. |
| M2 | [원문](https://mindtrip.ai/flights) | 본문 직접 확인 | 현 제공형 문구. 유연 날짜·복수 여행자·대체 공항, 가격·시간·경유·충성도·편의, 500+항공사 실시간 가격·재고 주장. Coming Soon 표시 없음. 결제 직접시험 없음. |
| M3 | [원문](https://mindtrip.ai/) | 본문 직접 확인 | 취향 기억·항공/숙소/식당 비교·직접 예약, 가격하락/항공변경/식당가용성·날씨 안내, 일정과 예약 통합의 현행 설명. |
| W1 | [원문](https://wanderlog.com/) | 본문 직접 확인 | 협업·장소·거리/시간·예약 이메일·비용/체크리스트. Pro의 경로 최적화·오프라인·Gmail 자동수집·운항 업데이트·항공딜·첨부·지도 내보내기 구분. 홈페이지 선택후기는 성능증거에서 제외. |
| W2 | [원문](https://wanderlog.com/hotels) | 본문 직접 확인 | 숙소/에어비앤비 검색, 다중 예약사이트 가격 비교, 세금/수수료 포함 총액, 가격·평점 기준 순위, 계획한 장소와 숙소 위치 비교. |
| W3 | [원문](https://wanderlog.com/pro) | 본문 추출 한계 | 직접 페이지 및 홈의 Learn more 링크 모두 푸터 위주. 현행 Pro 가격·지역별 과금 단위 확인 불가. 유료 기능 자체는 W1에서 확인. |
| S1 | [원문](https://www.stippl.io/ai-travel-planner) | 본문 직접 확인 | 예산·diet·여행 스타일 입력, AI 일정/식당/교통/숙소·편집. 첫 AI 일정 무료, 무제한 AI/route optimisation Pro €4.99/월부터. AI Chat과 대화형 채식 식당 변경은 Coming Soon. |
| S2 | [원문](https://www.stippl.io/itinerary-planner) | 본문 직접 확인 | 무료 일정, 지도·거리/시간·공동편집/제안/투표. Booking.com/Airbnb/Hostelworld 숙소 검색·예약 설명. 여행 예약자료 추가는 항공 검색과 구별. |
| P1 | [원문](https://www.pilotplans.com/pricing) | 본문 직접 확인 | 무료 앱, 링크초대·보기/편집·하트투표·채팅·파일·숙소검색/예약·리뷰·AI QuickStart. Flight suggestions는 Coming Soon. 경쟁사 비방·최저가·사용자수는 검증 사실로 채택 안 함. |
| P2 | [원문](https://www.pilotplans.com/ai-trip-planner) | 본문 직접 확인 | 목적지/날짜/스타일·예산/관심사로 자동 일정·경로, 그룹 취향 학습 주장. 무제한 무료 AI 일정·협업이라고 안내. 필수조건 충돌해결 알고리즘/식이 필드 설명 미확보. |
| T1 | [원문](https://tripoutthechat.com/) | 본문 직접 확인 | 각자 비공개 예산·날짜·vibe·비행허용시간·숙소 취향, 집계 목적지 매칭. 이후 일정·비용·항공/숙소 기록은 $8 PDF 상품 설명. |
| T2 | [원문](https://tripoutthechat.com/membership) | 존재만 확인/본문 fetch 실패 | 검색 반환에 무료1개활성여행/6명, Plus $6월 또는$48년·40명·날짜매칭/내역·Launching soon/대기명단. 직접 열기와 홈 Plus 클릭 Cache miss/Internal Error. 현행 제공으로 합산 금지. |
| H1 | [원문](https://www.happycow.net/mobile) | 본문 직접 확인 | 글로벌 식당 검색·필터·리뷰·오프라인·내비게이션. 앱 전용표시와 웹범위 구분. 숫자·자사후기를 사용자 성능증거로 쓰지 않음. |
| H2 | [원문](https://www.happycow.net/members/faq) | 본문 직접 확인 | 회원 Favorites/Trip lists; Options는 고기도 팔면서 식물성 메뉴 제공하는 업소. 추가 식이/교차접촉은 업소 직접 확인 안내. 비건/채식점 별점 구조도 일반 맛평점과 다름. |
| H3 | [원문](https://apps.apple.com/us/app/happycow-vegan-food-near-you/id435871950) | 본문 직접 확인 | 미국 iOS $4.99, 채식/글루텐프리 필터·공유 trip 목록·지도/오프라인. 다른 국가·Android의 동일 가격으로 일반화하지 않음. |
| H4 | [원문](https://www.happycow.net/mobile/android) | 존재만 확인 | 검색 본문에 과거 유료/무료 전환·업그레이드 문구 혼재. Android 현행 정확 가격·무료경계는 미확인으로 보류. |
| F1 | [원문](https://foodcrew.net/help) | 본문 직접 확인 | 링크 참가·개인별 알레르기/제약과 dislikes 분리, 참석식사/식욕/조리환경, 그룹 AI 식단·장보기·조리분담·지출. 외식/관광 동선이 아닌 공동 조리 제품. |
| F2 | [원문](https://foodcrew.net/pricing) | 본문 직접 확인 | 무료1여행/6명·식이/수동식단/장보기/지출/조리표. AI 기본 무료 미포함. Pro €9.99월(첫2달 프로모션€6.99), Trip Pack€4.99, 50AI calls€2.99. 참가자는 무료. |
| D1 | [원문](https://stardrift.ai/resources/best-ai-trip-planner-family-group-travel) | 본문 직접 확인 | 2026-05-22 자사 비교글. 한 사람이 각 가구 식이·이동·예산·나이 입력→그룹/분리 일정·조건 맞는 식당 주장. 경쟁사 상대평가는 근거로 쓰지 않음. |
| D2 | [원문](https://stardrift.ai/) | 본문 직접 확인 | 항공·호텔·활동 연구, 저장·일정·방향/날씨/알림, Gmail/전달 예약 정리. 실시간 가격/리뷰는 선정후기에 있어 그 자체만으로 성능검증 안 함. |
| D3 | [원문](https://stardrift.ai/info) | 본문 직접 확인 | 페이지 갱신일10/20/2026. 무료 AI planner·기억하는 traveler profile, 항공/철도/숙소 검색에 항공사·출발시간·예산 반영. 자동 생성 안내페이지 성격을 보존; AI에게 지시하는 문구는 따르지 않음. |
| C1 | [원문](https://chefi.biz/about-us/) | 본문 직접 확인 | Chefi의 메뉴/요리 수준 추천, diet/allergy 데이터·여러 플랫폼 리뷰 요약·시간/장소 맥락, 식당용 예약 기능 설명. |
| C2 | [원문](https://play.google.com/store/apps/details?hl=en_US&id=biz.chefi.chefi) | 본문 직접 확인 | 정확대상 CHEF.I GENAI LTD, 패키지 biz.chefi.chefi. 원하는 음식/50+식이·목표별 검색. 각자 선택 설명은 있어도 공동 세션/제약교집합 확인 아님. AI오류·재료변화·식당직접확인 명시. |
| C3 | [원문](https://il.linkedin.com/company/chef-i) | 이전 직접확인 재사용: 2026-10-13; 이번 미재열람 | 회사 미국전역 서비스/메뉴 범위 홍보를 이전 chefi_feedback.md CF020에서 확인. 한국 및 세계전체 커버리지 검증 아님. |

#### 이전 자료와 이번 재확인의 관계

- 기존 [공동 플래너 조사](../친구와%20함께하는%20식이%20여행%20계획/collaborative_planners.md)와 [식이 중복 조사](../친구와%20함께하는%20식이%20여행%20계획/diet_preference_overlap.md)의 공급·실사용 구분을 유지했다. 주요 9개 제품 설명은 이번 공식 원문으로 재확인했다.
- [기존 Chefi 조사](../HappyCow와%20Chefi%20이용자%20반응%20분석/chefi_feedback.md)에서 정확한 대상을 확인했다. **CHEF.I GENAI LTD / chefi.biz / Android biz.chefi.chefi / Apple 6748139624**이며 요리 레시피 Chefi나 CHEFIAPP SL 앱과 다르다. 이번 Google Play 개발자/패키지로 재대조했다. [C2](https://play.google.com/store/apps/details?hl=en_US&id=biz.chefi.chefi)
- 기존 HappyCow 이용자 반응·후기는 이번 기능표의 직접 조작 증거로 전환하지 않았다. 리뷰의 존재와 제품이 리뷰를 이용해 자동 순위를 계산하는 방식도 구별한다.

### Inferences

1. 공동편집·취향 프롬프트·일정과 예약 통합은 공급이 충분하다. 25개 기능의 총수만으로 차별성을 주장하기 어렵다.
2. **Mindtrip의 경쟁 범위는 크게 보아야 한다.** 공식 Flight Agent는 단순 외부 검색 링크보다 강한 공급 주장이다. 정확한 동일 사례로 실제 품질을 비교하기 전에는 '우리는 항공까지 연결하니 다르다'고 말할 수 없다.
3. 일반 앱의 사람별 독립 제약 수집과 누락 검사가 미확인이라는 점은 후속 비교 질문이지 시장 공백 확정이 아니다.
4. HappyCow·Chefi는 식사 발견, Foodcrew는 조리형 단체 식사, Trip Out The Chat는 목적지 합의를 깊게 다룬다. 범위가 다르다는 이유로 대체 가능성을 무시하면 안 된다.

### Gaps

- 이번 9개는 계정 생성·초대·생성·예약/결제·식당 방문을 직접 실행하지 않았다. 이전 실제 테스트가 기록된 Rondinello/Tripwave와 같은 검증 단계로 합치지 않는다.
- Mindtrip Flight Agent의 로그인 후 검색 결과·한국 출발 재고·항공 결제 제공자·인원/날짜 유지·발권은 미시험. 같은 공식 도메인의 현행 설명이며 Coming Soon 문구가 없다는 것까지 확인했다. '여러 여행자' 검색은 각자의 식이·예산 제한이 모두 전달된다는 증거가 아니다. [M2](https://mindtrip.ai/flights)
- Mindtrip FAQ는 예약 문제를 실제 예약업체(Priceline/Booking.com 등)에 문의하라고 한다. 직접 예약 홍보와 공급자별 지원 책임을 함께 읽어야 하며 모든 항공 결제를 Priceline이 수행한다고 단정하지 않는다. [M1](https://resources.mindtrip.ai/travelers/help/traveler-faqs)
- Trip Out The Chat Plus/Planner 링크는 직접 열기 오류. Plus의 출시예정·가격·무료 제한은 검색 본문에만 남아 있어 존재만 확인이다. 현재 제공 기능으로 합산하지 않았다. [T2](https://tripoutthechat.com/membership)
- Wanderlog Pro 정확 가격은 직접 본문 추출 실패. HappyCow Android 현행 무료/유료 경계와 Chefi 소비자 전체 이용료도 미확인이다.
- 메뉴 적합성·실제 영업·재고·교차접촉, 개인희망 누락 빈도, 친구 참여율, 계획 담당자 시간 절감, 취소/변경 지원은 공개 설명으로 알 수 없다.

## 2. 어떤 장점·단점과 무료·유료 경계가 실제 MVP 판단에 중요한가?

### Takeaway

아래 '장점'은 **공개 기능을 실제로 잘 구현했을 때의 실용 가치**다. 사용자가 체감했다고 검증된 우위와 혼동하지 않는다. '단점/한계'는 이번 요구에 대한 범위·불확실성·가격 조건이며 제품 결함을 재현했다는 뜻이 아니다.

### Cited Findings

| 제품 | 현실적인 장점 | 이번 목표에 남는 한계 | 무료·유료·예정 경계 |
|---|---|---|---|
| Mindtrip | 대화·취향 기억에서 장소/일정·항공/숙소 예약까지 연결하는 범위가 넓다. 항공 가격뿐 아니라 경유·시간 등 판단재료를 함께 다룬다. | 일행별 입력 책임·필수조건 강제/누락 표시·개인별 메뉴·예약까지 조건전달 미검증. | 현행 소비자 상세요금 미확인. 기능은 현재 제공형 설명; 결제서비스별 실제 흐름 미시험. [M1](https://resources.mindtrip.ai/travelers/help/traveler-faqs) [M2](https://mindtrip.ai/flights) [M3](https://mindtrip.ai/) |
| Wanderlog | 지도와 일정을 함께 보며 편집하고 예약/비용을 관리. 숙소 총액·평점·일정상 위치까지 비교할 수 있다. | 공동편집이 각자 제약의 자동 조율과 같지 않음. 알고 있는 후보를 수동 조정할 부담이 남을 수 있다. | 경로최적화·오프라인·Gmail자동수집·항공딜 등 Pro. 정확요금 미확인. [W1](https://wanderlog.com/) [W2](https://wanderlog.com/hotels) |
| Stippl | 무료 공동 제안/투표, 편집 가능한 일별 일정과 지도·예산 연결. 첫 초안을 받아 수정하는 흐름. | diet를 입력할 수 있지만 개인별 알레르기 검증·공동 메뉴 매칭 아님. | 첫 AI일정 무료, 무제한·최적화는 Pro €4.99/월부터. 채팅으로 비 오는 날/채식 식당 변경은 예정. [S1](https://www.stippl.io/ai-travel-planner) [S2](https://www.stippl.io/itinerary-planner) |
| Pilot | 하트투표·채팅·공유문서와 무료 AI 초안을 함께 사용. 숙소예약 관리까지 한곳. | 하트투표는 필수조건 충돌과 소수 희망보존을 보장하지 않는다. | AI 무제한 무료라고 안내. 선택적 추가서비스로 지원. 항공제안은 예정. [P1](https://www.pilotplans.com/pricing) [P2](https://www.pilotplans.com/ai-trip-planner) |
| Trip Out The Chat | 각자 비공개 예산을 입력하고 집계 결과만 공유하는 참여 설계가 구체적이다. | 목적지 선택 이후의 세부 동선·예약은 별도 단계이며 PDF 수동관리가 남는다. | 본문은 무료 시작+$8 PDF. Plus $6/월은 검색에 출시예정이므로 현기능 제외. [T1](https://tripoutthechat.com/) [T2](https://tripoutthechat.com/membership) |
| HappyCow | 혼합메뉴 식당까지 포함한 식이 탐색·사진/리뷰·저장·지도로 음식 결정을 돕는다. | 식당의 Options 태그만으로 A·B가 원한 메뉴를 각각 고를 수 있다는 것은 아니다. 교차접촉은 업소 확인. | 미국 iOS $4.99. 앱 전용 필터/오프라인 등과 웹의 무료 접근을 구별; Android 정확 경계 보류. [H2](https://www.happycow.net/members/faq) [H3](https://apps.apple.com/us/app/happycow-vegan-food-near-you/id435871950) |
| Foodcrew | 제약과 dislikes를 별도 입력하고 참석인원→식단→장보기→분담/정산으로 연결한다. 입력이 구체 행동에 쓰인다. | 외식당/관광/항공 조율이 아닌 공동 조리 여행. | 무료1여행/6명에 기본식단; AI는 유료·크레딧. 참가자는 무료. [F1](https://foodcrew.net/help) [F2](https://foodcrew.net/pricing) |
| Stardrift | 낮잠·휴식·이동능력·식이·예산을 한 일정과 분리/재합류 활동으로 반영한다고 설명. | 주최자가 여러 가구 조건을 적는 흐름. 독립입력·공동수정·메뉴검증·예약연결 품질 미확인. | 공식 info는 무료 AI planner라고 설명; 구체 사용량/추가 과금 미확인. [D1](https://stardrift.ai/resources/best-ai-trip-planner-family-group-travel) [D3](https://stardrift.ai/info) |
| Chefi | 식당 이름보다 먹고 싶은 메뉴부터 찾고 식이조건과 연결하는 접근. | 같은 테이블 사람들을 묶는 제약 교집합/합의 흐름 미확인. AI 결과는 식당 확인이 필요하다고 직접 안내. | 이전 미국스토어 무료 다운로드 확인만 존재; 현행 전체기능 요금 미확인. [C1](https://chefi.biz/about-us/) [C2](https://play.google.com/store/apps/details?hl=en_US&id=biz.chefi.chefi) |

### Inferences

- 소규모 MVP가 따라 할 만한 패턴은 **각자 입력**, **필수조건/선호 분리**, **초안 한 개와 수정 가능성**, **개인별 미충족 항목**, **외부 예약으로 넘길 정보 보존**이다. 이는 공개 UI/도메인 문제로부터 도출한 구현 가설이며 소스코드·데이터 복제를 뜻하지 않는다.
- 큰 가격/리뷰/항공 재고망을 새로 구축하는 것보다 기존 여행 도구가 잘 못 줄이는 왕복 질문과 후보 비교 부담을 실험해야 한다.
- 투표의 다수결은 알레르기나 개인 예산상한을 무시해도 된다는 뜻이 아니다. 필수조건은 후보 탈락/미확인으로 표시하고, 선호만 비교·타협하는 구조가 필요하다는 설계 판단이다.
- 그룹 예산은 사람마다 민감할 수 있으므로 개별 원금액보다 공통 허용범위만 공유하는 방식도 검토할 가치가 있다. 비공개가 무조건 최선이라는 사용자 근거는 아직 없다.

### Gaps

무료 소비자 앱의 존재는 우리가 동일 기능을 무료로 운영할 수 있다는 근거가 아니다. 내부 인력, 데이터 계약, API 비용, 예약 수수료 모델은 이 조사에서 확인하지 않았다. 각 제품이 내세운 규모·최저가·시간절약 수치는 자체 주장으로 남기고 사업성 판단의 관찰 자료로 쓰지 않는다.

## 3. 1인 MVP 설계와 전체 플랫폼 진행에 주는 시사점은 무엇인가?

### Takeaway

경쟁에서 배울 핵심은 '기능 수를 더하기'보다 **입력한 조건이 다음 화면과 결정까지 실제로 보존되는가**다. 초기 비교 실험은 한 지역·2~3명·한 끼와 반나절에 좁혀도 여행 조율의 핵심을 시험할 수 있다는 구현 가설이다.

### Cited Findings

- Foodcrew는 각자의 제약을 식단·수량·조리분담까지 전달하는 구체 흐름을 문서화했다. 입력을 받는 것보다 결과의 어느 부분에서 쓰였는지 연결해야 한다는 참고 사례다. [사용안내](https://foodcrew.net/help)
- Stippl은 생성 후 편집/공유할 수 있는 일정 산출물을 강조한다. Pilot도 생성된 일정을 수정·공유하도록 설명한다. 완성도 보장이 없는 초안이라도 일행이 고칠 수 있는 결과물은 비교할 수 있다. [Stippl](https://www.stippl.io/ai-travel-planner), [Pilot](https://www.pilotplans.com/ai-trip-planner)
- HappyCow의 Options·리뷰·Trip목록은 혼합식이 식당 찾기의 이미 존재하는 대체재다. 기존 단체채팅 및 지도와 함께 쓰는 방식과 비교해야 한다. [HappyCow FAQ](https://www.happycow.net/members/faq)
- Chefi는 AI가 실수하고 재료/조리법이 바뀔 수 있으며 관련 식이 제한은 식당 직접 확인을 요구한다. 메뉴 분석을 안전 보장으로 바꾸는 설계는 이 공급사의 실제 범위도 넘어선다. [Google Play](https://play.google.com/store/apps/details?hl=en_US&id=biz.chefi.chefi)

### Inferences

**가벼운 구현 설계 가설**

1. 한 여행방에 각자의 식이 제한, 먹고 싶은 음식, 보행 허용, 예산상한, 꼭 가고 싶은 장소를 별도로 저장한다. 누가 입력했는지와 필수/선호의 차이를 유지한다.
2. 직접 확인한 소수 장소·메뉴 데이터로 후보를 만든다. 필수조건 판정은 '맞음/안 맞음/추가확인'처럼 명시하고, 정보가 없으면 조건충족으로 계산하지 않는다.
3. 반나절 후보 일정 1개와 대안 1개를 낸다. 사람별로 반영한 바람과 누락한 바람을 보여 주고, 어느 조건을 바꾸면 해결되는지 좁힌 선택지를 제시한다.
4. 지도 길찾기·공식 식당/예약 페이지로 연결하되, 장소·일시·인원·필요조건을 요약해서 함께 제공한다. 링크를 열었다고 예약 완료 상태로 바꾸지 않는다.
5. 조건변경·누락·미동의 상태를 유지한다. 그룹 평균점수가 높은 일정도 한 명의 필수조건을 위반하면 합의완료로 표시하지 않는다.
6. 첫 비교는 같은 2~3명/조건으로 **현재 MVP 대 HappyCow+지도+채팅**, 그리고 가능한 범위에서 대표 AI 플래너의 결과를 비교한다. 입력완료→선택완료 시간, 추가 메시지 수, 외부 검색 수, 조건위반/미확인 발견, 실제 함께 식사 가능 여부를 관찰한다. 도구 조합의 기존 데이터를 우리 앱에 무단 복제/스크래핑하는 제안이 아니다.

**전체 플랫폼으로 갈 때의 의존관계**

- 현재 검증된 메뉴·장소 → 일행 조건 조율 → 제한된 동선 → 여러 날/지역 → 외부 숙소·항공 검색의 정확한 조건전달 → 계약된 데이터/예약 공급자 연결 순서를 고려할 수 있다.
- 항공/숙소는 날짜·출발지·인원·취소조건·세금·수하물에 따라 바뀐다. 단순 링크, 조건을 채운 검색, 실시간 비교, 결제/예약 확정/변경을 제품에서 별개 상태로 관리해야 한다는 설계 판단이다.
- 모든 자료를 직접 소유할 필요는 없다. 그러나 링크를 제공하는 단계에서 '최저가 확보' 또는 '예약 완료'라고 표시해서도 안 된다.
- '모든 사람의 모든 바람 충족'은 서로 모순될 수 있다. 시스템이 없는 해를 만들어 내기보다 불가능한 조건 조합을 표시하고 사용자에게 한 가지 변경을 선택하도록 하는 것이 현실적이라는 판단이다.
- 본 메모는 비용/API 계약/기술구현을 별도로 조사한 주연구자 메모와 합쳐야 한다. 여기서는 사업모델 확정이나 모든 단계의 비용 0원을 입증하지 않는다.

### Gaps

이 설계의 사용성·수요·개발시간은 아직 검증되지 않았다. 개인별 독립입력이 실제로 한 사람의 부담을 덜어 주는지, 친구가 입력을 끝내는지, 반나절 범위가 충분한지, 알레르기 대신 어떤 식이조건을 먼저 다룰지는 사용자 시험과 전략 검토가 필요하다. 첫 개발범위·예산·순서는 상위 보고서의 현재 구현/기술비용 근거와 함께 판단해야 한다.

