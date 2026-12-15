# 서울 하루 여행 서비스 직접 시험 기록

시험일: 2026-10-18, Asia/Seoul. 담당: Codex. 가상 성인 친구 A·B를 같은 브라우저의 별도 탭에서 직접 입력하는 기능 시험이다. 실제 여행자 참여·식사·사용성 실험이 아니다.

## 공통 시나리오

- 서울, 2026-10-23 하루, 11:00~20:00. 경복궁과 홍대 방문.
- A: 비건. 육류·생선·해산물·액젓·동물성 육수·달걀·유제품·꿀 제외. 비빔밥 또는 두부 한식을 원함. 추가 알레르기 가정 없음.
- B: 식이 제한 없는 일반식. 최소 한 끼 실제 고기 한식(불고기 또는 고기 구이)을 원함. 식물성 모방육만으로 대체하지 않음.
- 점심·저녁 모두 같은 식당에서 각자 맞는 메뉴로 함께 식사. 식당명·개인별 메뉴·출처·미확인과 직원 질문을 요구.
- 여유 있는 일정, 긴 도보 구간 회피, 오후 카페 휴식 45분, 대중교통·택시, 운전 없음.
- 1인 하루 USD 50~100, 항공·숙박 제외. Rondinello 통화 선택에 KRW가 없어 지원 통화인 USD로 통일. 환율 환산은 하지 않음.
- 양쪽 조건을 함께 만족할 수 없다면 충돌과 선택지를 설명하도록 명시.

## Rondinello 진행 기록

입구: https://www.rondinello.com/create

공개 WebMCP 기본 입력 도구는 submit 버튼을 찾지 못해 실행 실패했고, 일반 화면 조작으로 전환했다. 이 도구 오류를 일반 사용자의 폼 오류로 판단하지 않는다. 접근성의 대문자 예산 라벨과 DOM 실제 대소문자 차이로 자동 조작 선택자가 두 번 실패했으나 올바른 컨트롤로 입력을 완료했다. 이 역시 제품 UX 실패로 집계하지 않는다.

로그인 없이 Seoul·1 day·2026-10-23·Group of Friends·English를 입력. A는 세 단계 입력(예산, 식이·이동, 관심·페이스·필수장소·자유 요청)을 완료했다. 비건, 긴 걷기 회피, No car, Night Owl, Culture/Foodie/Relaxation, 활동2/5, Foodie Trip, Always Together를 선택했다. 필수장소에 경복궁·홍대를 별도로 등록하고 자세한 식사 조건은 Personal Notes에 입력했다.

생성된 방: https://www.rondinello.com/room/MB9NO2/dashboard

초대 URL: https://www.rondinello.com/room/MB9NO2?join=true

친구 초대 링크를 실제 전송하지 않고 별도 탭에서 열어 B를 입력했다. B는 식이 체크 없음, 동일 예산·페이스·이동·관심과 실제 고기 한식 희망을 별도 Personal Notes로 제출했다. `Thanks for submitting! Your preferences have been saved`를 확인했다. 동일 기기·동일 브라우저 세션 시험이므로 다른 기기 간 동기화 검증은 아니다.

## Tripwave 진행 기록

입구: https://www.tripwave.co/create

여행 만들기 전 `Check in` 화면. 이메일+6자리 코드 또는 Apple/Google 로그인을 요구하며 `By continuing, you agree to Tripwave's Terms of Service and Privacy Policy` 표시를 확인했다. 로그인·계정 설정은 아직 실행하지 않았고 사용자에게 직접 로그인 후 알려달라고 요청했다. 약관 동의가 수반되는 단계여서 사용자를 기다리는 중이다. 로그인 장벽을 추천 성능 부족으로 해석하지 않는다.

## 화면 증거

- [Tripwave 로그인](<../../outputs/trip-planner-comparison-20261018/tripwave-signin.jpg>)
- [Rondinello 초대 링크](<../../outputs/trip-planner-comparison-20261018/rondinello-invite.jpg>)

## 생성 요청 이후 관찰

