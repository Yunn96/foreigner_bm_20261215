# 위키백과 음식 3차 다양성 확장 — 아프리카·미주·오세아니아

2026-10-29. 기존 627개를 보존하고 **166개 신규 명명 구성**을 추가할 수 있도록 원본을 작성했다. 모든 구성은 partial·production_eligible=false이며 식이 적합 음식 수를 뜻하지 않는다.

## 1. 어떤 음식 범위를 보강했는가

### Takeaway

구체 명명 음식과 출처의 조합을 넓혔다. 수량과 중복 검사의 기준은 [원본 JSON](other_regions_delta.json)의 metadata·coverage이다.

### Cited Findings

| 주 담당국 | 신규 구성 | 공유 음식 포함 국가 연결 증가 |
|---|---:|---:|
| 모로코 (MA) | 15 | 15 |
| 에티오피아 (ET) | 12 | 12 |
| 나이지리아 (NG) | 15 | 16 |
| 가나 (GH) | 12 | 12 |
| 이집트 (EG) | 15 | 15 |
| 남아프리카공화국 (ZA) | 14 | 14 |
| 멕시코 (MX) | 13 | 14 |
| 브라질 (BR) | 13 | 15 |
| 페루 (PE) | 16 | 16 |
| 아르헨티나 (AR) | 11 | 12 |
| 미국 (US) | 15 | 15 |
| 오스트레일리아 (AU) | 10 | 10 |
| 뉴질랜드 (NZ) | 5 | 10 |

아프리카에서는 곡물·콩·잎채소·스튜·지역 간식을, 미주에서는 지역 수프·토르티야 조합·옥수수 조리·샐러드 등을 보강했다. 호주·뉴질랜드는 기존 디저트 편중을 고려해 생선튀김·소시지 롤·감자 조각 튀김·식사 빵과 마오리 발효·찐 음식에 우선순위를 두었다.

