# 복합 재료·묶음 표현의 전체 목록과 정의 분리

## 현재 전체 목록에서 무엇을 분리했는가?

### Takeaway
현재 2,244음식의 9,770재료행을 빠짐없이 기계 분류했다. 서로 다른 원문명+언어는 2,403개이며, 사용 term ID 2,418개와 전체 등록 term ID 2,422개는 서로 다른 분모다. 전체 등록 ID도 별도 대조표에 포함했다.

### Cited Findings
- 수치는 이번 작업 전에 동결한 [현재 적용 데이터](current-inventory-snapshot.json)에서 계산했다. [전체 원문명 목록](component_inventory.json), [전체 term ID 대조](component_registry.json)를 함께 남겼다.
- 복합·가공명, 일반 범주, OR/slash, AND/comma/semicolon 후보의 합집합은 728명칭·2,874재료행·1,522음식이다. OR/slash는223명칭, AND/comma는51명칭이며 유형별 숫자는 중복된다. [후보와 음식 연결](component_links.json)
- 문자열 분해 후보는 251건이며, 자동으로 음식의 확정 성분이나 완전한 선택지로 승격한 건수는0이다. [구문 후보](component_expression_candidates.json)

### Inferences
- 기계 후보가 없다는 사실은 단일 재료·완전성·안전성의 확인이 아니다. 예컨대 이름으로 알아보기 어려운 소스·상품은 후보를 놓칠 수 있다.
- 같은 raw가 여러 term ID로 등록된 경우에도 ID를 통합하지 않고 각 원본을 유지해야 한다.

### Gaps
- 이 구성요소 작업은 음식 원문을 새로 재판독한 작업이 아니다. 모든 음식의 제품·레시피·지역 변형을 확정하지 않았다.
- 범주형 meat, seafood, vegetables, spices 등을 특정 동물·채소·향신료로 임의 채우지 않았다.

## 어떤 복합 재료 정의를 원문으로 확인했는가?

### Takeaway
Wikipedia45개 페이지의 명시 구간을 직접 읽어48정의를 만들었다. 현재 데이터의 정확명74종·950재료행·753음식에 정의 참조를 달 수 있다. 753은 음식별 완전 재검수 수가 아니며,950은 하위 성분이 확정된 수가 아니다.

