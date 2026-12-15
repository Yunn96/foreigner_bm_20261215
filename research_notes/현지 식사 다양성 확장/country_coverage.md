# 83개국의 현지 한 끼 전후와 남은 범위

2026-11-03. 이전 32차 적용본과 이번 33차 식사 목적지 적용본을 실제 앱 결합 함수로 읽어 집계했다. 국가마다 문화 연결 음식만 보던 범위에서 근거가 확인된 외래·현지화 식사를 함께 고르는 범위로 넓혔다. 전체는 식사 목적지에 연결된 모든 수록 기록이며 간식·반찬·이용 미확인도 포함한다. 한 끼는 기본 룰렛에 포함되는 메뉴 기록 수다. 현재 수는 현지 식문화 전체의 크기나 소비 순위가 아니다.

전체 고유 음식 **2,192→2,197개**, 한 끼 고유 음식 **1,244→1,249개**, 전체 목적지–음식 연결 **2,414→2,481건**, 한 끼 목적지–음식 연결 **1,308→1,376건**이다. 35개국에서 한 끼 연결을 68건 추가했으며 새 나라는 없다. 50개 이상인 나라는 5개국이고 78개국은 미달이다. 부족분은 나라별 `max(0, 50 - 한 끼 수)`를 더한 **2,781건**이며 다른 나라의 초과분으로 상쇄하지 않는다.

음식 기록 수와 추첨 계열 수는 다르다. 일반 피자와 마르게리타·뉴욕식, 일반 초밥과 호주 핸드롤처럼 확인한 상하위 관계는 같은 추첨 계열로 묶었다. 계열 수는 이번까지 확인한 관계에 한정되며 모든 음식 계보를 완성한 값은 아니다. 50개 목표는 메뉴 기록 기준이며 일본의 50개가 서로 완전히 다른 50계열이라는 뜻은 아니다.

기준 자료: [이전 적용본](../../mvp/food-roulette/public/data/meal-scope-country.json), [이번 적용본](../../mvp/food-roulette/public/data/dining-scope.json), [68개 추가 연결의 근거 목록](dining_catalog.md).

## 나라별 수록 수와 조사 범위

