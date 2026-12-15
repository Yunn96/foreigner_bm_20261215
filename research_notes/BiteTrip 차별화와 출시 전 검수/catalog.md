# BiteTrip 출시 전 음식·조리법 검수

2026-12-04 KST · P1은 첫 공개 전, P2는 첫 사용자 검증 후 개선할 항목이다. 한국 여행자의 음식 선택, 친구에게 전달, 다음 끼니에 다시 열기를 기준으로 순서를 정했다.

## 1. 자주 쓰는 식이조건을 함께 고르면 한 끼가 남는가?

### 결론

빠른 필터 7개를 하나씩 누르면 83개국 모두 후보가 있다. 두 개를 함께 누르면 1,743개 국가·조합 중 210개(12.0%)가 빈다. **비건과 마늘·양파·파류 제외**는 83개국 중 50개국에서 확정 후보가 0개다. [app.js L40](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/app.js:40) · [engine.js L339](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/engine.js:339) · [recipe-suitability.js L97](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/recipe-suitability.js:97)

### 확인한 사실과 재현

- **재현 기준.** 원본 앱의 순서대로 실데이터를 결합했다. 각 나라에서 ‘현지인의 한 끼’, 엄격 모드, 카테고리 전체, 검색·제외 재료·직전 추첨 없음으로 시작했다. 화면의 7개 버튼에서 선택 가능한 비어 있지 않은 부분집합 127개를 모두 `getPool`로 계산했다. 총 10,541개 국가·조합 중 2,909개(27.6%)에서 확정 후보가 없었다. 한국은 127개 중 0개였다. 비건과 채식처럼 뜻이 겹치는 조합도 포함한 수치다. [app.js L136](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/app.js:136) · [app.js L945](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/app.js:945) · [engine.js L347](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/engine.js:347)
- **국가별 직접 계산.** ‘전체 수록’과 ‘현지인의 한 끼’는 목적지 기준 음식 수다. 같은 메뉴가 여러 나라에 포함될 수 있다. 아래 마지막 두 열은 비건·파류 제외를 동시에 선택했을 때의 결과다. 미확인 후보는 엄격 추첨에서 빠지며 사용자가 탐색 모드로 바꿔야 나온다. [catalog.js L149](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/catalog.js:149) · [engine.js L353](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/engine.js:353) · [app.js L338](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/app.js:338)

| 목적지 | 전체 수록 | 한 끼 | 비건 단독 확정 | 파류 제외 단독 확정 | 동시 선택 확정 | 동시 선택 미확인 |
|---|---:|---:|---:|---:|---:|---:|
| 한국 | 81 | 69 | 7 | 3 | 2 | 7 |
| 태국 | 77 | 56 | 2 | 1 | 0 | 2 |
| 베트남 | 65 | 53 | 2 | 1 | 0 | 0 |

- **P1 · 같은 ‘0개’에도 다음 행동이 다르다.** 태국은 미확인 2개를 따로 살펴볼 수 있고, 베트남은 53개가 제외·보류되어 조건 변경이 필요하다. 한국에서도 ‘비건’에 개별 재료 ‘마늘’(`QA_TERM_0576`)을 더하면 확정 0·미확인 7개다. 같은 한국의 전용 ‘파류 제외’ 버튼으로는 콩국수·김밥이 남는다. 조리법 매칭은 직접 제외 재료가 하나라도 있으면 적용하지 않는다. [recipe-suitability.js L97](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/recipe-suitability.js:97) · [engine.js L270](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/engine.js:270) · [app.js L277](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/app.js:277)
- **배포 원본과 테스트.** 배포 기록은 12월 4일 12:00 KST, 버전 `20261204-share-sfuls3`이다. 보관된 SHA-256 목록의 지문이 배포 기록과 일치했다. 목록의 HTML 4개, JS 26개, CSS 2개, 음식·판정 JSON 12개 모두 현재 원본과 바이트 단위로 일치했다. 음식별 WebP 본문·축소판 3,810쌍의 경로도 목록에 있었다. [배포 기록](/Users/jeongyun_shin/Documents/Project/foreigner_bm/.local/bitetrip/current.json) · [검산한 배포 목록](/private/tmp/bitetrip-share.SfULS3/SHA256SUMS) · [패키징 기준 L52](/Users/jeongyun_shin/Documents/Project/foreigner_bm/ops/bitetrip/package.py:52)
- 원본 앱 디렉터리에서 Node 22.15.1로 `npm test` **158/158**, 별도 `node --test __tests__/*.test.js` **21/21** 통과. `node scripts/check-recipe-suitability.mjs`도 종료값 0이었다. 83개국·3,810개 음식, 9개 단일 조건 × 2개 범위 × 83개국 = 1,494개 후보군을 확인했고, 추첨 분기를 지정해 7,123회 검증했다. 당첨된 고유 음식은 306개다. [package.json L9](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/package.json:9) · [regional-ingredient-reviews.js L4](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/regional-ingredient-reviews.js:4) · [check-recipe-suitability.mjs L20](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/scripts/check-recipe-suitability.mjs:20) · [check-recipe-suitability.mjs L45](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/scripts/check-recipe-suitability.mjs:45) · [app.test.js L16](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/__tests__/app.test.js:16)

