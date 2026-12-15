import {makeFood,ingredientGroup as group} from './record.mjs';
export const sources={
  "laPoon": [
    "https://en.wikipedia.org/wiki/Khao_poon",
    "en",
    "도입·Description·Versions",
    "라오스 쌀국수와 닭·생선·돼지고기 가능형, 코코넛 유무, 양념과 고명을 구분했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "laOr": [
    "https://en.wikipedia.org/wiki/Or_lam",
    "en",
    "도입·본문 두 문단",
    "루앙프라방 스튜의 향신 재료와 일반 육류 후보, 왕실 사슴형을 구분했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "laPiak": [
    "https://en.wikipedia.org/wiki/Khao_piak_sen",
    "en",
    "도입·Recipe/Broth/Noodles",
    "쌀·타피오카 면과 닭/돼지 육수, 고명·조미료를 확인했다. usually와 sometimes를 필수 대안으로 바꾸지 않는다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "laLarb": [
    "https://en.wikipedia.org/wiki/Larb",
    "en",
    "Ping sin nam tok 단락",
    "구운 돼지고기 또는 소고기 조리형을 다진 라프와 분리하고 육수·양념·고명을 확인했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "laNam": [
    "https://en.wikipedia.org/wiki/Nam_tok_(food)",
    "en",
    "Nam tok can refer의 두 번째 항목",
    "라오스·이산 고기 샐러드 설명만 대조했다. 앞 항목의 피를 넣은 국수는 별개다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "laCuisine": [
    "https://en.wikipedia.org/wiki/Lao_cuisine",
    "en",
    "Ingredients/Asian basil; Dishes/Grilled dishes·Noodles·Breads",
    "핑파의 생선·향신료·허브, 각 국수 항목에 명시된 면·고기·달걀·코코넛을 개별 대조했다. 다른 목록의 소고기 미트볼이나 일반 조미료를 자동 전용하지 않는다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "laSoup": [
    "https://en.wikipedia.org/wiki/Noodle_soup",
    "en",
    "Southeast Asia/Laos/Feu",
    "프의 고기 육수와 잎채소·라임·식초·소금·설탕 설명. 육종은 명시하지 않는다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "laKhuaInst": [
    "https://phakhaolao.la/en/story/lao-fried-noodles-khua-mee/",
    "en",
    "Ingredients·Method·Variation 및 하단 발행기관",
    "재료와 조리 순서를 직접 읽었다. 마늘·파·간장과 채소 고명을 보강한다. 이 레시피에는 달걀 단계가 명시되지 않지만 모든 제공분의 무달걀을 뜻하지 않는다.",
    "Pha Khao Lao; 라오스 농림부 NAFRI와 베른대학교 CDE 공동 프로젝트(해당 페이지 하단 명시)",
    "2026-11-18"
  ],
  "laKate": [
    "https://en.wikipedia.org/wiki/Mee_ka_tee",
    "en",
    "도입·본문",
    "비엔티안 돼지고기·달걀 레드커리 국수. 코코넛 밀크/크림을 동물성 유제품으로 해석하지 않는다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "laJee": [
    "https://en.wikipedia.org/wiki/Khao_jee_p%C3%A2t%C3%A9",
    "en",
    "본문 샌드위치 구성 문단",
    "돼지간 파테 바게트와 채소, 샬롯 또는 양파, 선택 제오봉을 재확인했다. 동명 달걀 찹쌀구이와 구분한다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "laBong": [
    "https://en.wikipedia.org/wiki/Jeow_bong",
    "en",
    "Infobox·본문 도입",
    "선택 제오봉의 생선 소스·마늘·고추·갈랑갈 및 물소/돼지 껍질을 분리한다.",
    "Wikipedia contributors",
    "2026-11-18"
  ]
};
export const foods=[
makeFood({
  "id": "WP5_ASX_016",
  "name": "Khao poon",
  "scope": "라오스 카오푼. 닭·생선·돼지고기와 코코넛 사용 여부가 다른 국수 조리형.",
  "country": "해당 Wikipedia 음식 문서 또는 Lao cuisine의 개별 항목에서 라오스 음식 연결을 직접 확인했다.",
  "limits": "육류 후보를 전부 동시에 쓰거나 완결된 필수 선택지로 단정하지 않는다. 육수 전체 배합과 업소별 조미료는 미확인이다.",
  "groups": [
    [
      "laPoon",
      "도입과 Versions의 조리형",
      [
        "rice vermicelli",
        "chicken",
        "fish",
        "pork",
        "fish sauce",
        "padaek",
        "coconut milk",
        [
          "lime leaves",
          "라임잎",
          "variant_only"
        ],
        [
          "galangal",
          "갈랑갈",
          "variant_only"
        ],
        [
          "garlic",
          "마늘",
          "variant_only"
        ],
        [
          "shallots",
          "샬롯",
          "variant_only"
        ],
        [
          "Lao chilies",
          "라오 고추",
          "variant_only"
        ],
        [
          "fish mint",
          "어성초",
          "variant_only"
        ],
        [
          "broth",
          "육수",
          "variant_only"
        ],
        [
          "banana flower",
          "바나나 꽃",
          "variant_only"
        ],
        [
          "bean sprouts",
          "숙주",
          "variant_only"
        ],
        [
          "mint",
          "민트",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005 P001",
      "possible",
      "pork"
    ],
    [
      "P003",
      "possible",
      "fish sauce"
    ],
    [
      "P008",
      "possible",
      "garlic"
    ],
    [
      "P002",
      "unknown",
      "broth"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP5_ASX_017",
  "name": "Or lam",
  "scope": "루앙프라방 오람 스튜. 기본 향신 재료와 출처가 명명한 일반·왕실 육류 변형.",
  "country": "해당 Wikipedia 음식 문서 또는 Lao cuisine의 개별 항목에서 라오스 음식 연결을 직접 확인했다.",
  "limits": "usually로 제시된 육류는 변형이다. 사슴·메추라기 등을 모든 조리형의 필수 재료로 보지 않는다. 육수와 추가 양념의 전체 성분은 미확인이다.",
  "groups": [
    [
      "laOr",
      "본문 첫째·둘째 문단 및 infobox",
      [
        "lemongrass",
        "chilies",
        "Lao chili wood",
        "sticky rice",
        "garlic",
        "dill",
        "onions",
        "beef",
        "chicken",
        "dried buffalo skin",
        [
          "eggplants",
          "가지",
          "variant_only"
        ],
        [
          "wood ear mushrooms",
          "목이버섯",
          "variant_only"
        ],
        [
          "yard-long beans",
          "줄콩",
          "variant_only"
        ],
        [
          "buffalo meat",
          "물소고기",
          "variant_only"
        ],
        [
          "game meat",
          "야생 짐승 고기",
          "variant_only"
        ],
        [
          "quail",
          "메추라기",
          "variant_only"
        ],
        [
          "deer meat",
          "사슴고기(왕실 조리형)",
          "variant_only"
        ],
        [
          "grilled citronella",
          "구운 시트로넬라",
          "variant_only"
        ],
        [
          "roasted ground rice",
          "볶아 간 쌀",
          "variant_only"
        ],
        [
          "broth",
          "국물",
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
      "P008",
      "possible",
      "garlic"
    ],
    [
      "P001 P003",
      "unknown",
      "broth"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP5_ASX_018",
  "name": "Khao piak sen",
  "scope": "라오스 카오삐약센. 쌀·타피오카 면과 닭 또는 돼지 육수 및 고명 변형.",
  "country": "해당 Wikipedia 음식 문서 또는 Lao cuisine의 개별 항목에서 라오스 음식 연결을 직접 확인했다.",
  "limits": "육수는 보통 닭·돼지 또는 함께 쓰는 형태이며 모든 레시피의 완결된 OR로 확정하지 않는다. 고명과 생선 소스도 가능 재료다.",
  "groups": [
    [
      "laPiak",
      "도입·Recipe/Broth·Noodles",
      [
        "fresh rice noodles",
        "chicken broth",
        [
          "pork belly",
          "돼지 삼겹살",
          "variant_only"
        ],
        [
          "pork broth",
          "돼지고기 육수",
          "variant_only"
        ],
        [
          "galangal",
          "갈랑갈",
          "variant_only"
        ],
        [
          "lemongrass",
          "레몬그라스",
          "variant_only"
        ],
        [
          "kaffir lime leaves",
          "마크루트 라임잎",
          "variant_only"
        ],
        [
          "garlic",
          "마늘",
          "variant_only"
        ],
        [
          "oil",
          "기름",
          "variant_only"
        ],
        [
          "shredded chicken",
          "찢은 닭고기",
          "variant_only"
        ],
        [
          "green onions",
          "파",
          "variant_only"
        ],
        [
          "cilantro",
          "고수",
          "variant_only"
        ],
        [
          "cabbage",
          "양배추",
          "variant_only"
        ],
        [
          "fried garlic",
          "튀긴 마늘",
          "variant_only"
        ],
        [
          "fried shallots",
          "튀긴 샬롯",
          "variant_only"
        ],
        [
          "lime",
          "라임",
          "variant_only"
        ],
        [
          "garlic chili",
          "마늘 고추 양념",
          "variant_only"
        ],
        [
          "fish sauce",
          "생선 소스",
          "variant_only"
        ],
        [
          "bean sprouts",
          "숙주",
          "variant_only"
        ],
        [
          "youtiao",
          "유탸오",
          "variant_only"
        ]
      ]
    ],
    [
      "laPiak",
      "Noodles의 면 배합",
      [
        [
          "rice flour",
          "쌀가루",
          "core"
        ],
        [
          "tapioca starch",
          "타피오카 전분",
          "core"
        ],
        [
          "water",
          "물",
          "core"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005",
      "possible",
      "chicken broth"
    ],
    [
      "P001",
      "possible",
      "pork belly"
    ],
    [
      "P003",
      "possible",
      "fish sauce"
    ],
    [
      "P008",
      "possible",
      "garlic"
    ],
    [
      "P002",
      "unknown",
      "chicken broth"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP5_ASX_019",
  "name": "Ping sin nam tok",
  "scope": "라오스 핑신남똑의 구운 돼지고기 또는 소고기 조리형. 다진 라프 및 피를 넣은 국수와 구분.",
  "country": "해당 Wikipedia 음식 문서 또는 Lao cuisine의 개별 항목에서 라오스 음식 연결을 직접 확인했다.",
  "limits": "이 범위에서는 두 육류 대안 모두 육류 제외 조건과 충돌한다. 개별 돼지·소고기는 가능 판정이며 stock의 전체 배합은 미확인이다.",
  "groups": [
    [
      "laLarb",
      "Ping sin nam tok의 명명된 육류와 양념",
      [
        "barbecued pork",
        "barbecued beef",
        "stock",
        "shallots",
        "roasted ground rice",
        "chili powder",
        "lime juice",
        "fish sauce",
        [
          "cilantro",
          "고수",
          "variant_only"
        ],
        [
          "spring onions",
          "파",
          "variant_only"
        ],
        [
          "mint",
          "민트",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005",
      "required_any_of",
      "barbecued pork",
      "barbecued beef"
    ],
    [
      "P001",
      "possible",
      "barbecued pork"
    ],
    [
      "P002",
      "possible",
      "barbecued beef"
    ],
    [
      "P003",
      "possible",
      "fish sauce"
    ],
    [
      "P008",
      "possible",
      "shallots"
    ]
  ],
  "refs": [
    "laNam"
  ],
  "requiredAlternatives": [
    {
      "groupId": "R43_WP5_ASX_019_pork_or_beef",
      "names": [
        "barbecued pork",
        "barbecued beef"
      ],
      "expected": null,
      "sourceKey": "laLarb",
      "reason": "기존 범위와 원문의 구운 돼지 또는 소고기를 같은 필수 OR로 명시한다. 서로 배타적인 선택이나 모든 남똑 변형으로 확대하지 않는다."
    }
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_132",
  "name": "Ping pa",
  "scope": "라오스 핑파: 생선에 향신료와 허브를 더해 굽는 명명형.",
  "country": "해당 Wikipedia 음식 문서 또는 Lao cuisine의 개별 항목에서 라오스 음식 연결을 직접 확인했다.",
  "limits": "향신료와 허브의 개별 종류·양념 배합은 출처에서 알 수 없다. 일반 라오스 조미료 목록을 이 생선구이에 자동 적용하지 않는다.",
  "groups": [
    [
      "laCuisine",
      "Grilled dishes/Ping pa",
      [
        "fish",
        [
          "spices",
          "향신료(종류 미상)",
          "core"
        ],
        [
          "herbs",
          "허브(종류 미상)",
          "core"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 P003",
      "core",
      "fish"
    ],
    [
      "P008",
      "unknown",
      "herbs"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": "E005 P001 P002"
}),
makeFood({
  "id": "WP7_AS_133",
  "name": "Feu",
  "scope": "라오스 프(Feu)의 쌀국수·고기 육수형. 베트남 포와 동일한 배합으로 간주하지 않는다.",
  "country": "해당 Wikipedia 음식 문서 또는 Lao cuisine의 개별 항목에서 라오스 음식 연결을 직접 확인했다.",
  "limits": "고기 육수의 육종과 향신 배합은 미상이다. 이 부분 구성으로 돼지·소·해산물 부재 또는 페스코 적합성을 확정하지 않는다.",
  "groups": [
    [
      "laCuisine",
      "Noodles/Feu 및 Asian basil의 Feu 사용",
      [
        "rice noodles",
        [
          "Asian basil",
          "아시아 바질",
          "variant_only"
        ]
      ]
    ],
    [
      "laSoup",
      "Laos/Feu의 고기 육수",
      [
        [
          "meat broth",
          "고기 육수",
          "core"
        ]
      ]
    ],
    [
      "laSoup",
      "Laos/Feu의 고명과 조미",
      [
        [
          "green leaves",
          "잎채소",
          "variant_only"
        ],
        [
          "lime juice",
          "라임즙",
          "variant_only"
        ],
        [
          "vinegar",
          "식초",
          "variant_only"
        ],
        [
          "salt",
          "소금",
          "variant_only"
        ],
        [
          "sugar",
          "설탕",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004",
      "core",
      "meat broth"
    ],
    [
      "E005 P001 P002 P003 P008",
      "unknown",
      "meat broth"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_134",
  "name": "Kaeng sen lon",
  "scope": "라오스 깽센론: 유리당면과 미트볼이 든 수프의 명명된 부분 구성.",
  "country": "해당 Wikipedia 음식 문서 또는 Lao cuisine의 개별 항목에서 라오스 음식 연결을 직접 확인했다.",
  "limits": "미트볼의 육종·혼합 재료와 국물 배합은 미확인이다. 별도 메뉴 Look seen의 소고기를 이 음식에 전용하지 않는다.",
  "groups": [
    [
      "laCuisine",
      "Noodles/Kaeng sen lon",
      [
        "glass noodles",
        "meatballs"
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004",
      "core",
      "meatballs"
    ],
    [
      "E005 P001 P002 P003 P008",
      "unknown",
      "meatballs"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_135",
  "name": "Khua mee",
  "scope": "라오스 쿠아미. Wikipedia의 달걀 지단 고명형과 Pha Khao Lao의 볶음면 레시피를 구분한 범위.",
  "country": "해당 Wikipedia 음식 문서 또는 Lao cuisine의 개별 항목에서 라오스 음식 연결을 직접 확인했다.",
  "limits": "달걀은 Wikipedia에 명시된 형태의 재료다. 기관 레시피에는 달걀 단계가 없어 일반 명칭 전체의 필수로 확장하지 않으며, 무달걀·비건을 인증하지 않는다. 기관의 파류 근거는 현행 엔진의 보류 경로로 반영한다.",
  "groups": [
    [
      "laCuisine",
      "Noodles/Khua mee의 달걀 지단형",
      [
        "rice noodles",
        "egg"
      ]
    ],
    [
      "laKhuaInst",
      "Ingredients·Method·Variation",
      [
        [
          "bean sprouts",
          "숙주",
          "variant_only"
        ],
        [
          "coriander",
          "고수",
          "variant_only"
        ],
        [
          "spring onion",
          "파",
          "variant_only"
        ],
        [
          "dried red chilies",
          "말린 홍고추",
          "variant_only"
        ],
        [
          "garlic",
          "마늘",
          "variant_only"
        ],
        [
          "sugar",
          "설탕",
          "variant_only"
        ],
        [
          "soy sauce",
          "간장",
          "variant_only"
        ],
        [
          "salt",
          "소금",
          "variant_only"
        ],
        [
          "vegetable oil",
          "식물성 기름",
          "variant_only"
        ],
        [
          "mint",
          "민트(고명)",
          "variant_only"
        ],
        [
          "basil",
          "바질(고명)",
          "variant_only"
        ],
        [
          "cabbage",
          "양배추(고명)",
          "variant_only"
        ],
        [
          "lettuce",
          "상추(고명)",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E003",
      "possible",
      "egg"
    ],
    [
      "P008",
      "possible",
      "garlic"
    ]
  ],
  "presence": {
    "egg": "variant_only"
  },
  "readDate": "2026-11-18",
  "unknown": "E002 E004 E005 P001 P002 P003"
}),
makeFood({
  "id": "WP7_AS_136",
  "name": "Mee haeng",
  "scope": "라오스 미행: 채소와 고기를 곁들인 밀국수의 명명된 부분 구성.",
  "country": "해당 Wikipedia 음식 문서 또는 Lao cuisine의 개별 항목에서 라오스 음식 연결을 직접 확인했다.",
  "limits": "육종·면 반죽·소스 배합이 명시되지 않았다. 태국의 유사 명칭 조리법을 같은 것으로 대입하지 않는다.",
  "groups": [
    [
      "laCuisine",
      "Noodles/Mee haeng",
      [
        "wheat noodles",
        "vegetables",
        "meat"
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004",
      "core",
      "meat"
    ],
    [
      "E005 P001 P002 P003",
      "unknown",
      "meat"
    ],
    [
      "P008",
      "unknown",
      "vegetables"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_137",
  "name": "Mee ka tee",
  "scope": "비엔티안 미까띠: 코코넛·레드커리 국물에 다진 돼지고기와 달걀을 넣은 쌀국수.",
  "country": "해당 Wikipedia 음식 문서 또는 Lao cuisine의 개별 항목에서 라오스 음식 연결을 직접 확인했다.",
  "limits": "태국의 동명 요리와 분리한다. 코코넛 밀크와 크림은 각 표현을 보존하며 소의 유제품으로 연결하지 않는다. 커리 페이스트와 육수의 상세 배합은 미확인이다.",
  "groups": [
    [
      "laCuisine",
      "Noodles/Mee ka tee",
      [
        "rice vermicelli",
        "coconut milk"
      ]
    ],
    [
      "laKate",
      "본문의 국물 기본 구성",
      [
        [
          "minced pork",
          "다진 돼지고기",
          "core"
        ],
        [
          "egg",
          "달걀",
          "core"
        ],
        [
          "peanuts",
          "땅콩",
          "core"
        ],
        [
          "red curry paste",
          "레드커리 페이스트",
          "core"
        ],
        [
          "broth",
          "육수",
          "core"
        ]
      ]
    ],
    [
      "laKate",
      "본문의 코코넛 크림·채소 고명 및 sometimes 곁들임",
      [
        [
          "coconut cream",
          "코코넛 크림",
          "variant_only"
        ],
        [
          "shredded cabbage",
          "채 썬 양배추",
          "variant_only"
        ],
        [
          "cilantro",
          "고수",
          "variant_only"
        ],
        [
          "green onions",
          "파",
          "variant_only"
        ],
        [
          "bean sprouts",
          "숙주",
          "variant_only"
        ],
        [
          "mint",
          "민트",
          "variant_only"
        ],
        [
          "puffed sticky rice",
          "튀긴 찹쌀 곁들임",
          "variant_only"
        ],
        [
          "deep-fried sun-dried peppers",
          "말려 튀긴 고추",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005 P001",
      "core",
      "minced pork"
    ],
    [
      "P002 P003",
      "unknown",
      "red curry paste"
    ],
    [
      "P008",
      "possible",
      "green onions"
    ]
  ],
  "presence": {
    "coconut milk": "variant_only"
  },
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_138",
  "name": "Mee nam",
  "scope": "라오스 미남: 채소·고기 국물에 담긴 밀국수의 명명된 부분 구성.",
  "country": "해당 Wikipedia 음식 문서 또는 Lao cuisine의 개별 항목에서 라오스 음식 연결을 직접 확인했다.",
  "limits": "육종과 면·국물·채소의 세부 종류는 미확인이다. 이 한 줄의 설명을 전체 레시피로 취급하지 않는다.",
  "groups": [
    [
      "laCuisine",
      "Noodles/Mee nam",
      [
        "wheat noodles",
        "vegetables",
        "meat"
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004",
      "core",
      "meat"
    ],
    [
      "E005 P001 P002 P003",
      "unknown",
      "meat"
    ],
    [
      "P008",
      "unknown",
      "vegetables"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP9_AS_012",
  "name": "Khao jee pâté",
  "scope": "라오스의 바게트 샌드위치. 돼지간 파테를 바르는 본문 조리형이며 베트남 반미와 별도 기록. 동일 명칭의 달걀 찹쌀구이와 구분.",
  "country": "해당 Wikipedia 음식 문서 또는 Lao cuisine의 개별 항목에서 라오스 음식 연결을 직접 확인했다.",
  "limits": "이전 생선 소스 가능 및 샬롯/양파 필수 대안 판정의 근거 ID와 순서를 보존했다. 제오봉 구성은 선택 소스의 자식 재료이며 모든 샌드위치의 필수로 올리지 않는다. 파테·소시지의 전체 배합은 미확인이다.",
  "groups": [
    [
      "laJee",
      "본문 샌드위치 구성",
      [
        "baguette",
        "pork liver pâté",
        "papaya",
        "carrots",
        "cucumber",
        "cilantro",
        "Jeow bong",
        "pork",
        "Lao sausage",
        "shallots",
        "onion",
        [
          "chili sauce",
          "칠리 소스(선택)",
          "variant_only"
        ]
      ]
    ],
    [
      "laBong",
      "제오봉 정의: 이전 묶음 근거 보존 및 구성 재료 별도 표시",
      [
        "fish sauce; garlic",
        [
          "fish sauce in Jeow bong",
          "제오봉 속 생선 소스",
          "variant_only"
        ],
        [
          "garlic in Jeow bong",
          "제오봉 속 마늘",
          "variant_only"
        ],
        [
          "sun-dried chilies in Jeow bong",
          "제오봉 속 말린 고추",
          "variant_only"
        ],
        [
          "galangal in Jeow bong",
          "제오봉 속 갈랑갈",
          "variant_only"
        ],
        [
          "water buffalo skin in Jeow bong",
          "제오봉 속 물소 껍질",
          "variant_only"
        ],
        [
          "pork skin in Jeow bong",
          "제오봉 속 돼지껍질",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005 P001",
      "core",
      "pork liver pâté"
    ],
    [
      "P003",
      "possible",
      "fish sauce; garlic"
    ],
    [
      "P008",
      "required_any_of",
      "shallots",
      "onion"
    ],
    [
      "P002",
      "unknown",
      "Lao sausage"
    ]
  ],
  "promote": [
    "Lao sausage"
  ],
  "showExisting": [
    [
      "R42_WP9_AS_012_I001",
      "fish sauce; garlic",
      "생선 소스·마늘(기존 제오봉 묶음 근거)",
      "laBong"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
})
];