| 국가 | 전체 전→후 | 한 끼 전→후 | 이번 한 끼 증가 | 현재 추첨 계열 | 50개까지 부족 | 이번 읽은 범위·남은 공백 |
| --- | --- | --- | --- | --- | --- | --- |
| 한국 (KR) | 76→79 | 49→52 | +3 | 51 | 0 | 추가분 일부 확인<br>이 라운드는 검증 가능한 목적지 식사 연결의 일부 확장이다. 전수 목록·모든 음식·최대치·50개 달성을 뜻하지 않음.<br>[DIV_AS_S003](<https://en.wikipedia.org/wiki/List_of_pizza_varieties_by_country>)<br>[DIV_AS_S005](<https://en.sedaily.com/finance/2026/10/20/korea-sushi-omakase-bookings-hit-record-high-this-year>)<br>[DIV_AS_S006](<https://pulse.mk.co.kr/m/news/english/12122830>)<br>[DIV_AS_S007](<https://www.mfds.go.kr/brd/m_629/view.do?seq=30>)<br>[DIV_AS_S023](<https://www.jetro.go.jp/world/asia/kr/foods/288f5fa0ae40b71e.html>) |
| 일본 (JP) | 78→80 | 48→50 | +2 | 43 | 0 | 추가분 일부 확인<br>이 라운드는 검증 가능한 목적지 식사 연결의 일부 확장이다. 전수 목록·모든 음식·최대치·50개 달성을 뜻하지 않음.<br>[DIV_AS_S001](<https://en.wikipedia.org/wiki/Sushi>)<br>[DIV_AS_S003](<https://en.wikipedia.org/wiki/List_of_pizza_varieties_by_country>)<br>[DIV_AS_S004](<https://en.wikipedia.org/wiki/Japanese_cuisine>)<br>[DIV_AS_S008](<https://en.wikipedia.org/wiki/Hamburger>) |
| 중국 (CN) | 66→68 | 31→33 | +2 | 33 | 17 | 추가분 일부 확인<br>이 라운드는 검증 가능한 목적지 식사 연결의 일부 확장이다. 전수 목록·모든 음식·최대치·50개 달성을 뜻하지 않음.<br>[DIV_AS_S003](<https://en.wikipedia.org/wiki/List_of_pizza_varieties_by_country>)<br>[DIV_AS_S009](<https://en.wikipedia.org/wiki/Ramen>) |
| 대만 (TW) | 55→57 | 14→16 | +2 | 16 | 34 | 추가분 일부 확인<br>이 라운드는 검증 가능한 목적지 식사 연결의 일부 확장이다. 전수 목록·모든 음식·최대치·50개 달성을 뜻하지 않음.<br>[DIV_AS_S004](<https://en.wikipedia.org/wiki/Japanese_cuisine>) |
| 베트남 (VN) | 48→48 | 26→26 | +0 | 26 | 24 | 이번 개별 조사 미완료<br>이 나라의 외래식 목적지 연결은 이번 라운드에서 확정하지 못했다. 음식이 없거나 인기가 없다는 판단이 아님. |
| 태국 (TH) | 62→64 | 33→35 | +2 | 35 | 15 | 추가분 일부 확인<br>이 라운드는 검증 가능한 목적지 식사 연결의 일부 확장이다. 전수 목록·모든 음식·최대치·50개 달성을 뜻하지 않음.<br>[DIV_AS_S003](<https://en.wikipedia.org/wiki/List_of_pizza_varieties_by_country>)<br>[DIV_AS_S010](<https://www.nationthailand.com/business/economy/40045018>)<br>[DIV_AS_S011](<https://www.jetro.go.jp/ext_images/thailand/food/2024Survey/japaneserestaurantsurvey2024_jp.pdf>) |
| 인도네시아 (ID) | 89→89 | 49→49 | +0 | 42 | 1 | 후보 검토·보류<br>이 라운드는 검증 가능한 목적지 식사 연결의 일부 확장이다. 전수 목록·모든 음식·최대치·50개 달성을 뜻하지 않음. 보류: 피자 / 초밥<br>[DIV_AS_S003](<https://en.wikipedia.org/wiki/List_of_pizza_varieties_by_country>)<br>[DIV_AS_S004](<https://en.wikipedia.org/wiki/Japanese_cuisine>) |
| 말레이시아 (MY) | 61→62 | 18→19 | +1 | 19 | 31 | 추가분 일부 확인<br>이 라운드는 검증 가능한 목적지 식사 연결의 일부 확장이다. 전수 목록·모든 음식·최대치·50개 달성을 뜻하지 않음.<br>[DIV_AS_S012](<https://en.wikipedia.org/wiki/Sushi_King>) |
| 인도 (IN) | 75→76 | 49→50 | +1 | 50 | 0 | 추가분 일부 확인<br>이 라운드는 검증 가능한 목적지 식사 연결의 일부 확장이다. 전수 목록·모든 음식·최대치·50개 달성을 뜻하지 않음.<br>[DIV_AS_S003](<https://en.wikipedia.org/wiki/List_of_pizza_varieties_by_country>)<br>[DIV_AS_S022](<https://en.wikipedia.org/wiki/Momo_(food)>) |
| 스리랑카 (LK) | 41→41 | 5→6 | +1 | 6 | 44 | 추가분 일부 확인<br>이 라운드는 검증 가능한 목적지 식사 연결의 일부 확장이다. 전수 목록·모든 음식·최대치·50개 달성을 뜻하지 않음.<br>[DIV_AS_S014](<https://en.wikipedia.org/wiki/Sri_Lankan_cuisine>) |
| 이탈리아 (IT) | 76→77 | 50→51 | +1 | 50 | 0 | 추가분 확인<br>개별 음식의 현지 식사·친숙함과 기존 구성 일치 범위를 대조.<br>[DIV_EU_S011](<https://en.wikipedia.org/wiki/List_of_pizza_varieties_by_country>)<br>[DIV_EU_S021](<https://en.wikipedia.org/wiki/Italian_cuisine>) |
| 프랑스 (FR) | 71→73 | 40→42 | +2 | 42 | 8 | 추가분 확인<br>개별 음식의 현지 식사·친숙함과 기존 구성 일치 범위를 대조.<br>[DIV_EU_S010](<https://en.wikipedia.org/wiki/Hamburger>)<br>[DIV_EU_S018](<https://en.wikipedia.org/wiki/Doner_kebab>)<br>[DIV_EU_S013](<https://en.wikipedia.org/wiki/Pho>) |
| 스페인 (ES) | 79→79 | 41→41 | +0 | 41 | 9 | 제한 검색·새 연결 미확정<br>스페인 음식·피자/버거 관련 제한 검색만 수행했고 개별 대중 식사 이용 원문을 확보하지 못함. 보류: asian_cuisine_all_dishes |
| 포르투갈 (PT) | 49→49 | 13→13 | +0 | 13 | 37 | 제한 검색·새 연결 미확정<br>포르투갈 스시/피자 제한 검색에서 단일 업소 홍보·존재 자료만으로 국가 연결을 확정하지 않음. 보류: asian_cuisine_all_dishes |
| 독일 (DE) | 74→75 | 30→31 | +1 | 31 | 19 | 추가분 확인<br>개별 음식의 현지 식사·친숙함과 기존 구성 일치 범위를 대조.<br>[DIV_EU_S017](<https://www.visitberlin.de/en/blog/ultimate-guide-street-food-berlin>)<br>[DIV_EU_S018](<https://en.wikipedia.org/wiki/Doner_kebab>) |
| 그리스 (GR) | 56→56 | 20→20 | +0 | 20 | 30 | 이번 개별 조사 미실시<br>이번 제한 조사 회차에서 이 나라의 외래 식사 이용 원문을 개별 수집하지 않았다. 기존 음식 기록은 그대로 보존한다. |
| 폴란드 (PL) | 51→52 | 22→23 | +1 | 23 | 27 | 추가분 확인<br>개별 음식의 현지 식사·친숙함과 기존 구성 일치 범위를 대조.<br>[DIV_EU_S011](<https://en.wikipedia.org/wiki/List_of_pizza_varieties_by_country>) |
| 우크라이나 (UA) | 52→52 | 17→17 | +0 | 17 | 33 | 이번 개별 조사 미실시<br>이번 제한 조사 회차에서 이 나라의 외래 식사 이용 원문을 개별 수집하지 않았다. 기존 음식 기록은 그대로 보존한다. |
| 튀르키예 (TR) | 58→58 | 28→28 | +0 | 28 | 22 | 이번 개별 조사 미실시<br>이번 제한 조사 회차에서 이 나라의 외래 식사 이용 원문을 개별 수집하지 않았다. 기존 음식 기록은 그대로 보존한다. |
| 조지아 (GE) | 47→47 | 27→27 | +0 | 27 | 23 | 이번 개별 조사 미실시<br>이번 제한 조사 회차에서 이 나라의 외래 식사 이용 원문을 개별 수집하지 않았다. 기존 음식 기록은 그대로 보존한다. |
| 레바논 (LB) | 44→44 | 12→12 | +0 | 12 | 38 | 이번 개별 조사 미완료<br>이 나라의 외래식 목적지 연결은 이번 라운드에서 확정하지 못했다. 음식이 없거나 인기가 없다는 판단이 아님. |
| 이란 (IR) | 50→50 | 10→10 | +0 | 10 | 40 | 이번 개별 조사 미완료<br>이 나라의 외래식 목적지 연결은 이번 라운드에서 확정하지 못했다. 음식이 없거나 인기가 없다는 판단이 아님. |
| 모로코 (MA) | 39→40 | 7→8 | +1 | 8 | 42 | 추가분 확인<br>국가 음식 문서의 설명과 pizza 검색; 현대 국제식의 현지 식사 이용을 뒷받침할 특정 메뉴 근거를 확보하지 못함.<br>[DIV_OT_S001](<https://en.wikipedia.org/wiki/Moroccan_cuisine>)<br>[DIV_OT_S034](<https://en.wikipedia.org/wiki/French_tacos>) |
| 에티오피아 (ET) | 36→36 | 5→5 | +0 | 5 | 45 | 본문 범위 확인·새 연결 없음<br>Overview의 파스타 보급 설명. 특정 파스타 레시피를 지정하지 않음. 보류: Pasta variants<br>[DIV_OT_S002](<https://en.wikipedia.org/wiki/Ethiopian_cuisine>) |
| 나이지리아 (NG) | 53→54 | 25→26 | +1 | 26 | 24 | 추가분 확인<br>국가 음식 문서의 관련 설명과 shawarma 검색; 별도 Shawarma 문서로 후속 확인.<br>[DIV_OT_S003](<https://en.wikipedia.org/wiki/Nigerian_cuisine>)<br>[DIV_OT_S036](<https://en.wikipedia.org/wiki/Shawarma>)<br>[DIV_OT_S037](<https://www.pulse.ng/story/shawarma-in-nigeria-history-2025082610461208196>) |
| 가나 (GH) | 41→42 | 21→22 | +1 | 22 | 28 | 추가분 확인<br>Foods made with rice의 Chinese-style fried rice / Check Check와 현지화 설명.<br>[DIV_OT_S004](<https://en.wikipedia.org/wiki/Ghanaian_cuisine>)<br>[DIV_OT_S035](<https://en.wikipedia.org/wiki/Fried_rice>) |
| 이집트 (EG) | 40→40 | 6→6 | +0 | 6 | 44 | 본문 범위 확인·새 연결 없음<br>도입의 shawarma 등 음식 열거. 일반 샤와르마의 식사 이용 빈도와 동일 구성 확인은 미충족. 보류: Additional international meals<br>[DIV_OT_S005](<https://en.wikipedia.org/wiki/Egyptian_cuisine>) |
| 남아프리카공화국 (ZA) | 42→42 | 13→13 | +0 | 13 | 37 | 본문 범위 확인·새 연결 없음<br>British cookery의 인기 피시앤칩스·파이. 기존 포함을 재추가하지 않음. 보류: Fish and chips<br>[DIV_OT_S006](<https://en.wikipedia.org/wiki/South_African_cuisine>) |
| 멕시코 (MX) | 57→57 | 30→30 | +0 | 30 | 20 | 본문 범위 확인·새 연결 없음<br>Modern period의 중국·이탈리아·레바논 이민 영향. 특정 신규 메뉴의 이용 근거는 미확보. 보류: Additional international meals<br>[DIV_OT_S007](<https://en.wikipedia.org/wiki/Mexican_cuisine>) |
| 브라질 (BR) | 59→63 | 26→30 | +4 | 30 | 20 | 추가분 확인<br>Popular dishes의 피자, 핫도그의 점심 역할, 남부 리소토, 도시의 스시와 리우의 테마키 이용 설명.<br>[DIV_OT_S008](<https://en.wikipedia.org/wiki/Brazilian_cuisine>)<br>[DIV_OT_S038](<https://en.wikipedia.org/wiki/Pizza_in_Brazil>) |
| 페루 (PE) | 69→69 | 48→48 | +0 | 48 | 2 | 본문 범위 확인·새 연결 없음<br>Chifa 절의 현지화와 인기. 기존 chifa 음식과 중복되는 일반 범주를 새 후보로 만들지 않음. 보류: Chifa as a separate food<br>[DIV_OT_S009](<https://en.wikipedia.org/wiki/Peruvian_cuisine>) |
| 아르헨티나 (AR) | 43→44 | 23→24 | +1 | 23 | 26 | 추가분 확인<br>Central region and la Pampa의 일상 메뉴, 파스타 종류, 전국 피자 보급 설명.<br>[DIV_OT_S010](<https://en.wikipedia.org/wiki/Argentine_cuisine>) |
| 미국 (US) | 78→82 | 50→54 | +4 | 53 | 0 | 추가분 확인<br>개별 음식의 현지 식사·친숙함과 기존 구성 일치 범위를 대조.<br>[DIV_EU_S002](<https://en.wikipedia.org/wiki/Sushi>)<br>[DIV_EU_S003](<https://en.wikipedia.org/wiki/Taco_Tuesday>)<br>[DIV_EU_S016](<https://en.wikipedia.org/wiki/Pizza_in_the_United_States>)<br>[DIV_EU_S013](<https://en.wikipedia.org/wiki/Pho>)<br>[DIV_EU_S014](<https://en.wikipedia.org/wiki/Ramen>) |
| 호주 (AU) | 39→42 | 17→20 | +3 | 20 | 30 | 추가분 확인<br>Take-away and convenience foods의 인기 피자 설명.<br>[DIV_OT_S011](<https://en.wikipedia.org/wiki/Australian_cuisine>)<br>[DIV_OT_S029](<https://www.sbs.com.au/food/article/vietnams-greatest-culinary-gifts-to-australia/z7vbbuilw>)<br>[DIV_OT_S030](<https://www.abc.net.au/news/2025-05-11/why-australians-are-obsessed-with-banh-mi-vietnamese-roll/105265366>) |
| 뉴질랜드 (NZ) | 28→34 | 3→9 | +6 | 9 | 41 | 추가분 확인<br>From Antipodean British fare 및 Other cuisines: 뵈프부르기뇽의 주류 가정 조리 편입, 초밥·버터치킨·팟타이의 가정과 일반 식당 수용.<br>[DIV_OT_S012](<https://en.wikipedia.org/wiki/New_Zealand_cuisine>)<br>[DIV_OT_S031](<https://teara.govt.nz/en/seafood/page-2>) |
| 싱가포르 (SG) | 20→23 | 20→23 | +3 | 23 | 27 | 추가분 일부 확인<br>이 라운드는 검증 가능한 목적지 식사 연결의 일부 확장이다. 전수 목록·모든 음식·최대치·50개 달성을 뜻하지 않음.<br>[DIV_AS_S004](<https://en.wikipedia.org/wiki/Japanese_cuisine>)<br>[DIV_AS_S013](<https://en.wikipedia.org/wiki/Nasi_goreng>) |
| 필리핀 (PH) | 21→21 | 20→20 | +0 | 19 | 30 | 후보 검토·보류<br>이 라운드는 검증 가능한 목적지 식사 연결의 일부 확장이다. 전수 목록·모든 음식·최대치·50개 달성을 뜻하지 않음. 보류: 피자<br>[DIV_AS_S003](<https://en.wikipedia.org/wiki/List_of_pizza_varieties_by_country>) |
| 캄보디아 (KH) | 7→7 | 7→7 | +0 | 7 | 43 | 이번 개별 조사 미완료<br>이 나라의 외래식 목적지 연결은 이번 라운드에서 확정하지 못했다. 음식이 없거나 인기가 없다는 판단이 아님. |
| 라오스 (LA) | 14→14 | 14→14 | +0 | 13 | 36 | 이번 개별 조사 미완료<br>이 나라의 외래식 목적지 연결은 이번 라운드에서 확정하지 못했다. 음식이 없거나 인기가 없다는 판단이 아님. |
| 미얀마 (MM) | 10→10 | 7→7 | +0 | 6 | 43 | 이번 개별 조사 미완료<br>이 나라의 외래식 목적지 연결은 이번 라운드에서 확정하지 못했다. 음식이 없거나 인기가 없다는 판단이 아님. |
| 네팔 (NP) | 7→7 | 6→6 | +0 | 6 | 44 | 이번 개별 조사 미완료<br>이 나라의 외래식 목적지 연결은 이번 라운드에서 확정하지 못했다. 음식이 없거나 인기가 없다는 판단이 아님. |
| 방글라데시 (BD) | 5→6 | 4→5 | +1 | 5 | 45 | 추가분 일부 확인<br>이 라운드는 검증 가능한 목적지 식사 연결의 일부 확장이다. 전수 목록·모든 음식·최대치·50개 달성을 뜻하지 않음.<br>[DIV_AS_S015](<https://www.dhakatribune.com/amp/business/170218/pizza-makes-its-way-to-the-top-as-a-bangladeshi>)<br>[DIV_AS_S022](<https://en.wikipedia.org/wiki/Momo_(food)>) |
| 파키스탄 (PK) | 14→14 | 14→14 | +0 | 14 | 36 | 이번 개별 조사 미완료<br>이 나라의 외래식 목적지 연결은 이번 라운드에서 확정하지 못했다. 음식이 없거나 인기가 없다는 판단이 아님. |
| 몽골 (MN) | 7→7 | 7→7 | +0 | 7 | 43 | 이번 개별 조사 미완료<br>이 나라의 외래식 목적지 연결은 이번 라운드에서 확정하지 못했다. 음식이 없거나 인기가 없다는 판단이 아님. |
| 부탄 (BT) | 8→8 | 6→6 | +0 | 6 | 44 | 후보 검토·보류<br>이 라운드는 검증 가능한 목적지 식사 연결의 일부 확장이다. 전수 목록·모든 음식·최대치·50개 달성을 뜻하지 않음. 보류: 모모<br>[DIV_AS_S022](<https://en.wikipedia.org/wiki/Momo_(food)>) |
| 영국 (GB) | 22→23 | 22→23 | +1 | 23 | 27 | 추가분 확인<br>개별 음식의 현지 식사·친숙함과 기존 구성 일치 범위를 대조.<br>[DIV_EU_S010](<https://en.wikipedia.org/wiki/Hamburger>)<br>[DIV_EU_S014](<https://en.wikipedia.org/wiki/Ramen>)<br>[DIV_EU_S018](<https://en.wikipedia.org/wiki/Doner_kebab>) |
| 아일랜드 (IE) | 7→8 | 6→7 | +1 | 7 | 43 | 추가분 확인<br>개별 음식의 현지 식사·친숙함과 기존 구성 일치 범위를 대조.<br>[DIV_EU_S010](<https://en.wikipedia.org/wiki/Hamburger>) |
| 벨기에 (BE) | 7→7 | 7→7 | +0 | 7 | 43 | 제한 검색·새 연결 미확정<br>개별 음식의 현지 식사·친숙함과 기존 구성 일치 범위를 대조. 보류: Berlin-style döner kebab sandwich<br>[DIV_EU_S010](<https://en.wikipedia.org/wiki/Hamburger>)<br>[DIV_EU_S018](<https://en.wikipedia.org/wiki/Doner_kebab>) |
| 네덜란드 (NL) | 8→10 | 8→10 | +2 | 10 | 40 | 추가분 확인<br>개별 음식의 현지 식사·친숙함과 기존 구성 일치 범위를 대조.<br>[DIV_EU_S004](<https://en.wikipedia.org/wiki/Dutch_cuisine>)<br>[DIV_EU_S008](<https://en.wikipedia.org/wiki/Nasi_goreng>)<br>[DIV_EU_S009](<https://en.wikipedia.org/wiki/Satay>) |
| 스위스 (CH) | 8→8 | 6→6 | +0 | 6 | 44 | 이번 개별 조사 미실시<br>이번 제한 조사 회차에서 이 나라의 외래 식사 이용 원문을 개별 수집하지 않았다. 기존 음식 기록은 그대로 보존한다. |
| 오스트리아 (AT) | 14→14 | 12→12 | +0 | 11 | 38 | 제한 검색·새 연결 미확정<br>개별 음식의 현지 식사·친숙함과 기존 구성 일치 범위를 대조. 보류: Berlin-style döner kebab sandwich<br>[DIV_EU_S018](<https://en.wikipedia.org/wiki/Doner_kebab>) |
| 헝가리 (HU) | 12→13 | 11→12 | +1 | 12 | 38 | 추가분 확인<br>개별 음식의 현지 식사·친숙함과 기존 구성 일치 범위를 대조.<br>[DIV_EU_S011](<https://en.wikipedia.org/wiki/List_of_pizza_varieties_by_country>) |
| 체코 (CZ) | 11→11 | 6→6 | +0 | 6 | 44 | 제한 검색·새 연결 미확정<br>체코 스시·베트남 음식 관련 제한 검색에서 단일 식당·메뉴 및 요리권 설명을 개별 메뉴 친숙함으로 전파하지 않음. 보류: asian_cuisine_all_dishes |
| 루마니아 (RO) | 5→5 | 4→4 | +0 | 4 | 46 | 이번 개별 조사 미실시<br>이번 제한 조사 회차에서 이 나라의 외래 식사 이용 원문을 개별 수집하지 않았다. 기존 음식 기록은 그대로 보존한다. |
| 스웨덴 (SE) | 20→22 | 20→22 | +2 | 22 | 28 | 추가분 확인<br>개별 음식의 현지 식사·친숙함과 기존 구성 일치 범위를 대조.<br>[DIV_EU_S006](<https://visitsweden.com/what-to-do/food-drink/swedish-food-culture/>)<br>[DIV_EU_S003](<https://en.wikipedia.org/wiki/Taco_Tuesday>) |
| 노르웨이 (NO) | 8→11 | 8→11 | +3 | 11 | 39 | 추가분 확인<br>개별 음식의 현지 식사·친숙함과 기존 구성 일치 범위를 대조.<br>[DIV_EU_S012](<https://en.wikipedia.org/wiki/Norwegian_cuisine>)<br>[DIV_EU_S003](<https://en.wikipedia.org/wiki/Taco_Tuesday>)<br>[DIV_EU_S011](<https://en.wikipedia.org/wiki/List_of_pizza_varieties_by_country>) |
| 덴마크 (DK) | 7→10 | 7→10 | +3 | 10 | 40 | 추가분 확인<br>개별 음식의 현지 식사·친숙함과 기존 구성 일치 범위를 대조.<br>[DIV_EU_S019](<https://en.wikipedia.org/wiki/Danish_cuisine>)<br>[DIV_EU_S020](<https://www.visitcopenhagen.com/copenhagen/areas/neighborhoods/multicultural-and-ever-vibrant-norrebro>) |
| 핀란드 (FI) | 12→14 | 12→14 | +2 | 14 | 36 | 추가분 확인<br>개별 음식의 현지 식사·친숙함과 기존 구성 일치 범위를 대조.<br>[DIV_EU_S005](<https://en.wikipedia.org/wiki/Finnish_cuisine>)<br>[DIV_EU_S018](<https://en.wikipedia.org/wiki/Doner_kebab>) |
| 크로아티아 (HR) | 7→7 | 7→7 | +0 | 7 | 43 | 이번 개별 조사 미실시<br>이번 제한 조사 회차에서 이 나라의 외래 식사 이용 원문을 개별 수집하지 않았다. 기존 음식 기록은 그대로 보존한다. |
| 세르비아 (RS) | 9→9 | 8→8 | +0 | 8 | 42 | 이번 개별 조사 미실시<br>이번 제한 조사 회차에서 이 나라의 외래 식사 이용 원문을 개별 수집하지 않았다. 기존 음식 기록은 그대로 보존한다. |
| 보스니아 헤르체고비나 (BA) | 5→5 | 5→5 | +0 | 5 | 45 | 이번 개별 조사 미실시<br>이번 제한 조사 회차에서 이 나라의 외래 식사 이용 원문을 개별 수집하지 않았다. 기존 음식 기록은 그대로 보존한다. |
| 캐나다 (CA) | 13→16 | 13→16 | +3 | 16 | 34 | 추가분 확인<br>개별 음식의 현지 식사·친숙함과 기존 구성 일치 범위를 대조.<br>[DIV_EU_S007](<https://www.destinationvancouver.com/food-and-drink/dining-guides/vancouver-sushi>)<br>[DIV_EU_S010](<https://en.wikipedia.org/wiki/Hamburger>)<br>[DIV_EU_S015](<https://en.wikipedia.org/wiki/Pizza_in_Canada>)<br>[DIV_EU_S013](<https://en.wikipedia.org/wiki/Pho>)<br>[DIV_EU_S014](<https://en.wikipedia.org/wiki/Ramen>) |
| 콜롬비아 (CO) | 7→7 | 7→7 | +0 | 7 | 43 | 본문 범위 확인·새 연결 없음<br>국가 음식 문서와 Chinese 검색을 점검. 특정 국제식의 친숙한 식사 이용 근거는 미확보. 보류: Additional international meals<br>[DIV_OT_S013](<https://en.wikipedia.org/wiki/Colombian_cuisine>) |
| 칠레 (CL) | 11→12 | 11→12 | +1 | 12 | 38 | 추가분 확인<br>Pasta 절의 일상 파스타·흔한 소스. 특정 완성 요리 ID의 구성과 연결할 정보 부족.<br>[DIV_OT_S014](<https://en.wikipedia.org/wiki/Chilean_cuisine>)<br>[DIV_OT_S032](<https://www.cnnchile.com/tendencias/dia-del-sushi-chilenos-lo-prefieren-sobre-la-hamburguesa-y-ya-tiene-su-propia-receta/>)<br>[DIV_OT_S033](<https://www.24horas.cl/tendencias/sushi-conoce-cuales-son-los-tres-tipos-de-roll-mas-pedidos-por-los-chilenos-4552678>) |
| 에콰도르 (EC) | 8→8 | 8→8 | +0 | 8 | 42 | 본문 범위 확인·새 연결 없음<br>Chinese influence와 Middle Eastern influence의 chifa·샤와르마 현지화. 현지 샤와르마의 대체 구성 미확인. 보류: Shawarma / chaulafán<br>[DIV_OT_S015](<https://en.wikipedia.org/wiki/Ecuadorian_cuisine>)<br>[DIV_OT_S035](<https://en.wikipedia.org/wiki/Fried_rice>) |
| 볼리비아 (BO) | 7→7 | 7→7 | +0 | 7 | 43 | 본문 범위 확인·새 연결 없음<br>Meal structure의 일반 식당 메뉴 사진 설명. 한 사진을 대중적 이용의 증명으로 쓰지 않음. 보류: Additional international meals<br>[DIV_OT_S016](<https://en.wikipedia.org/wiki/Bolivian_cuisine>) |
| 코스타리카 (CR) | 10→10 | 10→10 | +0 | 10 | 40 | 본문 범위 확인·새 연결 없음<br>주요 식사 설명과 chop suey 검색. 새 특정 국제식 이용 근거는 미확보. 보류: Additional international meals<br>[DIV_OT_S017](<https://en.wikipedia.org/wiki/Costa_Rican_cuisine>) |
| 쿠바 (CU) | 3→4 | 3→4 | +1 | 4 | 46 | 추가분 확인<br>Cuban sandwich의 lunch 설명. 쿠바와 미국 이민사회 적용 범위가 섞여 새 국가 연결에 사용하지 않음.<br>[DIV_OT_S018](<https://en.wikipedia.org/wiki/Cuban_cuisine>)<br>[DIV_OT_S035](<https://en.wikipedia.org/wiki/Fried_rice>) |
| 도미니카공화국 (DO) | 6→6 | 6→6 | +0 | 6 | 44 | 본문 범위 확인·새 연결 없음<br>Levantine 이민 음식 설명과 Chinese 검색. quipes 등 간식을 한끼로 승격하지 않음. 보류: Dominican chofán<br>[DIV_OT_S019](<https://en.wikipedia.org/wiki/Dominican_Republic_cuisine>)<br>[DIV_OT_S035](<https://en.wikipedia.org/wiki/Fried_rice>) |
| 자메이카 (JM) | 6→6 | 6→6 | +0 | 6 | 44 | 본문 범위 확인·새 연결 없음<br>Chinese influences: 현지 중국계 요리와 일반 식당 메뉴; 구성 차이 때문에 미국식 chop suey를 그대로 재사용하지 않음. 보류: Chop suey / char-siu pork<br>[DIV_OT_S020](<https://en.wikipedia.org/wiki/Jamaican_cuisine>) |
| 과테말라 (GT) | 6→6 | 6→6 | +0 | 6 | 44 | 본문 범위 확인·새 연결 없음<br>국가 문서 및 chow 검색. 특정 국제식의 친숙한 점심·저녁 근거 미확보. 보류: Additional international meals<br>[DIV_OT_S021](<https://en.wikipedia.org/wiki/Guatemalan_cuisine>) |
| 파나마 (PA) | 3→3 | 2→2 | +0 | 2 | 48 | 본문 범위 확인·새 연결 없음<br>Main meals 및 Chinese 검색. 다문화 영향만으로 특정 외국 메뉴를 추가하지 않음. 보류: Additional international meals<br>[DIV_OT_S022](<https://en.wikipedia.org/wiki/Panamanian_cuisine>) |
| 튀니지 (TN) | 7→7 | 7→7 | +0 | 7 | 43 | 본문 범위 확인·새 연결 없음<br>Origins와 pasta 관련 설명. 이탈리아 영향만으로 특정 이탈리아 완성 요리를 추가하지 않음. 보류: Additional international meals<br>[DIV_OT_S023](<https://en.wikipedia.org/wiki/Tunisian_cuisine>) |
| 알제리 (DZ) | 12→12 | 12→12 | +0 | 12 | 38 | 본문 범위 확인·새 연결 없음<br>도입과 pizza 관련 hmiss 사용 설명. 토핑 사용만으로 피자 대중성을 확정하지 않음. 보류: French tacos / pizza<br>[DIV_OT_S024](<https://en.wikipedia.org/wiki/Algerian_cuisine>)<br>[DIV_OT_S034](<https://en.wikipedia.org/wiki/French_tacos>) |
| 케냐 (KE) | 5→5 | 5→5 | +0 | 5 | 45 | 본문 범위 확인·새 연결 없음<br>Cuisine 절의 해안·주요 음식 설명. 부분 출처 부족 표기도 확인; 새로운 국제식 특정 메뉴 이용 근거 미확보. 보류: Additional international meals<br>[DIV_OT_S025](<https://en.wikipedia.org/wiki/Kenyan_cuisine>) |
| 탄자니아 (TZ) | 5→5 | 5→5 | +0 | 5 | 45 | 본문 범위 확인·새 연결 없음<br>Cuisine 절의 인도 영향과 biriyani. 특정 Hyderabadi biryani와 동일 구성으로 간주하지 않음. 보류: Hyderabadi biryani / Tanzanian fried rice<br>[DIV_OT_S026](<https://en.wikipedia.org/wiki/Tanzanian_cuisine>)<br>[DIV_OT_S035](<https://en.wikipedia.org/wiki/Fried_rice>) |
| 세네갈 (SN) | 10→10 | 8→8 | +0 | 8 | 42 | 본문 범위 확인·새 연결 없음<br>Lunch and dinner 및 Vietnam 검색. 새 국제식 특정 식사 근거 미확보. 보류: French tacos<br>[DIV_OT_S027](<https://en.wikipedia.org/wiki/Senegalese_cuisine>)<br>[DIV_OT_S034](<https://en.wikipedia.org/wiki/French_tacos>) |
| 요르단 (JO) | 12→15 | 8→11 | +3 | 11 | 39 | 추가분 일부 확인<br>이 라운드는 검증 가능한 목적지 식사 연결의 일부 확장이다. 전수 목록·모든 음식·최대치·50개 달성을 뜻하지 않음.<br>[DIV_AS_S016](<https://www.fao.org/4/aq039e/aq039e.pdf>) |
| 이스라엘 (IL) | 9→9 | 9→9 | +0 | 9 | 41 | 이번 개별 조사 미완료<br>이 나라의 외래식 목적지 연결은 이번 라운드에서 확정하지 못했다. 음식이 없거나 인기가 없다는 판단이 아님. |
| 아랍에미리트 (AE) | 3→4 | 3→4 | +1 | 4 | 46 | 추가분 일부 확인<br>이 라운드는 검증 가능한 목적지 식사 연결의 일부 확장이다. 전수 목록·모든 음식·최대치·50개 달성을 뜻하지 않음.<br>[DIV_AS_S020](<https://www.thenationalnews.com/lifestyle/food/where-to-find-the-best-shawarma-in-dubai-1.1126908>)<br>[DIV_AS_S024](<https://www.visitdubai.com/en/articles/top-arabic-food-to-try-in-dubai>) |
| 사우디아라비아 (SA) | 6→6 | 5→5 | +0 | 5 | 45 | 후보 검토·보류<br>이 라운드는 검증 가능한 목적지 식사 연결의 일부 확장이다. 전수 목록·모든 음식·최대치·50개 달성을 뜻하지 않음. 보류: 고기 햄버거 / 피자<br>[DIV_AS_S019](<https://www.frontiersin.org/journals/nutrition/articles/10.3389/fnut.2025.1590522/full>) |
| 오만 (OM) | 4→4 | 4→4 | +0 | 4 | 46 | 이번 개별 조사 미완료<br>이 나라의 외래식 목적지 연결은 이번 라운드에서 확정하지 못했다. 음식이 없거나 인기가 없다는 판단이 아님. |
| 피지 (FJ) | 4→4 | 3→3 | +0 | 3 | 47 | 본문 범위 확인·새 연결 없음<br>점심·저녁 설명의 Indo-Fijian curry/dhal 및 젊은 도시 주민의 Western fast food. 특정 카레·햄버거 레시피까지 확장하지 않음. 보류: Western fast food / curry<br>[DIV_OT_S028](<https://en.wikipedia.org/wiki/Fijian_cuisine>) |


## 미추가와 접근 공백의 의미

새 연결이 없는 48개국 가운데 20개국은 이번 개별 목적지 원문 조사를 마치지 않았거나 수행하지 않은 상태다. 나머지 28개국도 제한된 검색·관련 절 확인 또는 후보 보류 수준이며 국가 전체를 조사 완료한 것이 아니다. 전통 음식만의 범위에서 이미 있던 현대 식사와 신규 외래식 연결이 겹치는 경우에는 중복으로 세지 않았다. 예를 들어 뉴질랜드·남아프리카공화국의 피시앤칩스는 기존 포함으로 유지했다.

이번 출처 장부는 92개 출처 기록·86개 고유 URL이다. 관련 부분을 직접 읽은 상태는 85개 기록·79개 URL이며 나머지 7개 기록은 접근 실패 또는 필요한 본문 미확보다. 읽은 출처라도 특정 후보의 필요한 문장이 확인되지 않으면 그 후보의 채택 근거로 사용하지 않았다. 이 수치는 문서 전체와 참고문헌의 전수 검증 또는 국민 섭취 빈도조사의 수가 아니다.

지역 제한·자료 연도·선별 표본은 링크별 원자료에 남아 있다. 다카 피자는 2019년 도시 취재, 요르단 샌드위치는 2011년 FAO 설명, 사우디 두 후보는 5도시 각 15가구를 택한 편의표본의 식사 등장 사례만 확보해 최종 보류했다. 실제 식사에 등장했다는 사실만으로 친숙한 메뉴임을 충분히 입증했다고 보지 않았다. 이 자료를 현재 전국민의 일반적인 소비 비율로 바꾸지 않는다.
