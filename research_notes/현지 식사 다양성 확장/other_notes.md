# 아프리카·중남미·오세아니아의 현지 식사 다양성

## 외국에서 유래했어도 현지 식사로 연결할 수 있는 음식은 무엇인가?

### Takeaway

2026-11-03 한정 탐색으로 담당 28개국 중 9개국에서 **19개 음식–이용 국가 연결**을 제안한다. 16개는 기존 음식 또는 공용 Sushi/Pizza 기록을 재사용하고, 3개는 Wikipedia가 구별한 현지화 구성이다. 28개국의 모든 식당·음식을 조사했다는 의미는 아니다. 기계 적용 대상은 [other_dining.json](other_dining.json), 신규 구성은 [other_additions.json](other_additions.json)이다.

### Cited Findings

- 뉴질랜드의 초밥·버터치킨·팟타이는 가정과 일반 식당에 받아들여진 음식으로 설명되고, 뵈프부르기뇽도 일반 조리 문화에 편입된 사례다. 햄버거·피자는 보편적인 간편식이라는 별도 공공 백과 근거가 있다. — [New Zealand cuisine](https://en.wikipedia.org/wiki/New_Zealand_cuisine), [Te Ara](https://teara.govt.nz/en/seafood/page-2)
- 호주의 포는 익숙한 베트남 음식이고 반미는 인기 점심 메뉴로 보도된다. 피자는 인기 테이크아웃으로 명시된다. — [SBS Food](https://www.sbs.com.au/food/article/vietnams-greatest-culinary-gifts-to-australia/z7vbbuilw), [ABC](https://www.abc.net.au/news/2025-05-11/why-australians-are-obsessed-with-banh-mi-vietnamese-roll/105265366), [Australian cuisine](https://en.wikipedia.org/wiki/Australian_cuisine)
- 모로코 주요 도시 젊은 성인 사이에 프렌치 타코가 인기라는 근거가 있다. 전국 모든 연령의 일반식으로 확대하지 않았다. — [French tacos](https://en.wikipedia.org/wiki/French_tacos)
- 브라질의 피자는 가족 저녁 식사 맥락으로 확인된다. 핫도그의 점심 역할, 남부 리소토의 인기, 도시 스시 문화도 별도로 확인했다. — [Pizza in Brazil](https://en.wikipedia.org/wiki/Pizza_in_Brazil), [Brazilian cuisine](https://en.wikipedia.org/wiki/Brazilian_cuisine)
- 아르헨티나 피자는 일상 메뉴에 자리 잡고 전국에서 먹는 음식으로 설명된다. 일반 피자와 기존 fugazza의 구분을 유지한다. — [Argentine cuisine](https://en.wikipedia.org/wiki/Argentine_cuisine), [Argentine pizza](https://en.wikipedia.org/wiki/Argentine_pizza)
- 칠레의 스시는 현지화된 외식·배달 식사로 확인된다. 기사의 배달 플랫폼 수치·순위는 독립 검증하지 않아 전국 소비량이나 섭취율로 사용하지 않았다. — [CNN Chile](https://www.cnnchile.com/tendencias/dia-del-sushi-chilenos-lo-prefieren-sobre-la-hamburguesa-y-ya-tiene-su-propia-receta/), [TVN / 24 Horas](https://www.24horas.cl/tendencias/sushi-conoce-cuales-son-los-tres-tipos-de-roll-mas-pedidos-por-los-chilenos-4552678)
- 가나식 볶음밥은 현지 식당에 널리 제공되며, 중국계 쿠바 볶음밥은 여러 쿠바 식당에서 criollo 메뉴와 함께 제공된다. 나이지리아 샤와르마는 라고스의 익숙한 길거리 음식이고, 닭고기형이 독립적으로 명명되어 있다. — [Fried rice](https://en.wikipedia.org/wiki/Fried_rice), [Shawarma](https://en.wikipedia.org/wiki/Shawarma), [Pulse Nigeria](https://www.pulse.ng/story/shawarma-in-nigeria-history-2025082610461208196)

### Inferences

- 일반 명칭의 사용 국가 연결은 그 나라에서 모든 변형을 먹거나 모든 매장이 같은 재료를 쓴다는 뜻이 아니다. 음식의 문화권/재료와 여행지의 식사 이용 연결을 분리한다.
- `contextual_common`은 본문에 나온 가정식·일반 식당·완성 식사 맥락을 종합한 선별 판단이다. 직접 측정된 섭취 빈도와 구별한다.
- 브라질 스시는 도시 외식 및 리우 주민의 테마키 친숙도 설명을 묶은 문맥 판단이다. 도시를 벗어난 보편성이나 스시 종류별 인기는 주장하지 않는다.

### Gaps

- 보충 매체는 사용자가 허용한 **현지 이용** 근거로만 사용했다. 식재료·알레르기·인증의 증거가 아니다.
- 문서에 나온 간편식의 역사적 보편성을 현재 순위로 바꾸지 않았다. 플랫폼 기사로 국가 전체 식생활을 대표하지 않는다.
- 원래 존재하는 NZ·ZA 피시앤칩스 연결을 확인하여 19개 신규 연결에서 제외했다.

## 어떤 구성은 재사용하고 어떤 것은 새로 구분했는가?

### Takeaway

공용 Sushi `WP8_GLOBAL_001`와 Pizza `WP8_GLOBAL_002`를 이용한다. 모든 피자를 Margherita로 연결하거나 모든 초밥을 호주식 큰 hand roll과 합치지 않았다. 지역형 3개를 새로 기록하되, 재료 부재나 적합 판정은 만들지 않았다.

### Cited Findings

- `WP8_OT_001 Ghanaian fried rice`: 가나 절의 쌀·채소·달걀 구성. 닭·쇠고기·새우는 선택 예시이며 하나의 필수 조합으로 합치지 않는다. 간장·닭 육수·shito는 통상 설명 범위를 보존한다. — [Ghanaian cuisine](https://en.wikipedia.org/wiki/Ghanaian_cuisine), [Fried rice](https://en.wikipedia.org/wiki/Fried_rice)
- `WP8_OT_002 Nigerian chicken shawarma`: 명명된 닭고기형을 선택했다. 나이지리아 지역 설명의 채소·소스와 레바논 샌드위치형은 다르므로 기존 레바논 재료를 상속하지 않는다. — [Shawarma](https://en.wikipedia.org/wiki/Shawarma), [Lebanese Nigerians](https://en.wikipedia.org/wiki/Lebanese_Nigerians)
- `WP8_OT_003 Arroz frito cubano`: Cuba 절이 명시한 햄·구운 돼지고기·새우·닭·달걀·채소 기재형이다. 별도 선택 재료와 Dominican chofán/Ecuadorian chaulafán을 구분한다. — [Fried rice](https://en.wikipedia.org/wiki/Fried_rice)
- 기존 risotto는 육수에 조리하는 쌀 일반형이며, 선택 단백질·버터·치즈를 모든 현지 레시피의 필수 재료로 합치지 않는다. 브라질의 hot dog도 기존 빵·육류 소시지 일반형만 연결하고 현지 토핑은 기존 재료에 쓰지 않는다. — [Risotto](https://en.wikipedia.org/wiki/Risotto), [Brazilian cuisine](https://en.wikipedia.org/wiki/Brazilian_cuisine)

### Inferences

- 이번 신규 구성의 배제 판정은 문서상 핵심 재료 충돌에 한정한다. 가나 달걀형은 E001/E003, 나이지리아 닭고기형은 E001–E005, 쿠바 기재형은 육류·돼지고기·해산물 관련 범위의 배제만 기록한다. 이 결과는 actual restaurant recipe 확인이 아니다.
- 선택 재료의 양립 불가 관계를 OR로 보존했다. 세 나라의 볶음밥 이름이 비슷하다는 이유로 재료·식이 판정을 묶지 않는다.

### Gaps

- 새 음식 3개도 완전한 레시피가 아니다. 식재료·소스 하위 성분, 분량, 업소 조리유와 교차접촉은 미확인이다.
- 모든 새로운 지역형 사이의 음식 계보를 확정하지 않았다. 새 ID가 의미하는 것은 별도 부분 구성이지 독점적인 기원 주장이나 음식 우열이 아니다.
- Brazilian_pizza 및 Brazilian_hot_dog 직접 URL은 Cache miss로 읽지 못했다. 실패 상태를 보존하고, 실제로 읽힌 Pizza_in_Brazil 및 Brazilian_cuisine만 해당 근거로 사용한다.

## 28개국에서 무엇이 확인됐고 무엇이 남았는가?

### Takeaway

국가 문서의 관련 절·검색어를 점검하고, 근거가 이어지는 후보만 추가했다. 추가가 0인 나라를 국제 음식이 없거나 인기가 없는 나라로 해석해서는 안 된다. 아래 숫자는 이번 조사에서 추가한 이용 연결 수다.

### Cited Findings

| 국가 | 새 연결 | 이번 읽은 범위와 남은 공백 |
|---|---:|---|
| 모로코 MA | 1 | [프렌치 타코](https://en.wikipedia.org/wiki/French_tacos)의 주요 도시 젊은 층으로 범위 제한. |
| 에티오피아 ET | 0 | [파스타 인기](https://en.wikipedia.org/wiki/Ethiopian_cuisine)는 확인했으나 특정 완성 레시피 미확정. |
| 나이지리아 NG | 1 | [라고스 샤와르마](https://en.wikipedia.org/wiki/Shawarma)의 명명된 닭고기형. |
| 가나 GH | 1 | [가나 볶음밥](https://en.wikipedia.org/wiki/Fried_rice)의 현지 식당 이용. |
| 이집트 EG | 0 | [샤와르마 이름](https://en.wikipedia.org/wiki/Egyptian_cuisine)과 지역형은 있으나 기존 레바논형과 동일 구성 미확인. |
| 남아공 ZA | 0 | [피시앤칩스 인기](https://en.wikipedia.org/wiki/South_African_cuisine)는 기존 포함. |
| 멕시코 MX | 0 | [이민 영향](https://en.wikipedia.org/wiki/Mexican_cuisine)에서 개별 신규 메뉴의 친숙한 식사 이용까지 확정하지 못함. |
| 브라질 BR | 4 | [피자·초밥·리소토·핫도그](https://en.wikipedia.org/wiki/Brazilian_cuisine); 세부 토핑·간식은 별도. |
| 페루 PE | 0 | [chifa](https://en.wikipedia.org/wiki/Peruvian_cuisine)는 기존 개별 음식과 중복되는 식문화 범주. |
| 아르헨티나 AR | 1 | [일상 피자](https://en.wikipedia.org/wiki/Argentine_cuisine); 파스타 세부 완성형은 구성 대조 미완료. |
| 호주 AU | 3 | [포·반미](https://www.sbs.com.au/food/article/vietnams-greatest-culinary-gifts-to-australia/z7vbbuilw)와 [피자](https://en.wikipedia.org/wiki/Australian_cuisine). |
| 뉴질랜드 NZ | 6 | [채택된 외국 음식](https://en.wikipedia.org/wiki/New_Zealand_cuisine)과 [보편적 간편식](https://teara.govt.nz/en/seafood/page-2). |
| 콜롬비아 CO | 0 | [국가 문서](https://en.wikipedia.org/wiki/Colombian_cuisine)에서 신규 국제식의 개별 이용·구성 일치 미확보. |
| 칠레 CL | 1 | [현지화 스시](https://www.cnnchile.com/tendencias/dia-del-sushi-chilenos-lo-prefieren-sobre-la-hamburguesa-y-ya-tiene-su-propia-receta/)만 추가. |
| 에콰도르 EC | 0 | [샤와르마 인기와 대체 재료](https://en.wikipedia.org/wiki/Ecuadorian_cuisine)는 확인했으나 구체 현지 구성 미확인. |
| 볼리비아 BO | 0 | [식당 메뉴 사진 설명](https://en.wikipedia.org/wiki/Bolivian_cuisine)만으로 일반 섭취를 확정하지 않음. |
| 코스타리카 CR | 0 | [국가 문서](https://en.wikipedia.org/wiki/Costa_Rican_cuisine)의 기존 식사 외 추가 국제식 연결 미확보. |
| 쿠바 CU | 1 | [중국계 쿠바 볶음밥](https://en.wikipedia.org/wiki/Fried_rice)의 여러 현지 식당 이용. |
| 도미니카공화국 DO | 0 | [chofán 구성](https://en.wikipedia.org/wiki/Fried_rice)은 있지만 친숙한 점심·저녁 이용 근거 부족. |
| 자메이카 JM | 0 | [현지 중국계 메뉴](https://en.wikipedia.org/wiki/Jamaican_cuisine)의 구성 대조가 남음. |
| 과테말라 GT | 0 | [국가 문서](https://en.wikipedia.org/wiki/Guatemalan_cuisine) 점검에서 특정 국제식 이용 근거 미확보. |
| 파나마 PA | 0 | [다문화 음식](https://en.wikipedia.org/wiki/Panamanian_cuisine)만으로 개별 국제식을 추가하지 않음. |
| 튀니지 TN | 0 | [이탈리아·파스타 영향](https://en.wikipedia.org/wiki/Tunisian_cuisine)이 특정 이탈리아 레시피와 동일하다는 뜻은 아님. |
| 알제리 DZ | 0 | [프렌치 타코 매장 진출](https://en.wikipedia.org/wiki/French_tacos)을 현지 친숙한 식사 증거로 쓰지 않음. |
| 케냐 KE | 0 | [음식 절](https://en.wikipedia.org/wiki/Kenyan_cuisine)에서 특정 새 국제식 이용 근거 미확보. |
| 탄자니아 TZ | 0 | [biriyani](https://en.wikipedia.org/wiki/Tanzanian_cuisine)를 하이데라바드형으로 바꾸지 않음. |
| 세네갈 SN | 0 | [프렌치 타코 진출](https://en.wikipedia.org/wiki/French_tacos)은 일반 식사 이용과 구별. |
| 피지 FJ | 0 | [curry·Western fast food](https://en.wikipedia.org/wiki/Fijian_cuisine)라는 범주에서 특정 레시피를 추정하지 않음. |

### Inferences

- 기존 기록 수와 이번 신규 사용 연결 수는 다른 지표다. 음식 1개의 여러 이용 국가 연결은 새로운 음식 종류 수가 아니다.
- 지역 제한·조리형 차이가 남는 후보는 별도 보류 목록에 보존했다. 현재의 19개 연결만으로 각국의 모든 음식이나 50개 목표를 달성했다고 해석하지 않는다.

### Gaps

- 담당 28개국 중 19개국은 이번에 새 연결을 추가하지 못했다. 대부분은 특정 음식의 이용 설명과 구성 동일성을 동시에 확보하지 못했으며, 일부는 이미 수록된 음식의 재확인이었다.
- 영문 Wikipedia 중심의 한정 탐색이다. 모든 현지 언어 자료, 지역별 메뉴, 주민 소비 조사까지 전수 확인하지 않았다. 검색 결과로만 본 자료를 읽은 근거로 등재하지 않았다.
- 보류 항목과 출처별 읽은 범위는 other_dining.json의 heldCandidates·countryAudit·sources에 남겼다.
