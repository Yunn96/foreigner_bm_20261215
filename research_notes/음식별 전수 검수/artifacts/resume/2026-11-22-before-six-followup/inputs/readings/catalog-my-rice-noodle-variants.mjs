import {makeFood,ingredientGroup as group} from './record.mjs';
export const sources={
  "my3Otak": [
    "https://en.wikipedia.org/wiki/Otak-otak",
    "en",
    "Composition147–149; regional154–160",
    "생선형, 무아르 닭·게·새우형, 페낭 달걀형을 구분했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my3Rebus": [
    "https://en.wikipedia.org/wiki/Mee_rebus",
    "en",
    "Identity124–128; Bengkalis135",
    "달걀면과 새우/콩 소스, 닭·멸치 지역형을 확인했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my3UfsRebus": [
    "https://www.unileverfoodsolutions.com.my/en/recipe/mee-rebus-R0082120.html",
    "en",
    "Ingredients279–341; method360–365",
    "말레이시아 전문 조리팀의 쇠고기·새우·닭육수 제품형이다.",
    "Unilever Food Solutions Malaysia professional chefs",
    "2026-11-18"
  ],
  "my3UfsIdentity": [
    "https://www.unileverfoodsolutions.com.my/en/we-are-chefs-supporting-chefs.html",
    "en",
    "Identity71–77,88–99",
    "외식 전문 조리팀과 말레이시아 발행 주체를 확인했다.",
    "Unilever Food Solutions Malaysia",
    "2026-11-18"
  ],
  "my3ChickenStock": [
    "https://www.unileverfoodsolutions.com.my/en/product/knorr-professional-chicken-stock-1-EN-763445.html",
    "en",
    "Ingredients115; trace warning119",
    "지정 닭육수 제품에 닭고기·달걀 함유 향료가 있다. 미량 혼입 표시는 실제 함유와 구별했다.",
    "Unilever / Knorr Malaysia named product manufacturer",
    "2026-11-18"
  ],
  "my3Potato": [
    "https://www.unileverfoodsolutions.com.my/en/product/knorr-professional-potato-flakes-1-EN-815253.html",
    "en",
    "Ingredients116; allergen120",
    "지정 감자플레이크의 첨가물·아황산 함유 및 미량 혼입을 구별했다.",
    "Unilever / Knorr Malaysia named product manufacturer",
    "2026-11-18"
  ],
  "my3Siam": [
    "https://en.wikipedia.org/wiki/Mee_siam",
    "en",
    "Country123–129; variants140–142; excluded similar147–152",
    "말레이시아 비빔/국물형과 싱가포르 고명을 구분했다. 태국 미까티 재료는 복사하지 않았다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my3Perkedel": [
    "https://en.wikipedia.org/wiki/Perkedel",
    "en",
    "Country126,132; ingredients142–146",
    "기존 감자·파·달걀옷 범위와 선택 고기·해물·두부형을 확인했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my3Pasembur": [
    "https://en.wikipedia.org/wiki/Pasembur",
    "en",
    "Citation warning114; definition119–125",
    "페낭 해물 샐러드의 직접 구성 문장. 인용 보강 경고와 소스 세부 공백은 보존한다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my3Bandung": [
    "https://en.wikipedia.org/wiki/Mee_bandung",
    "en",
    "Definition121–124",
    "무아르 국수의 원형과 소뼈·해물 변형을 확인했다. 반둥 음료 연유는 식재료가 아니다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my3Tumpang": [
    "https://en.wikipedia.org/wiki/Nasi_tumpang",
    "en",
    "Identity118–122; ingredients138",
    "켈란탄 층밥의 통상 반찬과 대안을 구분했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my3Lontong": [
    "https://en.wikipedia.org/wiki/Lontong",
    "en",
    "Identity145–158; preparation169; serving190–286",
    "쌀떡과 국가별 국·반찬을 구별했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my3Ambeng": [
    "https://en.wikipedia.org/wiki/Nasi_ambeng",
    "en",
    "Ingredients118,121; countries122",
    "기존 닭 반찬 조리형과 렌당·채소·국수 곁들임을 확인했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my3Kambing": [
    "https://en.wikipedia.org/wiki/Sup_kambing",
    "en",
    "Definition126; Mamak139,144–146",
    "마막의 염소·향신료 국물과 일반/인도네시아 배합을 구별했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my3John": [
    "https://en.wikipedia.org/wiki/Roti_john",
    "en",
    "Region121; definition123–126",
    "달걀·양파 샌드위치와 양고기·정어리·닭 대안을 확인했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ]
};
export const foods=[
makeFood({
  "id": "WP_D705",
  "name": "Otak-otak",
  "scope": "오탁오탁 생선·해물형과 무아르 닭고기형",
  "country": "인도네시아·말레이시아 지역형을 직접 확인했다.",
  "limits": "무아르 닭형이 있어 생선을 모든 조리형 필수로 보지 않는다. 포장 잎은 섭취 재료가 아니다. 땅콩소스·발효콩소스의 제품 배합은 미확정이다.",
  "groups": [
    [
      "my3Otak",
      "Composition147–149; regional154–160",
      [
        "fish",
        "spices",
        "tapioca starch",
        [
          "fish paste",
          "생선살반죽",
          "variant_only"
        ],
        [
          "mackerel",
          "고등어류",
          "variant_only"
        ],
        [
          "milkfish",
          "갯농어",
          "variant_only"
        ],
        [
          "featherback fish",
          "깃털등고기류",
          "variant_only"
        ],
        [
          "shallots",
          "샬롯",
          "variant_only"
        ],
        [
          "garlic",
          "마늘",
          "variant_only"
        ],
        [
          "scallions",
          "파",
          "variant_only"
        ],
        [
          "egg",
          "달걀",
          "variant_only"
        ],
        [
          "coconut milk",
          "코코넛밀크",
          "variant_only"
        ],
        [
          "sago",
          "사고전분",
          "variant_only"
        ],
        [
          "chili",
          "고추",
          "variant_only"
        ],
        [
          "turmeric",
          "강황",
          "variant_only"
        ],
        [
          "lemongrass",
          "레몬그라스",
          "variant_only"
        ],
        [
          "crab",
          "게",
          "variant_only"
        ],
        [
          "prawn",
          "새우",
          "variant_only"
        ],
        [
          "cuttlefish",
          "갑오징어",
          "variant_only"
        ],
        [
          "chicken",
          "닭",
          "variant_only"
        ],
        [
          "fish heads",
          "생선머리",
          "variant_only"
        ],
        [
          "fish bones",
          "생선뼈",
          "variant_only"
        ],
        [
          "vinegar",
          "식초",
          "variant_only"
        ],
        [
          "shrimp paste",
          "새우페이스트",
          "variant_only"
        ],
        [
          "fermented soybean paste",
          "발효콩페이스트",
          "variant_only"
        ],
        [
          "peanut sauce",
          "땅콩소스",
          "variant_only"
        ],
        [
          "herbs",
          "허브",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 P003",
      "possible",
      "fish"
    ],
    [
      "E005",
      "possible",
      "chicken"
    ],
    [
      "P008",
      "possible",
      "garlic"
    ]
  ],
  "presence": {
    "fish": "variant_only"
  },
  "readDate": "2026-11-18",
  "unknown": "P001 P002"
}),
makeFood({
  "id": "WP_D711",
  "name": "Mee rebus",
  "scope": "미르부스 달걀면과 백과 지역형·전문 조리팀 쇠고기 소스형",
  "country": "인도네시아·말레이시아·싱가포르 직접 연결을 확인했다.",
  "limits": "학교형을 전체 국수의 필수로 확대하지 않는다. 지정 조미제품의 실제 함유와 교차혼입을 구별하고 커리분말·향료·단백가수분해물의 세부 유래는 미확정이다.",
  "groups": [
    [
      "my3Rebus",
      "Infobox125; Bengkalis135",
      [
        "egg noodles",
        [
          "dried shrimp",
          "말린새우",
          "variant_only"
        ],
        [
          "tauchu",
          "발효콩페이스트",
          "variant_only"
        ],
        [
          "anchovy",
          "멸치류",
          "variant_only"
        ],
        [
          "chicken",
          "닭",
          "variant_only"
        ],
        [
          "bird eye chili",
          "버드아이칠리",
          "variant_only"
        ],
        [
          "peanut",
          "땅콩",
          "variant_only"
        ],
        [
          "fried egg",
          "달걀프라이",
          "variant_only"
        ]
      ]
    ],
    [
      "my3UfsRebus",
      "Ingredients279–341",
      [
        [
          "shallot paste",
          "샬롯페이스트",
          "variant_only"
        ],
        [
          "garlic paste",
          "마늘페이스트",
          "variant_only"
        ],
        [
          "ginger paste",
          "생강페이스트",
          "variant_only"
        ],
        [
          "beef",
          "소고기",
          "variant_only"
        ],
        [
          "chili paste",
          "고추페이스트",
          "variant_only"
        ],
        [
          "curry powder",
          "커리분말(지정 브랜드)",
          "variant_only"
        ],
        [
          "water",
          "물",
          "variant_only"
        ],
        [
          "beef stock",
          "소육수",
          "variant_only"
        ],
        [
          "coconut milk",
          "코코넛밀크",
          "variant_only"
        ],
        [
          "palm oil",
          "팜유",
          "variant_only"
        ],
        [
          "potato flakes",
          "지정감자플레이크",
          "variant_only"
        ],
        [
          "chicken stock product",
          "지정닭육수분말",
          "variant_only"
        ],
        [
          "tofu",
          "두부",
          "variant_only"
        ],
        [
          "green chili",
          "풋고추",
          "variant_only"
        ],
        [
          "fried shallots",
          "튀긴샬롯",
          "variant_only"
        ],
        [
          "bean sprouts",
          "콩나물류",
          "variant_only"
        ],
        [
          "boiled egg",
          "삶은달걀",
          "variant_only"
        ]
      ]
    ],
    [
      "my3ChickenStock",
      "Ingredients115",
      [
        [
          "salt",
          "소금",
          "variant_only"
        ],
        [
          "msg",
          "글루탐산나트륨",
          "variant_only"
        ],
        [
          "ins635",
          "INS635 향미증진제",
          "variant_only"
        ],
        [
          "maltodextrin",
          "말토덱스트린",
          "variant_only"
        ],
        [
          "corn flour",
          "옥수수가루",
          "variant_only"
        ],
        [
          "sugar",
          "설탕",
          "variant_only"
        ],
        [
          "chicken meat in stock",
          "육수제품의 닭고기",
          "variant_only"
        ],
        [
          "palm fat",
          "팜지방",
          "variant_only"
        ],
        [
          "hydrolysed vegetable protein",
          "식물성단백가수분해물",
          "variant_only"
        ],
        [
          "egg containing flavouring",
          "달걀함유향료",
          "variant_only"
        ],
        [
          "silicon dioxide",
          "이산화규소",
          "variant_only"
        ],
        [
          "spices",
          "향신료",
          "variant_only"
        ]
      ]
    ],
    [
      "my3Potato",
      "Ingredients116",
      [
        [
          "potato",
          "감자",
          "variant_only"
        ],
        [
          "ins471",
          "INS471 유화제",
          "variant_only"
        ],
        [
          "ins450i",
          "INS450(i) 안정제",
          "variant_only"
        ],
        [
          "sodium metabisulphite",
          "메타중아황산나트륨",
          "variant_only"
        ],
        [
          "synthetic flavouring",
          "합성향료",
          "variant_only"
        ],
        [
          "spice extract",
          "향신료추출물",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E003",
      "core",
      "egg noodles"
    ],
    [
      "E002 E004 E005",
      "possible",
      "chicken"
    ],
    [
      "P002",
      "possible",
      "beef"
    ],
    [
      "P003",
      "possible",
      "dried shrimp"
    ],
    [
      "P008",
      "possible",
      "garlic paste"
    ],
    [
      "P001",
      "unknown",
      "chicken stock product"
    ]
  ],
  "presence": {
    "egg noodles": "core"
  },
  "refs": [
    "my3UfsIdentity"
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP_D712",
  "name": "Mee siam",
  "scope": "미시암 말레이시아 제공형과 싱가포르 국물·고명형",
  "country": "말레이시아 페낭과 현지 비빔·국물형을 확인했다.",
  "limits": "태국 미까티의 돼지고기를 미시암에 복사하지 않는다. 런천미트의 축종과 렘파·삼발의 전체 원료는 미확정이다.",
  "groups": [
    [
      "my3Siam",
      "Definition129; variants140–142",
      [
        "rice vermicelli",
        "spicy sweet sour seasoning",
        "egg",
        "chicken",
        "fish cake",
        [
          "luncheon meat",
          "런천미트(축종 미상)",
          "variant_only"
        ],
        [
          "sambal",
          "삼발",
          "variant_only"
        ],
        [
          "rempah",
          "렘파 양념",
          "variant_only"
        ],
        [
          "tamarind",
          "타마린드",
          "variant_only"
        ],
        [
          "taucheo",
          "발효콩페이스트",
          "variant_only"
        ],
        [
          "scallions",
          "파",
          "variant_only"
        ],
        [
          "bean sprouts",
          "콩나물류",
          "variant_only"
        ],
        [
          "garlic chives",
          "부추",
          "variant_only"
        ],
        [
          "lime",
          "라임",
          "variant_only"
        ],
        [
          "fish",
          "생선(어묵)",
          "variant_only"
        ],
        [
          "tapioca starch",
          "타피오카전분",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005",
      "possible",
      "chicken"
    ],
    [
      "P003",
      "possible",
      "fish cake"
    ],
    [
      "P008",
      "possible",
      "scallions"
    ],
    [
      "P001 P002",
      "unknown",
      "luncheon meat"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP_D1138",
  "name": "Perkedel",
  "scope": "기존 감자·파 패티와 달걀옷 조리형; 선택 고기·해물 변형",
  "country": "인도네시아·말레이시아 공유 패티를 확인했다.",
  "limits": "기존 달걀 필수대안과 파 필수 판정은 감자 패티 설명 범위에 유지한다. 고기는 생략 가능하고 종 미상 다진고기의 돼지 여부는 미확정이다. 옥수수·두부형 전체로 필수를 확대하지 않는다.",
  "groups": [
    [
      "my3Perkedel",
      "Ingredients142–146",
      [
        "mashed fried potato",
        "scallion",
        "white pepper",
        "ground meat",
        "egg yolk",
        "beaten egg",
        "corned beef",
        [
          "bird eye chili",
          "버드아이칠리",
          "variant_only"
        ],
        [
          "shrimp",
          "새우",
          "variant_only"
        ],
        [
          "fish",
          "생선",
          "variant_only"
        ],
        [
          "corn",
          "옥수수",
          "variant_only"
        ],
        [
          "tofu",
          "두부",
          "variant_only"
        ],
        [
          "tofu puffs",
          "두부퍼프",
          "variant_only"
        ],
        [
          "chili soy dip",
          "고추간장소스",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E003",
      "required_any_of",
      "egg yolk",
      "beaten egg"
    ],
    [
      "P008",
      "core",
      "scallion"
    ],
    [
      "E002 E004",
      "possible",
      "ground meat"
    ],
    [
      "E005 P002",
      "possible",
      "corned beef"
    ],
    [
      "P003",
      "possible",
      "shrimp"
    ],
    [
      "P001",
      "unknown",
      "ground meat"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP_D1140",
  "name": "Pasembur",
  "scope": "파셈부르 페낭 해물·채소 샐러드의 직접 설명형",
  "country": "말레이시아 페낭과 로작마막 명칭을 확인했다.",
  "limits": "인용 보강 경고를 보존한다. 해당 해물 설명형에 한정한 판정이고 업소의 선택 메뉴 전체를 확정하지 않는다. 견과소스와 튀김옷의 파·고기·달걀 배합은 미확정이다.",
  "groups": [
    [
      "my3Pasembur",
      "Definition122–125",
      [
        "cucumber",
        "potatoes",
        "bean curd",
        "turnip",
        "bean sprouts",
        "fritters",
        "seafood",
        "sweet and spicy nut sauce",
        [
          "prawns",
          "새우",
          "variant_only"
        ],
        [
          "crab",
          "게",
          "variant_only"
        ],
        [
          "squid",
          "오징어",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 P003",
      "core",
      "seafood"
    ],
    [
      "E005 P001 P002",
      "unknown",
      "fritters"
    ],
    [
      "P008",
      "unknown",
      "sweet and spicy nut sauce"
    ]
  ],
  "presence": {
    "seafood": "core"
  },
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP_D1141",
  "name": "Mee bandung",
  "scope": "미반둥 무아르 달걀·건새우 국수와 소뼈·해물 변형",
  "country": "말레이시아 무아르에서 비롯된 조리형으로 확인했다.",
  "limits": "반둥 음료의 연유는 이름 설명이지 국수 재료가 아니다. 노란면을 자동으로 달걀면으로 해석하지 않는다. 고기 종·어묵 전체 배합은 미확정이다.",
  "groups": [
    [
      "my3Bandung",
      "Definition121–124",
      [
        "yellow noodles",
        "egg",
        "dried shrimps",
        "onion",
        "spices",
        "shrimp paste",
        "chilies",
        [
          "prawn",
          "새우",
          "variant_only"
        ],
        [
          "meat",
          "고기(종 미상)",
          "variant_only"
        ],
        [
          "fish cakes",
          "어묵",
          "variant_only"
        ],
        [
          "vegetables",
          "채소",
          "variant_only"
        ],
        [
          "giant freshwater prawn",
          "민물큰새우",
          "variant_only"
        ],
        [
          "lobster",
          "바닷가재",
          "variant_only"
        ],
        [
          "cattle thighbone",
          "소넓적다리뼈",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 P003",
      "core",
      "dried shrimps"
    ],
    [
      "P008",
      "core",
      "onion"
    ],
    [
      "E005 P002",
      "possible",
      "cattle thighbone"
    ],
    [
      "P001",
      "unknown",
      "meat"
    ]
  ],
  "presence": {
    "dried shrimps": "core",
    "onion": "core"
  },
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP_D1142",
  "name": "Nasi tumpang",
  "scope": "나시툼팡 층밥의 통상 반찬과 소·생선·새우 대안",
  "country": "말레이시아 켈란탄 음식임을 확인했다.",
  "limits": "usually 표현을 전체 필수로 승격하지 않는다. 바나나잎은 포장, 굴라이·삼발 내부 양념은 미확정이다.",
  "groups": [
    [
      "my3Tumpang",
      "Infobox121; ingredients138",
      [
        "rice",
        "omelette",
        "sweet sambal",
        "cucumbers",
        "beef",
        "fish floss",
        "shrimp gulai",
        "fish gulai",
        [
          "chicken",
          "닭",
          "variant_only"
        ],
        [
          "water",
          "물",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005 P002",
      "possible",
      "beef"
    ],
    [
      "P003",
      "possible",
      "fish floss"
    ],
    [
      "P001 P008",
      "unknown",
      "sweet sambal"
    ]
  ],
  "promote": [
    "beef",
    "fish floss",
    "shrimp gulai",
    "fish gulai"
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP_D1143",
  "name": "Lontong",
  "scope": "론통 쌀떡과 인도네시아·말레이시아의 국·반찬 제공형",
  "country": "두 나라 연결과 말레이시아에서 국물요리를 가리키는 용례를 확인했다.",
  "limits": "밥·떡 자체와 조합 요리를 분리한다. 작은 아렘아렘 소를 보편 론통 필수로 합치지 않는다. 포장·소스·크래커의 미기록 원료는 미확정이다.",
  "groups": [
    [
      "my3Lontong",
      "Base152,169; servings190–286",
      [
        "rice",
        [
          "water",
          "물",
          "variant_only"
        ],
        [
          "coconut milk",
          "코코넛밀크",
          "variant_only"
        ],
        [
          "chayote",
          "차요테",
          "variant_only"
        ],
        [
          "tempeh",
          "템페",
          "variant_only"
        ],
        [
          "tofu",
          "두부",
          "variant_only"
        ],
        [
          "boiled egg",
          "삶은달걀",
          "variant_only"
        ],
        [
          "sambal",
          "삼발",
          "variant_only"
        ],
        [
          "crackers",
          "크래커(배합 미상)",
          "variant_only"
        ],
        [
          "bean sprouts",
          "콩나물류",
          "variant_only"
        ],
        [
          "fried shallots",
          "튀긴샬롯",
          "variant_only"
        ],
        [
          "shrimp paste",
          "새우페이스트",
          "variant_only"
        ],
        [
          "sweet soy sauce",
          "단간장",
          "variant_only"
        ],
        [
          "beef liver",
          "소간",
          "variant_only"
        ],
        [
          "beef floss",
          "소고기보푸라기",
          "variant_only"
        ],
        [
          "dried shrimp",
          "말린새우",
          "variant_only"
        ],
        [
          "soybeans",
          "대두",
          "variant_only"
        ],
        [
          "chicken",
          "닭",
          "variant_only"
        ],
        [
          "anchovies",
          "멸치류",
          "variant_only"
        ],
        [
          "green chili",
          "풋고추",
          "variant_only"
        ],
        [
          "jackfruit",
          "잭프루트",
          "variant_only"
        ],
        [
          "peanut sauce",
          "땅콩소스",
          "variant_only"
        ],
        [
          "fern leaves",
          "고사리류잎",
          "variant_only"
        ],
        [
          "cow skin crackers",
          "소껍질크래커",
          "variant_only"
        ],
        [
          "cow trotters",
          "소족",
          "variant_only"
        ],
        [
          "clams",
          "조개류",
          "variant_only"
        ],
        [
          "celery leaves",
          "셀러리잎",
          "variant_only"
        ],
        [
          "yellow noodles",
          "노란면",
          "variant_only"
        ],
        [
          "black eyed pea fritters",
          "동부콩튀김",
          "variant_only"
        ],
        [
          "shrimp",
          "새우",
          "variant_only"
        ],
        [
          "cabbage",
          "양배추",
          "variant_only"
        ],
        [
          "turnip",
          "순무",
          "variant_only"
        ],
        [
          "carrot",
          "당근",
          "variant_only"
        ],
        [
          "dried cuttlefish sambal",
          "말린갑오징어삼발",
          "variant_only"
        ],
        [
          "spiced coconut",
          "향신코코넛",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005",
      "possible",
      "chicken"
    ],
    [
      "P002",
      "possible",
      "beef liver"
    ],
    [
      "P003",
      "possible",
      "shrimp"
    ],
    [
      "P008",
      "possible",
      "fried shallots"
    ],
    [
      "P001",
      "unknown",
      "crackers"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP_D1145",
  "name": "Nasi ambeng",
  "scope": "기존 나시암벵 닭반찬·렌당·채소·볶음면 공유밥상",
  "country": "인도네시아 자바와 말레이시아 조호르·슬랑오르 연결을 확인했다.",
  "limits": "기존 닭 포함 조리형의 판정을 유지한다. 반찬 조합은 열거된 것으로 제한되지 않으며 모든 축제·업소 배합은 미확정이다. 삼발·우랍·튀김의 내부 성분은 별도 미확인이다.",
  "groups": [
    [
      "my3Ambeng",
      "Ingredients118,121–122",
      [
        "steamed white rice",
        "sambal goreng",
        "urap",
        "fried noodles",
        "beef rendang",
        "chicken curry",
        "chicken stewed in soy sauce",
        "chicken rendang",
        [
          "firm tofu",
          "단단한두부",
          "variant_only"
        ],
        [
          "tempeh",
          "템페",
          "variant_only"
        ],
        [
          "long beans",
          "긴콩",
          "variant_only"
        ],
        [
          "boiled egg",
          "삶은달걀",
          "variant_only"
        ],
        [
          "perkedel",
          "페르크델",
          "variant_only"
        ],
        [
          "rempeyek",
          "렘페예크",
          "variant_only"
        ],
        [
          "serundeng",
          "세룬뎅",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005",
      "core",
      "chicken in curry or soy-stewed preparation"
    ],
    [
      "P002",
      "possible",
      "beef rendang"
    ],
    [
      "P001 P003 P008",
      "unknown",
      "sambal goreng"
    ]
  ],
  "promote": [
    "chicken curry",
    "chicken stewed in soy sauce",
    "chicken rendang"
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP_D1146",
  "name": "Sup kambing Mamak",
  "scope": "숩캄빙 마막의 염소·향신료 국물이라는 직접 설명 범위",
  "country": "말레이시아·싱가포르 마막 조리형을 백과가 명명한다.",
  "limits": "일반·인도네시아 숩캄빙의 채소·파류 배합을 마막에 자동 복사하지 않는다. 마막 전용 재료표를 확보하지 못해 향신 국물의 구체 배합·추가 동물종·파류를 미확인으로 유지한다.",
  "groups": [
    [
      "my3Kambing",
      "Mamak139,144–145",
      [
        "goat meat",
        "spiced broth"
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005",
      "core",
      "goat meat"
    ],
    [
      "P001 P002 P003 P008",
      "unknown",
      "spiced broth"
    ]
  ],
  "presence": {
    "goat meat": "core"
  },
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP_D1147",
  "name": "Roti john",
  "scope": "로티존 달걀·양파 빵과 양고기·정어리·닭 소형",
  "country": "싱가포르 기원과 말레이시아·인도네시아 제공 연결을 구별했다.",
  "limits": "고기·생선 목록은 예시이며 완결 필수대안으로 단정하지 않는다. 빵의 우유·지방 및 소스 배합은 미확정이다.",
  "groups": [
    [
      "my3John",
      "Definition123–126",
      [
        "bread loaf",
        "egg",
        "onions",
        "minced lamb",
        "sardines",
        "chicken"
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E003",
      "core",
      "egg"
    ],
    [
      "P008",
      "core",
      "onions"
    ],
    [
      "E002 E004 E005",
      "possible",
      "minced lamb"
    ],
    [
      "P003",
      "possible",
      "sardines"
    ],
    [
      "P001 P002",
      "unknown",
      "bread loaf"
    ]
  ],
  "promote": [
    "minced lamb",
    "sardines",
    "chicken"
  ],
  "presence": {
    "egg": "core",
    "onions": "core"
  },
  "readDate": "2026-11-18",
  "unknown": ""
})
];

