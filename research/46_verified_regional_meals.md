# 46. 미달 71개국의 지역 한 끼 조사

2026-11-23~26 · 음식 룰렛 로컬 MVP

먼저 멕시코·말레이시아·브라질·싱가포르의 기본 한 끼 풀을 확인했다. 이번에 50개에 새로 도달한 나라는 대만 50개, 베트남 50개, 태국 50개, 말레이시아 52개, 포르투갈 50개, 그리스 50개, 폴란드 50개, 우크라이나 50개, 튀르키예 51개, 조지아 50개, 레바논 50개, 이란 50개, 모로코 50개, 에티오피아 50개, 나이지리아 50개, 가나 50개, 이집트 53개, 남아프리카공화국 50개, 멕시코 50개, 브라질 50개, 아르헨티나 50개, 호주 50개, 뉴질랜드 50개, 싱가포르 51개, 필리핀 50개, 캄보디아 51개, 라오스 50개, 미얀마 51개, 네팔 51개, 방글라데시 56개, 파키스탄 52개, 몽골 50개, 부탄 50개, 영국 50개, 아일랜드 57개, 벨기에 51개, 네덜란드 50개, 스위스 51개, 오스트리아 50개, 헝가리 50개, 체코 50개, 루마니아 51개, 스웨덴 51개, 노르웨이 50개, 덴마크 50개, 핀란드 50개, 크로아티아 51개, 세르비아 51개, 보스니아 헤르체고비나 50개, 캐나다 55개, 콜롬비아 50개, 칠레 53개, 에콰도르 50개, 볼리비아 50개, 코스타리카 50개, 쿠바 52개, 도미니카공화국 50개, 자메이카 50개, 과테말라 50개, 파나마 51개, 튀니지 50개, 알제리 50개, 케냐 54개, 탄자니아 50개, 세네갈 50개, 요르단 51개, 이스라엘 50개, 아랍에미리트 52개, 사우디아라비아 50개, 오만 50개, 피지 50개다. 앱의 국가 선택과 실제 후보 목록에서 같은 기준으로 센다.

| 지표 | 이전 | 이번 반영 후 |
|---|---:|---:|
| 수록 음식 기록 (중복 정리 이력 포함) | 2,278 | 3,810 |
| 한 곳 이상에서 한 끼로 확인한 고유 음식 | 1,471 | 3,093 |
| 나라별 한 끼 수의 합 | 1,878 | 4,218 |
| 기본 후보 50개 이상 국가 | 12 | 83 |
| 목표까지 부족한 나라별 메뉴 수의 합 | 2,290 | 0 |

72개국에 2,342개의 국가·식사 연결을 추가했고, 이 중 처음 수록한 조리형은 1,532개다. 현재 83개국 모두에서 식이조건을 적용하기 전 실제 후보가 50개 이상이다. [83개국 이전·현재·부족 수](<../research_notes/71개국 지역 한 끼 보강/국가별 수량.md>) · [음식별 지역과 확인한 원문](<../research_notes/71개국 지역 한 끼 보강/음식별 출처.md>)

[추가 후보와 보류 이유](<../research_notes/71개국 지역 한 끼 보강/country-review.json>) · [케냐 가구 조사 조리서의 쪽별 검토 내역](<../research_notes/71개국 지역 한 끼 보강/케냐 조리서 검토 대기.json>)

## 지역에서 어떻게 먹는지

아카풀코의 페스카도 아 라 타야는 해안가에서 가족이 주문해 나누는 생선구이로, 브라질 피아우이의 마리아 이자베우는 지역의 일요일 점심으로 소개된다. 관광기관이나 식문화 문서가 특정 지역의 주요리로 다룬 메뉴, 가정의 명절 식사, 식당의 인기 주문은 서로 다른 이용 상황이다. 앱에는 확인한 장소와 이용 상황을 표시했다. 식당 자료는 해당 지역 업소의 주문을 보여 주며 전국 섭취 빈도는 측정하지 않았다.

