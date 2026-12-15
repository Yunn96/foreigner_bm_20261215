import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  korWiki31: ["https://en.wikipedia.org/wiki/Galbi","en","Definition, Types and preparation, Beef / Pork / Serving","생갈비·양념갈비와 제주 돼지생갈비, 갈비의 축종과 양념·쌈 구성을 따로 읽었다.","Wikipedia contributors","2026-11-17"],
  korWiki32: ["https://ko.wikipedia.org/wiki/제육볶음","ko","개요, 조리법, 돼지김치볶음과 제육덮밥","돼지고기의 부위와 고추장 양념, 선택 채소, 김치·달걀 변형을 구별한다.","Wikipedia contributors","2026-11-17"],
  korWiki33: ["https://en.wikipedia.org/wiki/Dak-galbi","en","Definition, History, Variations","춘천의 닭 요리와 태백의 국물형, 쌈 채소.","Wikipedia contributors","2026-11-17"],
  korWiki34: ["https://en.wikipedia.org/wiki/Jjimdak","en","Definition, Origin, Preparation","안동에서 발달한 닭찜과 마늘·양파 국물, 간장 양념, 당면, 채소와 고명.","Wikipedia contributors","2026-11-17"],
  korWiki35: ["https://en.wikipedia.org/wiki/Jokbal","en","Definition, Serving, Areas of Korea","돼지 족의 간장 조림, 선택 향신료, 서울 장충동과 부산 냉채족발.","Wikipedia contributors","2026-11-17"],
  korWiki36: ["https://en.wikipedia.org/wiki/Budae-jjigae","en","Definition and Preparation","의정부 등에서 먹는 찌개. 물·동물성 육수, 가공육·치즈 선택, 비건 조리형을 구별한다.","Wikipedia contributors","2026-11-17"],
  korWiki37: ["https://en.wikipedia.org/wiki/Dwaeji-gukbap","en","Definition, History, Preparation","부산·경상권의 돼지고기국. 새우젓·마늘은 식사 때 선택할 수 있다.","Wikipedia contributors","2026-11-17"],
  korWiki38: ["https://en.wikipedia.org/wiki/Jjamppong","en","Definition, Variations","한국 중국음식점의 짬뽕과 뼈짬뽕·굴짬뽕 등 국물·건더기 차이.","Wikipedia contributors","2026-11-17"],
  korWiki39: ["https://en.wikipedia.org/wiki/Kimchi_fried_rice","en","Intro and Ingredients","김치·밥을 볶고 돼지·쇠·닭고기·참치·새우·버섯을 골라 쓴다. 김칫소를 털기도 한다.","Wikipedia contributors","2026-11-17"],
  korWiki40: ["https://en.wikipedia.org/wiki/Bibim-guksu","en","Definition, Preparation, Typical ingredients","한국의 찬 비빔국수. 양념, 쇠고기와 달걀 등 고명.","Wikipedia contributors","2026-11-17"],
  korWiki41: ["https://en.wikipedia.org/wiki/Dak-bokkeum-tang","en","Definition and common ingredients","닭 토막을 매운 양념 및 채소와 끓이며 파·마늘·양파 등을 흔히 쓴다.","Wikipedia contributors","2026-11-17"],
  korWiki42: ["https://en.wikipedia.org/wiki/Korean_fried_chicken","en","Definition, Terminology, Varieties","한국에서 발달한 후라이드·양념·파닭 등과 간장·마늘·꿀 양념의 차이.","Wikipedia contributors","2026-11-17"],
  korWiki43: ["https://en.wikipedia.org/wiki/Tangsuyuk","en","Definition, History, Preparation","인천 화교의 돼지 또는 소 등심 탕수육. 튀김옷과 과채 탕수 소스를 구별한다.","Wikipedia contributors","2026-11-17"],
  korWiki44: ["https://en.wikipedia.org/wiki/Haejang-guk","en","Definition, Types according to region, Seopguk and varieties","서울 쇠뼈·선지형, 전주 콩나물국밥형, 강원 섭국 등 서로 다른 국을 구분한다.","Wikipedia contributors","2026-11-17"],
  korWiki45: ["https://en.wikipedia.org/wiki/Mandu-guk","en","Definition, Preparation","고기와 채소·두부를 넣은 만두, 멸치 또는 소고기 육수, 달걀 및 떡국떡 변형.","Wikipedia contributors","2026-11-17"],
  korWiki46: ["https://ko.wikipedia.org/wiki/돈가스_(한국_요리)","ko","개요, 역사, 한국식 돈가스의 특징","한국 경양식 식당에서 발달한 돼지고기 커틀릿과 튀김옷을 확인했다.","Wikipedia contributors","2026-11-17"],
  kKiP: ["https://en.wikipedia.org/wiki/Baechu-kimchi","en","Ingredients § aromatics and jeotgal","배추김치에 넣는 파·마늘, 젓갈과 액젓. 젓갈 없는 조리법도 있어 선택 가능성으로만 쓴다.","Wikipedia contributors","2026-11-17"],
  kCheDak: ["https://kr.lkk.com/ko-kr/recipes/252_stir-fried-spicy-hot-chicken-with-cheese","ko","치즈 닭갈비, 원재료명·양념·조리","모차렐라, 굴소스, 마늘을 넣는 이금기 조리형.","이금기 한국 공식 조리개발 레시피와 사용 제품","2026-11-17"],
  kJJL: ["https://kr.lkk.com/ko-kr/recipes/264_braised-spicy-chicken-with-vegetables","ko","안동찜닭, 원재료명·양념·만들어보세요","당면과 닭을 조릴 때 특정 굴소스를 넣고 다시마물을 쓰는 레시피.","이금기 한국 공식 조리개발 레시피와 사용 제품","2026-11-17"],
  kOys: ["https://kr.lkk.com/ko-kr/products/premium-oyster-sauce","ko","프리미엄 굴소스 제품 설명","이 레시피들에 명시된 동일 제품의 주원료가 굴 추출물이라고 제조사가 표시한다.","이금기 한국 공식 제품 성분 설명","2026-11-17"],
  kSaltDip: ["https://ko.wikipedia.org/wiki/새우젓","ko","새우젓을 이용한 음식","새우를 소금에 절인 젓갈을 족발에 찍어 먹는 용례.","Wikipedia contributors","2026-11-17"],
  kMainJ: ["https://www.busan.go.kr/futureheritage/simin01/1661290","ko","부산미래유산, 부평동 족발골목 소개","부산 냉채족발에 겨자소스와 채소·해파리냉채를 곁들인다.","부산광역시 미래유산 공식 기록","2026-11-17"],
  kMily: ["https://ncms.nculture.org/food/story/763","ko","밀양 무안돼지국밥 자료 제목","한국문화원이 명시한 밀양 무안 조리형의 소뼈 국물과 돼지수육 조합. 제목에서 확인한 범위.","한국문화원연합회 지역N문화 향토음식","2026-11-17"],
  kJejj: ["https://www.visitjeju.net/en/detail/view?contentsid=CONT_000000000501194","en","Daraehyang, signature dishes","제주 흑돼지 해물짬뽕과 차돌박이 짬뽕에 각각 해물이 들어가는 식당 사례.","제주관광공사 VisitJeju 공식 음식점 소개","2026-11-17"],
  kKimBi: ["https://wtable.co.kr/recipes/XCKwBEkEC3mUR4kcVu7vWGEi","ko","김치비빔국수, 기본 재료와 조리 순서","신김치에 양념을 버무리고 삶은 달걀을 올리는 배합.","우리의식탁 레시피 개발팀의 직접 조리 안내","2026-11-17"],
  kYk: ["https://en.wikipedia.org/wiki/Yangnyeom_chicken","en","Definition and Preparation","양념치킨에 고추장·다진 마늘·케첩·간장을 쓰고 땅콩이나 파 고명을 더할 수 있다.","Wikipedia contributors","2026-11-17"],
  kGanDak: ["https://kr.lkk.com/ko-kr/recipes/47_fried-chicken-with-oyster-sauce","ko","굴소스 치킨 강정, 양념·만들어보세요","한국 조리팀의 닭가슴살 튀김에 특정 굴소스·간장·마늘을 버무리는 배합.","이금기 한국 공식 조리개발 레시피와 사용 제품","2026-11-17"],
  kWDon: ["https://wtable.co.kr/recipes/JXFQdpjjxQed3P8iRwxTnmyd","ko","경양식 돈가스, 기본 재료·소스 재료·조리","돼지 등심에 달걀·빵가루를 입히고 버터, 우유, 치킨스톡, 우스터소스 등을 섞은 소스를 얹는 한 배합.","우리의식탁 레시피 개발팀의 직접 조리 안내","2026-11-17"],
  kDonLbl: ["https://m.ssg.com/item/itemView.ssg?itemId=1000037285611","ko","오뚜기 경양식 돈까스 소스 455g, 제품명 및 원재료명","쇠고기 브이용·양파퓨레·마늘·버터와 조개류(굴) 함유 표시. 제조사 표시가 전재된 이 제품에 한정한다.","오뚜기 제조 식품 표시를 전재한 SSG 판매 페이지 상품필수정보","2026-11-17"]
};