### 출시 판단

한국에서는 후보가 남는 빠른 필터를 먼저 보여줄 근거가 있다. 0개가 된 화면에서는 ‘이번 기록에서 함께 확인한 조리법 0개’와 가능한 다음 행동을 가까이 두는 것이 우선이다. 후보 수를 늘리기 위해 미확인을 확정으로 바꿀 필요는 없다. [app.js L269](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/app.js:269) · [app.js L289](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/app.js:289)

### 검사 한계

127개 조합은 빠른 필터에 한정된다. 119개 전체 조건, 모든 개별 재료·추가 설정의 조합, 실제 선택 빈도는 측정하지 않았다. 보관 목록과 원본을 대조했으며 서버에서 현재 내려오는 모든 응답을 다시 받은 것은 아니다. 화면 테스트 21개는 소스 구조·함수 검사다. 실기기 조작과 성능은 코디네이터의 별도 검수 범위다.

## 2. 그림·현지명·지도는 어떤 메뉴와 식당을 가리키는가?

### 결론

음식 3,810개에 대표 그림이 하나씩 있다. 식이조건에 연결된 별도 조리법은 306개 음식의 395건이다. 따라서 같은 음식에서도 뽑힌 조리법, 대표 그림, 지도 검색어가 가리키는 범위가 달라질 수 있다. [food-art.js L7](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/food-art.js:7) · [recipe-suitability.js L62](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/recipe-suitability.js:62) · [app.js L206](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/app.js:206) · [recipe-suitability-48.json L1](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/public/data/recipe-suitability-48.json:1)

### 확인한 사실과 재현

