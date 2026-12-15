# 신규 표본 식이 의미 독립 검수

검수일: 2026-11-03. 담당: other_regions 연구 에이전트. 국가 음식 추가 수집은 마감한 상태에서 수행한 정확성 검수다. 이 파일은 전체 식품 안전성 인증이나 모든 Wikipedia 문장 재검증 완료 선언이 아니다.

## 범위와 기준

- 세 지역 additions의 초기 신규 구성 655개(AS220/EU295/OT140)를 대상으로 negativeFindings의 optionId·ingredientIds·presence·명명 재료 의미를 대조했다. 구조 참조 검사는 전체에 적용하고, 의미가 불명확하거나 교정이 필요한 재료는 해당 Wikipedia 본문을 다시 열었다. EU 담당의 독립 중복 정리로 이후 신규 구성 수가 바뀔 수 있다.
- 현재 앱에서 사용하는 9개 원료 제외 조건만 검수했다. E001: 동물 몸체·달걀·유제품·꿀, E002: 동물 몸체/도축 유래, E003: E002+조류 달걀, E004: E002+유제품, E005: 육상 포유류·조류 몸체, P001: 돼지 몸체, P002: 소 몸체(우유 제외), P003: 어류·갑각류·연체동물, P008: 명시 allium.
- 기준은 [policy.js](../../mvp/food-roulette/src/policy.js)의 기존 참조 프로필이다. E005는 REF2_005, P001은 REF2_055, P002는 REF2_049 범위다. P008의 기본 REF_P008_v1은 마늘·양파만 포함하므로 scallion/leek/chive를 같은 근거로 판정할 수 없었다. 상위 통합 담당이 이번 stage에 한정해 기존 REF2_044(garlic/onion/scallion/leek/shallot/chive)를 선택하도록 교정한다.
- OR·optional·typical·정체 불명 소스/제품을 확정 재료로 바꾸지 않는다. 품명에 chicken이 있더라도 제품 배합은 추정하지 않는다. 모든 제외는 기록된 부분 구성에 한정하며, 미기재 재료 부재·업소 적합·TRUE는 생성하지 않는다.
- 알레르기, 글루텐, 할랄·코셔, 영양량, 교차접촉, 실제 업소, 사용자별 매개변수는 이번 9개 참조 범위에 포함하지 않는다. 이 조건들은 미확인을 유지한다. 새로운 runtime 키워드 분류기는 만들지 않았다.

## 검출과 교정

|항목|최초 검출|처리·현재 상태|
|---|---|---|
|EU egg→E002 및 butter/cheese/cream→E003|24개 음식, 잘못된 재료-옵션 참조 27건|담당에게 전달. 현재 다시 읽은 EU snapshot에서 해당 잘못된 참조 0건; egg는 E001/E003, dairy는 E001/E004.|
|EU core 동물 및 allium 누락|P003 전체 0건, 명시 allium 40개 음식 누락, 일부 직접 동물종 누락|담당이 직접 명명된 core 재료별 보강. 최신 snapshot의 P003/P008는 아래 표. 복합제품은 자동 상속하지 않음.|
|AS core 동물 E001 누락|상위 담당이 최초 약62건 검출해 별도 교정 중이었음|이 독립 검수 시작 snapshot에서는 일반 육류·어패류 E001 보강 확인. 본 검수 자체의 신규 검출 건수로 합산하지 않음.|
|AS 추가 누락 후보|AS113 chicken curry, AS176/211/214 egg noodles, AS083 fishcake, AS097 fish balls, AS022 salmon roe|담당에게 원문·범위와 함께 전달. salmon roe는 조류 egg로 취급하지 않는다. AS015/024 OR 재료는 보류 유지.|
|OT P008 초기 누락|31개 음식에서 core 표기 allium에 P008 없음|원문 재대조 후 25개만 P008 추가. 나머지 6개는 보통 사용/예시 문맥이라 typical로 낮춤.|
|OT083 fish stock|5개 조건에 복합 육수가 직접 FALSE 근거로 연결됨|E001/E002/E003/E004/P003 근거에서 stock ingredient 참조 제거, 각각 unresolved 기록. 같은 음식의 별도 갑각류·연체동물 근거는 유지.|
|OT106 generic seafood→P003|페루 절은 seafood만 명시; 콜롬비아 절의 종 목록에는 거북도 있어 상속 불가|P003 FALSE 1건 제거·unresolved. OT105/107도 generic seafood 참조는 제거하지만 독립 fish/squid core가 있어 P003 결과 유지.|
|EU279 goose fat→E005|E001~E004만 있고 육상 동물 몸체 제외 누락|Truffade 원문 주요재료/조리 문장 확인 후 담당에게 전달. 별도 선택 lardons와 구분.|

