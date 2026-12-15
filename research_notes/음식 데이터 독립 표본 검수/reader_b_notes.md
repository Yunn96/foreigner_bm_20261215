# Packet B 독립 원문 검수

## 1. 무엇을 직접 확인했는가?

### Takeaway

2026-11-03에 배정된 44건(주 표본 40, 독립 중복 판독 4)의 음식 출처를 직접 열고 필요한 절·행을 읽었다. 앱 데이터, 코드, 현재 옵션 결과, 이전 감사, 다른 판독자의 결과를 읽지 않은 상태에서 `audit_b_reference.json`을 작성했다. 참조 판정은 전부 먼저 고정하며 아직 현재 앱과 대조하지 않았다.

### Cited Findings

표의 제외/가능 코드는 출처에 근거한 구성 판정이며 오류 건수가 아니다. 생략된 코드는 unknown이다. 각 JSON 기록의 재료 ID와 출처 ID가 판정 근거를 연결한다.

| 사례 | 음식 | 확정 충돌 | 가능 충돌 | 직접 읽은 근거 |
|---|---|---|---|---|
| BTI007 | Algerian tajine kefta | E001, E002, E003, E004, E005 | 없음 | [S1](https://fr.wikipedia.org/wiki/Cuisine_alg%C3%A9rienne) |
| BTI009 | Nem nướng | E001, E002, E003, E004, E005, P001 | P003, P008 | [S1](https://en.wikipedia.org/wiki/Nem_n%C6%B0%E1%BB%9Bng) · [S2](https://en.wikipedia.org/wiki/Fish_sauce) |
| BTI014 | Tirokafteri | E001, E004 | P008 | [S1](https://en.wikipedia.org/wiki/Greek_cuisine) · [S2](https://en.wikipedia.org/wiki/Tirokafteri) |
| BTI017 | Cuban picadillo | E001, E002, E003, E004, E005, P002, P008 | 없음 | [S1](https://en.wikipedia.org/wiki/Picadillo) · [S2](https://es.wikipedia.org/wiki/Picadillo_a_la_habanera) |
| BTI018 | Frittata di pasta | E001, E003, E004 | 없음 | [S1](https://en.wikipedia.org/wiki/Neapolitan_cuisine) |
| BTI030 | Bibikkan | 없음 | 없음 | [S1](https://en.wikipedia.org/wiki/Bibikkan) |
| BTI031 | Tchou | E001, E002, E003, E004, P003, P008 | 없음 | [S1](https://en.wikipedia.org/wiki/Senegalese_cuisine) |
| BTI032 | Tarte Tatin | E001, E004 | P008 | [S1](https://en.wikipedia.org/wiki/Tarte_Tatin) |
| BTI039 | Isterband meal | E001, E002, E003, E004, E005, P001 | P008 | [S1](https://en.wikipedia.org/wiki/Swedish_cuisine) · [S2](https://en.wikipedia.org/wiki/Isterband) |
| BTI042 | Juane | E001, E003 | E002, E004, E005, P001, P003 | [S1](https://en.wikipedia.org/wiki/Juane) · [S2](https://es.wikipedia.org/wiki/Gastronom%C3%ADa_del_Per%C3%BA) · [S3](https://www.peru.travel/gastronomia/es/cocina-peruana/cocina-de-la-amazonia.html) |
| BTI044 | Papa a la huancaína | E001, E004, P008 | E003 | [S1](https://en.wikipedia.org/wiki/Papa_a_la_huanca%C3%ADna) |
| BTI045 | Thoran | 없음 | P008 | [S1](https://en.wikipedia.org/wiki/Thoran) |
| BTI049 | Or lam | P008 | E001, E002, E003, E004, E005, P002 | [S1](https://en.wikipedia.org/wiki/Or_lam) |
| BTI051 | Mee siam | 없음 | E001, E002, E003, E004, E005, P003 | [S1](https://en.wikipedia.org/wiki/Mee_siam) |
| BTI054 | Chalupa | 없음 | E001, E002, E003, E004, E005, P001, P008 | [S1](https://en.wikipedia.org/wiki/Chalupa) · [S2](https://en.wikipedia.org/wiki/Mexican_street_food) |
| BTI055 | Chipa guasu | E001, E004, P008 | E002, E003, E005 | [S1](https://en.wikipedia.org/wiki/Chipa_guasu) · [S2](https://en.wikipedia.org/wiki/Argentine_cuisine) |
| BTI057 | Suspiro de limeña | E001, E003, E004 | 없음 | [S1](https://en.wikipedia.org/wiki/Suspiro_de_lime%C3%B1a) |
| BTI058 | Noppe | 없음 | E001, E002, E003, E004, E005, P003 | [S1](https://en.wikipedia.org/wiki/Noppe) |
| BTI063 | Geheirate | E001, E003 | E002, E004, E005, P001 | [S1](https://en.wikipedia.org/wiki/List_of_German_dishes) · [S2](https://en.wikipedia.org/wiki/Bacon) |
| BTI072 | Singapore Teochew bak kut teh | E001, E002, E003, E004, E005, P001, P008 | 없음 | [S1](https://en.wikipedia.org/wiki/Singaporean_cuisine) · [S2](https://en.wikipedia.org/wiki/Bak_kut_teh) |
| BTI075 | Lu Dudey | P008 | 없음 | [S1](https://en.wikipedia.org/wiki/Georgian_cuisine) |
| BTI077 | Bansh | 없음 | E001, E002, E003, E004, E005, P002, P008 | [S1](https://en.wikipedia.org/wiki/Bansh) |
| BTI078 | Pasta alla Norma | E001, E004, P008 | 없음 | [S1](https://en.wikipedia.org/wiki/Pasta_alla_Norma) · [S2](https://en.wikipedia.org/wiki/Sicilian_cuisine) |
| BTI079 | Asam padeh | E001, E002, E003, E004, P003 | P008 | [S1](https://en.wikipedia.org/wiki/Indonesian_cuisine) · [S2](https://en.wikipedia.org/wiki/Asam_pedas) · [S3](https://en.wikipedia.org/wiki/Shrimp_paste) |
| BTI080 | Parmo | E001, E002, E003, E004, E005 | P001 | [S1](https://en.wikipedia.org/wiki/Parmo) · [S2](https://en.wikipedia.org/wiki/B%C3%A9chamel_sauce) |
| BTI082 | Älplermagronen | E001, E004, P008 | E002, E003, E005, P001 | [S1](https://en.wikipedia.org/wiki/Swiss_cuisine) · [S2](https://en.wikipedia.org/wiki/%C3%84lplermagronen) · [S3](https://www.myswitzerland.com/en-gb/planning/about-switzerland/custom-and-tradition/typical-food-old/) · [S4](https://en.wikipedia.org/wiki/Bacon) |
| BTI084 | Kartoffelsuppe | 없음 | E001, E002, E003, E004, E005, P001, P008 | [S1](https://de.wikipedia.org/wiki/Kartoffelsuppe) · [S2](https://en.wikipedia.org/wiki/Bacon) |
| BTI088 | Zhaliang | 없음 | P008 | [S1](https://en.wikipedia.org/wiki/Zhaliang) · [S2](https://en.wikipedia.org/wiki/Hoisin_sauce) · [S3](https://en.wikipedia.org/wiki/Rice_noodle_roll) · [S4](https://en.wikipedia.org/wiki/Youtiao) |
| BTI092 | Taas | E001, E002, E003, E004, E005 | 없음 | [S1](https://fr.wikipedia.org/wiki/Cuisine_n%C3%A9palaise) · [S2](https://ntb.gov.np/en/local-cuisine) |
| BTI094 | Poultry with mlinci | E001, E002, E003, E004, E005 | 없음 | [S1](https://en.wikipedia.org/wiki/Croatian_cuisine) · [S2](https://en.wikipedia.org/wiki/Mlinci) |
| BTI096 | Moussaka | E001, E002, E003, E004, E005 | P001, P002 | [S1](https://en.wikipedia.org/wiki/Moussaka) · [S2](https://en.wikipedia.org/wiki/Serbian_cuisine) |
| BTI097 | Ghanaian fried rice | E001, E002, E003, E004, P008 | E005, P002, P003 | [S1](https://en.wikipedia.org/wiki/Fried_rice) · [S2](https://en.wikipedia.org/wiki/Shito) |
| BTI102 | Tunisian stuffed peppers | E001, E002, E003, E004, E005, P008 | 없음 | [S1](https://fr.wikipedia.org/wiki/Cuisine_tunisienne) |
| BTI103 | Korovai | 없음 | 없음 | [S1](https://en.wikipedia.org/wiki/Korovai) |
| BTI104 | Gołąbki | 없음 | E001, E002, E003, E004, E005, P001, P002, P008 | [S1](https://en.wikipedia.org/wiki/Go%C5%82%C4%85bki) · [S2](https://en.wikipedia.org/wiki/Polish_cuisine) |
| BTI105 | Frikadeller (Danish meat form) | E001, E002, E003, E004, E005, P008 | P001, P002 | [S1](https://en.wikipedia.org/wiki/Frikadelle) · [S2](https://en.wikipedia.org/wiki/Danish_cuisine) |
| BTI106 | Beef bourguignon | E001, E002, E003, E004, E005, P001, P002 | P008 | [S1](https://en.wikipedia.org/wiki/Beef_bourguignon) · [S2](https://en.wikipedia.org/wiki/Lardon) · [S3](https://en.wikipedia.org/wiki/New_Zealand_cuisine) |
| BTI110 | Boxty (potato pancake) | 없음 | E001, E002, E003, E004, E005, P001 | [S1](https://en.wikipedia.org/wiki/Boxty) · [S2](https://en.wikipedia.org/wiki/Bacon) |
| BTI111 | Sfouf | 없음 | 없음 | [S1](https://en.wikipedia.org/wiki/Sfouf) |
| BTI119 | Puttu (pittu) | 없음 | E001, E002, E003, E004, E005, P003 | [S1](https://en.wikipedia.org/wiki/Puttu) |
| BTI066 (중복) | Chicken Chettinad | E001, E002, E003, E004, E005, P008 | 없음 | [S1](https://en.wikipedia.org/wiki/Chicken_Chettinad) |
| BTI027 (중복) | Güllaç | E001, E004 | 없음 | [S1](https://en.wikipedia.org/wiki/Turkish_cuisine) · [S2](https://en.wikipedia.org/wiki/G%C3%BClla%C3%A7) |
| BTI038 (중복) | Nan gyi thoke | E001, E002, E003, E004, E005, P003, P008 | P001 | [S1](https://en.wikipedia.org/wiki/Nan_gyi_thoke) · [S2](https://en.wikipedia.org/wiki/Fish_sauce) |
| BTI085 (중복) | Jamaican pumpkin and chicken soup | E001, E002, E003, E004, E005 | 없음 | [S1](https://en.wikipedia.org/wiki/List_of_Jamaican_dishes_and_foods) · [S2](https://www.roughguides.com/jamaica/eating-drinking/) |

### Inferences

- 주 표본 40건의 360개 개별 옵션 참조 판정: exclude 114, possible 93, unknown 153. 중복 4건은 별도 36판정: exclude 20, possible 1, unknown 15.
- 수치는 위 독립 참조 파일의 집계다. 결함률, 정확도, 안전성, 전 음식의 완전 수집률로 해석할 수 없다.

### Gaps

- Wikipedia에 적힌 조리법은 실제 식당의 전체 재료 확인이 아니다. unknown은 부재·적합·안전의 동의어가 아니다.
- 전체 조리법을 새로 수집하거나 다른 나라 연결을 검수하지 않았다.

## 2. 어떤 구성·범위 구분이 중요한가?

### Takeaway

주재료·보통 넣는 재료·선택 재료·이름이 붙은 변형을 분리했다. OR 선택의 모든 가지가 충돌할 때만 그 공통 원료 범위를 확정 충돌로 처리했다.

### Cited Findings

- Parmo의 필수 chicken OR pork는 육류 자체의 확정 충돌을 뒷받침하지만 돼지고기를 개별 확정하지 않는다. [Parmo](https://en.wikipedia.org/wiki/Parmo)
- Ghana 볶음밥의 chicken OR beef OR shrimp는 동물성 살 전체에는 확정 충돌, 육상동물·소·해산물 각각에는 가능한 충돌이다. 보통 쓰는 닭육수와 shito도 별도 재료로 보존했다. [Ghana section](https://en.wikipedia.org/wiki/Fried_rice) · [Shito](https://en.wikipedia.org/wiki/Shito)
- Älplermagronen의 일반 국가 문서는 베이컨을 포함시키지만 개별 음식 문서는 지역별 추가로 설명한다. 개별 문서의 보통 쓰는 달걀 함유 파스타도 가능 충돌로 남겼다. [Swiss cuisine](https://en.wikipedia.org/wiki/Swiss_cuisine) · [Älplermagronen](https://en.wikipedia.org/wiki/%C3%84lplermagronen)
- Gołąbki는 고기 없는 대체 소가 명시돼 있어 무조건 돼지고기/소고기/육류 필수로 묶지 않았다. [Gołąbki](https://en.wikipedia.org/wiki/Go%C5%82%C4%85bki) · [Polish cuisine](https://en.wikipedia.org/wiki/Polish_cuisine)
- Zhaliang의 선택 hoisin sauce에서 마늘의 가능 충돌을 확인했다. 다른 rice-noodle-roll 종류의 고기 소는 가져오지 않았다. [Zhaliang](https://en.wikipedia.org/wiki/Zhaliang) · [Hoisin](https://en.wikipedia.org/wiki/Hoisin_sauce)
- Nan gyi thoke의 fish sauce는 실제 조립·양념 절에 나온다. fish cake와 달걀은 지역별로 달라지는 고명으로 구분했다. [Nan gyi thoke](https://en.wikipedia.org/wiki/Nan_gyi_thoke) · [Fish sauce](https://en.wikipedia.org/wiki/Fish_sauce)

### Inferences

- 일반 음식명에 여러 조리법이 허용되면 한 조리법의 재료를 모든 경우에 강제할 수 없다. 음식명에 특정 육류·국가 형태가 붙으면 그 형태를 기준으로 판단했다.
- 식이 옵션의 현재 프로그램 동작과의 일치 여부는 이 파일 생성 시점에 알 수 없다.

### Gaps

- Frikadeller의 돼지/송아지/소 배합 범위는 두 Wikipedia 문서의 서술 폭이 달라 개별 동물 종은 possible로 보존했다. [Frikadelle](https://en.wikipedia.org/wiki/Frikadelle) · [Danish cuisine](https://en.wikipedia.org/wiki/Danish_cuisine)
- Chipa guasu의 현재 재료표는 fat의 출처를 지정하지 않는다. 역사적 동물지방 서술을 현재 소고기/돼지고기 확정으로 바꾸지 않았다. [Chipa guasu](https://en.wikipedia.org/wiki/Chipa_guasu)

## 3. 나라·식사 이용 및 접근에서 무엇이 남았는가?

### Takeaway

배정된 44건의 음식 사실 페이지는 모두 접근해 해당 음식의 설명을 찾았다. 일부 일반 소개 페이지는 정확한 음식의 이용 근거로 쓸 수 없었다. 이용의 지역 범위·역사 시점을 보존했다.

### Cited Findings

- Chipa guasu는 Paraguay 출신 음식이어도 Argentina Mesopotamia 절에서 정확한 악센트 표기와 별칭이 나오며 점심/저녁 이용을 설명한다. 단순 검색 문자열 불일치 후 해당 절을 직접 읽어 연결을 해결했다. [Argentine cuisine](https://en.wikipedia.org/wiki/Argentine_cuisine)
- Beef bourguignon의 New Zealand 근거는 1970년대 주류 요리로 편입되었다는 역사 서술이다. 프랑스 기원을 뉴질랜드 기원으로 바꾸지 않았다. [New Zealand cuisine](https://en.wikipedia.org/wiki/New_Zealand_cuisine)
- Taas의 지방 음식 이용은 Nepal Tourism Board의 Chitwan 소개로 보강했으며 이 페이지는 재료 판정에 사용하지 않았다. [Nepal Tourism Board](https://ntb.gov.np/en/local-cuisine)
- Juane는 Peru Wikipedia의 열대림 대표 음식 서술이 지역적 친숙함을 뒷받침한다. 반면 제공된 Peru Travel 페이지의 실제 본문에는 Juane가 나오지 않아 해당 URL은 정확한 음식 근거로 mismatch 처리했다. [Gastronomía del Perú](https://es.wikipedia.org/wiki/Gastronom%C3%ADa_del_Per%C3%BA) · [Peru Travel](https://www.peru.travel/gastronomia/es/cocina-peruana/cocina-de-la-amazonia.html)

### Inferences

- 사용 국가와 기원 국가를 별개로 판단했다. 지역적 인기·정착은 전국 일상 빈도의 수치적 증명이 아니다.
- 접근 실패로 통째로 빠진 사례는 없다. 미확인된 추가 구성은 unknown 또는 possible로 명시돼 있으며 정상·정확하다고 간주하지 않는다.

### Gaps

- Tchou와 Algerian tajine kefta의 읽은 행은 지역 음식 정체성과 재료를 설명하지만 더 강한 친숙한 식사 이용까지 직접 설명하지 않아 mealUsage는 unresolved로 남겼다. [Senegalese cuisine](https://en.wikipedia.org/wiki/Senegalese_cuisine) · [Cuisine algérienne](https://fr.wikipedia.org/wiki/Cuisine_alg%C3%A9rienne)
- 모든 국가·업소·변형·알레르기·종교 적합성은 검수 범위 밖이다.