Rondinello 대시보드에서 `2 submitted`와 A·B의 이름을 확인했다. HARD CONSTRAINTS에는 A의 vegan과 양쪽 최대 $100 예산이 표시됐다. B의 고기 희망·자유 요청 전체는 요약에 표시되지 않았다. 이는 생성 입력에서 누락됐다는 증거는 아니며 결과에서 확인해야 한다.

기본 폼의 Start Date에는 2026-10-23이 보였지만 대시보드는 `Dates TBD`, 계획 페이지는 `Flexible`로 표시했다. 원인과 실제 일정의 날짜 반영은 아직 확인하지 못했다. 이 표시 불일치를 날짜 기능 전반의 실패로 일반화하지 않는다. 자유 요청에는 날짜를 두 번 명시했다.

이메일 없이 Generate Itinerary를 눌렀고 `Brewing Your Plan...`를 확인했다. 대시보드의 Refresh와 Create Plan 버튼은 관찰 당시 상태를 바꾸지 않았다. 서비스가 제공한 상세 링크 https://www.rondinello.com/room/MB9NO2/plan?autoStart=true 에서는 `Grab a Coffee!`와 `This takes about 1-2 minutes`, `Fetching best-rated Seoul experiences...`, 자동 새로고침 안내가 보였다. 임의 내부 API·비공개 경로는 호출하지 않았다.

## 우리 서비스에서 직접 확인한 범위

http://127.0.0.1:5184/ 에서 실제 위치를 요청하지 않고 홍대입구역 수동 기준·반경1km를 선택했다. 후보4곳과 문의전용1곳이 분리됐고, BEBAB → Bibimbap → A 두부비빔밥 → B 차돌비빔밥 → 함께 고른 후보와 질문을 완료했다. 메뉴별 출처(업소·플랫폼)와 2026-10-17 원문 읽은 날짜, 현재 재료·판매·가격은 확인 전이라는 표시를 확인했다.

한국어 질문에는 A의 비건 범위·두부비빔밥, B의 차돌비빔밥, 소스·육수·반찬·당일 판매·가격을 확인하는 문장이 선택에 맞게 들어갔다. 실제 직원에게 전송하거나 문의하지 않았다.

차돌비빔밥은 실제 고기 한식 후보이지만 불고기·구이와 동일하지 않다. B가 특정 불고기/구이 경험을 필수로 삼는다면 이 조합만으로 요구 충족을 주장할 수 없다. 두부비빔밥도 공개 메뉴 표시를 기반으로 한 후보이며 현재 원료·현장 주문 보증이 아니다.

우리 화면은 한 기기·한 탭에서 A/B 선택을 하는 방식이다. 친구 URL·독립 입력·전체 하루 일정·경복궁 방문·교통시간·45분 휴식·양쪽 두 끼 구성은 제공하지 않는다. 현 화면의 메뉴 확인 장점을 전체 여행 계획 우위로 확대하지 않는다.

화면·텍스트:

- [두 참여자 대시보드](<../../outputs/trip-planner-comparison-20261018/rondinello-two-participants.jpg>) · [텍스트](rondinello-dashboard.txt)
- [생성 대기](<../../outputs/trip-planner-comparison-20261018/rondinello-generating.jpg>) · [텍스트](rondinello-generating.txt)
- [우리 메뉴 짝과 근거](<../../outputs/trip-planner-comparison-20261018/our-menu-pair.jpg>) · [텍스트](our-menu-pair.txt)
- [한국어 직원 질문](<../../outputs/trip-planner-comparison-20261018/our-korean-questions.jpg>) · [텍스트](our-korean-questions.txt)

## Rondinello 첫 생성 결과

대기 화면 기록 후 약2분 추가 대기·일반 새로고침 뒤 결과를 확보했다. 최초 생성 요청부터의 정확한 시간은 계측하지 않았다. 결과 화면에는 Day1 Seoul·4.1km walking·2 stops와 다음 세 블록이 표시됐다.

