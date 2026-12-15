import {makeFood,ingredientGroup as group} from './record.mjs';
export const sources={
  "phAdobo": [
    "https://en.wikipedia.org/wiki/Philippine_adobo",
    "en",
    "147–195",
    "식초·마늘 조리법과 육류/해산물/채소 변형을 구별. pinatisan과 가공식품 향미는 별개.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "phSinigang": [
    "https://en.wikipedia.org/wiki/Sinigang",
    "en",
    "135–179",
    "신맛 국물과 신맛 재료의 대안, 고기·생선·새우·채소. sinampalukan 등 별개 요리 제외.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "phPares": [
    "https://en.wikipedia.org/wiki/Pares_(food)",
    "en",
    "121–137",
    "소고기 조림/마늘밥/맑은 국 기본 세트와 overload형을 구별.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "phSisig": [
    "https://en.wikipedia.org/wiki/Sisig",
    "en",
    "140–169",
    "현대 팜팡가 돼지턱·귀형, 닭간·달걀·소뇌·마요네즈 추가형. 옛 샐러드와 고기 대체형 별개.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "phTinola": [
    "https://en.wikipedia.org/wiki/Tinola",
    "en",
    "124–147",
    "닭고기 국과 채소 대안. 코코넛수를 쓰는 binakol과 코코넛밀크 ginataan은 별개.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "phKare": [
    "https://en.wikipedia.org/wiki/Kare-kare",
    "en",
    "127–152",
    "땅콩/땅콩버터 소스, 육류·해산물·채식형, 곁들임 새우젓. 모든 변형에 소꼬리가 필수인 것은 아님.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "phDinuguan": [
    "https://en.wikipedia.org/wiki/Dinuguan",
    "en",
    "131–156",
    "돼지 피 조리형에서 내장과 살코기는 and/or. 무내장형 존재. 닭·소 대체형 제외.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "phLechon": [
    "https://en.wikipedia.org/wiki/Lechon_manok",
    "en",
    "119–120",
    "닭 양념의 마늘·양파·피시소스 및 곁들임. 과거 원문 판정의 증거 재확인.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "phCuisine": [
    "https://en.wikipedia.org/wiki/Filipino_cuisine",
    "en",
    "391–402",
    "생선 paksiw와 레촌마녹의 돼지간 sarsa, kaldereta의 양념을 직접 대조.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "phPaksiw": [
    "https://en.wikipedia.org/wiki/Paksiw",
    "en",
    "142–176",
    "식초 생선형과 명명된 비사야 생선 변형의 생강·양파. 돼지/내장 혼합 요리는 상속하지 않음.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "phLaing": [
    "https://en.wikipedia.org/wiki/Laing_(food)",
    "en",
    "129–156;173",
    "타로 잎과 코코넛, 고기/해산물 및 채식형. 통잎 비콜과 잘게 썬 마닐라형 구별.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "phBicol": [
    "https://en.wikipedia.org/wiki/Bicol_Express",
    "en",
    "139–141;193–210",
    "코코넛밀크/크림, 돼지고기·소고기·해산물·비건형 구별. 관련 요리 pinakbet/laing의 전체 배합은 복사하지 않음.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "phInasal": [
    "https://en.wikipedia.org/wiki/Chicken_inasal",
    "en",
    "126–127",
    "닭고기·칼라만시·식초·아나토 양념과 sinamak 곁들임. 레촌마녹 배합은 상속하지 않음.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "phKaldereta": [
    "https://en.wikipedia.org/wiki/Kaldereta",
    "en",
    "124–129",
    "필리핀 고기 스튜의 축종 대안과 채소·간 페이스트. 인포박스 mutton도 있어 기존 4가지 대안을 완결 목록으로 취급하지 않음.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "phMenudo": [
    "https://en.wikipedia.org/wiki/Menudo_(stew)",
    "en",
    "124–150",
    "돼지고기/돼지 또는 소의 간, 토마토·감자형. 감자가 빠지는 waknatoy는 별개로 둠.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "phTortang": [
    "https://en.wikipedia.org/wiki/Tortang_talong",
    "en",
    "127–145",
    "가지·달걀 기본형 및 고기/해산물 속을 넣은 relleno 변형. 크리미한 식감은 유제품 증거가 아님.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "phAfritada": [
    "https://en.wikipedia.org/wiki/Afritada",
    "en",
    "127–147",
    "닭/돼지 외 생선·홍합형도 명시. 토마토소스/바나나케첩 대안.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "phBatchoy": [
    "https://en.wikipedia.org/wiki/Batchoy",
    "en",
    "131–147",
    "일로일로 La Paz형의 돼지 내장·돼지껍질과 닭육수, 소고기·새우육수·달걀면·리크. Batchoy Tagalog 제외.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "phPinakbet": [
    "https://en.wikipedia.org/wiki/Pinakbet",
    "en",
    "135–178",
    "채소와 발효 생선/새우 양념. 고기 없는 설명 뒤 돼지 바그넷 및 생선/새우 곁들임도 확인해 이름만으로 채식 판정하지 않음.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "phLomi": [
    "https://en.wikipedia.org/wiki/Lomi",
    "en",
    "122–134",
    "달걀면, 돼지/닭, 간·완자·새우·달걀·양념. 국물/가공완자의 세부 배합은 미확인.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "phBistek": [
    "https://en.wikipedia.org/wiki/Bistek",
    "en",
    "119–132",
    "기존 소고기 비스텍 조리형을 유지. 돼지·닭·생선·두부로 요리 자체를 교체하는 변형 제외.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "phPancit": [
    "https://en.wikipedia.org/wiki/Pancit",
    "en",
    "Pancit bihon guisado181",
    "범용 pancit 목록을 복사하지 않고 정확한 bihon 문단의 쌀면·간장·감귤·생선소스 가능·고기·채소를 판독.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "phSpaghetti": [
    "https://en.wikipedia.org/wiki/Filipino_spaghetti",
    "en",
    "115–139",
    "달콤한 필리핀형의 보통/선택 재료를 필수로 승격하지 않음. 원문 출처 보강 경고 보존.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "phHam": [
    "https://en.wikipedia.org/wiki/Ham",
    "en",
    "200–217",
    "돼지 뒷다리 가공육 정의만 사용. 다른 나라 햄 제품의 첨가물 규정은 필리핀 음식에 상속하지 않음.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "phNaga": [
    "https://tourism.naga.gov.ph/dining/",
    "en",
    "42 Bicol Express;47 Pinangat;66 publisher",
    "나가 시 관광·투자 부서가 명시한 비콜익스프레스 토마토 포함 예시. 모든 지역형의 필수 배합 아님.",
    "Naga City Investment and Tourism Promotions Office",
    "2026-11-18"
  ],
  "phUfsInasal": [
    "https://www.unileverfoodsolutions.com.ph/recipe/boneless-chicken-inasal-R0082546.html",
    "en",
    "250–307",
    "필리핀 전문 셰프용 Boneless Chicken Inasal 조리형. 제품명/정확 용량 링크를 확인.",
    "Unilever Food Solutions Philippines",
    "2026-11-18"
  ],
  "phNestleInasal": [
    "https://www.nestleprofessional.ph/recipe/chicken-inasal",
    "en",
    "260–303;306",
    "필리핀 전문 조리·급식 대상 닭 이나살 레시피. 마가린 브랜드/배합과 MAGGI 제품 세부 원료 미확인.",
    "Nestlé Professional Philippines",
    "2026-11-18"
  ],
  "phUfsPancit": [
    "https://www.unileverfoodsolutions.com.ph/recipe/pancit-guisado-R90011322.html",
    "en",
    "304–372",
    "bihon 쌀면을 명시한 조리형. 닭간·튀긴 마늘 선택. 방법에만 옥수수전분, 표에 Sure Lasap·방법에 Rostip 명칭.",
    "Unilever Food Solutions Philippines",
    "2026-11-18"
  ],
  "phUfsAbout": [
    "https://www.unileverfoodsolutions.com.ph/our-brands.html",
    "en",
    "80–125",
    "전문 셰프 팀의 레시피·교육 제공을 확인한 기관 확인용. 개별 음식 재료 근거가 아님.",
    "Unilever Food Solutions Philippines",
    "2026-11-18"
  ],
  "phUfsLiquid": [
    "https://www.unileverfoodsolutions.com.ph/product/knorr-professional-liquid-seasoning-original-3-8l-1-EN-601759.html",
    "en",
    "100–121",
    "레시피 링크의 정확한 필리핀 3.8L 제품. 대두단백 가수분해물과 향료. milk may contain은 직접 우유 재료로 변환하지 않음.",
    "Unilever Food Solutions Philippines",
    "2026-11-18"
  ],
  "phUfsPowder": [
    "https://www.unileverfoodsolutions.com.ph/product/knorr-professional-sure-lasap-all-in-one-seasoning-powder-1kg-1-EN-693513.html",
    "en",
    "100–123;155",
    "정확한 1kg 제품의 마늘·닭 지방 및 복합 향료. 제조사가 Rostip→Sure Lasap 명칭 전환을 명시. 알레르겐 목록은 식재료 직접 투입표와 구분.",
    "Unilever Food Solutions Philippines",
    "2026-11-18"
  ],
  "phUfsOyster": [
    "https://www.unileverfoodsolutions.com.ph/product/knorr-professional-oyster-sauce-3-6kg-1-EN-601753.html",
    "en",
    "101–121",
    "정확한 3.6kg 제품의 굴 추출물에 갑각류·연체류·어류 표기를 확인. trace egg는 직접 달걀 재료로 바꾸지 않음.",
    "Unilever Food Solutions Philippines",
    "2026-11-18"
  ]
};
export const foods=[
makeFood({
  "id": "WP5_ASX_007",
  "name": "Filipino adobo",
  "scope": "필리핀 식초·마늘 아도보 조리법의 육류/해산물/채소형",
  "country": "해당 음식 원문의 필리핀 및 명명된 현지 지역 연결을 확인. 문화 기원과 식사 목적지를 구별한다.",
  "limits": "조리법 이름만으로 고기를 필수로 보지 않는다. 드문 동물형을 기본형에 강제하지 않고 pinatisan과 아도보 향미 가공식품은 제외. 소금/간장 대안을 보존.",
  "groups": [
    [
      "phAdobo",
      "147–158",
      [
        "vinegar",
        "garlic",
        "oil",
        "salt",
        "soy sauce",
        "meat",
        "seafood",
        "vegetables"
      ]
    ],
    [
      "phAdobo",
      "189–195",
      [
        [
          "chicken",
          "닭고기",
          "variant_only"
        ],
        [
          "pork",
          "돼지고기",
          "variant_only"
        ],
        [
          "beef",
          "소고기",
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
          "squid",
          "오징어",
          "variant_only"
        ],
        [
          "water spinach",
          "공심채",
          "variant_only"
        ],
        [
          "bamboo shoots",
          "죽순",
          "variant_only"
        ],
        [
          "eggplant",
          "가지",
          "variant_only"
        ],
        [
          "banana flowers",
          "바나나 꽃",
          "variant_only"
        ],
        [
          "okra",
          "오크라",
          "variant_only"
        ],
        [
          "turmeric",
          "강황",
          "variant_only"
        ],
        [
          "annatto",
          "아나토",
          "variant_only"
        ],
        [
          "onions",
          "양파",
          "variant_only"
        ],
        [
          "sugar",
          "설탕",
          "variant_only"
        ],
        [
          "chili peppers",
          "고추",
          "variant_only"
        ],
        [
          "potatoes",
          "감자",
          "variant_only"
        ],
        [
          "pineapple",
          "파인애플",
          "variant_only"
        ],
        [
          "coconut milk",
          "코코넛밀크",
          "variant_only"
        ],
        [
          "pork liver",
          "돼지 간",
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
      "P002",
      "possible",
      "beef"
    ],
    [
      "P003",
      "possible",
      "shrimp"
    ],
    [
      "P008",
      "core",
      "garlic"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP5_ASX_008",
  "name": "Sinigang",
  "scope": "필리핀 신맛 국물 시니강의 명시된 고기·해산물과 채소 조합",
  "country": "해당 음식 원문의 필리핀 및 명명된 현지 지역 연결을 확인. 문화 기원과 식사 목적지를 구별한다.",
  "limits": "타마린드 외 다른 신맛 재료가 가능하다. 육종이 고정되지 않으며 분말/큐브의 추가 배합은 미확인. sinampalukan 등 별도 음식은 복사하지 않음.",
  "groups": [
    [
      "phSinigang",
      "135–156",
      [
        "sour broth",
        "tamarind",
        "fish sauce",
        "meat",
        "seafood",
        [
          "pork",
          "돼지고기",
          "variant_only"
        ],
        [
          "beef",
          "소고기",
          "variant_only"
        ],
        [
          "chicken",
          "닭고기",
          "variant_only"
        ],
        [
          "fish",
          "생선",
          "variant_only"
        ],
        [
          "shrimp",
          "새우",
          "variant_only"
        ],
        [
          "tomatoes",
          "토마토",
          "variant_only"
        ],
        [
          "garlic",
          "마늘",
          "variant_only"
        ],
        [
          "onions",
          "양파",
          "variant_only"
        ],
        [
          "okra",
          "오크라",
          "variant_only"
        ],
        [
          "taro",
          "타로",
          "variant_only"
        ],
        [
          "radish",
          "무",
          "variant_only"
        ],
        [
          "water spinach",
          "공심채",
          "variant_only"
        ],
        [
          "long beans",
          "긴콩",
          "variant_only"
        ],
        [
          "eggplant",
          "가지",
          "variant_only"
        ]
      ]
    ],
    [
      "phSinigang",
      "155–172",
      [
        [
          "unripe mango",
          "덜 익은 망고",
          "variant_only"
        ],
        [
          "rice vinegar",
          "쌀식초",
          "variant_only"
        ],
        [
          "calamansi",
          "칼라만시",
          "variant_only"
        ],
        [
          "guava",
          "구아바",
          "variant_only"
        ],
        [
          "bilimbi",
          "빌림비",
          "variant_only"
        ],
        [
          "santol",
          "산톨",
          "variant_only"
        ],
        [
          "binukaw",
          "비누카우",
          "variant_only"
        ],
        [
          "green peppers",
          "풋고추",
          "variant_only"
        ],
        [
          "miso",
          "미소",
          "variant_only"
        ],
        [
          "soup powder or cubes",
          "국물 분말 또는 큐브",
          "variant_only"
        ],
        [
          "squid",
          "오징어",
          "variant_only"
        ],
        [
          "shellfish",
          "조개류",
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
      "P002",
      "possible",
      "beef"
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
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP5_ASX_009",
  "name": "Beef pares",
  "scope": "소고기 조림·마늘 볶음밥·맑은 국의 기본 파레스 세트. 다른 비안드 및 overload 변형 제외.",
  "country": "해당 음식 원문의 필리핀 및 명명된 현지 지역 연결을 확인. 문화 기원과 식사 목적지를 구별한다.",
  "limits": "기존 기본 소고기 세트의 범위를 유지. overload 돼지튀김과 다른 비안드 제외. 육수/큐브의 추가 성분은 미확인.",
  "groups": [
    [
      "phPares",
      "121–135",
      [
        "braised beef stew",
        "garlic fried rice",
        "clear soup",
        [
          "beef broth",
          "소고기 국물",
          "variant_only"
        ],
        [
          "onion",
          "양파",
          "variant_only"
        ],
        [
          "garlic",
          "마늘",
          "variant_only"
        ],
        [
          "black pepper",
          "흑후추",
          "variant_only"
        ],
        [
          "scallions",
          "쪽파",
          "variant_only"
        ],
        [
          "bay leaves",
          "월계수 잎",
          "variant_only"
        ],
        [
          "bouillon cubes",
          "육수 큐브",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005 P002",
      "core",
      "braised beef stew"
    ],
    [
      "P008",
      "core",
      "garlic fried rice"
    ],
    [
      "P001 P003",
      "unknown",
      "bouillon cubes"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP5_ASX_010",
  "name": "Pork sisig",
  "scope": "돼지 턱살·귀를 쓰는 현대 팜팡가 시식. 닭·참치·두부 시식 제외.",
  "country": "해당 음식 원문의 필리핀 및 명명된 현지 지역 연결을 확인. 문화 기원과 식사 목적지를 구별한다.",
  "limits": "돼지형 시식의 추가 간·달걀·소뇌·마요네즈는 선택 변형이다. 닭/참치/두부로 주재료를 바꾼 시식과 1732년 샐러드는 범위 밖. 마요네즈 세부 제품 배합 미확인.",
  "groups": [
    [
      "phSisig",
      "140–169",
      [
        "pork jowl",
        "pork ears",
        "calamansi",
        "onions",
        "chili peppers",
        [
          "chicken liver",
          "닭 간",
          "variant_only"
        ],
        [
          "vinegar",
          "식초",
          "variant_only"
        ],
        [
          "pork belly",
          "돼지 삼겹살",
          "variant_only"
        ],
        [
          "pork liver",
          "돼지 간",
          "variant_only"
        ],
        [
          "eggs",
          "달걀",
          "variant_only"
        ],
        [
          "ox brains",
          "소 뇌",
          "variant_only"
        ],
        [
          "pork cracklings",
          "돼지껍질 튀김",
          "variant_only"
        ],
        [
          "mayonnaise",
          "마요네즈",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005 P001",
      "core",
      "pork jowl"
    ],
    [
      "P002",
      "possible",
      "ox brains"
    ],
    [
      "P003",
      "unknown",
      "mayonnaise"
    ],
    [
      "P008",
      "possible",
      "onions"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP5_ASX_011",
  "name": "Chicken tinola",
  "scope": "닭고기 티놀라. 생선·돼지고기 대체형 제외.",
  "country": "해당 음식 원문의 필리핀 및 명명된 현지 지역 연결을 확인. 문화 기원과 식사 목적지를 구별한다.",
  "limits": "닭고기형으로 제한하며 생선·돼지 대체형 제외. 잎채소와 덜 익은 과실은 대안이다. binakol/ginataan의 코코넛 성분을 그대로 넣지 않는다. 국물 세부 배합 미확인.",
  "groups": [
    [
      "phTinola",
      "124–137",
      [
        "chicken",
        "green papaya",
        "chayote",
        "chili pepper leaves",
        "ginger",
        "onions",
        "fish sauce",
        [
          "broth",
          "국물",
          "variant_only"
        ],
        [
          "calabash",
          "박",
          "variant_only"
        ],
        [
          "bok choy",
          "청경채",
          "variant_only"
        ],
        [
          "water spinach",
          "공심채",
          "variant_only"
        ],
        [
          "spinach",
          "시금치",
          "variant_only"
        ],
        [
          "moringa leaves",
          "모링가 잎",
          "variant_only"
        ],
        [
          "mustard greens",
          "겨잣잎",
          "variant_only"
        ],
        [
          "potatoes",
          "감자",
          "variant_only"
        ],
        [
          "tomatoes",
          "토마토",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005",
      "core",
      "chicken"
    ],
    [
      "P003",
      "possible",
      "fish sauce"
    ],
    [
      "P008",
      "possible",
      "onions"
    ],
    [
      "P001 P002",
      "unknown",
      "broth"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_089",
  "name": "Kare-kare",
  "scope": "필리핀 땅콩 소스 카레카레의 명명된 고기·해산물·채소형",
  "country": "해당 음식 원문의 필리핀 및 명명된 현지 지역 연결을 확인. 문화 기원과 식사 목적지를 구별한다.",
  "limits": "소꼬리/소위는 기존 분리 기록을 승격하되 필수 대안으로 바꾸지 않는다. 채식형이 있어 고기가 공통 필수가 아님. 새우젓은 곁들임이며 모든 제공의 필수 성분이 아니다.",
  "groups": [
    [
      "phKare",
      "127–152",
      [
        "peanuts",
        "vegetables",
        "oxtail",
        "ox tripe",
        [
          "peanut butter",
          "땅콩버터",
          "variant_only"
        ],
        [
          "pork hocks",
          "돼지 족부",
          "variant_only"
        ],
        [
          "calf feet",
          "송아지 발",
          "variant_only"
        ],
        [
          "beef",
          "소고기",
          "variant_only"
        ],
        [
          "goat",
          "염소고기",
          "variant_only"
        ],
        [
          "chicken",
          "닭고기",
          "variant_only"
        ],
        [
          "shrimp paste",
          "새우젓",
          "variant_only"
        ],
        [
          "onion",
          "양파",
          "variant_only"
        ],
        [
          "garlic",
          "마늘",
          "variant_only"
        ],
        [
          "annatto",
          "아나토",
          "variant_only"
        ],
        [
          "ground rice",
          "빻은 쌀",
          "variant_only"
        ],
        [
          "eggplant",
          "가지",
          "variant_only"
        ],
        [
          "banana blossom",
          "바나나 꽃",
          "variant_only"
        ],
        [
          "string beans",
          "껍질콩",
          "variant_only"
        ],
        [
          "cabbage",
          "양배추",
          "variant_only"
        ],
        [
          "tofu",
          "두부",
          "variant_only"
        ],
        [
          "coconut",
          "코코넛",
          "variant_only"
        ],
        [
          "chili",
          "고추",
          "variant_only"
        ],
        [
          "calamansi",
          "칼라만시",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005 P002",
      "possible",
      "oxtail"
    ],
    [
      "P001",
      "possible",
      "pork hocks"
    ],
    [
      "P003",
      "possible",
      "shrimp paste"
    ],
    [
      "P008",
      "possible",
      "garlic"
    ]
  ],
  "promote": [
    "oxtail",
    "ox tripe"
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_090",
  "name": "Dinuguan",
  "scope": "돼지 피를 쓰는 필리핀 디누구안; 내장과 돼지 살코기 조합",
  "country": "해당 음식 원문의 필리핀 및 명명된 현지 지역 연결을 확인. 문화 기원과 식사 목적지를 구별한다.",
  "limits": "원문의 and/or 및 내장 없는 형태를 반영해 내장과 살코기 각각을 필수에서 변형으로 정정. 돼지 피는 이 기록 조리형의 필수다. 닭/소 피로 요리 자체를 대체하는 형태는 제외.",
  "groups": [
    [
      "phDinuguan",
      "131–156",
      [
        "pork blood",
        "pork offal",
        "pork",
        [
          "garlic",
          "마늘",
          "variant_only"
        ],
        [
          "onions",
          "양파",
          "variant_only"
        ],
        [
          "chili peppers",
          "고추",
          "variant_only"
        ],
        [
          "vinegar",
          "식초",
          "variant_only"
        ],
        [
          "water",
          "물",
          "variant_only"
        ],
        [
          "bay leaves",
          "월계수 잎",
          "variant_only"
        ],
        [
          "sugar",
          "설탕",
          "variant_only"
        ],
        [
          "salt",
          "소금",
          "variant_only"
        ],
        [
          "black pepper",
          "흑후추",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005 P001",
      "core",
      "pork blood"
    ],
    [
      "P008",
      "possible",
      "garlic"
    ]
  ],
  "presence": {
    "pork offal": "variant_only",
    "pork": "variant_only"
  },
  "readDate": "2026-11-18",
  "unknown": "P002 P003"
}),
makeFood({
  "id": "WP7_AS_091",
  "name": "Lechon manok",
  "scope": "필리핀 레촌마녹의 원문 양념형과 돼지간 소스 곁들임",
  "country": "해당 음식 원문의 필리핀 및 명명된 현지 지역 연결을 확인. 문화 기원과 식사 목적지를 구별한다.",
  "limits": "기존 마늘·양파·피시소스의 필수 판정과 돼지간 소스의 가능 판정을 원문으로 재확인해 보존. 돼지간 소스는 닭 자체의 필수 성분이 아니다. 향신료와 소스 추가 배합 미확인.",
  "groups": [
    [
      "phLechon",
      "119–120",
      [
        "chicken",
        "garlic",
        "onion",
        "fish sauce",
        [
          "bay leaf",
          "월계수 잎",
          "variant_only"
        ],
        [
          "black pepper",
          "흑후추",
          "variant_only"
        ],
        [
          "soy sauce",
          "간장",
          "variant_only"
        ],
        [
          "brown sugar",
          "갈색 설탕",
          "variant_only"
        ],
        [
          "lemongrass",
          "레몬그라스",
          "variant_only"
        ],
        [
          "calamansi",
          "칼라만시",
          "variant_only"
        ],
        [
          "chili",
          "고추",
          "variant_only"
        ],
        [
          "rice",
          "쌀밥",
          "variant_only"
        ],
        [
          "atchara",
          "아차라 피클",
          "variant_only"
        ]
      ]
    ],
    [
      "phCuisine",
      "399–400",
      [
        "pork liver",
        [
          "starch",
          "전분",
          "variant_only"
        ],
        [
          "sugar",
          "설탕",
          "variant_only"
        ],
        [
          "spices",
          "향신료",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005",
      "core",
      "chicken"
    ],
    [
      "P001",
      "possible",
      "pork liver"
    ],
    [
      "P003",
      "core",
      "fish sauce"
    ],
    [
      "P008",
      "core",
      "garlic",
      "onion"
    ],
    [
      "P002",
      "unknown",
      "spices"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_092",
  "name": "Paksiw na isda",
  "scope": "필리핀 paksiw na isda 식초 생선형과 명시된 비사야 생선 변형",
  "country": "해당 음식 원문의 필리핀 및 명명된 현지 지역 연결을 확인. 문화 기원과 식사 목적지를 구별한다.",
  "limits": "돼지 paksiw 및 내장 혼합 Ilocano형을 제외. 양파/샬롯은 명명된 비사야 생선형에서만 가능 성분으로 기록. 생선소스와 추가 양념의 세부 배합 미확인.",
  "groups": [
    [
      "phPaksiw",
      "154–176",
      [
        "fish",
        "vinegar",
        [
          "fish sauce",
          "생선소스",
          "variant_only"
        ],
        [
          "long chili peppers",
          "긴고추",
          "variant_only"
        ],
        [
          "eggplant",
          "가지",
          "variant_only"
        ],
        [
          "bitter melon",
          "여주",
          "variant_only"
        ],
        [
          "coconut milk",
          "코코넛밀크",
          "variant_only"
        ],
        [
          "ginger",
          "생강",
          "variant_only"
        ],
        [
          "onions",
          "양파",
          "variant_only"
        ],
        [
          "shallots",
          "샬롯",
          "variant_only"
        ],
        [
          "black pepper",
          "흑후추",
          "variant_only"
        ],
        [
          "salt",
          "소금",
          "variant_only"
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
      "possible",
      "onions"
    ],
    [
      "E005 P001 P002",
      "unknown",
      "fish sauce"
    ]
  ],
  "refs": [
    "phCuisine"
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_093",
  "name": "Laing",
  "scope": "필리핀 라잉의 타로 잎·코코넛 조리형; 비콜 통잎과 마닐라 잘게 썬 잎",
  "country": "해당 음식 원문의 필리핀 및 명명된 현지 지역 연결을 확인. 문화 기원과 식사 목적지를 구별한다.",
  "limits": "일반 고기/해산물 설명과 채식형이 있어 동물 성분은 공통 필수가 아니다. 새우젓 및 돼지고기의 가능성을 구별. 관련 inulukan/tinumok 등 별도 명칭의 전 구성은 이식하지 않음.",
  "groups": [
    [
      "phLaing",
      "129–144;173",
      [
        "taro leaves",
        "coconut milk",
        [
          "pork",
          "돼지고기",
          "variant_only"
        ],
        [
          "shrimp",
          "새우",
          "variant_only"
        ],
        [
          "fish flakes",
          "생선 살",
          "variant_only"
        ],
        [
          "shrimp paste",
          "새우젓",
          "variant_only"
        ],
        [
          "meat",
          "육류",
          "variant_only"
        ],
        [
          "coconut cream",
          "코코넛크림",
          "variant_only"
        ],
        [
          "chili",
          "고추",
          "variant_only"
        ],
        [
          "lemongrass",
          "레몬그라스",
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
          "ginger",
          "생강",
          "variant_only"
        ],
        [
          "taro stalks",
          "타로 줄기",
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
      "P002",
      "unknown",
      "meat"
    ],
    [
      "P003",
      "possible",
      "shrimp paste"
    ],
    [
      "P008",
      "possible",
      "garlic"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_094",
  "name": "Bicol express",
  "scope": "필리핀 비콜익스프레스의 코코넛·고추 스튜와 명명된 고기/해산물/채식 변형",
  "country": "해당 음식 원문의 필리핀 및 명명된 현지 지역 연결을 확인. 문화 기원과 식사 목적지를 구별한다.",
  "limits": "코코넛밀크 또는 크림 대안을 반영해 우유 한 종류를 필수로 고정하지 않는다. 돼지고기·소고기·채식형은 별개 변형. 관광청 토마토는 나가 예시일 뿐 공통 필수가 아님. 관련 라잉/피낙벳은 별개.",
  "groups": [
    [
      "phBicol",
      "139–141;193–210",
      [
        "coconut milk",
        [
          "coconut cream",
          "코코넛크림",
          "variant_only"
        ],
        [
          "pork",
          "돼지고기",
          "variant_only"
        ],
        [
          "beef",
          "소고기",
          "variant_only"
        ],
        [
          "shrimp paste",
          "새우젓",
          "variant_only"
        ],
        [
          "stockfish",
          "말린 생선",
          "variant_only"
        ],
        [
          "onion",
          "양파",
          "variant_only"
        ],
        [
          "garlic",
          "마늘",
          "variant_only"
        ],
        [
          "ginger",
          "생강",
          "variant_only"
        ],
        [
          "long chili peppers",
          "긴고추",
          "variant_only"
        ],
        [
          "small chili peppers",
          "작은 고추",
          "variant_only"
        ],
        [
          "tofu",
          "두부",
          "variant_only"
        ],
        [
          "mushrooms",
          "버섯",
          "variant_only"
        ],
        [
          "vegetarian paste",
          "채식 페이스트",
          "variant_only"
        ],
        [
          "gluten-free soy sauce",
          "글루텐 없는 간장",
          "variant_only"
        ]
      ]
    ],
    [
      "phNaga",
      "Bicol Express42",
      [
        [
          "tomatoes",
          "토마토",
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
      "P002",
      "possible",
      "beef"
    ],
    [
      "P003",
      "possible",
      "shrimp paste"
    ],
    [
      "P008",
      "possible",
      "onion"
    ]
  ],
  "presence": {
    "coconut milk": "variant_only"
  },
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_204",
  "name": "Chicken inasal",
  "scope": "필리핀 닭 이나살 기본형과 UFS 뼈 없는 닭·Nestlé Professional 명명 레시피",
  "country": "해당 음식 원문의 필리핀 및 명명된 현지 지역 연결을 확인. 문화 기원과 식사 목적지를 구별한다.",
  "limits": "기관별 양념을 별도 예시로 기록하며 모든 이나살에 필수로 일반화하지 않는다. 특정 제품은 필리핀의 정확 용량만 확인. Sure Lasap의 닭 지방/마늘과 굴소스와 무관한 액상 양념을 구별. 우유 may contain은 직접 투입 근거가 아니며 마가린과 MAGGI 세부 원료는 미확인.",
  "groups": [
    [
      "phInasal",
      "126–127",
      [
        "chicken",
        "calamansi",
        "coconut vinegar",
        "annatto",
        [
          "pepper",
          "후추",
          "variant_only"
        ],
        [
          "soy sauce",
          "간장",
          "variant_only"
        ],
        [
          "chicken oil",
          "닭기름",
          "variant_only"
        ],
        [
          "sinamak",
          "시나막 향신 식초",
          "variant_only"
        ],
        [
          "garlic",
          "마늘",
          "variant_only"
        ],
        [
          "chili",
          "고추",
          "variant_only"
        ],
        [
          "langkawas",
          "갈랑갈",
          "variant_only"
        ],
        [
          "rice",
          "쌀밥",
          "variant_only"
        ]
      ]
    ],
    [
      "phUfsInasal",
      "250–307",
      [
        [
          "Knorr Professional Liquid Seasoning Original 3.8L",
          "크노르 필리핀 액상 양념 3.8L",
          "variant_only"
        ],
        [
          "Knorr Professional Sure Lasap All-in-One Seasoning Powder 1kg",
          "크노르 필리핀 슈어라삽 분말 1kg",
          "variant_only"
        ],
        [
          "brown sugar",
          "갈색 설탕",
          "variant_only"
        ],
        [
          "ginger",
          "생강",
          "variant_only"
        ],
        [
          "atsuete oil",
          "아나토 기름",
          "variant_only"
        ],
        [
          "corn oil",
          "옥수수유",
          "variant_only"
        ]
      ]
    ],
    [
      "phNestleInasal",
      "267–303",
      [
        [
          "lemongrass",
          "레몬그라스",
          "variant_only"
        ],
        [
          "MAGGI Supreme Seasoning Granules",
          "매기 슈프림 양념 과립",
          "variant_only"
        ],
        [
          "MAGGI Chicken Stock",
          "매기 닭육수",
          "variant_only"
        ],
        [
          "white soda",
          "투명 탄산음료",
          "variant_only"
        ],
        [
          "margarine",
          "마가린",
          "variant_only"
        ],
        [
          "MAGGI Concentrated Liquid Seasoning",
          "매기 농축 액상 양념",
          "variant_only"
        ]
      ]
    ],
    [
      "phUfsPowder",
      "119",
      [
        [
          "chicken fat in Sure Lasap",
          "슈어라삽의 닭 지방",
          "variant_only"
        ]
      ]
    ],
    [
      "phUfsLiquid",
      "117",
      [
        [
          "hydrolyzed soy protein in liquid seasoning",
          "액상 양념의 대두단백 가수분해물",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005",
      "core",
      "chicken"
    ],
    [
      "P008",
      "possible",
      "garlic"
    ],
    [
      "P001 P002 P003",
      "unknown",
      "MAGGI Concentrated Liquid Seasoning"
    ]
  ],
  "refs": [
    "phUfsAbout"
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_205",
  "name": "Kaldereta",
  "scope": "필리핀 칼데레타의 육류 스튜 및 명시된 축종 변형",
  "country": "해당 음식 원문의 필리핀 및 명명된 현지 지역 연결을 확인. 문화 기원과 식사 목적지를 구별한다.",
  "limits": "기존 네 축종 분리 기록을 유지하고 인포박스 양고기 추가를 구별해 네 가지를 완결 목록으로 승격하지 않는다. 간 페이스트의 동물 원료와 육수의 추가 성분은 미확인. 이베리아 생선 선조 요리 재료는 제외. 원문의 meat stew라는 상위 재료 필수와 개별 축종의 가능성을 구별한다.",
  "groups": [
    [
      "phKaldereta",
      "124–129",
      [
        "vegetables",
        "liver paste",
        "beef",
        "chicken",
        "pork",
        "goat",
        [
          "mutton",
          "성숙한 양고기",
          "variant_only"
        ],
        [
          "onion",
          "양파",
          "variant_only"
        ],
        [
          "garlic",
          "마늘",
          "variant_only"
        ],
        [
          "carrots",
          "당근",
          "variant_only"
        ],
        [
          "bell peppers",
          "피망",
          "variant_only"
        ],
        [
          "potatoes",
          "감자",
          "variant_only"
        ],
        [
          "chili",
          "고추",
          "variant_only"
        ],
        [
          "flour",
          "밀가루",
          "variant_only"
        ],
        [
          "tomato paste",
          "토마토 페이스트",
          "variant_only"
        ],
        [
          "butter",
          "버터",
          "variant_only"
        ],
        [
          "stock",
          "육수",
          "variant_only"
        ],
        [
          "olive",
          "올리브",
          "variant_only"
        ],
        [
          "corn oil",
          "옥수수유",
          "variant_only"
        ]
      ]
    ],
    [
      "phCuisine",
      "402",
      [
        [
          "fish sauce",
          "생선소스",
          "variant_only"
        ],
        [
          "soy sauce",
          "간장",
          "variant_only"
        ],
        [
          "vinegar",
          "식초",
          "variant_only"
        ],
        [
          "peas",
          "완두콩",
          "variant_only"
        ]
      ]
    ],
    [
      "phKaldereta",
      "128 meat stew",
      [
        [
          "meat",
          "스튜용 육류",
          "core"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005",
      "core",
      "meat"
    ],
    [
      "P001",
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
      "possible",
      "beef"
    ]
  ],
  "promote": [
    "beef",
    "chicken",
    "pork",
    "goat"
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_206",
  "name": "Filipino menudo",
  "scope": "필리핀 돼지고기·간·감자·토마토소스 메누도",
  "country": "해당 음식 원문의 필리핀 및 명명된 현지 지역 연결을 확인. 문화 기원과 식사 목적지를 구별한다.",
  "limits": "간의 원동물은 돼지 또는 소이며 주 돼지고기와 구별. 소시지/핫도그의 축종·추가 성분 미확인. 감자가 빠지는 waknatoy의 생선소스·소시지는 이 기본형에 상속하지 않음.",
  "groups": [
    [
      "phMenudo",
      "124–136",
      [
        "pork",
        "liver",
        "tomato sauce",
        "potatoes",
        [
          "pork liver",
          "돼지 간",
          "variant_only"
        ],
        [
          "beef liver",
          "소 간",
          "variant_only"
        ],
        [
          "garlic",
          "마늘",
          "variant_only"
        ],
        [
          "onion",
          "양파",
          "variant_only"
        ],
        [
          "carrots",
          "당근",
          "variant_only"
        ],
        [
          "peas",
          "완두콩",
          "variant_only"
        ],
        [
          "raisins",
          "건포도",
          "variant_only"
        ],
        [
          "hot dogs",
          "핫도그 소시지",
          "variant_only"
        ],
        [
          "bell peppers",
          "피망",
          "variant_only"
        ],
        [
          "soy sauce",
          "간장",
          "variant_only"
        ],
        [
          "vinegar",
          "식초",
          "variant_only"
        ],
        [
          "calamansi",
          "칼라만시",
          "variant_only"
        ],
        [
          "salt",
          "소금",
          "variant_only"
        ],
        [
          "pepper",
          "후추",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005 P001",
      "core",
      "pork"
    ],
    [
      "P002",
      "possible",
      "beef liver"
    ],
    [
      "P003",
      "unknown",
      "hot dogs"
    ],
    [
      "P008",
      "possible",
      "garlic"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_207",
  "name": "Tortang talong",
  "scope": "필리핀 가지·달걀 오믈렛 tortang talong과 속을 채운 명명 변형",
  "country": "해당 음식 원문의 필리핀 및 명명된 현지 지역 연결을 확인. 문화 기원과 식사 목적지를 구별한다.",
  "limits": "달걀은 기본형 필수. relleno 고기·해산물 속은 선택 변형이며 기본 가지 오믈렛에 항상 있는 성분이 아니다. longganisa/seasoning 제품 원료 미확인. 식감 표현으로 유제품을 추정하지 않음.",
  "groups": [
    [
      "phTortang",
      "127–145",
      [
        "eggplant",
        "eggs",
        [
          "salt",
          "소금",
          "variant_only"
        ],
        [
          "seasonings",
          "양념",
          "variant_only"
        ],
        [
          "soy sauce",
          "간장",
          "variant_only"
        ],
        [
          "vinegar",
          "식초",
          "variant_only"
        ],
        [
          "banana ketchup",
          "바나나케첩",
          "variant_only"
        ],
        [
          "black pepper",
          "흑후추",
          "variant_only"
        ],
        [
          "calamansi",
          "칼라만시",
          "variant_only"
        ],
        [
          "chili",
          "고추",
          "variant_only"
        ],
        [
          "minced beef",
          "다진 소고기",
          "variant_only"
        ],
        [
          "minced pork",
          "다진 돼지고기",
          "variant_only"
        ],
        [
          "longganisa",
          "롱가니사 소시지",
          "variant_only"
        ],
        [
          "seafood",
          "해산물",
          "variant_only"
        ],
        [
          "vegetables",
          "채소",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E003",
      "core",
      "eggs"
    ],
    [
      "E002 E004 E005 P001",
      "possible",
      "minced pork"
    ],
    [
      "P002",
      "possible",
      "minced beef"
    ],
    [
      "P003",
      "possible",
      "seafood"
    ],
    [
      "P008",
      "unknown",
      "seasonings"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_208",
  "name": "Afritada",
  "scope": "필리핀 아프리타다의 닭·돼지·생선·홍합형",
  "country": "해당 음식 원문의 필리핀 및 명명된 현지 지역 연결을 확인. 문화 기원과 식사 목적지를 구별한다.",
  "limits": "닭 또는 돼지만의 완결 대안이 아니며 생선/홍합형도 존재. 토마토소스와 바나나케첩을 대안으로 구분. 같은 문서의 다른 스튜 비교 문장은 해당 음식 직접 근거를 대체하지 않는다.",
  "groups": [
    [
      "phAfritada",
      "127–147",
      [
        "tomato sauce",
        "carrots",
        "potatoes",
        "chicken",
        "pork",
        [
          "banana ketchup",
          "바나나케첩",
          "variant_only"
        ],
        [
          "fish",
          "생선",
          "variant_only"
        ],
        [
          "mussels",
          "홍합",
          "variant_only"
        ],
        [
          "onion",
          "양파",
          "variant_only"
        ],
        [
          "garlic",
          "마늘",
          "variant_only"
        ],
        [
          "tomato paste",
          "토마토 페이스트",
          "variant_only"
        ],
        [
          "bell peppers",
          "피망",
          "variant_only"
        ],
        [
          "spices",
          "향신료",
          "variant_only"
        ],
        [
          "pineapple",
          "파인애플",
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
      "P001",
      "possible",
      "pork"
    ],
    [
      "P002",
      "unknown",
      "spices"
    ],
    [
      "P003",
      "possible",
      "mussels"
    ],
    [
      "P008",
      "possible",
      "garlic"
    ]
  ],
  "promote": [
    "chicken",
    "pork"
  ],
  "presence": {
    "tomato sauce": "variant_only"
  },
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_209",
  "name": "La Paz batchoy",
  "scope": "필리핀 일로일로 La Paz batchoy의 돼지 내장·돼지껍질 국수형",
  "country": "해당 음식 원문의 필리핀 및 명명된 현지 지역 연결을 확인. 문화 기원과 식사 목적지를 구별한다.",
  "limits": "돼지 내장은 기본 기록 조리형의 필수. 닭육수·소고기·새우육수·리크·달걀은 명시된 구성과 추가형으로 분리. 이름만 비슷한 Batchoy Tagalog의 배합은 제외.",
  "groups": [
    [
      "phBatchoy",
      "131–147",
      [
        "noodles",
        "pork offal",
        "pork cracklings",
        "chicken stock",
        "beef",
        [
          "shrimp broth",
          "새우 국물",
          "variant_only"
        ],
        [
          "egg noodles",
          "달걀면",
          "variant_only"
        ],
        [
          "leeks",
          "리크",
          "variant_only"
        ],
        [
          "raw egg",
          "날달걀",
          "variant_only"
        ],
        [
          "pork liver",
          "돼지 간",
          "variant_only"
        ],
        [
          "pork spleen",
          "돼지 지라",
          "variant_only"
        ],
        [
          "pork kidneys",
          "돼지 콩팥",
          "variant_only"
        ],
        [
          "pork heart",
          "돼지 심장",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005 P001",
      "core",
      "pork offal"
    ],
    [
      "P002",
      "possible",
      "beef"
    ],
    [
      "P003",
      "possible",
      "shrimp broth"
    ],
    [
      "P008",
      "possible",
      "leeks"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_210",
  "name": "Pinakbet",
  "scope": "필리핀 피낙벳의 채소와 생선/새우 발효 양념, 명시된 곁들임",
  "country": "해당 음식 원문의 필리핀 및 명명된 현지 지역 연결을 확인. 문화 기원과 식사 목적지를 구별한다.",
  "limits": "채소 요리 설명만으로 채식을 확정하지 않는다. 발효 생선소스를 거르는 과정이 생선 성분 부재를 뜻하지 않는다. 돼지 바그넷·레촌·껍질튀김은 선택 곁들임이며 모든 기본형 필수가 아님.",
  "groups": [
    [
      "phPinakbet",
      "135–178",
      [
        "vegetables",
        "fermented fish sauce",
        [
          "shrimp paste",
          "새우젓",
          "variant_only"
        ],
        [
          "eggplant",
          "가지",
          "variant_only"
        ],
        [
          "tomatoes",
          "토마토",
          "variant_only"
        ],
        [
          "okra",
          "오크라",
          "variant_only"
        ],
        [
          "bitter melon",
          "여주",
          "variant_only"
        ],
        [
          "string beans",
          "껍질콩",
          "variant_only"
        ],
        [
          "sweet potato",
          "고구마",
          "variant_only"
        ],
        [
          "squash",
          "호박",
          "variant_only"
        ],
        [
          "garlic",
          "마늘",
          "variant_only"
        ],
        [
          "ginger",
          "생강",
          "variant_only"
        ],
        [
          "shallots",
          "샬롯",
          "variant_only"
        ],
        [
          "dried shrimp",
          "말린 새우",
          "variant_only"
        ],
        [
          "dried anchovies",
          "말린 멸치",
          "variant_only"
        ],
        [
          "pork bagnet",
          "돼지 바그넷",
          "variant_only"
        ],
        [
          "pork cracklings",
          "돼지껍질 튀김",
          "variant_only"
        ],
        [
          "fish",
          "생선",
          "variant_only"
        ],
        [
          "shrimp",
          "새우",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 P003",
      "possible",
      "fermented fish sauce"
    ],
    [
      "E005 P001",
      "possible",
      "pork bagnet"
    ],
    [
      "P008",
      "possible",
      "garlic"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": "P002"
}),
makeFood({
  "id": "WP7_AS_211",
  "name": "Lomi",
  "scope": "필리핀 로미의 굵은 달걀면과 돼지/닭·해산물 토핑",
  "country": "해당 음식 원문의 필리핀 및 명명된 현지 지역 연결을 확인. 문화 기원과 식사 목적지를 구별한다.",
  "limits": "달걀면은 기본형 필수. 돼지/닭 선택을 기존 분리 기록으로 보존. 생선완자·키키암·미트볼 및 국물 세부 원료는 미확인. 두 육종만의 완결 대안으로 승격하지 않음.",
  "groups": [
    [
      "phLomi",
      "122–134",
      [
        "egg noodles",
        "broth",
        "pork",
        "chicken",
        [
          "pork liver",
          "돼지 간",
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
          "salt",
          "소금",
          "variant_only"
        ],
        [
          "black pepper",
          "흑후추",
          "variant_only"
        ],
        [
          "cabbage",
          "양배추",
          "variant_only"
        ],
        [
          "cornstarch",
          "옥수수전분",
          "variant_only"
        ],
        [
          "water",
          "물",
          "variant_only"
        ],
        [
          "beaten egg",
          "푼 달걀",
          "variant_only"
        ],
        [
          "kikiam",
          "키키암",
          "variant_only"
        ],
        [
          "fish balls",
          "생선완자",
          "variant_only"
        ],
        [
          "chives",
          "부추",
          "variant_only"
        ],
        [
          "cooked shrimp",
          "익힌 새우",
          "variant_only"
        ],
        [
          "meatballs",
          "미트볼",
          "variant_only"
        ],
        [
          "soy sauce",
          "간장",
          "variant_only"
        ],
        [
          "fish sauce",
          "생선소스",
          "variant_only"
        ],
        [
          "calamansi",
          "칼라만시",
          "variant_only"
        ],
        [
          "chili",
          "고추",
          "variant_only"
        ],
        [
          "red onion",
          "적양파",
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
      "E002 E004 E005 P001",
      "possible",
      "pork"
    ],
    [
      "P002",
      "unknown",
      "broth"
    ],
    [
      "P003",
      "possible",
      "cooked shrimp"
    ],
    [
      "P008",
      "possible",
      "garlic"
    ]
  ],
  "promote": [
    "pork",
    "chicken"
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_212",
  "name": "Bistek tagalog",
  "scope": "필리핀 비스텍 타갈로그 중 기존 소고기·간장·칼라만시·양파형",
  "country": "해당 음식 원문의 필리핀 및 명명된 현지 지역 연결을 확인. 문화 기원과 식사 목적지를 구별한다.",
  "limits": "기존 소고기형을 유지하므로 돼지·닭·생선·두부 대체형은 별개다. 레몬/라임 선택은 문서 변형이며 현재 칼라만시형의 필수를 지우지 않는다. 간장 제품 내부 배합 미확인.",
  "groups": [
    [
      "phBistek",
      "119–126",
      [
        "beef",
        "soy sauce",
        "calamansi",
        "onion",
        [
          "garlic",
          "마늘",
          "variant_only"
        ],
        [
          "black pepper",
          "흑후추",
          "variant_only"
        ],
        [
          "bay leaves",
          "월계수 잎",
          "variant_only"
        ],
        [
          "sugar",
          "설탕",
          "variant_only"
        ],
        [
          "muscovado sugar",
          "머스코바도 설탕",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005 P002",
      "core",
      "beef"
    ],
    [
      "P008",
      "core",
      "onion"
    ],
    [
      "P001 P003",
      "unknown",
      "soy sauce"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_213",
  "name": "Pancit bihon guisado",
  "scope": "필리핀 판싯 비훈 볶음 쌀국수와 UFS의 명명된 닭·오징어완자 비훈 조리형",
  "country": "해당 음식 원문의 필리핀 및 명명된 현지 지역 연결을 확인. 문화 기원과 식사 목적지를 구별한다.",
  "limits": "Wikipedia bihon 문단과 쌀면을 직접 명시한 기관 레시피만 사용. 범용 pancit의 다른 면요리 배합은 상속하지 않는다. 기관 레시피의 닭간·튀긴 마늘 선택, 방법의 옥수수전분과 표의 양념명을 구별. Rostip→Sure Lasap은 제조사 명칭 변경 설명으로 연결하되 과거 배합 동일성은 미확정. 고기·완자 원료의 빈칸은 추정하지 않음.",
  "groups": [
    [
      "phPancit",
      "Pancit bihon guisado181",
      [
        "rice vermicelli",
        "soy sauce",
        "sliced meat",
        "chopped vegetables",
        [
          "fish sauce",
          "생선소스",
          "variant_only"
        ],
        [
          "citrus",
          "감귤류",
          "variant_only"
        ]
      ]
    ],
    [
      "phUfsPancit",
      "304–372",
      [
        [
          "cooking oil",
          "식용유",
          "variant_only"
        ],
        [
          "onion",
          "양파",
          "variant_only"
        ],
        [
          "garlic",
          "마늘",
          "variant_only"
        ],
        [
          "chicken thigh",
          "닭 다리살",
          "variant_only"
        ],
        [
          "chicken liver",
          "닭 간",
          "variant_only"
        ],
        [
          "squid balls",
          "오징어완자",
          "variant_only"
        ],
        [
          "carrots",
          "당근",
          "variant_only"
        ],
        [
          "Baguio beans",
          "바기오 껍질콩",
          "variant_only"
        ],
        [
          "chayote",
          "차요테",
          "variant_only"
        ],
        [
          "Knorr Professional Oyster Sauce 3.6kg",
          "크노르 필리핀 굴소스 3.6kg",
          "variant_only"
        ],
        [
          "water",
          "물",
          "variant_only"
        ],
        [
          "sugar",
          "설탕",
          "variant_only"
        ],
        [
          "Knorr Professional Sure Lasap All-in-One Seasoning Powder 1kg",
          "크노르 필리핀 슈어라삽 분말 1kg",
          "variant_only"
        ],
        [
          "white pepper",
          "백후추",
          "variant_only"
        ],
        [
          "cabbage",
          "양배추",
          "variant_only"
        ],
        [
          "spring onion",
          "쪽파",
          "variant_only"
        ],
        [
          "fried garlic",
          "튀긴 마늘",
          "variant_only"
        ],
        [
          "cornstarch",
          "옥수수전분",
          "variant_only"
        ]
      ]
    ],
    [
      "phUfsPowder",
      "119",
      [
        [
          "chicken fat in Sure Lasap",
          "슈어라삽의 닭 지방",
          "variant_only"
        ]
      ]
    ],
    [
      "phUfsOyster",
      "117",
      [
        [
          "oyster extract",
          "굴 추출물",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 P003",
      "possible",
      "fish sauce"
    ],
    [
      "E005",
      "possible",
      "chicken thigh"
    ],
    [
      "P001 P002",
      "unknown",
      "sliced meat"
    ],
    [
      "P008",
      "possible",
      "garlic"
    ]
  ],
  "promote": [
    "sliced meat",
    "chopped vegetables"
  ],
  "refs": [
    "phUfsAbout"
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP9_AS_007",
  "name": "Filipino spaghetti",
  "scope": "달콤한 소스의 필리핀식 스파게티 일반형. 원문 usually/typically 및 대체 소시지를 필수 성분으로 고정하지 않는다.",
  "country": "해당 음식 원문의 필리핀 및 명명된 현지 지역 연결을 확인. 문화 기원과 식사 목적지를 구별한다.",
  "limits": "달콤한 소스의 명명된 필리핀형과 보통/선택 재료를 구분. 햄은 돼지 뒷다리 정의와 대조하고 모든 핫도그를 돼지고기로 가정하지 않는다. 고기·치즈·우유는 가능 재료. 수프 제품·향료의 세부 배합 미확인. Wikipedia 출처 보강 경고 보존.",
  "groups": [
    [
      "phSpaghetti",
      "124–139",
      [
        "spaghetti",
        "sweet sauce",
        "tomato sauce",
        "banana ketchup",
        "brown sugar",
        "condensed milk",
        "hot dogs",
        "ground meat",
        "grated cheese",
        [
          "garlic",
          "마늘",
          "variant_only"
        ],
        [
          "onion",
          "양파",
          "variant_only"
        ],
        [
          "oil",
          "기름",
          "variant_only"
        ],
        [
          "ham",
          "햄",
          "variant_only"
        ],
        [
          "corned beef",
          "콘비프",
          "variant_only"
        ],
        [
          "longganisa",
          "롱가니사 소시지",
          "variant_only"
        ],
        [
          "Vienna sausages",
          "비엔나 소시지",
          "variant_only"
        ],
        [
          "meatballs",
          "미트볼",
          "variant_only"
        ],
        [
          "luncheon meat",
          "런천미트",
          "variant_only"
        ],
        [
          "beef stock",
          "소고기 육수",
          "variant_only"
        ],
        [
          "mushroom soup",
          "버섯 수프",
          "variant_only"
        ],
        [
          "evaporated milk",
          "무가당 농축유",
          "variant_only"
        ],
        [
          "soft drinks",
          "탄산음료",
          "variant_only"
        ],
        [
          "syrup",
          "시럽",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005 P002",
      "possible",
      "corned beef"
    ],
    [
      "P001",
      "possible",
      "ham"
    ],
    [
      "P003",
      "unknown",
      "mushroom soup"
    ],
    [
      "P008",
      "possible",
      "garlic"
    ]
  ],
  "refs": [
    "phHam"
  ],
  "readDate": "2026-11-18",
  "unknown": ""
})
];