## OT 실제 교정 25개

다음은 원문을 다시 읽고 직접 명시된 부분 구성에 한정해 P008를 보강한 음식이다. 목록의 모든 양파/마늘이 모든 식당 조리법에서 필수라는 주장은 하지 않는다.

|음식 ID|음식|판정 근거 재료|Wikipedia 원문|
|---|---|---|---|
|WP7_OT_014|Alexandrian liver sandwich|garlic|[본문](https://en.wikipedia.org/wiki/Egyptian_cuisine)|
|WP7_OT_017|Algerian chakchouka|onions|[본문](https://en.wikipedia.org/wiki/Algerian_cuisine)|
|WP7_OT_023|Tchou|onions|[본문](https://en.wikipedia.org/wiki/Senegalese_cuisine)|
|WP7_OT_029|Fish in lolo|onions, garlic|[본문](https://en.wikipedia.org/wiki/Fijian_cuisine)|
|WP7_OT_030|Colombian sopa de lentejas|onion, garlic|[본문](https://en.wikipedia.org/wiki/Colombian_cuisine)|
|WP7_OT_034|Pastel de choclo|onions|[본문](https://en.wikipedia.org/wiki/Chilean_cuisine)|
|WP7_OT_055|Filé à Osvaldo Aranha|garlic|[본문](https://en.wikipedia.org/wiki/Brazilian_cuisine)|
|WP7_OT_059|Seco de cabrito|garlic|[본문](https://en.wikipedia.org/wiki/Peruvian_cuisine)|
|WP7_OT_086|Bolivian sopa de maní|onion, garlic|[본문](https://es.wikipedia.org/wiki/Sopa_de_man%C3%AD_(Bolivia))|
|WP7_OT_087|Trancapecho|onion|[본문](https://es.wikipedia.org/wiki/Trancapecho)|
|WP7_OT_089|Jocón|onion|[본문](https://es.wikipedia.org/wiki/Gastronom%C3%ADa_de_Guatemala)|
|WP7_OT_090|Run down / rondón|onion|[본문](https://en.wikipedia.org/wiki/Run_down)|
|WP7_OT_094|Tunisian stuffed peppers|onion|[본문](https://fr.wikipedia.org/wiki/Cuisine_tunisienne)|
|WP7_OT_102|Encocado|garlic, onion|[본문](https://es.wikipedia.org/wiki/Encocado)|
|WP7_OT_112|Australian apricot chicken|onion|[본문](https://en.wikipedia.org/wiki/List_of_Australian_and_New_Zealand_dishes)|
|WP7_OT_114|Australian ki si min|onion|[본문](https://en.wikipedia.org/wiki/List_of_Australian_and_New_Zealand_dishes)|
|WP7_OT_115|Cauche de queso|onion|[본문](https://es.wikipedia.org/wiki/Cauche)|
|WP7_OT_123|Carne en su jugo|onion|[본문](https://es.wikipedia.org/wiki/Carne_en_su_jugo)|
|WP7_OT_124|Discada|onions|[본문](https://en.wikipedia.org/wiki/Discada)|
|WP7_OT_125|Cemita poblana sandwich|onion|[본문](https://es.wikipedia.org/wiki/Gastronom%C3%ADa_de_Puebla)|
|WP7_OT_132|Otong soup|onion|[본문](https://en.wikipedia.org/wiki/Otong_soup)|
|WP7_OT_134|Pollo chijaukai|scallion|[본문](https://es.wikipedia.org/wiki/Pollo_chijaukai)|
|WP7_OT_136|Arroz con pato|garlic|[본문](https://es.wikipedia.org/wiki/Arroz_con_pato)|
|WP7_OT_137|Caldo de gallina peruano|scallion|[본문](https://es.wikipedia.org/wiki/Caldo_de_pollo)|
|WP7_OT_142|Menestrón peruano|onion, garlic|[본문](https://es.wikipedia.org/wiki/Minestrone)|

## OT 보통 사용·예시를 확정 재료로 취급하지 않은 6개

|ID|음식|원문 의미와 조치|
|---|---|---|
|WP7_OT_006|Nigerian pate|Nigerian cuisine: mostly combined vegetable group; core 확정 대신 typical. [본문](https://en.wikipedia.org/wiki/Nigerian_cuisine)|
|WP7_OT_048|Pico y pala|Dominican Republic cuisine: usually cooked with; typical 향미 재료. [본문](https://en.wikipedia.org/wiki/Dominican_Republic_cuisine)|
|WP7_OT_076|Rabada brasileira|Rabada: como로 열거한 야채 예시이며 필수 재료 확정 아님. [본문](https://pt.wikipedia.org/wiki/Rabada)|
|WP7_OT_079|Costa Rican gallo pinto|Costa Rican cuisine: entre los que se pueden citar 조미료 예시. [본문](https://es.wikipedia.org/wiki/Gastronom%C3%ADa_de_Costa_Rica)|
|WP7_OT_080|Costa Rican arroz con pollo|Costa Rican cuisine: como로 열거한 향신채 예시. [본문](https://es.wikipedia.org/wiki/Gastronom%C3%ADa_de_Costa_Rica)|
|WP7_OT_104|Fijian rourou stew|Lūʻau Fiji 절: commonly used aromatics; 모든 구성 필수 아님. [본문](https://en.wikipedia.org/wiki/L%C5%AB%CA%BBau_(food))|

이 6개는 음식 채택을 취소한 것이 아니다. 해당 향미 재료의 presence만 보수적으로 낮췄으며 P008 미판정은 allium이 없다는 뜻이 아니다.

## 복합·범위 경계의 원문 재검토

- [Truffade](https://en.wikipedia.org/wiki/Truffade)는 거위 지방 조리를 직접 명시한다. 반면 lardons는 추가할 수 있는 것으로 서술되어 선택 재료다.
- [Lomi](https://en.wikipedia.org/wiki/Lomi)와 [Maharashtrian cuisine](https://en.wikipedia.org/wiki/Maharashtrian_cuisine)는 각각 달걀면 및 Kombdi vade의 닭카레 구성을 직접 명명한다. AS 담당에게 한정된 판정 보완 후보로 전달했다.
- [Fish ball](https://en.wikipedia.org/wiki/Fish_ball)·[Fishcake](https://en.wikipedia.org/wiki/Fishcake)의 구성 정의는 어류 살/페이스트를 설명한다. 이 문서 정의가 특정 접시의 모든 가공품 성분을 보증하지 않으며, 달걀·유제품까지 일괄 상속하지 않는다.
- [Soto](https://en.wikipedia.org/wiki/Soto_(food))의 Lamongan 부분은 prawn cracker powder를 명명하지만 상세 제품 배합을 새로 확정하지 않는다. OR meat와 동반 양념을 전부 mandatory로 만들지 않는다.
- [Costa Rican cuisine](https://es.wikipedia.org/wiki/Gastronom%C3%ADa_de_Costa_Rica)의 Puntarenas 절은 해당 밥·수프의 새우·오징어·문어·홍합·조개·굴을 열거한다. OT083의 seafood 범위는 이 갑각류·연체동물 범위로 명시했고 fish stock을 근거에서 제외했다.
- [Arroz con mariscos](https://es.wikipedia.org/wiki/Arroz_con_mariscos)의 콜롬비아 재료 목록을 페루 구성에 복사하지 않았다. OT106은 일반 seafood로 E001~E004 근거만 유지하며 P003 세 분류 일치 여부는 보류했다.
- [Parihuela](https://es.wikipedia.org/wiki/Parihuela_(sopa))·[Jalea](https://en.wikipedia.org/wiki/Jalea)는 각각 별도 fish, fish/squid 구성을 명시하므로 generic seafood를 P003에서 빼도 그 구체 재료 근거는 남는다.
- [호주·뉴질랜드 음식 목록](https://en.wikipedia.org/wiki/List_of_Australian_and_New_Zealand_dishes)의 apricot chicken에는 별도 onion과 onion soup packet mix가 함께 명시된다. P008는 별도 onion에만 연결한다. Ki si min의 chicken noodle soup mix는 상세 배합 미확인 상태를 유지한다.
- [Timpusca](https://es.wikipedia.org/wiki/Timpusca)의 veal/lamb/chalona는 본문에서 함께 나열하며 OR가 아니었다. [Patasca](https://es.wikipedia.org/wiki/Patasca)의 Peru 절은 소고기와 내장, 일부 지역 양머리를 구분한다. 현재 부분 구성에서 소고기 전체 또는 선택 머리를 새로 상속하지 않는다.
- [Ofe akwụ](https://en.wikipedia.org/wiki/Ofe_akw%E1%BB%A5)의 주요재료 표는 고기·훈제생선·말린생선·가재를 명시한다. 보통 쓰는 ogiri는 별도 항목으로 분리되어 자동 추가하지 않았다.

## 스냅샷과 참조 검사

최초 snapshot SHA256:

- asia: 음식 220, negative finding 688, `ea91a4e9d7b72500202e3ea5359c0fdd663fc24bd6e62a2687fbf89e32d56ae3`
- europe: 음식 295, negative finding 450, `6fed0adcb500d47c283cb3b6830af5f051ec0d02e87089030eec8e9db4bb31fe`
- other: 음식 140, negative finding 499, `2fc0dc1f04b855808fb9148f46e6110b39c8e904bbf39206c4e1d682d7b7b64a`

아래 수치는 마지막 파일 재열람 시점의 정적 데이터 집계이며 실제 업소 적합성 수가 아니다.

|지역|신규 음식|negative findings|non-core 참조|OR 직접 참조|E001/E002/E003/E004/E005|P001/P002/P003/P008|
|---|---:|---:|---:|---:|---|---|
|asia|220|695|0|0|141/132/137/136/69|17/12/40/11|
|europe|291|919|0|0|202/162/170/194/68|23/22/36/42|
|other|140|523|0|0|101/94/98/98/54|7/24/22/25|

현재 SHA256:

- asia: `b7e1381341133bb79b9e88649763aed9e9942fd79855527ff36a0ccf0009fac3`
- europe: `575e5bdabf3f976de4a1b4f2e43000817622681f6b98144cca0d0f0ccbf3e0b2`
- other: `00fd441b5d4b42109a4499e67a711c46e58ea995432cd5fba7fc2484e92af2d6`

## 남은 한계와 재현

- AS/EU는 각 담당이 수정 중이며 해당 파일을 이 검수자가 직접 바꾸지 않았다. 담당 교정 이후 상위 통합에서 파일 hash·프로필·참조 검사를 다시 수행해야 한다.
- 모든 655개 음식의 원문 전체를 이번 단계에서 다시 읽은 것은 아니다. 구조 검사는 전수, 재료별 의미 대조는 명시 raw와 기존 프로필, 원문 재열람은 발견 후보·범위 경계·OT allium 31개 후보 중심이다. 본문 자체의 오류나 주석 품질, 실제 레시피 변화는 남는다.
- 일부 named dairy(예 fior di latte/brocciu/kajmak)와 가공육의 구체 동물종은 단어 사전 추정으로 확정하지 않았다. EU 담당에게 원문이 직접 치즈/유제품·동물종을 명시하는지 확인할 후보를 전달했다.
- 동일한 참조 결과라도 근거 ingredient 참조가 틀릴 수 있으므로 음식 단위 결과 수만 보지 않고 재료-옵션 연결을 검사했다.
- OT 교정 재현은 other_build.py → other_finalize.py → other_dietary_semantic_fix.py 순서다. 마지막 파일은 이번 조사 ID를 명시한 일회성 정적 정확성 교정이며 앱 실행 분류기가 아니다.
- 과거 catalog/final/fifth 연구 원본과 국가 선택 수는 변경하지 않았다. 신규 음식·나라 수를 늘리지 않았으며 TRUE를 생성하지 않았다.

## 추가 원문 확인과 통합 인계

- EU의 기존 동일 원문을 재열람했다. [Neapolitan cuisine](https://en.wikipedia.org/wiki/Neapolitan_cuisine)은 fior di latte를 우유로 제조한다고 명시하며 gnocchi/parmigiana 구성에도 연결한다. [Cuisine of Corsica](https://en.wikipedia.org/wiki/Cuisine_of_Corsica)는 brocciu를 치즈로, [Serbian cuisine](https://en.wikipedia.org/wiki/Serbian_cuisine)는 kajmak를 유제품 절에서 명시한다. [Italian-American cuisine](https://en.wikipedia.org/wiki/Italian-American_cuisine)은 해당 Alfredo의 Parmigiano Reggiano를 치즈로 직접 설명한다. 담당에게 E001/E004만 보완하도록 전달했으며 P002 소 몸체 제외로 확장하지 않는다.
- 상위 통합 담당은 이번 stage만 P008=REF2_044로 지정했고, 단일 core 직접 재료 회귀 검사와 임시 통합 성공을 전달했다. 이 독립 검수자가 그 통합 명령을 직접 실행한 것으로 서술하지 않는다.
- 이번 검수는 **이번 신규 자료의 9개 식이 참조 조건**에 국한한다. 과거 전체 카탈로그 재감사, 원문 전수 재검증, 실제 음식점 안전성 검증은 완료하지 않았다.

## 최종 고정 확인

EU 담당의 마지막 교정 저장 통지를 받은 뒤 세 지역 파일을 다시 읽었다. 최종 신규 구성은 651개(AS220/EU291/OT140)다. 잘못된 달걀·유제품 연결, coconut milk의 동물성 오인, 존재하지 않는 ingredient 참조, non-core/OR의 직접 FALSE 참조, 동일 음식의 옵션-재료 중복 연결 검사에서 검출 0건이다. 이것은 열거한 검사 범위의 통과이며 모든 재료의 의미가 완전히 검증되었다는 뜻은 아니다.

|지역|음식|negative findings|최종 SHA256|
|---|---:|---:|---|
|asia|220|695|`b7e1381341133bb79b9e88649763aed9e9942fd79855527ff36a0ccf0009fac3`|
|europe|291|934|`6548b263ada5439c654e279d7a2f49e1e388a6732ad31a355020ce0313425ce6`|
|other|140|523|`00fd441b5d4b42109a4499e67a711c46e58ea995432cd5fba7fc2484e92af2d6`|

EU279 goose fat→E005, EU038 oxtail→E005/P002, fior di latte·brocciu·kajmak·Parmigiano Reggiano→E001/E004의 최종 ingredient 연결을 확인했다. EU 담당이 oxtail 정의 원문을 별도로 확인했으며 그 신규 출처를 식사 빈도 근거로 사용하지 않는다. 기존 27개 잘못된 egg/dairy 참조는 남아 있지 않다.

독립 QA는 이 최종 snapshot으로 고정한다. 이후 입력이 바뀌면 상위 통합 담당이 해당 hash 차이를 확인하고 변경 범위만 재검수해야 한다. 국가·음식 추가 수집은 수행하지 않았다.