export const foods=[
  makeFood({
    id: "WP5_AS_002",
    name: "Beef galbi-gui",
    scope: "소갈비구이의 생갈비와 간장 양념갈비",
    country: "한국 식탁에서 구워 먹는 소갈비구이로 구분한 Beef 절.",
    limits: "생갈비도 있고 쌈장·마늘을 따로 낼 수 있다. 고기를 소로 지정한 항목이다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki31", "Beef 절의 부위와 양념; Serving 절의 쌈", ["beef short ribs","soy sauce","garlic","sugar"], [["scallions","파"],["ginger juice","생강즙"],["black pepper","후추"],["sesame seeds","참깨"],["sesame oil","참기름"],["Korean pear juice","배즙"],["lettuce","상추"],["perilla leaves","깻잎"],["ssamjang","쌈장"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","core","beef short ribs"],["P008","possible","garlic"]],
    unknown: "P001 P003",
    presence: {"beef short ribs":"core"}
  }),
  makeFood({
    id: "WP5_AS_003",
    name: "Dwaeji galbi",
    scope: "돼지갈비구이의 양념갈비와 제주 돼지생갈비",
    country: "Pork 절이 한국 돼지갈비구이와 제주 흑돼지 생갈비를 각각 지목한다.",
    limits: "목살은 섞을 수 있다. 간장과 고추장 양념은 서로 다른 배합이며 생갈비에는 양념이 없을 수 있다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki31", "Types, Pork 및 Serving 절", ["pork spare ribs","pork shoulder","garlic"], [["soy sauce","간장"],["gochujang","고추장"],["rice wine","청주"],["ssamjang","쌈장"],["lettuce","상추"],["perilla leaves","깻잎"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","pork spare ribs"],["P008","possible","garlic"]],
    unknown: "P002 P003",
    presence: {"pork spare ribs":"core"}
  }),
  makeFood({
    id: "WP5_AS_004",
    name: "Jeyuk-bokkeum",
    scope: "제육볶음의 돼지고기 고추장 볶음, 김치볶음 및 덮밥형",
    country: "한국어 원문의 한국 돼지고기 요리 분류와 기사식당·대학가 메뉴 설명.",
    limits: "새우젓·액젓은 가능한 배추김치 속 양념이다. 일반 제육볶음에 의무적으로 넣지 않는다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki32", "조리법과 돼지김치볶음·제육덮밥", ["돼지고기","고추장","마늘","양파","대파"], [["soy sauce","간장"],["chili flakes","고춧가루"],["sesame oil","참기름"],["chili peppers","고추"],["ginger","생강"],["black pepper","후추"],["carrot","당근"],["squash","호박"],["garlic chives","부추"],["perilla leaves","깻잎"],["sesame seeds","참깨"],["kimchi","김치"],["fried egg","달걀 프라이"],["rice","밥"],["lettuce","상추"]]),
      group("kKiP", "배추김치를 더하는 변형에서 쓰일 수 있는 양념", [], [["fish sauce","액젓"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","돼지고기"],["P008","possible","마늘"],["P003","possible","fish sauce"]],
    unknown: "P002",
    presence: {"돼지고기":"core"}
  }),
  makeFood({
    id: "WP5_AS_005",
    name: "Dak-galbi",
    scope: "춘천 닭갈비, 태백 물닭갈비 및 명명된 치즈닭갈비",
    country: "춘천의 기원, 한국 닭갈비 식당과 태백 지역 조리법을 확인했다.",
    limits: "국물의 축종, 카레가루·마라소스의 세부 배합은 별도 확인 대상이다. 치즈·굴소스는 특정 배합에만 해당한다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki33", "개요와 태백 물닭갈비", ["chicken","gochujang-based sauce","sweet potatoes","cabbage","perilla","spring onion","tteok"], [["lettuce","상추"],["glass noodles","당면"],["shepherd’s purse","냉이"],["broth","물닭갈비 국물"]]),
      group("kCheDak", "재료와 양념, 2작은술 굴소스", [], [["mozzarella","모차렐라"],["oyster sauce","굴소스"],["chili oil","고추기름"],["curry powder","카레가루"],["mala hotpot sauce","마라탕 소스"],["garlic","마늘"],["syrup","물엿"],["onion","양파"],["carrot","당근"],["sesame oil","참기름"],["ginger juice","생강즙"],["pepper","후추"]]),
      group("kOys", "조리팀이 지정한 프리미엄 굴소스의 주원료", [], [["oyster extract","굴 추출물"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","chicken"],["P003","possible","oyster extract"],["P008","possible","spring onion"],["P001 P002","unknown","broth"]],
    unknown: "",
    presence: {"chicken":"core"}
  }),
  makeFood({
    id: "WP5_AS_006",
    name: "Andong jjimdak",
    scope: "안동찜닭의 간장 닭찜과 굴소스를 사용한 공개 배합",
    country: "경북 안동 구시장 닭골목과 지역 음식을 기술한 원문.",
    limits: "굴 추출물은 조리팀이 지정한 제품을 사용한 경우다. 일반 간장 양념에 일괄 적용하지 않는다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki34", "준비 3문단의 국물·양념·채소·고명", ["chicken","garlic","onion","ginger","cellophane noodles","soy sauce","potato"], [["Cheongyang chile","청양고추"],["mullyeot","물엿"],["sugar","설탕"],["pepper","후추"],["shiitake","표고버섯"],["carrot","당근"],["wheat flour","밀가루"],["spinach","시금치"],["cucumber","오이"],["scallions","파"],["sesame seeds","참깨"]]),
      group("kJJL", "양념과 다시마물 조리형", [], [["oyster sauce","굴소스"],["kelp water","다시마물"],["wood ear","목이버섯"],["cabbage","양배추"],["dark soy sauce","노추"],["rice syrup","쌀엿"],["rice wine","맛술"],["sesame oil","참기름"],["cooking oil","식용유"]]),
      group("kOys", "조리팀이 지정한 프리미엄 굴소스의 주원료", [], [["oyster extract","굴 추출물"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","chicken"],["P008","core","garlic","onion"],["P003","possible","oyster extract"]],
    unknown: "P001 P002",
    presence: {"chicken":"core"}
  }),
  makeFood({
    id: "WP5_AS_007",
    name: "Jokbal",
    scope: "돼지 족을 간장에 삶은 족발과 부산 냉채족발",
    country: "서울 장충동과 부산 부평동 족발골목을 각각 확인했다.",
    limits: "새우젓은 찍어 먹는 양념이다. 냉채족발의 해파리와 새우젓을 다른 재료로 기록했다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki35", "개요·Serving·지역", ["pig's trotters","soy sauce","ginger","garlic","rice wine"], [["onion","양파"],["leeks","대파류"],["cinnamon","계피"],["black pepper","후추"],["lettuce","상추"]]),
      group("kSaltDip", "새우젓을 이용한 음식 중 족발", [], [["salted shrimp","새우젓"]]),
      group("kMainJ", "부산 냉채족발 소개", [], [["jellyfish","해파리"],["mustard sauce","겨자소스"],["chilled vegetables","냉채 채소"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","pig's trotters"],["P008","possible","garlic"],["P003","possible","salted shrimp"]],
    unknown: "P002",
    presence: {"pig's trotters":"core"}
  }),
  makeFood({
    id: "WP5_AS_008",
    name: "Budae-jjigae",
    scope: "부대찌개의 여러 국물과 가공육 조합 및 비건 변형",
    country: "의정부 부대찌개거리와 전문점 이용을 명시한다.",
    limits: "물, 생선·고기·뼈 국물과 다양한 고기·치즈를 선택한다. 비건 변형도 있으므로 모든 형태의 필수 육류를 지정하지 않는다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki36", "Preparation의 국물·건더기와 비건 변형", ["ham","sausage","Spam","kimchi","instant noodles","gochujang","American cheese"], [["water","물"],["fish broth","생선 육수"],["bone broth","뼈 육수"],["baked beans","베이크드 빈"],["seasoning packet","라면 수프"],["glass noodles","당면"],["bacon","베이컨"],["tofu","두부"],["pork","돼지고기"],["ground beef","다진 소고기"],["dumplings","만두"],["macaroni","마카로니"],["rice cakes","떡"],["mozzarella","모차렐라"],["water celery","미나리"],["scallions","파"],["chili peppers","고추"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P002","possible","ground beef"],["P003","possible","fish broth"],["P008","possible","scallions"]],
    unknown: ""
  }),
  makeFood({
    id: "WP5_AS_009",
    name: "Dwaeji-gukbap",
    scope: "부산 돼지국밥과 밀양 무안 소뼈 국물 돼지국밥",
    country: "부산의 전문점과 경상권 전파, 밀양 무안 조리형을 확인했다.",
    limits: "새우젓·마늘은 선택 양념이다. 소뼈 국물은 밀양의 명명된 조리형으로만 연결했다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki37", "개요와 Preparation에서 국물·밥·곁들임 구별", ["pork","bone broth","soy sauce","miso","rice wine","sesame oil","rice"], [["salted shrimp","새우젓"],["garlic","마늘"],["onion","양파"],["kimchi","김치"],["noodles","국수"],["green peppers","풋고추"],["chive salad","부추무침"]]),
      group("kMily", "밀양 무안돼지국밥 제목에 명시된 소뼈국물", [], [["beef bone broth","소뼈 국물"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","pork"],["P002","possible","beef bone broth"],["P003","possible","salted shrimp"],["P008","possible","garlic"]],
    unknown: "",
    presence: {"pork":"core"}
  }),
  makeFood({
    id: "WP5_AS_010",
    name: "Jjamppong",
    scope: "한국식 짬뽕의 해물·돼지 국물, 뼈·굴짬뽕과 제주 차돌박이 짬뽕",
    country: "한국 중국음식점 요리로 확인하고 제주관광공사에서 제주 식당의 두 메뉴를 확인했다.",
    limits: "해물 전용 국물과 돼지뼈형을 구별한다. 차돌박이는 제주 식당 메뉴에 한정한다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki38", "정의와 Variations", ["noodles","gochugaru","seafood broth","pork broth","squid","mussels","onion"], [["garlic","마늘"],["Korean zucchini","애호박"],["carrot","당근"],["cabbage","양배추"],["pork","돼지고기"],["chili oil","고추기름"],["oysters","굴"],["Cheongyang pepper","청양고추"]]),
      group("kJejj", "Daraehyang 차돌박이 짬뽕 메뉴 소개", [], [["beef brisket","차돌박이"]])
    ],
    predicates: [["E001 E002 E003 E004","possible","squid"],["E005 P001","possible","pork broth"],["P002","possible","beef brisket"],["P003","possible","squid"],["P008","possible","onion"]],
    unknown: ""
  }),
  makeFood({
    id: "WP5_AS_011",
    name: "Kimchi-bokkeum-bap",
    scope: "김치와 밥을 볶고 고기·해산물·버섯·달걀을 선택하는 김치볶음밥",
    country: "한국 볶음밥의 종류로서 가정식 이용과 구성을 설명한다.",
    limits: "김칫소를 털어낼 수 있어 젓갈이나 파의 부재를 확정할 수 없다. 쇠고기·참치 등은 고를 수 있는 재료다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki39", "Ingredients의 김칫소·추가 재료·양념·고명", ["rice","kimchi","vegetables","Spam"], [["pork","돼지고기"],["beef","소고기"],["chicken","닭고기"],["bacon","베이컨"],["ham","햄"],["canned tuna","참치 통조림"],["shrimp","새우"],["mushrooms","버섯"],["onion","양파"],["carrot","당근"],["zucchini","호박"],["garlic","마늘"],["green pepper","풋고추"],["sesame oil","참기름"],["vegetable oil","식물성 기름"],["fried egg","달걀 프라이"],["gim","김"],["jeotgal","김칫소 젓갈"],["green onions","김칫소 파"],["radish","김칫소 무"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P002","possible","beef"],["P003","possible","canned tuna"],["P008","possible","onion"]],
    unknown: ""
  }),
  makeFood({
    id: "WP5_AS_012",
    name: "Bibim-guksu",
    scope: "비빔국수의 소면 양념, 볶은 쇠고기 고명과 김치비빔국수",
    country: "한국에서 여름에 즐기는 찬 국수로 설명한다.",
    limits: "쇠고기와 달걀은 토핑이며 김치 속 젓갈은 김치 배합에 따라 달라진다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki40", "양념 및 쇠고기·달걀 고명 절", ["wheat flour noodles","seasonings"], [["beef","볶은 소고기"],["gochujang","고추장"],["garlic","마늘"],["chili powder","고춧가루"],["vinegar","식초"],["sugar","설탕"],["sesame oil","참기름"],["sesame seeds","참깨"],["pickled cucumber","절인 오이"],["mushrooms","버섯"],["soy sauce","간장"],["boiled egg","삶은 달걀"],["radish","무"],["gim","김"],["Korean pear","배"],["tomato","토마토"]]),
      group("kKimBi", "김치비빔국수 기본 재료와 김치 버무리는 단계", [], [["ripe kimchi","신김치"]]),
      group("kKiP", "배추김치를 쓰는 경우 양념 성분", [], [["fish sauce","액젓"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","possible","beef"],["P003","possible","fish sauce"],["P008","possible","garlic"]],
    unknown: "P001"
  }),
  makeFood({
    id: "WP5_AS_013",
    name: "Dak-bokkeum-tang",
    scope: "닭 토막을 매운 양념·채소로 끓이는 닭볶음탕",
    country: "한국어 이름과 한반도의 조리법 차이를 명시한 닭 요리.",
    limits: "묵은지를 넣는 샘표 조리형에서 배추김치의 액젓이 가능하다. 다른 닭볶음탕에 공통된 재료로 지정하지 않는다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki41", "개요와 흔히 쓰는 재료 목록", ["chicken","potatoes","carrots","chili peppers","onions","garlic","gochujang"], [["dried chile","말린 고추"],["scallions","파"],["ginger","생강"],["chili powder","고춧가루"],["soy sauce","간장"],["sesame oil","참기름"]]),
      group("kDakKim", "묵은지 닭볶음탕의 배추김치 재료 및 조리 단계", [], [["aged napa kimchi","묵은 배추김치"]]),
      group("kKiP", "배추김치 양념의 가능한 액젓", [], [["fish sauce","김치 속 액젓"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","chicken"],["P008","possible","garlic"],["P003","possible","fish sauce"]],
    unknown: "P001 P002",
    presence: {"chicken":"core"}
  }),
  makeFood({
    id: "WP5_AS_014",
    name: "Korean fried chicken",
    scope: "한국식 프라이드·양념치킨·파닭과 굴소스 치킨강정",
    country: "한국에서 식사·안주로 이용되는 튀긴 닭 요리로 확인했다.",
    limits: "굴소스는 공개된 치킨강정 한 배합에 한정된다. 튀김가루와 업소별 양념은 조성이 달라진다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki42", "정의 및 양념별 변형", ["chicken"], [["flour","밀가루"],["sugar","설탕"],["salt","소금"],["soy sauce","간장"],["scallions","파"],["honey","꿀"],["pickled radish","치킨무"]]),
      group("kYk", "양념치킨 소스와 토핑", [], [["garlic","마늘"],["gochujang","고추장"],["ketchup","케첩"],["starch syrup","물엿"],["strawberry jam","딸기잼"],["dark soy sauce","진간장"],["brown sugar","흑설탕"],["peanuts","땅콩"],["sesame seeds","참깨"]]),
      group("kGanDak", "치킨강정의 튀김옷과 양념", [], [["oyster sauce","굴소스"],["frying mix","튀김가루"],["cooking oil","식용유"],["rice wine","맛술"],["ginger","생강"],["vinegar","식초"]]),
      group("kOys", "조리팀이 지정한 프리미엄 굴소스의 주원료", [], [["oyster extract","굴 추출물"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","chicken"],["P008","possible","garlic"],["P003","possible","oyster extract"]],
    unknown: "P001 P002",
    presence: {"chicken":"core"}
  }),
  makeFood({
    id: "WP5_AS_015",
    name: "Tangsuyuk",
    scope: "한국식 탕수육 중 돼지 또는 소 등심에 튀김옷과 탕수 소스를 입힌 조리형",
    country: "인천 화교 공동체가 발전시킨 한국 중화요리로 확인했다.",
    limits: "이 원문이 명시한 두 축종은 모두 육류다. 어느 한 축종이나 달걀 흰자를 모든 배합에 강제하지 않는다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki43", "정의의 고기 요리, Preparation의 돼지 또는 소 등심", [], [["loin meat","등심 고기"]], "core"),
      group("korWiki43", "튀김옷·과채 소스 절", ["pork loin","beef loin","sweet and sour sauce"], [["potato starch","감자 전분"],["sweet potato starch","고구마 전분"],["corn starch","옥수수 전분"],["water","물"],["glutinous rice flour","찹쌀가루"],["egg white","달걀흰자"],["cooking oil","식용유"],["vinegar","식초"],["sugar","설탕"],["carrot","당근"],["cucumber","오이"],["onion","양파"],["water chestnut","마름"],["wood ear","목이버섯"],["pineapple","파인애플"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","core","loin meat"],["P001","possible","pork loin"],["P002","possible","beef loin"],["P008","possible","onion"]],
    unknown: "P003"
  }),
  makeFood({
    id: "WP5_AS_016",
    name: "Haejang-guk",
    scope: "해장국의 서울 선지국·전주 콩나물국밥·강원 섭국 등 지역 조리형",
    country: "한국 해장국의 지역별 국물을 서울·전주·양양·속초로 나누어 기술한다.",
    limits: "내장의 축종이나 육수는 모든 지역에 공통되지 않는다. 새우젓은 전주식의 선택 양념, 홍합은 섭국 재료다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki44", "정의·Types according to region의 국물과 양념", ["napa cabbage","beef broth","offal"], [["ox blood","소 선지"],["ox bones","소뼈"],["soybean sprouts","콩나물"],["radish","무"],["scallions","파"],["soybean paste","된장"],["beef shank","소 사태"],["kimchi","김치"],["garlic","마늘"],["rice","밥"],["egg","달걀"],["salted shrimp","새우젓"],["mussels","홍합"],["chives","부추"],["mushrooms","버섯"],["gochujang","고추장"],["pig blood","돼지 피가 든 순대"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","possible","beef broth"],["P003","possible","mussels"],["P008","possible","scallions"],["P001","possible","pig blood"]],
    unknown: ""
  }),
  makeFood({
    id: "WP5_AS_017",
    name: "Mandu-guk",
    scope: "만둣국의 멸치·소고기 육수, 고기·두부·채소 만두소와 떡만둣국",
    country: "한국 만두 국물 요리와 궁중·역사적 명칭을 확인했다.",
    limits: "육수와 만두소는 별개다. 국립식량과학원 굴림 만둣국의 대안에서 다진 돼지고기를 확인했다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki45", "정의와 Preparation의 소·육수·떡", ["mandu","beef broth","anchovy broth","beaten egg"], [["minced meat","다진 고기"],["vegetables","채소"],["tofu","두부"],["kimchi","김치"],["dough","만두피 반죽"],["shiitake stems","표고버섯 기둥"],["onions","양파"],["rice cake","떡국떡"]]),
      group("kGulMan", "굴림 만둣국 재료 및 돼지고기·소고기 대체 주석", [], [["minced pork","다진 돼지고기"],["minced beef","다진 소고기"],["shrimp","새우"],["squid","오징어"],["garlic chives","부추"],["scallions","대파"],["ginger","생강"],["garlic","마늘"],["potato starch","감자전분"],["sesame oil","참기름"],["sesame salt","깨소금"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","possible","beef broth"],["P003","possible","anchovy broth"],["P008","possible","onions"],["P001","possible","minced pork"]],
    unknown: ""
  }),
  makeFood({
    id: "WP5_AS_018",
    name: "Korean don-gaseu",
    scope: "한국 경양식 돼지 돈가스와 직접 만든 소스 또는 시판 소스의 배합",
    country: "한국식 경양식 식당의 정착사를 원문에서 확인했다.",
    limits: "시판 소스의 굴 함유 표시는 해당 제품에만 적용한다. 요리팀의 우스터소스나 모든 돈가스 소스에 굴을 지정하지 않는다.",
    readDate: "2026-11-17",
    groups: [
      group("korWiki46", "한국식 돈가스 개요와 역사", ["돼지고기","튀김옷"]),
      group("kWDon", "기본 재료·소스 재료 두 표", [], [["egg","달걀"],["wheat flour","밀가루"],["breadcrumbs","빵가루"],["rice wine","맛술"],["salt","소금"],["pepper","후추"],["cooking oil","식용유"],["butter","버터"],["chicken stock","치킨스톡"],["ketchup","케첩"],["Worcestershire sauce","우스터소스"],["soy sauce","간장"],["milk","우유"],["sugar","설탕"]]),
      group("kDonLbl", "오뚜기 경양식 돈까스 소스 원재료 및 함유 표시", [], [["beef bouillon","쇠고기 브이용"],["oyster in prepared sauce","해당 소스에 함유 표시된 굴"],["onion purée","양파 퓌레"],["apple purée","사과 퓌레"],["garlic","마늘"],["red wine","적포도주"],["carrot","당근"],["tomato paste","토마토 페이스트"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","돼지고기"],["P002","possible","beef bouillon"],["P003","possible","oyster in prepared sauce"],["P008","possible","onion purée"]],
    unknown: "",
    presence: {"돼지고기":"core"}
  })
];