음식 이름·조리형·부분 재료는 음식별 Wikipedia 문서, 지역 식문화 문서의 해당 단락 및 허용한 공공기관 조리 자료에서 확인했다. 공개 지역 음식 안내의 점심·저녁 표시는 음식 문서의 조리형과 함께 대조했다. 단일 재료, 소스, 반찬 위주의 설명, 이름은 비슷하나 조리형이 다른 항목, 원문에 지역 이용이 드러나지 않는 항목은 보류했다. 기존 음식이 해당 지역에서 쓰이는 경우에는 기존 ID를 연결했다.

## 현지 조사에서 음식명과 국가를 확인한 범위

2026-11-25 사용자 승인으로 저자가 조리인이나 조리팀과 함께 현장에서 작성한 전문 요리책도 음식명·국가·재료 근거로 사용한다. 조리인, 장소, 실제 식사 맥락, 저자와 해당 쪽을 함께 기록한다. 도로시 컬로티가 반찰른숙의 캄숙 집에서 먹은 라탄 순 스튜는 그 가정의 찹쌀밥 식사로, 루앙남타 보트랜딩 조리팀이 점심에 자주 낸 아이비고드 잎 두부국수는 그 식당의 조리형으로 표시했다. [반찰른숙 가정의 스튜](https://phakhaolao.la/wp-content/uploads/2024/09/food-from-n-laos-pdf-2019.pdf#page=107) · [보트랜딩의 점심 국수](https://phakhaolao.la/wp-content/uploads/2024/09/food-from-n-laos-pdf-2019.pdf#page=82)

2026-11-23 사용자 승인에 따라, Wikipedia에 독립 문서가 없더라도 공공기관의 현지 조사에서 음식과 지역을 확인했다. 아래 근거는 서로 다른 조사 방식이다. 각 레시피의 식별자·쪽·조사 과정과 공동체는 앱 데이터의 `identityEvidence`에도 기록했다.

- 탄자니아는 성인 식사 조사에 실제 이름과 섭취량이 실린 음식과 같은 코드의 조리표를 맞췄다. 조리표는 여러 조사와 조리책에서 수집한 배합이며, 평균 배합과 구매 장소를 특정 가구의 레시피로 단정할 수 없다. 동우삼바라 산지 우갈리·말린 잔생선·잎채소 한 상은 네 마을의 건기·우기 가구 조사에서 일상 식사로 별도 확인했다. [성인 조사 방법](https://nutritionsource.hsph.harvard.edu/wp-content/uploads/2023/09/Tanzania-Food-Composition-Tables_Sept-2023-Update.pdf#page=243) · [네 마을의 실제 식사](https://link.springer.com/article/10.1007/s12571-024-01469-6)
- 볼리비아는 지역 투표 결과와 후보 지명, 가구 조사에서 요리를 사는 장소, 축제의 식사를 구별했다. 산타크루스 조사에서 파쿠무투 구매자 중 식당을 이용한 비율을 전국 주민의 섭취 빈도로 바꾸지 않았다. 자메이카는 구운 얌과 염장 생선을 금요일 저녁 기록과 맨체스터의 판매 지역에서 함께 확인했다. [산타크루스 조사](https://ice.santacruz.gob.bo/uploads/ICE_habitos_consumo_comidas_tipicasensantacruz_ded1e254ba.pdf) · [맨체스터의 음식](https://www.visitjamaica.com/resort-areas/south-coast/where-to-eat/)
- 쿠바의 FORMATUR 소속 조리·관광학교 교사들이 모은 조리표에서 주요리 표시, 재료와 지역 설명을 함께 읽었다. 히바라의 게살 피자는 팔라다르에서 팔고 트리니다드의 몬동고는 가정에서 먹는다. 생선 수프도 전채로만 기록한 보카 데 카마리오카의 조리형은 추가하지 않았다. [편찬 방법과 지역별 조리표](https://es.scribd.com/document/481687365/CTC-vol-I-pdf)
- 세네갈 네 지역의 현지 연구는 예전과 조사 당시의 점심·저녁을 별도로 기록했다. 베디크·분두의 땅콩가루밥 니앙카탄은 카자망스에서 같은 이름을 쓰는 흰쌀밥과 구별했다. 니아카르의 사흘 식사 조사에는 1999년과 42명이라는 범위를 명시했다. [네 지역 현지 조사](https://doi.org/10.1080/15528014.2024.2310380) · [니아카르 기록](https://horizon.documentation.ird.fr/exl-doc/pleins_textes/2024-04/010024663.pdf)
- 몽골은 학교가 실제 제공한 점심과 여름 배달 주문 자료를 나누어 확인했다. 학교 반탄과 우유 기장죽은 특정 학교 급식, 더블 와퍼는 울란바토르 배달 이용 사례다. [학교 점심 표 2](https://research.ncph.gov.mn/storage/papers/December2023/QdOUdQ6vbbh5a9YTQCbw.pdf#page=43) · [여름 주문 집계](https://ikon.mn/n/3h3x)
- 케냐 정부·FAO는 지역 영양 담당자와 주민 집단의 확인을 거쳐 공동체 구성원이 요리한 음식을 기록했다. 같은 호박 조리형도 미지켄다의 주요리와 바주니의 후식으로 나뉘며 미지켄다의 식사로만 반영했다. [조사 과정](https://www.fao.org/4/i9056en/I9056EN.pdf#page=19) · [조리형과 식사 역할](https://www.fao.org/4/i9056en/I9056EN.pdf#page=50)
- 콜롬비아 문화부의 전통음식 조사표에서 기여자·지역·원조사·메뉴 용도가 있는 기록을 골랐다. 지역 가정의 일상 식사와 특정 행사 음식을 구별했다. 기존 카리브해식 론돈은 새 국가 연결로 중복 계산하지 않았다. [문화부 조사표 안내](https://patrimonio.mincultura.gov.co/Paginas/INVENTARIO-DE-RECETAS-DE-COCINAS-TRADICIONALES-COLOMBIANAS.aspx)
- 과테말라 문화부는 지역 가족과 음식 전승자를 방문해 레시피를 수집했다. 할라파의 로로코 닭요리는 일요일 점심, 케찰테낭고의 쌀 타말은 토요일 저녁으로 기록했다. 산카를로스대의 세 차례 현지 방문에서 주로 아침에 먹는다고 확인한 무슈케는 보류했다. [현지 조사](https://www.sicultura.gob.gt/wp-content/uploads/2024/02/Recetario-F.pdf#page=9) · [로로코 닭요리](https://www.sicultura.gob.gt/wp-content/uploads/2024/02/Recetario-F.pdf#page=57) · [무슈케의 이용 조사](https://ceceg.usac.edu.gt/wp-content/uploads/2024/02/19.pdf)

- 코스타리카는 문화유산 기관과 관광청이 지역별 조리자에게 수집한 조리법에서 가정과 식사 상황을 확인했다. [코스타리카 북부 조사집](https://www.ict.go.cr/es/documentos-institucionales/desarrollo-tur%C3%ADstico/gastronom%C3%ADa/recetarios-de-cocina/1991-ctc7-zona-norte/file.html)
- 칠레 문화부 조사집에서 같은 공동체 식단의 전채와 본식을 구별했다. 토르텔의 소고기와 감자조림에는 본식 표기가 있다. [칠레 문화부 토르텔 식단](https://www.patrimonioinmaterial.gob.cl/sites/www.patrimonioinmaterial.gob.cl/files/2026-02/MCh_2024_digital.pdf#page=66)
- 포르투갈 알가르브 지역개발위원회가 현지 조리자와 함께 기록한 음식은 지역 식사 근거로 등록했다. 개별 메뉴의 전국 섭취 빈도는 미측정이다. [지역 조리 기록](https://www.ccdr-alg.pt/site/sites/default/files/publicacoes/Caderno_sopas_caldos_e_carnes.pdf#page=13)

부탄 정부의 가정 조리 시험에서는 조리자 세 명과 함께 분량·조리 과정을 확인한 노르샤 파, 자샤 파, 코피 촘을 반영했다. 당근 카레는 음식 소개와 재료표의 불일치가 남아 보류했다. [부탄 정부 가정 조리 조사](https://www.moenr.gov.bt/wp-content/uploads/2018/11/Bhutan-eCookbook.pdf)

부탄 왕립학교의 『Seven Gifts』 2021·2023·2024·2025년판에서 가정이 전한 지역, 식사 자리, 조리법을 대조했다. 붐탕 마을에서 주 3회 이상 먹는 쿨레이와 파로 행사에서 주요리로 내는 돼지고기 감자조림은 해당 지역 범위로 기록했다. 쿨레이와 쿠르바는 같은 메밀전으로 한 번만 셌다. 바투는 삼드룹종카르의 새해 아침 조리법과 다른 자료에 나오는 저녁 식사를 구분했다. 필루는 치즈를 고추와 볶은 완성 요리로 수록했다. [부탄 왕립학교 원서 네 권](https://dgi.edu.bt/publications)

모스타르에서는 주민이 직접 조리하고 젊은 참가자가 배운 기록과 헤르체고비나 관광청의 조리형 설명을 함께 읽었다. 콜라드에 다진 고기를 싼 야프라크와 포도잎에 허브·쌀을 싼 사르마는 이름, 잎, 속재료와 조리자를 구분했다. 가나에서는 케이프코스트 가정의 요일별 점심·저녁과 라 지역 축제의 크포크포이를 구분했다. 탄자니아는 도도마 가정의 조리 일지와 잔지바르의 두 가정 방문 자료에서 어떤 음식을 먹었는지 확인했다. [모스타르 원서](https://www.mostar.ba/storage/2023/02/Pricam-ti-pricu-o-mostarskoj-kuhinji-final-2-1.pdf) · [가나 가정 식사표 5.7](https://eprints.bournemouth.ac.uk/16415/1/Frempong%2C_Augusta_Ph.D.THESIS_MARCH_2010.pdf) · [도도마 가정 조리 일지](https://mecs.org.uk/wp-content/uploads/2022/10/Cooking-Diaries-Study-Performed-in-the-City-of-Dodoma-Tanzania.pdf)

우크라이나의 자시파나 카푸스타에는 스트리이 지역에서 평일과 결혼식에 모두 차린다는 근거가 있다. 멜리토폴 카라임 공동체의 에트 아야클라크에는 지역 조리자와 정오 가족 식사 기록이 있다. [우크라이나 문화부의 지역 식사 기록](https://mincult.gov.ua/news/zasypana-kapusta-vidteper-nematerialna-kulturna-spadshhyna-ukrayiny/) · [카라임 공동체 조리 기록](https://authenticukraine.com.ua/en/blog/tradicii-prigotuvanna-et-aaklak-karaimskij-pirizok-z-masom)

호주의 가정 식사 조사는 메뉴별 주간·격주·월간 섭취 응답을 구분한다. 뉴질랜드에서 사용한 오클랜드 명단은 공개 추천을 받은 후 지역 심사를 거쳐 식당과 메뉴를 특정한다. 이런 지역 후보에는 그 식당에서 주문한 이름을 함께 남겼다. [호주 주요 식사 조사](https://www.mlahealthymeals.com.au/globalassets/mla-healthy-meals/3.research/reports/main-meal-repertoires.pdf) · [오클랜드 선정 방식](https://www.aucklandnz.com/iconic-eats-2025/about)

라호르는 키네어드 여자대학 식품과학 연구진이 423가구에 물어 확인한 메뉴만 수록했다. 예를 들어 감자·달걀 카레는 350가구에서 언급했다. 레바논대는 점심·저녁 식사 때 자주 먹는 30가지 음식을 선정해 다섯 지역에서 150개 시료를 수집했다. 재료는 같은 보고서의 부록 3에서 메뉴별로 확인했다. [라호르 가정 조사](https://pu.edu.pk/images/journal/SAJPH/PDF/3_v3_1_24.pdf#page=5) · [레바논 선정과 수집](https://ul.edu.lb/sites/default/files/2021-06/20210422LURePaReport.pdf#page=16) · [레바논 재료표](https://ul.edu.lb/sites/default/files/2021-06/20210422LURePaReport.pdf#page=62)

네팔은 관광청·현지 요리사 위원회의 시연 조리집에서 주요리로 지정한 조리형을 골랐다. 헬싱키는 학교 급식 선호 조사에서 음식명이 확인된 피시 핑거·버터 치킨·시금치 팬케이크에 시내 급식이라는 범위를 표시했다. 대만과 오스트리아는 현지어 주요리 목록과 개별 음식 문서를 대조했다. [네팔 조리 시연과 선정](https://trade.ntb.gov.np/wp-content/uploads/2018/05/Experience_Nepal_Globalizing_Nepalese_Heritage_Cuisine_Recipe_Book.pdf#page=4)

에콰도르 관광부의 지역별 음식 지도는 각 조리형이 어느 주에서 어떻게 차려지는지 기록한다. 예를 들어 모로나산티아고의 슈아르식 아얌파코는 닭고기를 잎에 싸 익히고 카사바를 곁들인다. [음식 지도](https://www.cancilleria.gob.ec/wp-content/uploads/sites/86/2021/06/Mapa-gastron%C3%B3mico-espa%C3%B1ol.pdf#page=30)

사우디 식약청은 요리예술위원회가 전국 지역 주민을 대상으로 조사한 130가지 조리법을 수록했다. 메디나의 병아리콩 양고기밥, 동부의 새우와 부순 밀 등 지역을 특정했다. 재료와 상차림은 조리법 쪽에, 조사 설계는 8쪽에 연결했다. [현지 조사와 조리 검증](https://www.sfda.gov.sa/sites/default/files/2026-04/SFCT-E.pdf#page=8) · [새우와 부순 밀](https://www.sfda.gov.sa/sites/default/files/2026-04/SFCT-E.pdf#page=124)

네덜란드는 지역별 주요리와 전국의 점심·저녁 주문 조사를 함께 확인했다. 드렌터 양고기 수프는 한 끼 수프로 기록됐고, 참치 샌드위치는 점심 주문 상위 목록에 있다. 아일랜드 가정의 저녁 식사 조사에서는 음식군의 순위와 개별 메뉴의 섭취율을 구별했다. [네덜란드 점심 조사](https://www.thuisbezorgd.nl/deals/het-grote-lunch-onderzoek/) · [아일랜드 식품위원회 가정 조사](https://www.bordbia.ie/industry/news/press-releases/what-ireland-ate-last-night/)

가나 북부 타말레는 12가구의 두 계절 식사일지와 조리 관찰을 바탕으로 했다. 동부콩 푸딩은 한 냄비 식사, 케나프 잎 수프는 주식과 곁들이는 주요리로 기록했다. 푸딩용 소스의 생선가루와 대안인 땅콩가루를 선택 재료로 분리했다. [조사 방법](https://nutritionconnect.org/sites/default/files/2021-02/eb0268_Traditional%20recipes%20from%20the%20Northern%20Region%20of%20Ghana.pdf#page=6) · [재료와 곁들임](https://nutritionconnect.org/sites/default/files/2021-02/eb0268_Traditional%20recipes%20from%20the%20Northern%20Region%20of%20Ghana.pdf#page=10)

노르웨이는 보스의 성탄 양머리, 베르겐의 생선 점심과 발드레스에서 염장 고기를 곁들이는 사워크림 죽을 구분했다. 오슬로에서 확인한 외국 음식에는 해당 업소의 인기 주문 범위를 표시했다. [보스의 가정·지역 조사](https://www.visitnorway.com/things-to-do/food-and-drink/smalahove/) · [발드레스 지역 기록](https://www.visitnorway.com/listings/vasetstolen-homemade-meals/18878/)

캄보디아 시엠레아프는 VISIDA 연구진이 공개한 가정 조리 기록 862건에서 이름·별도 가구·재료 행을 대조했다. 각 메뉴의 표시 재료는 지정한 한 가구의 조리형이다. 공개 파일에는 식사 시각이 없어, 점심·저녁의 가정식 구성은 별도 식문화 연구와 대조했다. 프놈펜 등에서 해외 유래 메뉴를 확인한 경우, 해당 지점이 공개한 인기 주문을 별도로 표시했다. 세네갈 콜다에서는 가구가 식사 시간대에 직접 꼽은 음식과 지역 전통식으로 꼽은 음식을 구별했다. 모로코 WIPO·OMPIC 조사는 현지 전문가 화상 인터뷰와 지역별 목록을 활용했다. 계획했던 마을 방문은 취소됐으며 전국 섭취 빈도를 측정한 자료가 아니다.

체코 운호슈티 학교가 학생 326명에게 물은 급식 선호도에서 볼로네제 스파게티가 1위였다. 과일 경단과 사과 빵구이는 한 항목으로 조사돼 두 음식의 선호율을 나누지 않았다. 보헤미아·모라비아의 과일 경단은 점심·저녁 식사와 디저트로 모두 먹는다는 관광청 설명도 확인했다. [학교의 원자료](https://www.zsunhost.cz/wp-content/uploads/2025/11/Skolni-jidelna-pruzkum.pdf) · [식사 역할](https://www.visitczechia.com/en-us/things-to-do/places/gastronomic-tourism/czech-cuisine-and-regional-products/g-summer-fruit-dumplings)

탄자니아 파레의 마칸데는 지역 식사 기록과 탄자니아 식품성분표의 조사 조리형 525번·성인 섭취 분량을 대조했다. 하야의 바나나와 콩 요리는 카게라의 한 끼로 표시했다. [마칸데 조리형](https://nutritionsource.hsph.harvard.edu/wp-content/uploads/2023/09/Tanzania-Food-Composition-Tables_Sept-2023-Update.pdf#page=218) · [성인 섭취 분량](https://nutritionsource.hsph.harvard.edu/wp-content/uploads/2023/09/Tanzania-Food-Composition-Tables_Sept-2023-Update.pdf#page=255)

자다르 관광청은 갑오징어 리소토를 결혼식에서는 전채, 일상에서는 주요리라고 구분한다. 크르크섬 양고기 슈를리체는 관광청이 기록한 축하 식사와 두 식당의 실제 메뉴를 대조했다. 자그레브의 외래 메뉴는 각 업소의 인기 주문 범위로 표시했다. [자다르의 일상 식사](https://zadar.travel/news/black-cuttlefish-risotto-at-the-bruschetta-restaurant-in-zadar) · [크르크섬 조리 기록](https://krk.hr/en/gastronomy/traditional-dishes-from-krk/)

예루살렘의 금요일 점심 만두국은 비트 국물 셀렉과 새콤한 근대 국물 하무스타의 원문을 따로 확인했다. 표시 재료는 각 조리자가 설명한 조리형에 연결했다. [아시프의 하무스타](https://asif.org/en/recipes/kubbeh-hamusta/) · [아시프의 셀렉](https://asif.org/en/recipes/kubbeh-selek-beet-broth-kubbeh/)

아일랜드 식품위원회의 가정 저녁 식사일지에는 피시 파이와 칠리 콘 카르네가 각각 기록돼 있다. 세르비아의 린플라이시는 보이보디나의 일요일 점심이고, 베오그라드 식당에서 자주 주문한 추프테는 토마토소스 고기완자에 으깬 감자를 곁들인다. 배달 자료에서 인기 주문으로 확인한 메뉴에는 업소와 실제 주문명을 표시했다. [아일랜드 가정 저녁 식사일지](https://www.bordbia.ie/globalassets/bordbia2020/industry/insights/new-publications/what-ireland-ate-last-night-february-2020.pdf) · [노비사드의 일요일 점심](https://www.plavafrajla.rs/) · [베오그라드 식당의 인기 메뉴와 조리 설명](https://wolt.com/en/srb/belgrade/restaurant/restoran-banija)

볼리비아 치키타니아의 조리 조사팀은 세 지역에서 33명을 면담하고 61건의 설문을 수집했다. 소파 타파다는 쌀 사이에 말린 고기를 채운 가족 모임 음식이다. 식사 시간과 판매 기록을 따로 읽어, 과거 명절 정오에 먹던 풍습과 현재 지역적 인지도를 구분했다. [조사 방법](https://cepac.org.bo/wp-content/uploads/2021/07/Libro-CEPAC-Patrimonio_compressed-01.pdf#page=60) · [소파 타파다의 식사 시간](https://cepac.org.bo/wp-content/uploads/2021/07/Libro-CEPAC-Patrimonio_compressed-01.pdf#page=80)

이전 단계에서 이름만 달리 수록한 쿠바 로파 비에하와 자메이카 치킨 카레는 각 나라의 추첨에서 하나씩만 센다. 기존 레코드와 검수 이력은 보존했다.

파나마에서 먹는 아레파와 카차파는 현지 업소의 메뉴명과 이용자 선호 순위를 대조했다. 카차파의 음식 문화는 베네수엘라로, 검색 목적지는 파나마로 표시한다. 파나마의 타말은 현지 독자 2,137명이 참여한 조사에서 확인했다. 잎에 싼 것과 냄비에 익힌 것을 중복으로 세지 않았다. [파나마 독자 조사](https://www.prensa.com/cultura/sancocho-favorito-comidas-gastronomia-panamena_0_4338316231.html)

## 마지막 세 나라에서 확인한 메뉴

탄자니아 이링가·도도마의 농가 조사에서는 동부콩 요리를 우갈리나 밥과 함께 점심·저녁으로 먹는다고 기록했다. 몽골에서는 울란바토르 주민이 단골 식당에서 먹은 노고토이 숄을 현지 음식명 연구와 대조했다. 피지에서는 수바 식당의 인기 오리 커리와 부치 사우스 가정의 오리 커리를 한 후보로 연결했다. 가정에서 곁들인 달·푸리·밥은 그 집의 한 상으로 설명했다. [탄자니아 농가 조사](https://www.suaire.sua.ac.tz/server/api/core/bitstreams/32ecf21d-d8ee-4d9e-80e3-bee1ce54e0ba/content) · [피지의 오리 커리 현장 기록](https://andhyblake.com/eating-with-mark-wiens-in-fiji-part-1/)

## 식이조건과 실제 추첨

새 조리형 1,532개에는 출처가 연결된 재료 항목 6,039개를 기록했다. 확인한 일부 재료만으로 식이 적합 판정을 만들지 않았다. 새 조리형은 기본 한 끼에서 뽑을 수 있고, 식이조건을 켜면 해당 조리형의 필수 충돌은 제외, 미검수 조건은 탐색에서도 보류한다. 기존 식이 검수와 보류 기록은 유지한다. 자동 검사 129개가 모두 통과했다. 83개국 각각에서 기본 추첨 목록의 고유 음식 ID와 표시 수가 일치하고 50개 이상인지 확인했다. 새 조리형의 9개 식이조건 처리, 현장 요리책의 출처 표시와 재료 역할, 같은 음식의 나라별 검색명을 함께 점검했다.

[앱 적용 데이터](../mvp/food-roulette/public/data/meal-expansion-46.json) · [실제 후보 검증](../mvp/food-roulette/tests/regional-meals.test.js)