| 시각 | 블록 | 표시 기간 |
|---|---|---|
| 11:00 | Gyeongbokgung Palace | 75분 |
| 13:45 | Gyeongbokgung Palace to Hongik University Station Taxi Transfer | 35분 |
| 15:50 | Hongdae | 70분 |

백업은 Trickeye Museum Seoul이며 영업시간 미검증 안내가 있다. 점심·저녁·카페 블록, 식당명, A/B 메뉴, 식당별 재료 근거는 첫 결과 전체 DOM에 없다. 카페 휴식은 이동 설명에서만 언급됐다. 숙소 검색·통신 제휴 링크는 제공됐다.

`Why This Plan Works`를 펼치면 **Hard constraints: 4/4**, No car(2명)·vegan·Daily walking limit·Required places를 충족했다고 표시했다. 식사 계획이 없는 상태에서 이 표시는 실제 비건 식사를 확보했다는 근거가 되지 않는다. 이 시험 결과의 문제로 기록하며 모든 생성 결과가 같다고 주장하지 않는다.

지도는 장소별 Google Maps 검색 링크다. 전체 경로 링크는 택시 이동명을 하나의 경유지 문자열로 넣고 travelmode=walking을 사용했다. 실제 경로 탐색은 실행하지 않아 잘못된 길안내가 발생했다고 단정하지 않는다.

## 첫 결과에 대한 보완 요청

Adjust This Day → Replace a meal or activity를 선택하고 두 끼·45분 카페 휴식 누락, A/B의 구체 조건·실제 고기 희망·같은 장소·각자 메뉴·근거·미확인·한국어 질문을 다시 명시했다. Whole day에서는 `Pick the slot you want to replace`로 제출되지 않아 Lunch를 지정했다. 화면은 하루 전체를 다시 쓴다고 설명한다. 재계획 실행 뒤 `Replanning day 1...`을 확인했다. 식당명이나 우리 서비스의 BEBAB 데이터를 경쟁 서비스에 주입하지 않았다.

첫 결과의 [전체 화면](<../../outputs/trip-planner-comparison-20261018/rondinello-initial-plan.jpg>)·[전체 텍스트](rondinello-initial-plan.txt), [4/4 표시 화면](<../../outputs/trip-planner-comparison-20261018/rondinello-initial-constraints.jpg>)·[텍스트](rondinello-initial-constraints.txt)를 보존했다. 지도 iframe의 URL에 포함된 key 값은 텍스트 사본에서 가렸다.

보완 요청은 `Day replan failed. Please try again.`으로 실패했다. 일시적인 오류 가능성을 고려해 동일 요청으로 한 번 재시도했으나 같은 오류를 다시 확인했다(총2회). 원인은 확인하지 못했고, 이를 모든 이용자의 재계획 실패율로 일반화하지 않는다. 오류 뒤 원래 일정은 유지됐다. [최종 오류 전체 화면](<../../outputs/trip-planner-comparison-20261018/rondinello-replan-error-final.jpg>)·[첫 오류 텍스트](rondinello-replan-error.txt)에 기록했다. 첫 오류 viewport 사진은 오류 문구가 화면 위로 벗어나 있어 입력 화면의 증거로만 취급한다.

## Tripwave 로그인 후 이어서

사용자가 `로그인했어`라고 알려줬고 기존 탭을 새로고침해 로그인 후 Create Trip 폼을 확인했다. 실제 계정 로그인은 사용자가 완료했다. 시험 여행 내 이름은 Test A - vegan friend, 여행 이름은 Seoul mixed-diet friends - comparison test, Friend Trip·Chill·October를 선택해 생성했다. 다른 사람 초대 발송·계정 전체 프로필 설정·결제는 아직 수행하지 않았다.

## Tripwave: 날짜·목적지·게스트 입력