### Cited Findings
- 간장은 콩·염수로 만들며 많은 조리형에서 밀을 사용한다. 한식 간장과 일본 간장 유형에 따라 곡물 구성이 다르다. 진한 간장의 색·당 첨가도 변형이다. — [Soy sauce](https://en.wikipedia.org/wiki/Soy_sauce) (읽은 범위: Brewed / Blended / Japanese / Korean, lines442–460,495–507,536–545)
- 액젓은 어류 또는 패류와 소금을 발효해 만든다. 종과 첨가물은 달라지며 일부는 허브·향신료·당밀·쌀 등을 첨가한다. — [Fish sauce](https://en.wikipedia.org/wiki/Fish_sauce) (읽은 범위: Ingredients and manufacture, lines286–288)
- 고추장은 고춧가루·쌀·발효 대두·소금이 주요 구성이고 보리 맥아를 쓰는 조리형이 설명된다. 곡물 대체와 꿀 등 감미료 첨가 변형이 있다. — [Gochujang](https://en.wikipedia.org/wiki/Gochujang) (읽은 범위: Lead162; Ingredients183–186)
- 전통 마요네즈는 기름·달걀노른자·식초 또는 레몬즙의 유화물이다. 머스터드를 더하기도 하며 달걀 없는 상업적 대체품도 존재한다. — [Mayonnaise](https://en.wikipedia.org/wiki/Mayonnaise) (읽은 범위: Lead209–216; Preparation249–250)
- 토마토소스는 토마토가 주원료인 여러 소스의 통칭이다. 국가에 따라 요리 소스 또는 조미료를 뜻하며 토마토 페이스트·퓌레도 사용할 수 있다. — [Tomato sauce](https://en.wikipedia.org/wiki/Tomato_sauce) (읽은 범위: Lead159–166)
- 토마토 페이스트는 토마토를 끓이고 씨·껍질을 거른 뒤 농축한 것이다. — [Tomato paste](https://en.wikipedia.org/wiki/Tomato_paste) (읽은 범위: Lead139–140)
- 다시는 육수의 한 계열이다. 흔한 조합은 다시마와 가쓰오부시이며 다시마만, 말린 정어리, 표고버섯을 사용하는 유형도 있다. — [Dashi](https://en.wikipedia.org/wiki/Dashi) (읽은 범위: Preparation158–159; Variations164–166)
- 미소는 대두·소금·누룩으로 발효한 장이며 쌀·보리·해조류 등을 더하는 유형이 있다. — [Miso](https://en.wikipedia.org/wiki/Miso) (읽은 범위: Lead172–177)
- 흔한 현대 굴소스는 굴 추출물·설탕·소금·물에 전분을 넣는다. 버섯으로 만든 채식 대체품과 우유·버터를 쓰는 역사적 유럽형도 구별된다. — [Oyster sauce](https://en.wikipedia.org/wiki/Oyster_sauce) (읽은 범위: Lead183–184; Varieties213–220; European229–230)
- 우스터소스의 원료는 제조사별로 다르다. 식초·염분·감미료·향채·생선류가 흔하며 앤초비 없는 제품도 존재한다. — [Worcestershire sauce](https://en.wikipedia.org/wiki/Worcestershire_sauce) (읽은 범위: Ingredients200–203)
- 새우 페이스트는 새우 또는 크릴을 소금과 섞어 발효한다. 건조·습식 등 지역별 형태가 있다. — [Shrimp paste](https://en.wikipedia.org/wiki/Shrimp_paste) (읽은 범위: Infobox161; Lead216)
- 땅콩소스는 볶아 간 땅콩이 기본이다. 코코넛밀크·간장·타마린드·갈랑갈·마늘·향신료가 흔하며 고추·설탕·양파·레몬그라스는 가능한 추가 재료다. — [Peanut sauce](https://en.wikipedia.org/wiki/Peanut_sauce) (읽은 범위: Ingredients136–137)
- 커리 페이스트는 지역과 같은 요리권 안에서도 다른 배합을 가리킨다. 향신료를 기름·물 또는 코코넛밀크 등과 섞는 유형이 설명된다. — [Curry paste](https://en.wikipedia.org/wiki/Curry_paste) (읽은 범위: Lead120; Southeast Asian129–130)
- 태국 레드커리 페이스트의 대표 구성으로 말린 붉은 고추·마늘·샬롯·갈랑갈·새우 페이스트·소금·라임잎·고수·커민·후추·레몬그라스를 명시한다. — [Red curry](https://en.wikipedia.org/wiki/Red_curry) (읽은 범위: Red curry paste151–152)
- 버터는 우유나 크림을 저어 유지방을 분리해 만든 유제품이다. 소금·색소는 추가될 수 있고 원유 동물 종류도 다를 수 있다. — [Butter](https://en.wikipedia.org/wiki/Butter) (읽은 범위: Lead277–279)
- 기는 보통 소 또는 물소의 버터를 가열해 맑은 지방을 분리한 것이다. 향신료가 추가될 수 있다. — [Ghee](https://en.wikipedia.org/wiki/Ghee) (읽은 범위: Lead187; Description192)
- 정제버터는 버터를 가열하거나 분리해 물과 고형분을 제거하고 유지방을 얻는 가공 형태다. — [Clarified butter](https://en.wikipedia.org/wiki/Clarified_butter) (읽은 범위: Lead143–151)
- 치즈는 우유를 응고시킨 유제품이다. 보통 소·염소·양 등의 우유를 쓰며 레닛 또는 유사한 작용의 효소로 응고하는 유형을 설명한다. — [Cheese](https://en.wikipedia.org/wiki/Cheese) (읽은 범위: Lead316–324)
- 유크림은 우유에서 분리한 고지방층이다. 유지방 비율과 발효 상태가 다른 제품이 있다. — [Cream](https://en.wikipedia.org/wiki/Cream) (읽은 범위: Lead227–230)
- 사워크림은 크림을 유산균으로 발효시킨 유제품이다. — [Sour cream](https://en.wikipedia.org/wiki/Sour_cream) (읽은 범위: Lead152; Traditional157)
- 코코넛밀크는 성숙한 코코넛 과육에서 얻는 식물성 액체다. 크림·밀크 등 지방 함량이 다른 형태가 있다. — [Coconut milk](https://en.wikipedia.org/wiki/Coconut_milk) (읽은 범위: Lead202–208)
- 육수는 물에 고기·생선 또는 채소를 끓인 액체를 말한다. 일반명은 육류 사용이나 종류를 확정하지 않는다. — [Broth](https://en.wikipedia.org/wiki/Broth) (읽은 범위: Lead170–171)
- 스톡은 동물 뼈·고기·수산물·채소 등을 물이나 와인에 끓인 액체다. 향채나 미르푸아를 추가할 수 있다. — [Stock (food)](https://en.wikipedia.org/wiki/Stock_(food)) (읽은 범위: Lead132; Preparation137–140)
- 소시지는 보통 간 고기·소금·향신료로 만들며 곡물·빵가루를 넣을 수 있다. 고기 종과 케이싱 소재가 달라진다. — [Sausage](https://en.wikipedia.org/wiki/Sausage) (읽은 범위: Lead251–253)
- 반죽은 주로 가루와 물 또는 다른 액체를 섞은 것으로 효모·팽창제·지방·향료가 추가될 수 있다. — [Dough](https://en.wikipedia.org/wiki/Dough) (읽은 범위: Lead193–194)
- 묽은 반죽은 가루와 액체를 섞으며 물·우유·달걀을 쓰거나 곡물을 불려 갈 수 있다. 설탕·소금·팽창제·맥주 등은 유형에 따른다. — [Batter (cooking)](https://en.wikipedia.org/wiki/Batter_(cooking)) (읽은 범위: Lead146; Methods151–152)
- 김치는 다양한 채소와 양념을 쓴다. 배추·무가 흔하고 고춧가루·파·마늘·생강·젓갈·액젓 등은 흔한 양념이나 변형에 따라 달라진다. — [Kimchi](https://en.wikipedia.org/wiki/Kimchi) (읽은 범위: Lead240; Ingredients339–351)
- 요구르트는 우유를 세균으로 발효해 만든다. 소젖이 흔하나 다른 포유동물의 젖도 사용한다. — [Yogurt](https://en.wikipedia.org/wiki/Yogurt) (읽은 범위: Lead258–262)
- 베샤멜은 버터·가루 루에 우유 또는 크림을 더하고 육두구로 맛낸 흰 소스다. — [B%C3%A9chamel sauce](https://en.wikipedia.org/wiki/B%C3%A9chamel_sauce) (읽은 범위: Lead164–169)
- 연유는 수분을 줄인 우유이며 오늘날 설탕을 넣는 가당 연유를 가리키는 일이 흔하다. 무가당 농축유는 구별해야 한다. — [Condensed milk](https://en.wikipedia.org/wiki/Condensed_milk) (읽은 범위: Lead174–176)
- 무가당 농축유는 우유의 수분을 줄여 보존 처리한 것으로 가당 연유와 구별된다. — [Evaporated milk](https://en.wikipedia.org/wiki/Evaporated_milk) (읽은 범위: Lead144–145)
- 빵은 가루와 물을 기본으로 만들며 효모를 흔히 사용한다. — [Bread](https://en.wikipedia.org/wiki/Bread) (읽은 범위: Lead351–355)
- 국수는 흔히 무발효 반죽을 길게 잘라 만들며 다양한 형태와 종류가 있다. — [Noodle](https://en.wikipedia.org/wiki/Noodle) (읽은 범위: Lead212–215)
- 파스타는 보통 밀가루 반죽에 물 또는 달걀을 섞는다. 쌀가루나 콩류 등 대체 원료 파스타도 있다. — [Pasta](https://en.wikipedia.org/wiki/Pasta) (읽은 범위: Lead245–251)
- 두부는 두유를 응고시켜 나온 응유를 누른 식품이다. — [Tofu](https://en.wikipedia.org/wiki/Tofu) (읽은 범위: Lead262–266)
- 케찹 마니스는 콩·곡물·염수로 발효한 소스에 야자당을 더하며 향신료가 추가되기도 한다. — [Sweet soy sauce](https://en.wikipedia.org/wiki/Sweet_soy_sauce) (읽은 범위: Ingredients137–138)
- 타히니는 참깨를 간 페이스트이며 볶음·생참깨, 껍질 유무의 변형이 있다. — [Tahini](https://en.wikipedia.org/wiki/Tahini) (읽은 범위: Lead177–181)
- 호이신은 지역별 변형이 있고 흔히 대두·회향·고추·마늘을 쓰며 식초·오향분·설탕도 첨가한다. 이름의 해산물 의미만으로 수산물을 연결하지 않는다. — [Hoisin sauce](https://en.wikipedia.org/wiki/Hoisin_sauce) (읽은 범위: Lead159; Name165)
- 루는 가루와 지방을 익혀 만든 증점 재료다. 버터·베이컨 지방·라드·식물성 기름 등 여러 지방이 사용된다. — [Roux](https://en.wikipedia.org/wiki/Roux) (읽은 범위: Lead146; Ingredients152–153)
- 팥 페이스트는 팥을 기본으로 하고 설탕 또는 꿀로 단맛을 낸 형태를 설명한다. — [Red bean paste](https://en.wikipedia.org/wiki/Red_bean_paste) (읽은 범위: Infobox148–152)
- 두유는 대두를 불려 갈고 끓인 뒤 고형물을 거른 식물성 음료다. — [Soy milk](https://en.wikipedia.org/wiki/Soy_milk) (읽은 범위: Lead210)
- 땅콩버터는 볶아 간 땅콩으로 만들며 소금·감미료·유화제가 추가되기도 한다. — [Peanut butter](https://en.wikipedia.org/wiki/Peanut_butter) (읽은 범위: Lead191–205)
- 칠리소스와 칠리 페이스트는 고추를 사용하며 단맛·토마토·발효콩 등의 변형이 있다. — [Chili sauce and paste](https://en.wikipedia.org/wiki/Chili_sauce_and_paste) (읽은 범위: Lead170–173)
- 바비큐소스는 지역에 따라 식초·토마토 페이스트 등의 베이스와 향신료·감미료가 달라진다. — [Barbecue sauce](https://en.wikipedia.org/wiki/Barbecue_sauce) (읽은 범위: Lead144–150)
- 마늘소스는 마늘이 주재료이며 기름·버터·마요네즈 등으로 유화하는 유형이 있다. — [Garlic sauce](https://en.wikipedia.org/wiki/Garlic_sauce) (읽은 범위: Lead141)

### Inferences
- 일반 정의는 별도 펼침 정보로 보여준다. 음식의 출처 기반 성분 목록에 복사하지 않는다.
- core/typical/optional/variant_only는 정의 내부의 범위다. 상위 음식의 parent 존재 여부나 선택성도 별도 보존한다.
- OR는 하나 이상을 고를 수 있는 관계다. 예시 목록을 exhaustive로 만들거나 각각 모두 필수라고 처리하면 안 된다.
- 하위 정의 포인터는 가능한 곳에만 연결했으며 그래프의 순환 여부를 검사했다. 알려지지 않은 원료는 미확인으로 유지한다.

### Gaps
- 정의의 재료 목록은 상업 제품의 라벨, 모든 조리법, 제조 공정·교차접촉의 완전 조사표가 아니다.
- 고추장·팥 페이스트·칠리소스 등 일부 문서의 출처 부족 경고도 보존했다. 제조 제품의 불포함·알레르기 적합성 근거로 사용하지 않는다.
- 일반명만으로 세부 제품을 정하지 않았다. 예: 간장의 밀, 다시의 생선, 김치의 젓갈, 마요네즈의 달걀, 치즈의 동물성 레닛은 구체 조리형·제품에 따라 추가 검수가 필요하다.

## 앱과 일러스트는 어떻게 이 자료를 사용해야 하는가?

### Takeaway
[정의 파일](component_definitions.json)의 정의와 음식별 근거 성분을 분리해야 한다. 이번 정의 연결에는 모두 `inheritToDietaryEngine:false`와 `dishComponentsConfirmed:false`를 붙였다.

### Cited Findings
- 11개 무결성 검사를 통과했고 원래5개 입력의 해시는 바뀌지 않았다. [검증 결과](component_validation.json)
- [현재 데이터](current-inventory-snapshot.json)의 ingredient assertion ID, raw, language, term ID를 정확히 대조해 연결했다. 식이 엔진의 TRUE/FALSE를 생성하지 않는다. [연결 파일](component_links.json)

### Inferences
- 화면은 '음식 원문에서 확인한 재료'와 '해당 재료의 일반 구성'을 따로 보여주고, 출처·조리형·미확인 이유를 읽을 수 있어야 한다.
- 일러스트 제작 전 음식마다 대표 조리형·보이는 재료·그릇·모양을 별도로 정해야 한다. 소스의 일반 성분 목록을 장식 재료로 모두 그려 넣으면 안 된다.
- 국가는 음식 문화 연결/식사 목적지 문맥이며 그 나라를 선택한 것만으로 특정 소스·육수의 배합이 확정되지 않는다.

### Gaps
- 세부 제품·업소 조리형 및 실제 섭취 적합성은 이 일반 정의층으로 해결되지 않는다.
- 음식별 상세 재검수와 신규 직접성분 반영은 병행 작업자의 별도 파일을 합쳐 최종 집계해야 하며, 본753음식 수를 거기에 단순 합산하면 안 된다.