- **P1 · 그림과 조리형.** 일본 → 비건 + 파류 제외 → 초밥의 확정 조리법은 ‘오이 호소마키’, 현지 검색어는 `かっぱ巻き`다. 원본 축소 그림에는 생선이 올라간 니기리가 보인다. 한국 → 비건 → ‘두부·나물 비빔밥’의 대표 그림에도 달걀 프라이가 있다. 추첨 상세에는 대표 그림 설명과 조리법 차이 안내가 있으나, 공유 카드는 같은 그림에 이 안내를 붙이지 않는다. [초밥 그림](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/public/illustrations/warm-paper-v1/thumbs/WP8_GLOBAL_001.png) · [비빔밥 그림](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/public/illustrations/warm-paper-v1/thumbs/WP_D001.png) · [night-ui.js L193](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/night-ui.js:193) · [app.js L483](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/app.js:483) · [app.js L539](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/app.js:539) · [오이 호소마키 기록의 출처](https://www.kikkoman.com/en/culture/foodforum/japanese-style/26-1.html)
- **P1 · 현지명이 있어도 선택할 수 없는 경우.** 기본 영어 지도 설정에서 일본의 위 초밥을 열면 음식의 `localNames`가 비어 있어 ‘현지명’ 선택이 비활성화된다. 조리법에는 일본어 검색어가 있다. 목적지별 현지 검색어가 따로 있는 국가·음식 연결 35개 중 23개도 같은 비활성 조건에 걸린다. 예를 들어 몽골의 보르시에는 `борщ`가 있다. [app.js L214](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/app.js:214) · [app.js L496](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/app.js:496) · [engine.js L391](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/engine.js:391) · [dining-scope-census.json L1](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/public/data/dining-scope-census.json:1) · [recipe-suitability-48.json L1](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/public/data/recipe-suitability-48.json:1)
- **P2 · 언어 일관성.** 첫 방문 기본값은 한국·한국어·영어 지도 검색이다. 한국어·영어 음식 이름 필드는 각각 3,810개 모두 채워져 있으나, 별도 현지명 필드에 값이 있는 음식은 810개(21.3%)다. 한국 한 끼는 53/69개로, 막국수·아귀찜은 한국어 제목이 있어도 별도 현지명이 없다. 한국어 결과의 콩국수 재료에는 `Soybeans`가 그대로 나온다. 조리법 395건 모두 재료명에 한글이 없고, 93건은 영문 조리 설명이 동일한 출처 참조 문장이다. 현지명 필드 집계는 실제 식당 표기 정확도를 뜻하지 않는다. [engine.js L13](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/engine.js:13) · [catalog.js L177](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/catalog.js:177) · [app.js L412](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/app.js:412) · [app.js L457](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/app.js:457) · [recipe-suitability-48.json L1](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/public/data/recipe-suitability-48.json:1)
- **P1 · 지도와 식당 근거.** 일반 메뉴는 Google Maps에 음식명과 선택한 도시를 보낸다. 국가 코드는 목적지별 이름을 고르는 데 쓰이고, 국가명·좌표가 일괄 추가되지는 않는다. 조리법 전용 지도 이름은 171/395건이다. 나머지 224건은 일반 음식 검색으로 돌아간다. 예를 들어 한국 비건 콩국수도 도시를 비우고 현지명을 고르면 `콩국수 Kong-guksu`를 검색한다. 이 검색으로 어느 식당이 그 조리법을 쓰는지 판정할 수 없다. [engine.js L391](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/engine.js:391) · [app.js L206](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/app.js:206) · [engine.js L294](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/engine.js:294) · [recipe-suitability-48.json L1](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/public/data/recipe-suitability-48.json:1)
- **인증 지점 예외.** 소스에 지점·메뉴 근거 4건이 있고 12월 4일 정오 KST에 코드의 날짜 범위 안에 있는 것은 2건이다. 싱가포르 할랄은 Tang Tea House Bedok의 Hokkien Mee 1개, 미국 일반 코셔는 E.J.’s Pizzeria의 치즈 피자 1개다. 한국 할랄은 한 끼 확정 0·미확인 탐색 0개다. 상세에서 인증 결과는 지점명·주소로 지도를 열지만, 이 자료로 다른 지점이나 현재 판매 여부를 입증할 수 없다. [religion.js L27](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/religion.js:27) · [religion.js L96](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/religion.js:96) · [app.js L210](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/app.js:210) · [app.js L418](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/app.js:418)

### 출시 판단

한국 여행자에게 먼저 보여줄 결과는 **대표 음식명 → 실제로 맞은 조리형 → 복사하거나 지도에서 찾을 현지 표기** 순서가 적절하다. 그림을 새로 만들기보다 공유 카드에도 대표 그림 설명을 붙이고, 있는 현지 검색어를 선택할 수 있게 하는 편이 하루 3시간 제약에 맞는다.

### 검사 한계

그림은 한국 비빔밥·콩국수와 일본 초밥의 원본 축소판을 직접 열었다. 나머지는 연결과 수량만 검사했다. 지도 검색 결과 순위, 식당 재료·교차접촉·당일 메뉴, 인증기관의 현재 명부, 전체 번역 품질은 별도로 확인하지 않았다. 외부 조리법 링크는 앱에 기록된 출처다.

## 3. 저장하거나 공유한 뒤에도 같은 조리법을 회수하는가?

### 결론

**직접 공유한 조리법 링크는 원래 조리법을 복원한다. 하트 저장과 최근 추첨은 음식 ID만 보관해, 조건을 바꾸면 다시 열었을 때 다른 조리법이 나올 수 있다.** [food-share.js L2](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/food-share.js:2) · [app.js L528](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/app.js:528) · [app.js L678](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/app.js:678) · [app.js L710](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/app.js:710)

### 확인한 사실과 재현

- **P1 · 한국 콩국수 왕복 확인.** 한국 + 비건에서 `WP_D005`는 오이·토마토 고명 조리법 `R48_4d6d9dd4c68d16d8`에 맞는다. 그때 만든 링크의 `food / country / recipe`로 같은 조리법을 찾았다. 저장 후 락토오보 채식으로 바꿔 저장 목록에서 다시 평가하면 **달걀 고명** 조리법 `R48_e565111a15c3bbee`가 나온다. 저장값은 두 경우 모두 음식 ID 하나다. 최근 목록도 같은 구조다. 공유 URL을 잃고 하트나 최근 목록만 남으면 원래 조리형을 지정해 돌아갈 수 없다. [app.js L452](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/app.js:452) · [app.js L505](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/app.js:505) · [app.js L556](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/app.js:556) · [engine.js L61](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/engine.js:61) · [비건으로 선택된 조리법 출처](https://www.korea.net/NewsFocus/Culture/view?articleId=138025) · [달걀 고명 조리법 출처](https://www.maangchi.com/recipe/kongguksu)
- **P1 · 공유에서 빠지는 맥락.** 미국 → 코셔 → 치즈 피자는 상세에서 인증 지점과 주소를 표시한다. 링크에는 `food=WP8_GLOBAL_002&country=US`만 남아 수신자의 기본 지도 검색어는 `Pizza`다. 또한 돼지갈비구이(`WP5_AS_003`)를 미리 저장하고 ‘돼지고기 제외’에서 상세를 열면 판정은 `fail`이지만, 공유 링크에는 확인 필요 표시가 붙지 않는다. 현재 `check=1`은 `unknown`일 때만 전달된다. 수신 카드가 별도로 적합 판정을 내리지는 않는다. [app.js L480](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/app.js:480) · [food-share.js L2](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/food-share.js:2) · [app.js L525](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/app.js:525) · [app.js L541](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/app.js:541) · [religion.js L35](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/religion.js:35)
- 저장은 로그인 없이 브라우저 로컬 저장소를 이용한다. 최대 저장 200개, 최근 30개다. 직접 공유는 기기 공유창·클립보드·수동 복사를 지원한다. 링크에는 개인 필터나 도시가 들어가지 않는다. 수신자가 공유 카드에서 하트를 눌러도 음식 ID 하나가 저장된다. [app.js L52](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/app.js:52) · [engine.js L59](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/engine.js:59) · [app.js L538](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/app.js:538) · [app.js L678](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/app.js:678) · [food-share.js L11](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/food-share.js:11)

### 출시 판단

**하루 3시간 중 첫 작업은 저장 항목에 국가·음식·조리법 ID를 함께 보존하는 것**이다. 기존 공유 링크가 이미 같은 세 값으로 조리법을 찾으므로 로그인이나 새 식당 조사 없이 재사용할 수 있다. 그다음은 인증 지점이나 판정 주의가 공유 카드까지 남는지 확인하는 일이다. [app.js L524](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/app.js:524) · [app.js L678](/Users/jeongyun_shin/Documents/Project/foreigner_bm/mvp/food-roulette/src/app.js:678)

### 검사 한계

동일한 실데이터와 저장·공유 함수를 사용해 상태와 링크의 왕복을 재현했다. 실제 기기의 공유창·메신저·다른 기기에서의 열기, 사용자 유입·저장률·재방문율은 측정하지 않았다. 자동검사 통과는 사용자가 링크를 보내거나 다음 여행에서 다시 열었다는 증거가 아니다.