확인된 예시는 [가나 음식](https://en.wikipedia.org/wiki/Ghanaian_cuisine)의 콩·곡물·잎채소 관련 명명 음식, [Abará](https://pt.wikipedia.org/wiki/Abar%C3%A1)의 찐 동부콩 조합, [페루 음식](https://en.wikipedia.org/wiki/Peruvian_cuisine)의 지역 요리, [Scone 뉴질랜드 절](https://en.wikipedia.org/wiki/Scone#New_Zealand)의 치즈 스콘, [Toroī](https://en.wikipedia.org/wiki/Toro%C4%AB)의 홍합·잎채소 발효 구성이다. 원문 전체를 레시피로 간주하지 않았다.

분류 태그별 건수(복수 분류): biscuit 2, bread 23, breakfast 2, cake 4, dairy 12, dessert 21, dip 1, egg 6, fruit 4, grain 42, legume 19, meat 58, pancake 1, pasta 1, pastry 4, pie 3, porridge 4, salad 9, sauce 1, seafood 10, snack 12, soup 17, starch 12, stew 13, vegetable 36.

### Inferences

한 나라에 연결되는 공유 음식은 전체 고유 음식 수에서 한 번만 센다. 뉴질랜드 단독 신규가 5개인 공백을 공유 음식이나 디저트 추가로 감추지 않았다.

### Gaps

구체 식당·전체 배합·현지 검수는 확보하지 않았다.

## 2. 어떤 식이 근거를 확보했는가

### Takeaway

직접 명시된 core 원료와 고정 참조 프로필 사이의 FALSE 561개, 선택·변형·미확인 배합에 관한 UNKNOWN 383개를 기록했다. TRUE는 0개다. 이는 119개 옵션 전체의 완료 판정이 아니며 통합 단계에서 나머지는 UNKNOWN으로 확장한다.

### Cited Findings

[원본 JSON](other_regions_delta.json)의 고정 참조 평가에서 FALSE 분포: A001 29, A002 12, A003 3, A004 2, A006 4, A007 5, A008 2, A009 3, A010 1, A012 1, A015 27, E001 98, E002 65, E003 75, E004 92, E005 38, P001 5, P002 12, P003 10, P008 25, P009 16, P016 36.

E001–E005 외에 우유·달걀·땅콩·견과·밀·어류·갑각류·연체류·참깨·셀러리 등 실제 명시된 원료, 포유류 원료의 좁은 A015 하위조건, 돼지고기·쇠고기·수산물·양파/마늘·지정 고추·지정 지하부 원료에 대한 고정 회피 프로필을 사용했다. 기록된 프로필에는 대상·범위·예외 미평가를 명시했다. 개인 임상 적합성·허용량·인증·교차접촉·실제 메뉴는 UNKNOWN이다.

예컨대 [Sweet potato pie](https://en.wikipedia.org/wiki/Sweet_potato_pie)의 직접 명시 우유·달걀은 원료 충돌 근거가 된다. 반면 [Green bean casserole](https://en.wikipedia.org/wiki/Green_bean_casserole)의 cream of mushroom soup, [Hot Brown](https://en.wikipedia.org/wiki/Hot_Brown)의 Mornay sauce는 복합 원료명만으로 하위 우유·밀을 확정하지 않았다. 선택 치즈·달걀이나 원문의 vegan 문구도 필수 존재·부재로 바꾸지 않았다.

### Inferences

같은 음식명도 조리형이 다르면 판정 근거가 달라지므로 이 결과는 해당 구성 ID에만 한정된다.

### Gaps

임상 기준·전체 레시피·인증·교차접촉·업소별 양은 확인하지 못했다.

## 3. 검증 범위와 남은 공백은 무엇인가

### Takeaway

출처 고유 URL 149개 중 음식 근거에 실제 사용한 URL은 90개다. 직접 열람 성공 98개, 접근 실패 45개, 동음이의어·다른 대상 연결 6개를 출처대장과 discovery_queue에 구별했다. 실제 음식 근거 언어 분포는 en 80, pt 3, es 7이다. 관찰한 oldid만 revision_id에 넣고 나머지는 null로 남겼다.

### Cited Findings

[원본 JSON](other_regions_delta.json)의 QA·출처대장 기준으로 627개 전체의 이름·별칭·현지명과 정규화 대조하여 정확한 이름 중복 0개를 확인했다. 기존 주 출처 URL과 겹치는 신규 구성 48개는 국가 음식 목록의 다른 행 또는 명시된 다른 조리형인지 검토하고 각 레코드에 남겼다. 일반형·관련형 후보 관계 21건을 기록했다.

### Inferences

[Memela](https://en.wikipedia.org/wiki/Memela)는 Oaxaca의 명명 구성으로, Humita는 냄비 조리형 a la olla로 한정했다. Cuscuz paulista·Milanesa napolitana·Spoonbread 등은 기존 일반형/관련형의 ID와 차이를 남겼다. 이 관계가 독립 음식군 증가를 입증하지는 않는다. Mqhavunyeko는 기존 Umngqusho와 구분 근거가 약해 신규 집계에서 제외했다.

### Gaps

실패 원인은 Cache miss·404·429·시간 초과 등 실제 도구 결과를 그대로 기록했다. Fatira·Tatale·Chuko·Canjiquinha 등 다른 대상의 문서는 음식 근거로 사용하지 않았다. 다른 언어 문서를 읽었다고 추정하지 않았고 접근 제한을 우회하지 않았다. 모든 지도 검색어는 planned_untested이다.

### 신규 구성 목록

| ID | 주 국가 | 이름 | Wikipedia 주 근거 |
|---|---|---|---|
| AO3_D001 | MA | Ferakh Maamer | [List of Moroccan dishes](https://en.wikipedia.org/wiki/List_of_Moroccan_dishes) |
| AO3_D002 | MA | Kefta magawara | [List of Moroccan dishes](https://en.wikipedia.org/wiki/List_of_Moroccan_dishes) |
| AO3_D003 | MA | Maakouda | [List of Moroccan dishes](https://en.wikipedia.org/wiki/List_of_Moroccan_dishes) |
| AO3_D004 | MA | Moroccan cigars | [List of Moroccan dishes](https://en.wikipedia.org/wiki/List_of_Moroccan_dishes) |
| AO3_D005 | MA | Djaj mqalli | [List of Moroccan dishes](https://en.wikipedia.org/wiki/List_of_Moroccan_dishes) |
| AO3_D006 | MA | Bakoula | [List of Moroccan dishes](https://en.wikipedia.org/wiki/List_of_Moroccan_dishes) |
| AO3_D007 | MA | Lhzina | [List of Moroccan dishes](https://en.wikipedia.org/wiki/List_of_Moroccan_dishes) |
| AO3_D008 | MA | Faqqas | [List of Moroccan dishes](https://en.wikipedia.org/wiki/List_of_Moroccan_dishes) |
| AO3_D009 | MA | Qrashel | [List of Moroccan dishes](https://en.wikipedia.org/wiki/List_of_Moroccan_dishes) |
| AO3_D010 | MA | Khlea | [Khlea](https://en.wikipedia.org/wiki/Khlea) |
| AO3_D011 | MA | Merguez | [Merguez](https://en.wikipedia.org/wiki/Merguez) |
| AO3_D012 | MA | Gazelle ankles | [Gazelle ankles](https://en.wikipedia.org/wiki/Gazelle_ankles) |
| AO3_D013 | MA | Kourdass | [Kourdass](https://en.wikipedia.org/wiki/Kourdass) |
| AO3_D014 | MA | Meskouta | [Meskouta](https://en.wikipedia.org/wiki/Meskouta) |
| AO3_D015 | ET | Quanta | [Ethiopian cuisine](https://en.wikipedia.org/wiki/Ethiopian_cuisine) |
| AO3_D016 | ET | Siga wat | [Ethiopian cuisine](https://en.wikipedia.org/wiki/Ethiopian_cuisine) |
| AO3_D017 | ET | Anebabero | [Ethiopian cuisine](https://en.wikipedia.org/wiki/Ethiopian_cuisine) |
| AO3_D018 | ET | Kocho | [Ethiopian cuisine](https://en.wikipedia.org/wiki/Ethiopian_cuisine) |
| AO3_D019 | ET | Fatira (Ethiopian pancake) | [Ethiopian cuisine](https://en.wikipedia.org/wiki/Ethiopian_cuisine) |
| AO3_D020 | ET | Kolo | [Ethiopian cuisine](https://en.wikipedia.org/wiki/Ethiopian_cuisine) |
| AO3_D021 | ET | Chukkoo | [Ethiopian cuisine](https://en.wikipedia.org/wiki/Ethiopian_cuisine) |
| AO3_D022 | ET | Maarqaa | [Ethiopian cuisine](https://en.wikipedia.org/wiki/Ethiopian_cuisine) |
| AO3_D023 | ET | Itto | [Ethiopian cuisine](https://en.wikipedia.org/wiki/Ethiopian_cuisine) |
| AO3_D024 | ET | Kitcha | [Kitcha](https://en.wikipedia.org/wiki/Kitcha) |
| AO3_D025 | ET | Fit-fit | [Fit-fit](https://en.wikipedia.org/wiki/Fit-fit) |
| AO3_D026 | ET | Hilbet | [Hilbet](https://en.wikipedia.org/wiki/Hilbet) |
| AO3_D027 | NG | Tuwo masara | [Nigerian cuisine](https://en.wikipedia.org/wiki/Nigerian_cuisine) |
| AO3_D028 | NG | Gbegiri | [Nigerian cuisine](https://en.wikipedia.org/wiki/Nigerian_cuisine) |
| AO3_D029 | NG | Abula soup | [Nigerian cuisine](https://en.wikipedia.org/wiki/Nigerian_cuisine) |
| AO3_D030 | NG | Adalu | [Nigerian cuisine](https://en.wikipedia.org/wiki/Nigerian_cuisine) |
| AO3_D031 | NG | Kilishi | [Nigerian cuisine](https://en.wikipedia.org/wiki/Nigerian_cuisine) |
| AO3_D032 | NG | Asun | [Nigerian cuisine](https://en.wikipedia.org/wiki/Nigerian_cuisine) |
| AO3_D033 | NG | Dambu nama | [Nigerian cuisine](https://en.wikipedia.org/wiki/Nigerian_cuisine) |
| AO3_D034 | NG | Ewedu soup | [Nigerian cuisine](https://en.wikipedia.org/wiki/Nigerian_cuisine) |
| AO3_D035 | NG | Ogbono soup | [Nigerian cuisine](https://en.wikipedia.org/wiki/Nigerian_cuisine) |
| AO3_D036 | NG | Ofe nsala | [Nigerian cuisine](https://en.wikipedia.org/wiki/Nigerian_cuisine) |
| AO3_D037 | NG | Ofe onugbu | [Nigerian cuisine](https://en.wikipedia.org/wiki/Nigerian_cuisine) |
| AO3_D038 | NG | Ofada stew (ayamase) | [Nigerian cuisine](https://en.wikipedia.org/wiki/Nigerian_cuisine) |
| AO3_D039 | NG | Ofe oha | [Nigerian cuisine](https://en.wikipedia.org/wiki/Nigerian_cuisine) |
| AO3_D040 | NG | Ofe owerri | [Nigerian cuisine](https://en.wikipedia.org/wiki/Nigerian_cuisine) |
| AO3_D041 | NG | Ofe okazi | [Nigerian cuisine](https://en.wikipedia.org/wiki/Nigerian_cuisine) |
| AO3_D042 | GH | Akple | [Ghanaian cuisine](https://en.wikipedia.org/wiki/Ghanaian_cuisine) |
| AO3_D043 | GH | Yoroyoro | [Ghanaian cuisine](https://en.wikipedia.org/wiki/Ghanaian_cuisine) |
| AO3_D044 | GH | Fufu (Ghanaian preparation) | [Ghanaian cuisine](https://en.wikipedia.org/wiki/Ghanaian_cuisine) |
| AO3_D045 | GH | Ampesie | [Ghanaian cuisine](https://en.wikipedia.org/wiki/Ghanaian_cuisine) |
| AO3_D046 | GH | Etor | [Ghanaian cuisine](https://en.wikipedia.org/wiki/Ghanaian_cuisine) |
| AO3_D047 | GH | Tatale (plantain fritter) | [Ghanaian cuisine](https://en.wikipedia.org/wiki/Ghanaian_cuisine) |
| AO3_D048 | GH | Nkate cake | [Ghanaian cuisine](https://en.wikipedia.org/wiki/Ghanaian_cuisine) |
| AO3_D049 | GH | Kube cake | [Ghanaian cuisine](https://en.wikipedia.org/wiki/Ghanaian_cuisine) |
| AO3_D050 | GH | Maasa | [Ghanaian cuisine](https://en.wikipedia.org/wiki/Ghanaian_cuisine) |
| AO3_D051 | GH | Gari soakings | [Ghanaian cuisine](https://en.wikipedia.org/wiki/Ghanaian_cuisine) |
| AO3_D052 | GH | Hausa koko | [Hausa koko](https://en.wikipedia.org/wiki/Hausa_koko) |
| AO3_D053 | GH | Aprapransa | [Aprapransa](https://en.wikipedia.org/wiki/Aprapransa) |
| AO3_D054 | EG | Bedengan mekhalel | [Egyptian cuisine](https://en.wikipedia.org/wiki/Egyptian_cuisine) |
| AO3_D055 | EG | Salata baladi | [Egyptian cuisine](https://en.wikipedia.org/wiki/Egyptian_cuisine) |
| AO3_D056 | EG | Sobet | [Egyptian cuisine](https://en.wikipedia.org/wiki/Egyptian_cuisine) |
| AO3_D057 | EG | Bamia | [Egyptian cuisine](https://en.wikipedia.org/wiki/Egyptian_cuisine) |
| AO3_D058 | EG | Fatta (Egyptian preparation) | [Egyptian cuisine](https://en.wikipedia.org/wiki/Egyptian_cuisine) |
| AO3_D059 | EG | Gollash | [Egyptian cuisine](https://en.wikipedia.org/wiki/Egyptian_cuisine) |
| AO3_D060 | EG | Kabab halla | [Egyptian cuisine](https://en.wikipedia.org/wiki/Egyptian_cuisine) |
| AO3_D061 | EG | Kamounia | [Egyptian cuisine](https://en.wikipedia.org/wiki/Egyptian_cuisine) |
| AO3_D062 | EG | Kaware | [Egyptian cuisine](https://en.wikipedia.org/wiki/Egyptian_cuisine) |
| AO3_D063 | EG | Keshk (Egyptian pudding) | [Egyptian cuisine](https://en.wikipedia.org/wiki/Egyptian_cuisine) |
| AO3_D064 | EG | Koftet rozz | [Egyptian cuisine](https://en.wikipedia.org/wiki/Egyptian_cuisine) |
| AO3_D065 | EG | Rozz be-laban | [Egyptian cuisine](https://en.wikipedia.org/wiki/Egyptian_cuisine) |
| AO3_D066 | EG | Sad el hanak | [Egyptian cuisine](https://en.wikipedia.org/wiki/Egyptian_cuisine) |
| AO3_D067 | EG | Sawabe Zeinab | [Egyptian cuisine](https://en.wikipedia.org/wiki/Egyptian_cuisine) |
| AO3_D068 | EG | Qatayef | [Egyptian cuisine](https://en.wikipedia.org/wiki/Egyptian_cuisine) |
| AO3_D069 | ZA | Bokkoms | [South African cuisine](https://en.wikipedia.org/wiki/South_African_cuisine) |
| AO3_D070 | ZA | Gesmoorde vis | [South African cuisine](https://en.wikipedia.org/wiki/South_African_cuisine) |
| AO3_D071 | ZA | Hoenderpastei | [South African cuisine](https://en.wikipedia.org/wiki/South_African_cuisine) |
| AO3_D072 | ZA | Kaiings | [South African cuisine](https://en.wikipedia.org/wiki/South_African_cuisine) |
| AO3_D073 | ZA | Oepsies | [South African cuisine](https://en.wikipedia.org/wiki/South_African_cuisine) |
| AO3_D074 | ZA | Paptert | [South African cuisine](https://en.wikipedia.org/wiki/South_African_cuisine) |
| AO3_D075 | ZA | Iinkobe | [South African cuisine](https://en.wikipedia.org/wiki/South_African_cuisine) |
| AO3_D076 | ZA | Sigwaqani | [South African cuisine](https://en.wikipedia.org/wiki/South_African_cuisine) |
| AO3_D077 | ZA | Umvubo | [South African cuisine](https://en.wikipedia.org/wiki/South_African_cuisine) |
| AO3_D078 | ZA | Inhloko | [South African cuisine](https://en.wikipedia.org/wiki/South_African_cuisine) |
| AO3_D079 | ZA | Braaibroodjie | [South African cuisine](https://en.wikipedia.org/wiki/South_African_cuisine) |
| AO3_D080 | ZA | Kota (spatlo) | [South African cuisine](https://en.wikipedia.org/wiki/South_African_cuisine) |
| AO3_D081 | ZA | Morogo (cooked greens) | [South African cuisine](https://en.wikipedia.org/wiki/South_African_cuisine) |
| AO3_D082 | ZA | Cape Malay yellow rice | [South African cuisine](https://en.wikipedia.org/wiki/South_African_cuisine) |
| AO3_D083 | MA | Ghoriba | [List of Moroccan dishes](https://en.wikipedia.org/wiki/List_of_Moroccan_dishes) |
| AO3_D084 | MX | Caldo tlalpeño | [Caldo tlalpeño](https://en.wikipedia.org/wiki/Caldo_tlalpe%C3%B1o) |
| AO3_D085 | MX | Aguachile | [Aguachile](https://en.wikipedia.org/wiki/Aguachile) |
| AO3_D086 | MX | Tortilla soup | [Tortilla soup](https://en.wikipedia.org/wiki/Tortilla_soup) |
| AO3_D087 | MX | Pambazo | [Pambazo](https://en.wikipedia.org/wiki/Pambazo) |
| AO3_D088 | MX | Chalupa | [Chalupa](https://en.wikipedia.org/wiki/Chalupa) |
| AO3_D089 | MX | Memela (Oaxacan preparation) | [Memela](https://en.wikipedia.org/wiki/Memela) |
| AO3_D090 | MX | Chilorio | [Chilorio](https://en.wikipedia.org/wiki/Chilorio) |
| AO3_D091 | MX | Mixiote | [Mixiote](https://en.wikipedia.org/wiki/Mixiote) |
| AO3_D092 | MX | Enfrijoladas | [Enfrijoladas](https://en.wikipedia.org/wiki/Enfrijoladas) |
| AO3_D093 | MX | Huevos rancheros | [Huevos rancheros](https://en.wikipedia.org/wiki/Huevos_rancheros) |
| AO3_D094 | MX | Papadzules | [Papadzules](https://en.wikipedia.org/wiki/Papadzules) |
| AO3_D095 | MX | Huarache | [Huarache (food)](https://en.wikipedia.org/wiki/Huarache_(food)) |
| AO3_D096 | MX | Caldo de queso | [Caldo de queso](https://en.wikipedia.org/wiki/Caldo_de_queso) |
| AO3_D097 | BR | Baião de dois | [Baião de dois](https://en.wikipedia.org/wiki/Bai%C3%A3o_de_dois) |
| AO3_D098 | BR | Pato no tucupi | [Pato no tucupi](https://en.wikipedia.org/wiki/Pato_no_tucupi) |
| AO3_D099 | BR | Maniçoba | [Maniçoba](https://en.wikipedia.org/wiki/Mani%C3%A7oba) |
| AO3_D100 | BR | Galinhada | [Galinhada](https://en.wikipedia.org/wiki/Galinhada) |
| AO3_D101 | BR | Virado | [Virado](https://en.wikipedia.org/wiki/Virado) |
| AO3_D102 | BR | Bolinho de chuva | [Bolinho de chuva](https://en.wikipedia.org/wiki/Bolinho_de_chuva) |
| AO3_D103 | BR | Bolo de rolo | [Bolo de rolo](https://en.wikipedia.org/wiki/Bolo_de_rolo) |
| AO3_D104 | BR | Bolo de fubá | [Bolo de fubá](https://en.wikipedia.org/wiki/Bolo_de_fub%C3%A1) |
| AO3_D105 | BR | Curau | [Curau](https://en.wikipedia.org/wiki/Curau) |
| AO3_D106 | BR | Barreado | [Barreado](https://pt.wikipedia.org/wiki/Barreado) |
| AO3_D107 | BR | Abará | [Abará](https://pt.wikipedia.org/wiki/Abar%C3%A1) |
| AO3_D108 | BR | Cuscuz paulista | [Cuscuz paulista](https://pt.wikipedia.org/wiki/Cuscuz_paulista) |
| AO3_D109 | BR | Quibebé | [Quibebe](https://en.wikipedia.org/wiki/Quibebe) |
| AO3_D110 | PE | Shambar | [Shambar](https://en.wikipedia.org/wiki/Shambar) |
| AO3_D111 | PE | Aguadito de pollo | [Aguadito](https://en.wikipedia.org/wiki/Aguadito) |
| AO3_D112 | PE | Seco | [Seco (food)](https://en.wikipedia.org/wiki/Seco_(food)) |
| AO3_D113 | PE | Butifarra (Peruvian sandwich) | [Butifarra (sandwich)](https://en.wikipedia.org/wiki/Butifarra_(sandwich)) |
| AO3_D114 | PE | Cuy chactado | [Peruvian cuisine](https://en.wikipedia.org/wiki/Peruvian_cuisine) |
| AO3_D115 | PE | Olluquito con charqui | [Peruvian cuisine](https://en.wikipedia.org/wiki/Peruvian_cuisine) |
| AO3_D116 | PE | Puka pikanti | [Peruvian cuisine](https://en.wikipedia.org/wiki/Peruvian_cuisine) |
| AO3_D117 | PE | Arroz tapado | [Peruvian cuisine](https://en.wikipedia.org/wiki/Peruvian_cuisine) |
| AO3_D118 | PE | Pollo a la brasa | [Peruvian cuisine](https://en.wikipedia.org/wiki/Peruvian_cuisine) |
| AO3_D119 | PE | Sancochado | [Peruvian cuisine](https://en.wikipedia.org/wiki/Peruvian_cuisine) |
| AO3_D120 | PE | Ensalada de pallares | [Peruvian cuisine](https://en.wikipedia.org/wiki/Peruvian_cuisine) |
| AO3_D121 | PE | Chairo (Peruvian preparation) | [Peruvian cuisine](https://en.wikipedia.org/wiki/Peruvian_cuisine) |
| AO3_D122 | PE | Copús | [Peruvian cuisine](https://en.wikipedia.org/wiki/Peruvian_cuisine) |
| AO3_D123 | PE | Sangrecita | [Peruvian cuisine](https://en.wikipedia.org/wiki/Peruvian_cuisine) |
| AO3_D124 | PE | Solterito | [Solterito](https://es.wikipedia.org/wiki/Solterito) |
| AO3_D125 | PE | Cau cau | [Cau cau](https://es.wikipedia.org/wiki/Cau_cau) |
| AO3_D126 | AR | Sorrentinos | [Sorrentinos](https://en.wikipedia.org/wiki/Sorrentinos) |
| AO3_D127 | AR | Humita a la olla | [Humita](https://en.wikipedia.org/wiki/Humita) |
| AO3_D128 | AR | Pollo al disco | [Pollo al disco](https://en.wikipedia.org/wiki/Pollo_al_disco) |
| AO3_D129 | AR | Chipa | [Chipa](https://en.wikipedia.org/wiki/Chipa) |
| AO3_D130 | AR | Tortita negra | [Tortita negra](https://en.wikipedia.org/wiki/Tortita_negra) |
| AO3_D131 | AR | Postre Balcarce | [Postre Balcarce](https://en.wikipedia.org/wiki/Postre_Balcarce) |
| AO3_D132 | AR | Pastel de papa | [Pastel de papa](https://es.wikipedia.org/wiki/Pastel_de_papa) |
| AO3_D133 | AR | Guiso carrero | [Guiso carrero](https://es.wikipedia.org/wiki/Guiso_carrero) |
| AO3_D134 | AR | Sándwich de milanesa | [Sándwich de milanesa](https://es.wikipedia.org/wiki/S%C3%A1ndwich_de_milanesa) |
| AO3_D135 | AR | Queso y dulce | [Postre vigilante](https://es.wikipedia.org/wiki/Postre_vigilante) |
| AO3_D136 | AR | Milanesa napolitana | [Milanesa a la napolitana](https://es.wikipedia.org/wiki/Milanesa_a_la_napolitana) |
| AO3_D137 | US | Shrimp and grits | [Shrimp and grits](https://en.wikipedia.org/wiki/Shrimp_and_grits) |
| AO3_D138 | US | Hushpuppy | [Hushpuppy](https://en.wikipedia.org/wiki/Hushpuppy) |
| AO3_D139 | US | Brunswick stew | [Brunswick stew](https://en.wikipedia.org/wiki/Brunswick_stew) |
| AO3_D140 | US | Burgoo | [Burgoo](https://en.wikipedia.org/wiki/Burgoo) |
| AO3_D141 | US | Hot Brown | [Hot Brown](https://en.wikipedia.org/wiki/Hot_Brown) |
| AO3_D142 | US | Cincinnati chili | [Cincinnati chili](https://en.wikipedia.org/wiki/Cincinnati_chili) |
| AO3_D143 | US | Waldorf salad | [Waldorf salad](https://en.wikipedia.org/wiki/Waldorf_salad) |
| AO3_D144 | US | Cobb salad | [Cobb salad](https://en.wikipedia.org/wiki/Cobb_salad) |
| AO3_D145 | US | Green bean casserole | [Green bean casserole](https://en.wikipedia.org/wiki/Green_bean_casserole) |
| AO3_D146 | US | Sweet potato pie | [Sweet potato pie](https://en.wikipedia.org/wiki/Sweet_potato_pie) |
| AO3_D147 | US | Shoofly pie | [Shoofly pie](https://en.wikipedia.org/wiki/Shoofly_pie) |
| AO3_D148 | US | Johnnycake | [Johnnycake](https://en.wikipedia.org/wiki/Johnnycake) |
| AO3_D149 | US | Loco moco | [Loco moco](https://en.wikipedia.org/wiki/Loco_moco) |
| AO3_D150 | US | Poke | [Poke (Hawaiian dish)](https://en.wikipedia.org/wiki/Poke_(Hawaiian_dish)) |
| AO3_D151 | US | Spoonbread | [Spoonbread](https://en.wikipedia.org/wiki/Spoonbread) |
| AO3_D152 | AU | Carpetbag steak | [Carpetbag steak](https://en.wikipedia.org/wiki/Carpetbag_steak) |
| AO3_D153 | AU | Battered sausage | [Battered sausage](https://en.wikipedia.org/wiki/Battered_sausage) |
| AO3_D154 | AU | Fish and chips | [Fish and chips](https://en.wikipedia.org/wiki/Fish_and_chips) |
| AO3_D155 | AU | Sausage roll | [Sausage roll](https://en.wikipedia.org/wiki/Sausage_roll) |
| AO3_D156 | AU | Australian hamburger | [Australian cuisine](https://en.wikipedia.org/wiki/Australian_cuisine) |
| AO3_D157 | AU | Australian steak sandwich | [Australian cuisine](https://en.wikipedia.org/wiki/Australian_cuisine) |
| AO3_D158 | AU | Potato scallop | [Potato cake](https://en.wikipedia.org/wiki/Potato_cake) |
| AO3_D159 | AU | Avocado toast | [List of Australian and New Zealand dishes](https://en.wikipedia.org/wiki/List_of_Australian_and_New_Zealand_dishes) |
| AO3_D160 | AU | Cheese and bacon roll | [List of Australian and New Zealand dishes](https://en.wikipedia.org/wiki/List_of_Australian_and_New_Zealand_dishes) |
| AO3_D161 | AU | Pumpkin scone | [List of Australian and New Zealand dishes](https://en.wikipedia.org/wiki/List_of_Australian_and_New_Zealand_dishes) |
| AO3_D162 | NZ | Kānga waru | [Kānga waru](https://en.wikipedia.org/wiki/K%C4%81nga_waru) |
| AO3_D163 | NZ | Kānga pirau | [Kānga pirau](https://en.wikipedia.org/wiki/K%C4%81nga_pirau) |
| AO3_D164 | NZ | Toroī | [Toroī](https://en.wikipedia.org/wiki/Toro%C4%AB) |
| AO3_D165 | NZ | Kiwi onion dip | [Kiwi onion dip](https://en.wikipedia.org/wiki/Kiwi_onion_dip) |
| AO3_D166 | NZ | Cheese scone (New Zealand preparation) | [Scone](https://en.wikipedia.org/wiki/Scone) |
