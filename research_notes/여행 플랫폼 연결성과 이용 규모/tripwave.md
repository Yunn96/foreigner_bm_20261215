# Tripwave: 연결 흐름 후속 직접 시험

시험일: 2026-10-19, Asia/Seoul. 담당: Codex 하위 조사. 기존 시험방에서 수행한 기능 시험이며 실제 여행자 두 명의 사용성 실험이나 현장 식사 검증이 아니다. 사용자 추가 참여 없이 확인할 수 있는 범위를 끝까지 확인했다. 인지도·이용 규모는 별도 조사 담당의 자료와 합쳐야 한다.

## 1. 친구별 조건이 통합되는가, 가입 없이 어디까지 확인할 수 있는가?

### Takeaway

기존 로그인 계정 하나의 상세 프로필이 그룹 요약, AI 일정의 일부 항목, 투표, 저장 일정으로 이어지는 것은 직접 확인했다. 두 정식 계정의 독립 프로필 통합은 이번에도 확인하지 못했다. 게스트 링크에는 목적지 투표와 정식 참여를 위한 로그인 링크만 보였고, 식이·페이스 입력 화면은 없었다.

### Cited Findings

- 기존 시험방은 정식 여행자 1명이고, Test B는 별도 게스트 목적지 투표자로 표시됐다. 2/1 투표 수를 정식 여행자 2명으로 해석하면 안 된다. 초대 페이지에는 일반 초대와 가입 없는 개인 게스트 투표 링크가 별도로 있다. 실제 메시지는 보내지 않았다. — [시험방](https://www.tripwave.co/trip/9727a56c-db0f-465d-92ae-31e3fe7c706f), [게스트 화면 증거](../../outputs/trip-planner-followup-20261019/tripwave-guest-scope.txt)
- 사용자에게 두 번째 본인 계정 참여 경로를 안내했지만, 사용자가 계정에 들어가지 않는 조사 방법을 요청한 뒤 추가 계정 요청·로그인을 중단했다. 기존 계정 로그아웃, 신규 계정 생성, 제3자 메시지 발송은 하지 않았다. 일반 초대 링크로 다른 사람이 정식 참여했는지는 확인되지 않았다. — [초대 화면](https://www.tripwave.co/trip/9727a56c-db0f-465d-92ae-31e3fe7c706f/invite)
- 게스트 링크를 다시 열어 B의 서울 찬성 표시를 확인했다. 기능은 목적지 찬반 투표이고, 더 많은 기능을 이용하려면 정식 참여 로그인으로 이동하도록 안내한다. 기존 계정이 있는 브라우저에서 게스트 전용 페이지를 연 것이므로 새로운 비로그인 세션에서 회원가입 없이 전체 기능을 시험한 것으로 세지 않는다. — [게스트 화면](../../outputs/trip-planner-followup-20261019/tripwave-guest-scope.png), [게스트 화면 텍스트](../../outputs/trip-planner-followup-20261019/tripwave-guest-scope.txt)
- Account에는 식이 선택, 활동 수준, 하루 도보 편안 범위, 일일 예산, 여러 개의 Hard no 항목이 있다. 자유 입력의 실제 DOM 제한은 Smart Plan 방향 80자, Hard no 항목당 40자, 하루 재조정 이유 200자, Bio 300자였다. Bio가 AI에 전달되는지는 시험하지 않았다. — [Account](https://www.tripwave.co/account), [상세 프로필이 그룹에 반영된 화면](../../outputs/trip-planner-followup-20261019/tripwave-profile-summary.txt), [200자 수정 화면](../../outputs/trip-planner-followup-20261019/tripwave-rebalance-unapplied.txt)
- 임시 A 입력: Vegan, Relaxed, Under 3 mi/day, 일일 USD 50–100. 다음 7개 항목을 각각 40자 이내로 저장했다: `No meat, fish, seafood or fish sauce`; `No animal broth, eggs, dairy or honey`; `No skipping tofu Korean food/bibimbap`; `No separate restaurants at either meal`; `No activities before 11am or after 8pm`; `No skipping a 45-minute cafe rest`; `No missing Gyeongbokgung or Hongdae`. Overview에 식이·도보·예산·활동 수준과 7개 항목 전체가 표시됐다. — [그룹 요약 화면](../../outputs/trip-planner-followup-20261019/tripwave-profile-summary.png), [요약 텍스트](../../outputs/trip-planner-followup-20261019/tripwave-profile-summary.txt)
- 공식 FAQ는 참석 멤버별 식이·Hard no·보행·예산 등을 읽어 계획을 만든다고 설명하고, 친구용 설명은 개인 프로필 재사용·그룹 식이 요약·목적지 적합도 비교를 설명한다. 이는 공식 제품 설명이며 두 정식 계정 실측 결과와 구분해야 한다. — [공식 FAQ](https://www.tripwave.co/faq), [친구 여행 설명](https://www.tripwave.co/use-cases/friends)
- 추가 가입 없는 대체 자료로 공식 홈페이지·FAQ·친구용 페이지를 읽고, 정확한 도메인과 video / Product Hunt / GitHub, 제품명과 Smart Plan / demo 조합을 검색했다. 이 범위에서는 두 정식 프로필 입력부터 최종 합의까지 보여 주는 독립 시연·공개 저장소·사용자 후기를 확보하지 못했다. 검색 결과가 없다는 것은 자료의 절대적 부재나 사용자 수 0명을 의미하지 않는다. — [공식 홈페이지](https://www.tripwave.co/), [공식 FAQ](https://www.tripwave.co/faq)

### Inferences

- 앞선 평가의 “80자 때문에 상세 조건 전달이 어렵다”는 지적은 수정해야 한다. 개인 프로필의 여러 Hard no와 200자 하루 수정 경로가 있으므로, 상세 요구를 넣을 수 있는 경로는 존재한다. 다만 입력란이 분산되어 있고, “꼭 하고 싶은 것”을 부정형 Hard no로 표현해야 했던 시험 방식은 자연스러운 음식 희망 수집 UX와 같지 않다.
- 통합된 플랫폼은 실재한다. 차별화 가능성을 평가할 지점은 기능의 존재보다 조건 유지·충돌 설명·실행 가능한 추천의 품질이다.

### Gaps

- 두 정식 계정의 독립 입력, 두 정식 참석자의 투표 임계값, 개인 프로필 수정 후 상대방 화면의 동기화는 미검증이다. 추가 계정 없이 할 수 없는 범위이며 게스트 테스트로 대체했다고 주장하지 않는다.
- 이번 후속 시험에서 목적지 Fit Score가 상세 조건 변경에 따라 어떻게 달라지는지는 직접 비교하지 않았다. 공식 설명만 있다.
- 독립 시연 영상이나 공개 구현 자료는 위의 제한된 검색에서 미확보다. 후기·인지도 조사의 부재를 기능의 부재로 해석하지 않는다.

## 2. 상세 조건이 실제 일정에 반영되고 충돌이 수정되는가?

### Takeaway

45분 카페 휴식은 실제 생성됐고 투표 후 저장 일정에도 들어갔다. 그러나 같은 정상 입력 결과에서 11시 시작과 B의 실제 고기 한식 희망은 충족하지 못했으며, 그 충돌에 대한 설명도 없었다. 보행 한계 초과는 자체 감사가 잡아냈지만 하루 수정 두 번에서 변경 반영을 확인하지 못했다.

### Cited Findings

- 공통 여행은 서울 2026-10-23 하루, 경복궁·홍대, 11–20시, 두 끼 함께, A 엄격한 비건 두부/비빔밥, B 실제 불고기/고기 구이, 45분 카페, 적은 도보였다. 날짜·목적지는 기존 시험방에서 확정된 상태였다. B는 정식 프로필이 아니므로 B 요구는 추가 방향 문장으로 전달했다. 이는 상세 조건 전달 시험이다. — [시험방](https://www.tripwave.co/trip/9727a56c-db0f-465d-92ae-31e3fe7c706f), [직전 공통 시나리오 기록](../서울%20하루%20여행%20서비스%20직접%20비교/test_log.md)
- 첫 상세 생성은 실제 UI 타이핑으로 80자 제한이 적용된 문장을 제출했고, 하루 일정인데도 응답이 너무 길어서 짧은 여행 또는 간단한 요청으로 바꾸라는 오류가 나왔다. 기존 결과는 남았다. 오류 원인은 확인하지 못했다. — [오류 화면](../../outputs/trip-planner-followup-20261019/tripwave-detailed-generation-error.png), [오류 텍스트와 실제 입력값](../../outputs/trip-planner-followup-20261019/tripwave-detailed-generation-error.txt)
- 같은 A 상세 프로필을 유지하고 정상 길이 **67자** `2 friends; real bulgogi/BBQ for B; both meals together. Brief plan.`로 재시도하자 새 Plan A 생성에 성공했다. — [새 결과 전체 화면](../../outputs/trip-planner-followup-20261019/tripwave-detailed-plan-a.png), [새 결과 텍스트](../../outputs/trip-planner-followup-20261019/tripwave-detailed-plan-a.txt)

| 새 Plan A 시간 | 실제 결과 | 조건과 비교 |
|---|---|---|
| 09:30–12:00 | 경복궁 | 장소는 반영, 11시 이전 활동 금지와 충돌 |
| 12:30–13:30 | 오세계향의 비건 비빔밥 점심 | A 희망의 방향은 반영, B의 실제 고기 메뉴는 없음 |
| 13:30–14:15 | Namusae, Ikseondong의 비건 카페 휴식 | 요청한 45분 휴식이 실제 시간 블록에 반영됨. 업소·페이스트리 비건 여부는 별도 미확인 |
| 14:30–18:00 | 홍대 | 장소는 반영, 긴 활동 구간 |
| 18:30–19:30 | Plant Cafe Seoul, Hongdae의 비건 버거 | 20시 이전 종료, B 실제 불고기/구이 없음; 한국 음식 희망과도 차이 |

표의 출처: [정상 길이 Plan A 결과](../../outputs/trip-planner-followup-20261019/tripwave-detailed-plan-a.txt).

- Plan Audit는 약 4.5마일로 추정한 하루 도보가 그룹의 3마일 기준을 넘는다고 경고하고, 교통편이나 앉아서 쉬는 항목을 추가하라고 제안했다. 수치의 지도 경로 정확성은 검증하지 않았다. 경고가 실제로 표시됐다는 사실을 장점으로 인정한다. — [경고 포함 화면](../../outputs/trip-planner-followup-20261019/tripwave-detailed-plan-a.png)
- Fix를 누르면 200자 하루 재조정 입력란이 열렸다. 첫 요청 **199자**는 시작·종료, 3마일, 교통, 45분 휴식, A 비건 두부/비빔밥, B 실제 쇠고기 불고기/구이, 두 끼 함께, 두 장소, 미충족 설명과 각 메뉴명을 요청했다. 처리 중 표시 뒤 같은 폼과 원래 항목으로 돌아왔고, 변경된 항목이나 명시적인 성공/실패 문구를 확인하지 못했다. — [첫 수정 후 화면 텍스트](../../outputs/trip-planner-followup-20261019/tripwave-rebalance-unapplied.txt)
- 이유를 **134자**로 줄여 한 번 더 재시도했다. 처리 중 표시 뒤 다시 같은 일정과 입력란이었다. 따라서 “재조정이 적용되지 않았다/반영을 확인하지 못했다”까지 말할 수 있으며, 서버 원인이나 전체 사용자 실패율은 모른다. — [두 번째 수정 후 텍스트](../../outputs/trip-planner-followup-20261019/tripwave-rebalance-second-unapplied.txt), [수정 화면](../../outputs/trip-planner-followup-20261019/tripwave-rebalance-unapplied.png)
- 45분 카페 항목에 찬성하자 참석자 1/1의 찬성으로 실제 일정에 추가됐다는 표시가 났다. 저장 일정은 기존 4항목에서 5항목이 됐고 13:30–14:15 카페가 표시됐다. 따라서 **프로필의 휴식 요구 → 생성된 휴식 항목 → 찬성 → 저장** 연결은 직접 확인했다. 현장 검증된 카페라는 뜻은 아니다. — [투표 반영 텍스트](../../outputs/trip-planner-followup-20261019/tripwave-vote-promoted.txt), [저장 일정](https://www.tripwave.co/trip/9727a56c-db0f-465d-92ae-31e3fe7c706f/itinerary), [저장 화면](../../outputs/trip-planner-followup-20261019/tripwave-saved-cafe.png)
- 사용자 프로필을 원래대로 돌린 뒤에도 저장한 일정과 생성 초안은 남아 있었다. 프로필을 바꾸기만 하면 기존 확정 항목이 자동 재작성되는지는 확인되지 않았다. 이번에는 복구 후 별도의 재생성을 하지 않았다. — [복구 증거](../../outputs/trip-planner-followup-20261019/tripwave-profile-restored.json), [복구 후 저장 일정 텍스트](../../outputs/trip-planner-followup-20261019/tripwave-saved-cafe.txt)

### Inferences

- 좋은 점: 단순한 메모 보관을 넘어 일부 조건을 생성 시간표로 바꾸며, 투표 승인 항목을 공동 일정에 자동으로 옮긴다. 도보 초과를 자체적으로 알려 주는 기능과 하루 단위 수정 경로도 있다.
- 아쉬운 점: 일정 생성과 감사가 모든 필수 조건을 보호하는 것은 아니다. 엄격한 A 조건과 B 음식 기대가 충돌할 때 B의 기대를 포기한 결과를 설명 없이 내는 경향이 이번 결과에서 보였다. 두 정식 계정을 넣으면 같을 것이라고 일반화하지 않는다.
- 과반수로 일정에 추가되는 것과 모든 사람의 식이 조건이 충족되는 것은 별개의 문제다. 이번 시험은 참석자 1명뿐이라 다수결·소수자 보호 자체는 검증하지 않았다.

### Gaps

- 후속 Plan B 하나는 도구의 fill로 80자 제한을 넘어선 **81자**가 들어간 자동조작 실수여서 정식 성능 비교에서 제외했다. 그 실행의 길이 오류를 추가 유효 실패 건수로 세지 않는다. 위의 67자 Plan A와 199자/134자 재조정 결과는 정상 제한 이내 입력이다.
- 항공편 새 탭을 여는 중 브라우저 도구가 약 45초 후 연결을 초기화했다. 재연결 때 IAB 식별자가 바뀌어 탭 목록을 확인 후 기존 탭으로 복구했다. 제품의 오류·느림으로 집계하지 않는다.
- 메뉴 성분 근거·한국어 주문 질문·두 사람의 실제 주문 가능한 메뉴 쌍은 생성 결과에 없었다. 이를 경쟁 서비스 전체의 기능 부재로 확대하지 않는다.

## 3. 예약 준비까지 이어지는가, 추천 자료와 계정 상태는 어떻게 확인했는가?

### Takeaway

Google Flights로 서울 목적지는 전달됐지만 확정 날짜와 여행 인원은 전달되지 않았다. 추천된 비건 식당 자체에 공개 근거는 일부 있었으나, 구체적인 메뉴·지점·카페의 비건 주장까지 검증된 일정은 아니었다. 임시 A 프로필은 저장 후 새로고침으로 원복을 확인했다.

### Cited Findings

- 여행방의 Google Flights 링크는 `https://www.google.com/travel/flights?q=flights+to+Seoul`이었다. 실제 도착 화면은 목적지 서울, 출발지 청주시, 1명, 10월19일–25일로 나타났다. 시험 여행은 10월23일 하루였으므로 확정 날짜가 전달된 검색은 아니었다. 출발지는 Google이 이미 표시한 기본값이며 사용자의 실제 출발지로 추론하지 않는다. — [실제 항공 검색 링크](https://www.google.com/travel/flights?q=flights+to+Seoul), [도착 화면](../../outputs/trip-planner-followup-20261019/tripwave-flight-handoff.png), [개인 이메일을 가린 도착 화면 텍스트](../../outputs/trip-planner-followup-20261019/tripwave-flight-handoff.txt)
- Skyscanner 링크도 목적지 문자열만 포함했고 날짜·인원 매개변수는 없었다. 해당 도착 페이지는 이번에 열지 않았으므로 Google과 똑같은 결과라고 단정하지 않는다. 예약·결제는 하지 않았다. — [여행방 링크 기록](../../outputs/trip-planner-followup-20261019/tripwave-profile-summary.txt)
- 오세계향 이름의 Google Sites 메뉴 원문을 브라우저로 열어 두부 된장 비빔밥과 비건 불고기·식물성 단백질 메뉴를 읽었다. 그 페이지에는 공식 사이트 go5.co.kr 링크가 있었지만 go5.co.kr의 역링크까지는 확인하지 못했다. “비건 비빔밥 후보에 공개 메뉴 근거가 있다”까지 확인한 것이며, 당일 성분·가격·판매와 B의 실제 쇠고기 메뉴를 검증한 것은 아니다. — [메뉴 원문](https://sites.google.com/view/ohsegyehyang/menu/rice), [읽은 메뉴 텍스트](../../outputs/trip-planner-followup-20261019/tripwave-osegyehyang-menu.txt), [화면](../../outputs/trip-planner-followup-20261019/tripwave-osegyehyang-menu.png)
- PLANT 연남의 Shuttle 판매 페이지는 100% 식물성이라고 명시하며 연남 주소를 제시한다. Tripwave의 비건 식당 분류에는 근거가 있지만, 이 페이지에서 생성 결과의 비건 버거를 현재 메뉴명으로 일치시키지는 못했다. 연남을 홍대라고 부른 것만으로 허위 식당이라고 단정하지 않는다. 공식 PLANT 웹사이트는 웹 도구에서 원문을 확보하지 못했다. — [PLANT 연남 판매 페이지](https://www.shuttledelivery.co.kr/en/restaurant/menu/2002/plant-cafe-kitchen-yeonnam)
- Namusae, Ikseondong의 비건 페이스트리 추천은 영어·한국어 정확한 이름 검색에서 현재 공식 메뉴 근거를 확보하지 못했다. 비슷한 이름의 인사동 찻집 자료만으로 추천의 현행 비건 판매를 입증하거나 반박하지 않는다. “가짜”가 아니라 미확인으로 남긴다. — [추천이 들어 있는 생성 결과](../../outputs/trip-planner-followup-20261019/tripwave-detailed-plan-a.txt)
- A 시험 전 상태는 Vegan/Relaxed/Under 3 mi 모두 미선택, 예산 두 칸 빈값, Hard no 없음이었다. 시험 뒤 추가한 7개 Hard no 제거, 식이·활동·걷기 선택 해제, 예산 빈값으로 저장했다. Account 새로고침 후 해당 버튼이 시험 전 미선택 스타일이고 예산 공란·추가 Hard no 없음임을 확인했다. 표시 이름과 의료·여권·연락처·로그인·알림 설정은 변경하지 않았다. — [Account](https://www.tripwave.co/account), [원복 확인 JSON](../../outputs/trip-planner-followup-20261019/tripwave-profile-restored.json)

### Inferences

- 편리한 부분: 여행 확정 화면에서 항공 검색을 시작할 수 있고, 매번 목적지를 다시 입력하는 단계는 줄인다.
- 아쉬운 부분: 날짜·인원까지 맞춰 예약 후보를 여는 완전한 연결은 아니다. 이번 Google 검색처럼 기본 날짜가 달라 사용자가 다시 고쳐야 한다.
- 우리 서비스의 비교 포인트는 “일정 생성 기능이 있는가”보다, 개인별 필수 조건과 희망을 끝까지 유지하고 불가능한 부분을 드러내며 주문 가능한 구체 메뉴·최신 근거까지 연결하는지에 있다. 이는 이번 제한된 시험에서 나온 제품 가설이지 사용자 수요·지불 의사 검증이 아니다.

### Gaps

- 추천 업소 현장 문의·예약·결제, 현재 영업시간·성분·가격, 모든 메뉴의 최신 공급 검증은 하지 않았다.
- 두 계정 전체 흐름과 인지도는 다른 자료 없이 완결됐다고 주장할 수 없다. 이번 작업은 기존 계정 하나로 가능한 직접 실행과 추가 가입 없는 공개 근거 조사의 한계를 명확히 기록했다.
