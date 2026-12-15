import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  vnPho: ["https://en.wikipedia.org/wiki/Pho","en","Identity; Ingredients268–335 and soup variants","국물 쌀국수의 고기·육수·향신료·선택 고명을 읽었다. 볶음·롤·별개 이름을 같은 배합에 합치지 않는다.","Wikipedia contributors","2026-11-18"],
  vnXeo: ["https://en.wikipedia.org/wiki/B%C3%A1nh_x%C3%A8o","en","Definition129–142 and Miền Trung/Miền Tây155–161","두 지역 반죽·속·소스를 확인했다. 별개 반코아이의 달걀노른자를 일반 반쎄오에 전용하지 않는다.","Wikipedia contributors","2026-11-18"],
  vnGoi: ["https://en.wikipedia.org/wiki/G%E1%BB%8Fi_cu%E1%BB%91n","en","Definition146 and preparation153–154","등록된 돼지고기·새우형과 소스만 읽었다. 다른 속·채식형은 동일 조리형의 근거로 사용하지 않는다.","Wikipedia contributors","2026-11-18"],
  vnChe: ["https://en.wikipedia.org/wiki/Ch%C3%A8_tr%C3%B4i_n%C6%B0%E1%BB%9Bc","en","Definition117–123 and quality warning","기본 찹쌀·녹두·시럽을 읽고 출처 보강 경고를 기록했다. 전문 조리학교의 별도 배합을 추가로 읽었다.","Wikipedia contributors","2026-11-18"],
  vnBunHue: ["https://en.wikipedia.org/wiki/B%C3%BAn_b%C3%B2_Hu%E1%BA%BF","en","Identity131 and Features147–153","소고기 육수·새우 양념·선택 돼지고기와 지역 고명 차이를 확인했다.","Wikipedia contributors","2026-11-18"],
  vnBunCha: ["https://en.wikipedia.org/wiki/B%C3%BAn_ch%E1%BA%A3","en","Identity138 and Hanoi ingredients152–162","돼지구이·국수·소스·피클·허브와 지역 제공 형태를 읽었다. 볶음 쌀국수와 혼동하지 않는다.","Wikipedia contributors","2026-11-18"],
  vnCaoLau: ["https://en.wikipedia.org/wiki/Cao_l%E1%BA%A7u","en","Identity126; Ingredients133–138; Serving146–147","호이안의 국수·돼지/새우형·양념·채소를 읽었다. 재료 대안의 완결성을 단정하지 않는다.","Wikipedia contributors","2026-11-18"],
  vnComTam: ["https://en.wikipedia.org/wiki/C%C6%A1m_t%E1%BA%A5m","en","Identity131 and Ingredients148–155","깨진쌀 밥과 명명된 Sườn Bì Chả의 돼지고기·달걀·파기름을 구별했다.","Wikipedia contributors","2026-11-18"],
  vnCheSchool: ["https://www.huongnghiepaau.com/cach-nau-che-troi-nuoc","vi","Ingredients98–107; method124–140; tips159–160; garnish180","전문 직업·조리교육기관 Hướng Nghiệp Á Âu의 녹두·코코넛형에서 선택 돼지기름과 볶은 샬롯을 확인했다. 부분 설명을 모든 배합의 필수로 확장하지 않는다.","Hướng Nghiệp Á Âu / Jeenis Phương Phạm","2026-11-18"],
  vnCheSchoolIdentity: ["https://www.huongnghiepaau.com/","vi","Institution introduction, instructors95–110 and cooking courses317–340","요리·제과 교육과 강사진을 직접 확인했다. 민간 전문 조리기관이며 공공기관으로 표시하지 않는다.","Hướng Nghiệp Á Âu","2026-11-18"]
};