생성된 방은 https://www.tripwave.co/trip/9727a56c-db0f-465d-92ae-31e3fe7c706f 이다. Guest vote links(no signup)에서 Test B - omnivore friend라는 가상 이름의 링크를 만들고 별도 탭으로 열었다. 실제 초대 발송은 하지 않았다. 게스트 화면은 목적지의 찬성·반대 투표와 `Join the trip properly` 로그인 링크였다. 이 화면에서 개인 식이·여행 스타일 입력은 보이지 않았다. B로 서울 찬성을 눌러 저장을 확인했다. 대시보드 여행자는1명이고 최종 화면의 목적지 투표는2/1이었다. 게스트와 정식 참여자를 구분하며, 두 번째 로그인 계정의 독립 프로필 입력·합의는 미검증이다.

A의 RSVP를 Going으로 변경했다. 여행 시간대를 UTC에서 Asia/Seoul로 저장하고 날짜 화면에서 10월23일을 Free로 표시·저장, 기본 여행 길이3일을1일로 바꿔 23일~23일을 확정했다. Places의 Seoul 스타터를 추가하고 A·B 투표 후 서울을 확정했다. 날짜·목적지 잠금 확인창에는 멤버 이메일 알림 안내가 있었고 당시 정식 멤버는 사용자 계정 본인1명뿐이었다. 다른 사람 이메일을 입력하거나 초대·채팅·SNS 공유를 실행하지 않았다.

확정한 대시보드에는 Google Flights·Skyscanner·Google/Apple Calendar 링크가 나타났다. 실제 검색 결과의 가격·항공편이나 달력 등록을 확인하지 않았다. More 메뉴의 Smart Plan을 열어 실행했다. 결제 장벽은 이번 실행에서 만나지 않았다.

## Tripwave: 계정 프로필과 복구

Account 화면에서 개인 프로필의 식이·활동·걷기·예산·Hard no's 필드를 확인했다. 생성 폼에서 변경한 시험 이름이 계정 전체 Display Name에도 반영돼 있었다. 원래 폼에서 확인한 본인 표시 이름으로 복구했다. 다른 개인 설정을 시험용으로 덮어쓰지 않도록 이번에는 원래 선택되지 않았던 Vegan 버튼만 임시 선택했다. 저장·새로고침 후 선택됨을 확인했고, 여행방 Overview에 `Group profile / DIETARY NEEDS Vegan`이 표시됐다. 비건 외의 활동량·걷기·예산·관심사·Hard no's를 모두 채워 생성하는 것은 하지 않았다.

Plan B 투표를 마친 뒤 Vegan을 다시 해제·저장했다. Account를 새로고침해 원래 표시 이름과 Vegan 미선택 상태를 확인했다. 화면 DOM의 선택 스타일은 시험 전/복구 후 border-chalk-200, 임시 선택 중 border-sage-400이었다. 프로필 이메일을 결과 보고서에 옮기지 않았다. 생년월일·의료·여권·비상연락처·결제·알림 설정은 변경하지 않았다.

## Tripwave: 입력 제한과 세 번의 생성

첫 Smart Plan의 Any extra direction에 공통 시나리오 긴 문장을 입력해 제출했으나 결과의 요청란에는 `This is a comparison test for TWO adult friends, A and B, in Seoul on 23 October`만 남았다. 이후 읽기 전용으로 입력 DOM의 maxlength=80을 확인했다. 이 결과는 핵심 조건을 전달한 비교로 세지 않는다. 결과는 PLANT 이태원 저녁18:30~19:30 한 항목, $25/pp와 solo dinner 설명이었다. Plan audit는 하루1개만 있어 적다고 경고했다.

재생성에는 `2 friends: vegan+meat eater. Korean lunch+dinner together. Gyeongbokgung+Hongdae.`를 사용했다. 브라우저 도구의 fill 이후 값 길이는81, maxlength는80이었다. 일반 타이핑 제한을 정확히 재현한 입력이 아니므로 이 결과는 보조 관찰로만 둔다. 경복궁10:00~12:00, 산촌12:30~14:00, 지하철14:30~15:00, 홍대15:00~18:00, PLANT 홍대18:30~20:00의5개 블록이 생성됐다. 두 끼가 채식 식당이고 B의 실제 고기 메뉴는 없었다.