export const foods=[
  makeFood({
    id: "WP_D023",
    name: "Pho",
    scope: "베트남 퍼 국물 쌀국수와 소·닭·지역 고기형",
    country: "베트남 음식임을 확인했다. 미국·호주 식사 연결은 기존 이용 근거를 유지한다.",
    limits: "국물형에 한정한다. 양념·고기 부위·지역형은 모두 한 그릇의 필수가 아니다. 일반 bone broth의 동물종은 별도 미상으로 남기고 채식 적합성을 추정하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("vnPho", "Ingredients268–335; provincial soup meats", ["rice noodles","bone broth","herbs"], [["beef","소고기"],["chicken","닭고기"],["beef bones","소뼈"],["chicken bones","닭뼈"],["oxtail","소꼬리"],["beef tripe","소양"],["beef tendon","소힘줄"],["beef blood","소선지"],["beef balls","소고기 완자"],["chicken heart","닭심장"],["chicken gizzard","닭모래주머니"],["immature chicken eggs","미성숙 닭알"],["chicken egg","달걀"],["cinnamon","계피"],["star anise","팔각"],["ginger","생강"],["onion","양파"],["black cardamom","블랙카다멈"],["coriander seeds","고수씨"],["fennel seed","회향씨"],["clove","정향"],["fish sauce","생선소스"],["scallions","파"],["cilantro","고수잎"],["thai basil","타이바질"],["bean sprouts","콩나물류"],["chili","고추"],["lime","라임"],["chili oil","고추기름"],["chili sauce","고추소스"],["pickled garlic","절임마늘"],["hoisin sauce","해선장"],["pickled papaya","절임파파야"],["sate sauce","사테소스(배합 미상)"],["culantro","쿨란트로"],["fried dough","튀긴 반죽(배합 미상)"],["duck","오리고기"],["buffalo","물소고기"],["goat","염소고기"],["veal","송아지고기"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","possible","beef"],["P001","unknown","bone broth"],["P002","possible","beef"],["P003","possible","fish sauce"],["P008","possible","onion"]],
    unknown: ""
  }),
  makeFood({
    id: "WP_D024",
    name: "Bánh xèo",
    scope: "베트남 반쎄오의 중부·메콩 델타형",
    country: "베트남 문화 연결을 본문과 대조했다.",
    limits: "흔한 속재료와 지역 선택 재료를 필수로 승격하지 않는다. 노란색으로 달걀을 추론하지 않고 별개 반코아이의 노른자도 합치지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("vnXeo", "Definition and two regional variants", ["rice flour","water","turmeric powder","pork","prawns","green onion","mung bean","bean sprouts","nước chấm (fish sauce dip)"], [["lettuce","상추"],["perilla","차조기잎"],["mint","민트"],["thai basil","타이바질"],["cucumber","오이"],["pickled carrot","절임당근"],["pickled radish","절임무"],["garlic","마늘"],["fish sauce","생선소스"],["fermented shrimp paste","발효새우페이스트"],["coconut milk","코코넛밀크"],["pork belly","삼겹살"],["fried onions","튀긴 양파"]])
    ],
    predicates: [["E001 E002 E003 E004","possible","pork","prawns"],["E005 P001","possible","pork"],["P003","possible","prawns","nước chấm (fish sauce dip)"],["P008","possible","green onion"]],
    unknown: "P002"
  }),
  makeFood({
    id: "WP_D025",
    name: "Gỏi cuốn (pork and prawn)",
    scope: "등록된 돼지고기·새우 월남쌈과 선택 소스",
    country: "베트남 전통 돼지고기·새우형의 이름과 지역 명칭을 확인했다.",
    limits: "기존 범위를 유지한다. 다른 쇠고기·달걀·비건 속을 이 배합에 섞지 않는다. 기존 쇠고기 미확인 보류와 소스 마늘 가능 판정을 보존한다.",
    readDate: "2026-11-18",
    groups: [
      group("vnGoi", "Traditional filling146 and optional sauces153–154", ["pork","prawn","vegetables","rice vermicelli","rice paper","garlic"], [["water","물"],["hoisin sauce","해선장"],["ground tuong","갈은 뜨엉(발효장)"],["coconut water","코코넛워터"],["broth","육수(유래 미상)"],["sugar","설탕"],["chili powder","고춧가루"],["ground peanuts","땅콩가루"],["peanut sauce","땅콩소스"],["fish sauce","생선소스"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","pork"],["P003","core","prawn"],["P008","possible","garlic"],["P002","prior_unresolved","pork"]],
    unknown: "",
    presence: {"pork":"core","prawn":"core"}
  }),
  makeFood({
    id: "WP_D026",
    name: "Chè trôi nước",
    scope: "체 쪼이 느억의 녹두·코코넛형과 조리학교의 선택 재료",
    country: "Wikipedia의 베트남 디저트 이름을 확인하고 베트남 전문 조리기관 배합으로 보완했다.",
    limits: "영문 문서의 출처 보강 경고를 남긴다. 선택 돼지기름·샬롯은 조리학교의 해당 변형에만 적용하고 모든 떡에 든다고 하지 않는다. 공정·건강·보관 주장은 채택하지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("vnChe", "Definition117–119", ["glutinous rice","mung bean paste","water","sugar","grated ginger","sesame seeds","coconut milk"]),
      group("vnCheSchool", "Ingredients98–107; method124–140; tips159–160; garnish180", [], [["glutinous rice flour","찹쌀가루"],["tapioca starch","타피오카전분"],["rice flour","쌀가루"],["sweet potato","고구마"],["palm sugar","야자당"],["salt","소금"],["vanilla","바닐라 향료(제품 미상)"],["shredded coconut","채썬 코코넛"],["fried shallot","볶은 샬롯"],["coconut oil","코코넛기름"],["lard","돼지기름"],["pandan juice","판단잎즙"],["peanuts","땅콩"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","lard"],["P008","possible","fried shallot"]],
    unknown: "P002 P003",
    refs: ["vnCheSchoolIdentity"]
  }),
  makeFood({
    id: "WP_D208",
    name: "Bún bò Huế",
    scope: "분보후에의 소고기·새우 양념 국물과 지역 고명",
    country: "베트남 후에 및 북부·남부의 음식 연결을 확인했다.",
    limits: "소고기·새우 양념 국물은 명시 배합이다. 돼지족·차루아·게완자·선지와 향채는 지역/선택 구성으로 분리한다. 차루아 전체 제품 성분은 미확정이다.",
    readDate: "2026-11-18",
    groups: [
      group("vnBunHue", "Identity and Features", ["rice noodles","beef","cha lua","lemongrass","shrimp paste","pork knuckle"], [["beef bones","소뼈"],["beef shank","소사태"],["sugar","설탕"],["chili oil","고추기름"],["oxtail","소꼬리"],["pork blood","돼지선지"],["lime","라임"],["cilantro","고수잎"],["green onions","파"],["onion","양파"],["chili sauce","고추소스"],["banana blossom","바나나꽃"],["red cabbage","적양배추"],["mint","민트"],["basil","바질"],["perilla","차조기잎"],["vietnamese coriander","베트남고수"],["culantro","쿨란트로"],["mung bean sprouts","녹두숙주"],["fish sauce","생선소스"],["crab cakes","게완자"],["annatto seed oil","아나토씨 기름"],["beef tendon","소힘줄"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P002","core","beef"],["P003","core","shrimp paste"],["P001","possible","pork knuckle"],["P008","possible","onion"]],
    unknown: "",
    presence: {"cha lua":"variant_only","beef":"core","shrimp paste":"core"}
  }),
  makeFood({
    id: "WP_D209",
    name: "Bún chả",
    scope: "하노이 분짜의 돼지구이·국수·소스",
    country: "베트남 하노이 음식임을 확인했다.",
    limits: "돼지구이형을 기준으로 읽었다. 소스 육수의 종은 미상이며 별도 오바마 세트의 맥주·튀김을 기본 음식에 합치지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("vnBunCha", "Identity138 and Hanoi ingredients152–162", ["rice vermicelli","grilled pork","fresh herbs","dipping sauce"], [["pork shoulder","돼지어깨살"],["pork belly","삼겹살"],["sugar","설탕"],["lime juice","라임즙"],["vinegar","식초"],["stock","육수(유래 미상)"],["garlic","마늘"],["chili","고추"],["green papaya","풋파파야"],["carrot","당근"],["onion","양파"],["kohlrabi","콜라비"],["lettuce","상추"],["lang basil","랑바질"],["rice paddy herb","논허브"],["bean sprouts","콩나물류"],["vietnamese balm","베트남밤풀"],["black pepper","흑후추"],["lime","라임"],["pork fat","돼지지방"],["bone broth","뼈육수(종 미상)"]]),
      group("vnBunCha", "Hanoi sauce composition155", [], [["fish sauce","생선소스"]], "core")
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","core","grilled pork"],["P002","unknown","stock"],["P003","core","fish sauce"],["P008","possible","garlic"]],
    unknown: "",
    presence: {"grilled pork":"core"}
  }),
  makeFood({
    id: "WP_D210",
    name: "Cao lầu",
    scope: "호이안 까오러우의 돼지고기·새우형",
    country: "베트남 호이안의 지역 음식 연결을 확인했다.",
    limits: "전형적인 돼지고기와 가능한 새우형을 구별했다. 두 대안이 모든 조리법을 포괄한다고 단정하지 않고 일반 broth의 유래도 모든 형태에 고정하지 않는다. 특정 우물 전설은 검증 사실로 쓰지 않는다.",
    readDate: "2026-11-18",
    groups: [
      group("vnCaoLau", "Ingredients133–138 and Serving146–147", ["rice noodles","greens","bean sprouts","herbs","pork","shrimp","broth"], [["lye water","식용 잿물"],["five spice powder","오향분(배합 미상)"],["sugar","설탕"],["salt","소금"],["pepper","후추"],["garlic","마늘"],["soy sauce","간장"],["pork bones","돼지뼈"],["onion","양파"],["shallots","샬롯"],["lettuce","상추"],["mint","민트"],["chives","부추류"],["perilla","차조기잎"],["lemon basil","레몬바질"],["vietnamese coriander","베트남고수"],["cilantro","고수잎"],["water mint","워터민트"],["mustard greens","겨자잎"],["chrysanthemum greens","쑥갓"],["common knotgrass","마디풀"],["heartleaf","어성초"],["lime","라임"],["chili","고추"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork"],["P002","unknown","broth"],["P003","possible","shrimp"],["P008","possible","garlic"]],
    unknown: ""
  }),
  makeFood({
    id: "WP_D211",
    name: "Cơm tấm",
    scope: "껌땀의 깨진쌀 밥과 Sườn Bì Chả 반찬형",
    country: "베트남 남부·사이공의 식사 연결을 확인했다.",
    limits: "밥과 명명된 반찬 조합을 구별한다. 돼지갈비·돼지껍질·달걀·파기름을 모든 껌땀의 필수로 확대하지 않는다. 종이 없는 기존 rib meat는 설명상 돼지 반찬 문맥으로 확인했다.",
    readDate: "2026-11-18",
    groups: [
      group("vnComTam", "Identity and named meal ingredients148–155", ["broken rice","rib meat","cucumber","pickled carrots","fish sauce"], [["pork ribs","돼지갈비"],["pork chops","돼지등심구이"],["pork skin","돼지껍질"],["roasted rice powder","볶은쌀가루"],["pork omelet","돼지고기 달걀찜"],["fried egg","달걀프라이"],["scallions","파"],["oil","기름(종 미상)"],["tomato","토마토"],["pickled radish","절임무"],["sugar","설탕"]])
    ],
    predicates: [["E001 E002 E003 E004 E005 P001","possible","pork ribs"],["P003","possible","fish sauce"],["P008","possible","scallions"]],
    unknown: "P002",
    presence: {"rib meat":"typical"}
  })
];