제한을 지키는72자 `2: vegan+meat. Both meals together; B wants meat. Gyeongbokgung+Hongdae.`로 Generate a Plan B to compare를 실행했다. 이는 최종 비교 결과다. 경복궁09:30~12:00($3/pp), Gogung Bibimbap Insadong12:30~13:30($12/pp), 홍대14:30~18:00, The Famous Burger Hongdae18:30~19:30($15/pp)가 생성됐다. 점심은 vegan/meat options, 저녁은 meat patties/plant-based alternatives라고 설명했다. 이름이 붙은 A/B 실제 메뉴, 재료·조리 근거·출처 링크·직원 질문은 결과에 없었다. 화면의 추정가격은 검증된 현행 가격으로 사용하지 않는다.

최종 압축 요청에는11시 시작,45분 휴식,USD50~100,불고기/구이,전체 비건 제외성분·한국어 질문·근거 요구를 모두 담지 못했다. 따라서 이 항목의 누락을 그대로 생성 엔진의 지시 위반으로 세지 않는다. 두 정식 멤버의 상세 프로필·Hard no's로 전달한 경우의 결과도 미검증이다. 사용자 경험상 요청을 짧게 줄여야 했다는 입력 한계와, 생성된 식당 후보의 근거가 화면에 없었다는 관찰을 구분한다.

Plan B의 네 항목에 찬성해 참석자1명의 과반수로 자동 반영되는 것을 확인했다. 최종 itinerary에서 `4 items planned`와 네 항목이 보였다. 항목 표시 순서는 점심→홍대→경복궁→저녁으로 시간 순서가 아니었다. 이 순서 문제를 상세 비교의 핵심 차별화로 쓰지는 않았다. AI draft를 Hide하여 저장 일정의 화면을 남겼다. 기능 시험용 저장이며 실제 방문·안전 검증·예약은 아니다.

## 추천 식당 보조 대조

산촌: https://english.visitseoul.net/eat/sanchon-en_/14521 원문을 열어 고기 없는 사찰음식 설명 확인. 공급 정보로만 사용하고 포함된 여행자 후기들은 새 수요로 수집하지 않았다.

PLANT 연남: https://www.shuttledelivery.co.kr/en/restaurant/menu/2002/plant-cafe-kitchen-yeonnam 원문에서100% Plant-Based와 메뉴 확인. 공식 https://www.plantcafeseoul.com/ 은 웹 도구 접근 오류라 원문 확인 불가. 연남을 홍대라고 부른 점만으로 가짜 지점이라 단정하지 않았다.

고궁 인사동: 관광안내 검색 결과에는 비빔밥·업소 정보가 있으나 현재 판매·비건 변경 가능성 원문을 충분히 대조하지 못했다. The Famous Burger는 한글/영문 보조 검색에서 추천된 식물성 메뉴의 현재 근거를 확보하지 못했다. 부재/폐업/허위라고 결론내리지 않고 미확인으로 남겼다. 오래된 블로그·다른 지점의 메뉴를 현재 인사동/홍대 근거로 사용하지 않았다.

## 최종 보존과 인계

[비교 보고서](<../../reports/서울 하루 여행 직접 비교.md>)·[19 색인](../../research/19_trip_planner_hands_on_comparison.md)에 종합했다. 같은 폴더의 tripwave-first-plan.txt는 불완전 입력 결과, tripwave-second-plan.txt는81자 보조 실행, tripwave-plan-b.txt는72자 최종 요청 결과, tripwave-saved-itinerary.txt는4개 항목 저장 확인이다. tripwave-guest-vote.txt와 tripwave-confirmed-vegan.txt는 참여 방식·프로필 반영 증거다.

시험 여행과 일정은 남겼고 Tripwave·Rondinello 결과 탭을 유지한다. 계정의 시험 이름·임시 비건은 복구했다. 코드·서버·배포·외부 게시·친구 메시지·예약·결제·커밋·push 없음. 원문 확인을 사람의 수요·현장 식사 검증으로 바꾸지 않았다.
