import {makeFood,ingredientGroup as group} from './record.mjs';
export const sources={
  "sgCuisine": [
    "https://en.wikipedia.org/wiki/Singaporean_cuisine",
    "en",
    "Chinese-inspired220–257",
    "싱가포르에 명명된 음식의 구성과 현지식 명칭을 직접 읽었다. 재료 배합의 완결성이나 모든 변형을 의미하지 않는다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "sgBkt": [
    "https://en.wikipedia.org/wiki/Bak_kut_teh",
    "en",
    "Varieties178–192",
    "싱가포르 테오추 맑은 후추·마늘 국물과 말레이시아 건식·닭·채식형을 구별했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "sgBeef": [
    "https://en.wikipedia.org/wiki/Beef_kway_teow",
    "en",
    "115–134, Singapore128",
    "싱가포르형 육수의 소 추출물·팜슈거·갈랑갈과 건식 간장·참기름·칠리. 인도네시아 전용 재료를 싱가포르형에 복사하지 않았다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "sgMeePok": [
    "https://en.wikipedia.org/wiki/Mee_pok",
    "en",
    "133–172",
    "면 배합, 소스, 전통 육수, bak chor와 fish ball 변형을 구별. 출처보강 경고를 보존한다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "sgBan": [
    "https://en.wikipedia.org/wiki/Pan_mee",
    "en",
    "147–154",
    "반미엔의 면 반죽과 국물·추가 재료, 말레이시아 dry chilli형 구별. 출처보강 경고를 보존한다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "sgCkt": [
    "https://en.wikipedia.org/wiki/Char_kway_teow",
    "en",
    "163–164,179–180",
    "일반 양념과 싱가포르 황색 밀면 혼합형; 말레이시아·싱가포르의 돼지성분 대체형에 소/닭을 명시. 페낭 고급형과 홍콩 별개 요리는 상속하지 않는다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "sgHokkien": [
    "https://en.wikipedia.org/wiki/Hokkien_mee",
    "en",
    "Singapore Hokkien mee186–190",
    "싱가포르 볶음형의 새우·돼지뼈 국물, 부추·곁들임. 페낭·쿠알라룸푸르형과 구별한다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "sgCrab": [
    "https://en.wikipedia.org/wiki/Crab_bee_hoon",
    "en",
    "106–114",
    "싱가포르 머드크랩 쌀국수의 건식·국물형. 해산물 국물과 소스의 세부 배합은 문단에 없음.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "sgDuck": [
    "https://en.wikipedia.org/wiki/Duck_rice",
    "en",
    "111–127",
    "싱가포르 제공과 오리·밥·곁들임; 말토스/꿀 대안. 태국의 다른 혼합돼지고기 메뉴는 적용하지 않는다. 출처보강 경고 보존.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "sgFishSoup": [
    "https://en.wikipedia.org/wiki/Fish_soup_bee_hoon",
    "en",
    "119–136; note152",
    "생선 종류·우유 사용/미사용·추가 양념과 Preparation의 돼지뼈 국물 예시를 확인했다. 두부 대체형은 기존 생선형과 별도.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "sgCurryRice": [
    "https://en.wikipedia.org/wiki/Hainanese_curry_rice",
    "en",
    "114–139",
    "싱가포르 창작형의 밥·커리·그레이비 및 닭커리·돼지촙·양배추·돼지조림 선택. 중국 하이난 음식으로 단정하지 않는다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "sgKway": [
    "https://en.wikipedia.org/wiki/Kway_chap",
    "en",
    "113–129",
    "쌀면·돼지내장·오리·두부·달걀, 싱가포르 현대형 생선완자/어묵 추가 및 국물 차이를 확인. 혈액 수입정책은 식이재료 판정으로 전용하지 않음.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "sgPorridge": [
    "https://en.wikipedia.org/wiki/Teochew_porridge",
    "en",
    "115–131",
    "묽은 쌀죽과 고정되지 않은 선택 반찬. 쌀죽 자체와 육류·생선·달걀·건새우 반찬을 분리. 출처부족 경고 유지.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "sgVeg": [
    "https://en.wikipedia.org/wiki/Vegetarian_bee_hoon",
    "en",
    "105–112",
    "싱가포르 볶음 쌀국수의 채식 춘권·두부피·글루텐 모조육. 이름만으로 성분 부재를 증명하지 않음.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "sgFishCurry": [
    "https://en.wikipedia.org/wiki/Fish_head_curry",
    "en",
    "123–143",
    "싱가포르의 붉돔머리·채소·커리와 타마린드/코코넛밀크 선택. 인도·중국 혼합 형성 맥락.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "sgBiryani": [
    "https://en.wikipedia.org/wiki/Biryani",
    "en",
    "Ingredients274–279; Preparation287–298; outside317",
    "남아시아 일반형의 고기·해산물·채소 대안과 향신·유제품·달걀 예시. 명명된 지역형의 전체 배합을 일반형 필수로 상속하지 않는다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "sgHpbVeg": [
    "https://ch-api.healthhub.sg/api/public/content/74ba4d97cb4c4fdbad6219251efc1e87?v=feeea24b",
    "en",
    "p1 Ingredients/Method; HPB logo",
    "HealthHub Parent Hub의 공개 레시피 목록 스크립트에서 PDF ID 연결을 확인하고 원본 1쪽을 렌더링해 읽었다. 현미 채식 볶음 비훈이라는 명명된 예시. Tips의 버터·기·토마토는 이 레시피 재료가 아님.",
    "Singapore Health Promotion Board",
    "2026-11-18"
  ],
  "sgHpbParent": [
    "https://www.healthhub.sg/programmes/parent-hub/recipes",
    "en",
    "Parent Hub Recipes; linked script 7f49f49d39cd4b9fbf88a05e85a1b7b6",
    "공공기관 사이트가 공개한 레시피 목록과 현미 비훈 PDF 연결을 확인.",
    "HealthHub / Singapore Health Promotion Board",
    "2026-11-18"
  ],
  "sgHpbList": [
    "https://ch-api.healthhub.sg/api/public/content/7f49f49d39cd4b9fbf88a05e85a1b7b6",
    "en",
    "Vegetarian Fried Brown Rice Vermicelli object / Download PDF",
    "부모 페이지에 연결된 공개 스크립트의 이름과 정확한 PDF URL을 직접 대조했다.",
    "HealthHub / Singapore Health Promotion Board",
    "2026-11-18"
  ],
  "sgHpbFish": [
    "https://syn-p-001.sitecorecontenthub.cloud/api/public/content/c639736038334f85b1c872f6d3d6ce93?v=a57766c0",
    "en",
    "p1 Ingredients; p2 Steps1–7; HPB logos",
    "HealthHub nutrition-hub/eat-less의 Fish Head Curry View Recipe 연결과 일치. 공개 PDF 두 쪽을 렌더링해 재료와 방법을 직접 확인. p1 재료는 텍스트 추출에서 빠져 시각 판독했다. 저나트륨 조리법 예시로만 채택.",
    "Singapore Health Promotion Board",
    "2026-11-18"
  ],
  "sgHpbFishParent": [
    "https://www.healthhub.sg/programmes/nutrition-hub/eat-less/",
    "en",
    "400–407 / Singapore Fish Head Curry View Recipe",
    "공공기관 원문에 연결된 Fish Head Curry PDF의 URL과 HPB 표기를 대조했다. 의료·영양 효과는 이번 음식 판정에 채택하지 않는다.",
    "HealthHub / Singapore Health Promotion Board",
    "2026-11-18"
  ]
};
export const foods=[
makeFood({
  "id": "WP5_ASX_001",
  "name": "Singapore Teochew bak kut teh",
  "scope": "싱가포르 테오추식 돼지갈비 바쿠테의 맑은 후추 국물형",
  "country": "싱가포르 음식 목록 및 해당 음식 문단의 현지 제공·조리형 연결을 직접 읽었다. 음식 문화의 기원과 식사 목적지를 구별한다.",
  "limits": "말레이시아 건식형 오징어와 닭·채식 대체형을 복사하지 않는다. 약재·향신료의 종별 배합과 육수의 추가 성분은 미확인.",
  "groups": [
    [
      "sgCuisine",
      "220",
      [
        "pork ribs",
        "broth",
        "pepper",
        "Chinese herbs",
        "spices"
      ]
    ],
    [
      "sgBkt",
      "Teochew181",
      [
        [
          "garlic",
          "마늘",
          "typical"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005 P001",
      "core",
      "pork ribs"
    ],
    [
      "P008",
      "possible",
      "garlic"
    ],
    [
      "P002 P003",
      "unknown",
      "broth"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP5_ASX_002",
  "name": "Beef kway teow",
  "scope": "싱가포르의 소고기 퀘이테오, 건식과 국물형",
  "country": "싱가포르 음식 목록 및 해당 음식 문단의 현지 제공·조리형 연결을 직접 읽었다. 음식 문화의 기원과 식사 목적지를 구별한다.",
  "limits": "백과 인포박스는 싱가포르·인도네시아 혼합 목록이므로 싱가포르 문단 밖 굴소스·박소·마늘을 현지형 필수로 복사하지 않았다. stock의 나머지 배합 미확인.",
  "groups": [
    [
      "sgCuisine",
      "221",
      [
        "flat rice noodles",
        "beef"
      ]
    ],
    [
      "sgBeef",
      "Singapore128",
      [
        [
          "beef extract",
          "소고기추출물",
          "variant_only"
        ],
        [
          "stock",
          "육수(전체배합미확인)",
          "variant_only"
        ],
        [
          "gula melaka",
          "팜슈거",
          "variant_only"
        ],
        [
          "galangal",
          "갈랑갈",
          "variant_only"
        ],
        [
          "sesame oil",
          "참기름",
          "variant_only"
        ],
        [
          "soy sauce",
          "간장",
          "variant_only"
        ],
        [
          "chilli",
          "고추",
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
      "P001 P003 P008",
      "unknown",
      "stock"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP5_ASX_003",
  "name": "Bak chor mee",
  "scope": "싱가포르 다진 돼지고기 달걀면, bak chor mee의 건식·국물형",
  "country": "싱가포르 음식 목록 및 해당 음식 문단의 현지 제공·조리형 연결을 직접 읽었다. 음식 문화의 기원과 식사 목적지를 구별한다.",
  "limits": "기존 멸치 가능 판정과 근거를 보존한다. 생선완자 면은 별도 ID이며 이 음식의 필수 고명으로 상속하지 않는다. 칠리소스·가공 고기 배합은 미확인.",
  "groups": [
    [
      "sgCuisine",
      "223",
      [
        "egg noodles",
        "minced pork",
        "braised mushroom",
        "pork meatball"
      ]
    ],
    [
      "sgMeePok",
      "162–163",
      [
        "fried ikan bilis (anchovy)",
        [
          "pork slices",
          "돼지고기조각",
          "variant_only"
        ],
        [
          "pork liver",
          "돼지간",
          "variant_only"
        ],
        [
          "fried lard",
          "튀긴돼지기름",
          "variant_only"
        ]
      ]
    ],
    [
      "sgMeePok",
      "133,142–148",
      [
        [
          "wheat flour",
          "밀가루",
          "variant_only"
        ],
        [
          "egg",
          "달걀",
          "variant_only"
        ],
        [
          "lye water",
          "알칼리수",
          "variant_only"
        ],
        [
          "chilli sauce",
          "칠리소스(배합미확인)",
          "variant_only"
        ],
        [
          "vinegar",
          "식초",
          "variant_only"
        ],
        [
          "soy sauce",
          "간장",
          "variant_only"
        ],
        [
          "black pepper",
          "후추",
          "variant_only"
        ],
        [
          "vegetable oil",
          "식물성기름",
          "variant_only"
        ],
        [
          "tomato ketchup",
          "토마토케첩",
          "variant_only"
        ],
        [
          "old hen",
          "노계",
          "variant_only"
        ],
        [
          "pork bones",
          "돼지뼈",
          "variant_only"
        ],
        [
          "dried sole fish",
          "말린가자미",
          "variant_only"
        ],
        [
          "soybean",
          "대두",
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
      "P003",
      "possible",
      "fried ikan bilis (anchovy)"
    ],
    [
      "P002 P008",
      "unknown",
      "chilli sauce"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP5_ASX_004",
  "name": "Ban mian",
  "scope": "싱가포르 목록의 멸치 국물 손제비/납작면 반미엔",
  "country": "싱가포르 음식 목록 및 해당 음식 문단의 현지 제공·조리형 연결을 직접 읽었다. 음식 문화의 기원과 식사 목적지를 구별한다.",
  "limits": "기존 기록은 멸치국물형으로 한정한다. 일반 반미엔의 물 국물형을 이 기록의 필수 멸치와 혼합하지 않는다. 돼지고기·파류는 문단상 가능한 추가이며 KL 건식 칠리형을 상속하지 않는다.",
  "groups": [
    [
      "sgCuisine",
      "224",
      [
        "hand-made flat noodles",
        "anchovy-based soup",
        "vegetables",
        "minced meat",
        "mushrooms",
        "egg"
      ]
    ],
    [
      "sgBan",
      "147–151,153–154",
      [
        [
          "flour",
          "밀가루",
          "variant_only"
        ],
        [
          "water",
          "물",
          "variant_only"
        ],
        [
          "salt",
          "소금",
          "variant_only"
        ],
        [
          "minced pork",
          "다진돼지고기",
          "variant_only"
        ],
        [
          "sweet potato leaves",
          "고구마잎",
          "variant_only"
        ],
        [
          "sayur manis",
          "카투크잎",
          "variant_only"
        ],
        [
          "onions",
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
          "bean paste",
          "콩페이스트",
          "variant_only"
        ],
        [
          "green onions",
          "파",
          "variant_only"
        ],
        [
          "spinach",
          "시금치",
          "variant_only"
        ],
        [
          "cabbage",
          "양배추",
          "variant_only"
        ],
        [
          "bamboo shoots",
          "죽순",
          "variant_only"
        ],
        [
          "vinegar",
          "식초",
          "variant_only"
        ],
        [
          "sugar",
          "설탕",
          "variant_only"
        ],
        [
          "white fish",
          "흰살생선",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 P003",
      "core",
      "anchovy-based soup"
    ],
    [
      "E005 P001",
      "possible",
      "minced pork"
    ],
    [
      "P008",
      "possible",
      "garlic"
    ],
    [
      "P002",
      "unknown",
      "minced meat"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP5_ASX_005",
  "name": "Singapore char kway teow",
  "scope": "싱가포르 차퀘이테오: 쌀면과 황색면 볶음 및 문서상 대체형",
  "country": "싱가포르 음식 목록 및 해당 음식 문단의 현지 제공·조리형 연결을 직접 읽었다. 음식 문화의 기원과 식사 목적지를 구별한다.",
  "limits": "돼지기름 없는 현지 대체형에 소·닭 예시가 있으므로 돼지 성분은 모든 조리형 필수로 고정하지 않는다. 페낭 오리알·홍콩 커리형은 제외한다. 소시지·벨라찬·소스의 전체 배합 미확인.",
  "groups": [
    [
      "sgCuisine",
      "226",
      [
        "flat rice noodles",
        "dark soy sauce",
        "shrimp",
        "eggs",
        "beansprouts",
        "fish cake",
        "cockles",
        "Chinese sausage",
        "lard",
        [
          "green leafy vegetables",
          "녹색잎채소",
          "variant_only"
        ]
      ]
    ],
    [
      "sgCkt",
      "163–164,179–180",
      [
        [
          "garlic",
          "마늘",
          "variant_only"
        ],
        [
          "light soy sauce",
          "연한간장",
          "variant_only"
        ],
        [
          "chilli paste",
          "칠리페이스트",
          "variant_only"
        ],
        [
          "Chinese chives",
          "부추",
          "variant_only"
        ],
        [
          "belachan",
          "벨라찬(새우페이스트)",
          "variant_only"
        ],
        [
          "yellow wheat noodles",
          "황색밀면",
          "variant_only"
        ],
        [
          "beef",
          "소고기(돼지대체형)",
          "variant_only"
        ],
        [
          "chicken",
          "닭고기(돼지대체형)",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 P003",
      "possible",
      "shrimp"
    ],
    [
      "E005 P001",
      "possible",
      "lard"
    ],
    [
      "P002",
      "possible",
      "beef"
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
  "id": "WP5_ASX_006",
  "name": "Singapore Hokkien mee",
  "scope": "싱가포르 볶음 홋키엔미의 달걀면·쌀면 혼합형",
  "country": "싱가포르 음식 목록 및 해당 음식 문단의 현지 제공·조리형 연결을 직접 읽었다. 음식 문화의 기원과 식사 목적지를 구별한다.",
  "limits": "페낭 국물면과 KL 검은간장 볶음면은 별도다. 돼지뼈·새우 국물과 고명·삼발·라임을 분리하고 포장용 야자잎을 식재료로 넣지 않는다. 삼발 내부 배합 미확인.",
  "groups": [
    [
      "sgCuisine",
      "240",
      [
        "egg noodles",
        "rice noodles",
        "egg",
        "pork",
        "prawns",
        "squid",
        "lard",
        [
          "spring onion",
          "파",
          "variant_only"
        ]
      ]
    ],
    [
      "sgHokkien",
      "187–188",
      [
        [
          "pork bones",
          "돼지뼈(육수)",
          "variant_only"
        ],
        [
          "prawn broth",
          "새우육수",
          "variant_only"
        ],
        [
          "sambal chilli",
          "삼발칠리",
          "variant_only"
        ],
        [
          "calamansi lime",
          "칼라만시",
          "variant_only"
        ],
        [
          "garlic chive",
          "부추",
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
      "P003",
      "possible",
      "prawns"
    ],
    [
      "P008",
      "possible",
      "garlic chive"
    ],
    [
      "P002",
      "unknown",
      "sambal chilli"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_095",
  "name": "Crab bee hoon",
  "scope": "싱가포르 머드크랩 쌀국수의 건식·국물형",
  "country": "싱가포르 음식 목록 및 해당 음식 문단의 현지 제공·조리형 연결을 직접 읽었다. 음식 문화의 기원과 식사 목적지를 구별한다.",
  "limits": "게와 쌀면 외 해산물 육수/소스의 세부 배합은 백과에 없다. 일반 블로그나 식재료 회사 레시피를 승인된 기관 자료로 간주하지 않았다.",
  "groups": [
    [
      "sgCrab",
      "110–111",
      [
        "rice vermicelli",
        "mud crab",
        [
          "seafood broth or sauce",
          "해산물육수또는소스(배합미확인)",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 P003",
      "core",
      "mud crab"
    ],
    [
      "E005 P001 P002 P008",
      "unknown",
      "seafood broth or sauce"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_096",
  "name": "Duck rice",
  "scope": "싱가포르에서 제공하는 조림/구운 오리밥",
  "country": "싱가포르 음식 목록 및 해당 음식 문단의 현지 제공·조리형 연결을 직접 읽었다. 음식 문화의 기원과 식사 목적지를 구별한다.",
  "limits": "태국 khao che po의 별도 돼지고기 혼합형은 복사하지 않았다. 말토스와 꿀은 대안이며 모두 필수가 아니다. 검은 소스와 절임·두부 배합은 미확인.",
  "groups": [
    [
      "sgCuisine",
      "232",
      [
        "duck",
        "rice",
        [
          "yam",
          "얌",
          "variant_only"
        ],
        [
          "shrimp",
          "새우",
          "variant_only"
        ],
        [
          "thick dark sauce",
          "검은소스(배합미확인)",
          "variant_only"
        ],
        [
          "braised hard-boiled eggs",
          "삶은달걀조림",
          "variant_only"
        ],
        [
          "preserved salted vegetables",
          "소금절임채소",
          "variant_only"
        ],
        [
          "hard bean curd",
          "단단한두부",
          "variant_only"
        ]
      ]
    ],
    [
      "sgDuck",
      "121",
      [
        [
          "maltose",
          "맥아당",
          "variant_only"
        ],
        [
          "honey",
          "꿀",
          "variant_only"
        ],
        [
          "rice vinegar",
          "쌀식초",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005",
      "core",
      "duck"
    ],
    [
      "P003",
      "possible",
      "shrimp"
    ],
    [
      "P001 P002 P008",
      "unknown",
      "thick dark sauce"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_097",
  "name": "Fish ball noodles",
  "scope": "싱가포르 fish ball mee pok/생선완자 면",
  "country": "싱가포르 음식 목록 및 해당 음식 문단의 현지 제공·조리형 연결을 직접 읽었다. 음식 문화의 기원과 식사 목적지를 구별한다.",
  "limits": "생선완자가 필수인 기존 기록이다. 면종류·고명 추가/생략을 구별한다. 전통 mee pok 육수에는 노계·돼지뼈가 명시되어 생선 이름만으로 페스코 적합을 단정하지 않는다. 다진 고기의 동물종은 미명시.",
  "groups": [
    [
      "sgCuisine",
      "233",
      [
        "noodles",
        "fish balls"
      ]
    ],
    [
      "sgMeePok",
      "133,135,142–148,167–172",
      [
        [
          "wheat flour",
          "밀가루(미폭면)",
          "variant_only"
        ],
        [
          "egg",
          "달걀(미폭면)",
          "variant_only"
        ],
        [
          "lye water",
          "알칼리수",
          "variant_only"
        ],
        [
          "chilli sauce",
          "칠리소스",
          "variant_only"
        ],
        [
          "lard",
          "돼지기름",
          "variant_only"
        ],
        [
          "vegetable oil",
          "식물성기름",
          "variant_only"
        ],
        [
          "vinegar",
          "식초",
          "variant_only"
        ],
        [
          "soy sauce",
          "간장",
          "variant_only"
        ],
        [
          "black pepper",
          "후추",
          "variant_only"
        ],
        [
          "tomato ketchup",
          "케첩",
          "variant_only"
        ],
        [
          "old hen",
          "노계(전통육수)",
          "variant_only"
        ],
        [
          "pork bones",
          "돼지뼈(전통육수)",
          "variant_only"
        ],
        [
          "dried sole fish",
          "말린가자미",
          "variant_only"
        ],
        [
          "soybean",
          "대두",
          "variant_only"
        ],
        [
          "fish cake",
          "어묵",
          "variant_only"
        ],
        [
          "geow fish-paste dumpling",
          "생선페이스트피만두",
          "variant_only"
        ],
        [
          "unspecified minced meat",
          "다진고기(동물종미명시)",
          "variant_only"
        ],
        [
          "meat balls",
          "고기완자",
          "variant_only"
        ],
        [
          "lettuce",
          "상추",
          "variant_only"
        ],
        [
          "beansprouts",
          "숙주",
          "variant_only"
        ],
        [
          "fried dumplings",
          "튀김만두",
          "variant_only"
        ],
        [
          "abalone",
          "전복",
          "variant_only"
        ],
        [
          "crab stick",
          "게맛살",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 P003",
      "core",
      "fish balls"
    ],
    [
      "E005",
      "possible",
      "old hen"
    ],
    [
      "P001",
      "possible",
      "pork bones"
    ],
    [
      "P002",
      "unknown",
      "unspecified minced meat"
    ],
    [
      "P008",
      "unknown",
      "chilli sauce"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_098",
  "name": "Fish soup bee hoon",
  "scope": "싱가포르 생선국물 비훈: 실제 생선을 쓰는 기존 기록",
  "country": "싱가포르 음식 목록 및 해당 음식 문단의 현지 제공·조리형 연결을 직접 읽었다. 음식 문화의 기원과 식사 목적지를 구별한다.",
  "limits": "Preparation의 돼지뼈 육수 예시를 별도 연결했다. 우유를 넣지 않는 가게가 있다는 각주를 반영해 유제품을 필수로 고정하지 않는다. 두부로 생선을 대체한 별개 채식형은 미상속.",
  "groups": [
    [
      "sgCuisine",
      "234",
      [
        "rice vermicelli",
        "fish",
        "vegetables"
      ]
    ],
    [
      "sgFishSoup",
      "119,130–131,136,152",
      [
        [
          "fish stock",
          "생선육수(전체배합미확인)",
          "variant_only"
        ],
        [
          "fish bones",
          "생선뼈",
          "variant_only"
        ],
        [
          "water",
          "물",
          "variant_only"
        ],
        [
          "oil",
          "기름",
          "variant_only"
        ],
        [
          "yam",
          "얌",
          "variant_only"
        ],
        [
          "milk",
          "우유",
          "variant_only"
        ],
        [
          "eggs",
          "달걀",
          "variant_only"
        ],
        [
          "anchovies",
          "멸치",
          "variant_only"
        ],
        [
          "pepper",
          "후추",
          "variant_only"
        ],
        [
          "salt",
          "소금",
          "variant_only"
        ],
        [
          "brandy",
          "브랜디",
          "variant_only"
        ],
        [
          "Chinese wine",
          "중국술",
          "variant_only"
        ],
        [
          "cognac",
          "코냑",
          "variant_only"
        ],
        [
          "chilli slices",
          "고추",
          "variant_only"
        ],
        [
          "fried shallots",
          "튀긴샬롯",
          "variant_only"
        ],
        [
          "fish roe",
          "생선알",
          "variant_only"
        ],
        [
          "pork bones",
          "돼지뼈(일부육수)",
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
      "E005 P001",
      "possible",
      "pork bones"
    ],
    [
      "P008",
      "possible",
      "fried shallots"
    ],
    [
      "P002",
      "unknown",
      "fish stock"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_099",
  "name": "Hainanese curry rice",
  "scope": "싱가포르 하이난계 커리라이스: 밥·커리·선택 곁들임",
  "country": "싱가포르 음식 목록 및 해당 음식 문단의 현지 제공·조리형 연결을 직접 읽었다. 음식 문화의 기원과 식사 목적지를 구별한다.",
  "limits": "하이난계 이민자가 싱가포르에서 만든 음식으로 중국 하이난 음식임을 뜻하지 않는다. 반찬의 내부 양념과 커리/그레이비 전체 배합은 미확인.",
  "groups": [
    [
      "sgCurryRice",
      "117–123,133",
      [
        "rice",
        "curry",
        [
          "braised gravy",
          "조림그레이비",
          "variant_only"
        ],
        [
          "curry chicken",
          "닭고기커리",
          "variant_only"
        ],
        [
          "pork chop",
          "돼지고기촙",
          "variant_only"
        ],
        [
          "braised cabbage",
          "양배추조림",
          "variant_only"
        ],
        [
          "braised pork",
          "돼지고기조림",
          "variant_only"
        ],
        [
          "brown rice",
          "현미",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005",
      "possible",
      "curry chicken"
    ],
    [
      "P001",
      "possible",
      "pork chop"
    ],
    [
      "P002 P003 P008",
      "unknown",
      "curry"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_100",
  "name": "Kway chap",
  "scope": "싱가포르 퀘이찹: 쌀면과 별도 선택 조림·내장",
  "country": "싱가포르 음식 목록 및 해당 음식 문단의 현지 제공·조리형 연결을 직접 읽었다. 음식 문화의 기원과 식사 목적지를 구별한다.",
  "limits": "선택 고명과 국물을 구별하며 중국 쌀물국물·태국 맑은국물을 동일 배합으로 합치지 않는다. 현대 싱가포르형 어묵 추가를 해산물 가능으로 연결. 육수·고추소스 배합은 미확인.",
  "groups": [
    [
      "sgKway",
      "113–129",
      [
        "rice sheets",
        "pork offal",
        [
          "dark soy sauce",
          "검은간장",
          "variant_only"
        ],
        [
          "broth",
          "육수(배합미확인)",
          "variant_only"
        ],
        [
          "pork belly",
          "삼겹살",
          "variant_only"
        ],
        [
          "braised duck",
          "오리조림",
          "variant_only"
        ],
        [
          "beancurd",
          "두부",
          "variant_only"
        ],
        [
          "preserved salted vegetables",
          "소금절임채소",
          "variant_only"
        ],
        [
          "hard-boiled eggs",
          "삶은달걀",
          "variant_only"
        ],
        [
          "chilli sauce",
          "고추소스",
          "variant_only"
        ],
        [
          "fishcakes",
          "어묵(현대싱가포르형)",
          "variant_only"
        ],
        [
          "soft-boiled eggs",
          "반숙달걀(현대형)",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005 P001",
      "possible",
      "pork offal"
    ],
    [
      "P003",
      "possible",
      "fishcakes"
    ],
    [
      "P002 P008",
      "unknown",
      "broth"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_180",
  "name": "Frog leg porridge",
  "scope": "싱가포르 개구리 다리 조림과 별도 쌀죽",
  "country": "싱가포르 음식 목록 및 해당 음식 문단의 현지 제공·조리형을 직접 확인했다. 문화 기원과 식사 목적지를 구별한다.",
  "limits": "개구리는 생선·해산물 허용 범위에 넣지 않는다. 두 냄비로 나오는 음식 구성과 소스를 구별한다. 별도 음식 문서가 없어 싱가포르 음식 목록의 직접 진술을 사용하고 검은소스 배합은 미확인으로 남긴다.",
  "groups": [
    [
      "sgCuisine",
      "235",
      [
        "frog legs",
        "rice porridge",
        [
          "scallion",
          "파",
          "variant_only"
        ],
        [
          "ginger",
          "생강",
          "variant_only"
        ],
        [
          "thick black sauce",
          "검은소스(배합미확인)",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005",
      "core",
      "frog legs"
    ],
    [
      "P008",
      "possible",
      "scallion"
    ],
    [
      "P001 P002 P003",
      "unknown",
      "thick black sauce"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_181",
  "name": "Shredded chicken noodles",
  "scope": "싱가포르 shredded chicken noodles의 닭고기·생선만두 고명형",
  "country": "싱가포르 음식 목록 및 해당 음식 문단의 현지 제공·조리형을 직접 확인했다. 문화 기원과 식사 목적지를 구별한다.",
  "limits": "연결된 개별 음식 문서가 redlink임을 확인했다. 음식 목록의 직접 명명 진술만 채택하며 생선만두 내부·면 반죽·추가 소스는 미확인. 다른 나라 닭국수 레시피를 복사하지 않는다.",
  "groups": [
    [
      "sgCuisine",
      "252",
      [
        "noodles",
        "chicken",
        "fish dumpling",
        [
          "mushroom",
          "버섯",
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
      "fish dumpling"
    ],
    [
      "P001 P002 P008",
      "unknown",
      "fish dumpling"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_182",
  "name": "Teochew porridge",
  "scope": "싱가포르 테오추 흰죽과 선택 반찬을 함께 찾는 식사",
  "country": "싱가포르 음식 목록 및 해당 음식 문단의 현지 제공·조리형을 직접 확인했다. 문화 기원과 식사 목적지를 구별한다.",
  "limits": "죽 자체는 쌀과 물의 기본형이며 반찬은 고정 목록이 아니다. 고기·생선·달걀·새우·파류를 죽의 필수 재료로 만들지 않는다. 다진고기의 동물종·조림소스는 미확인. 백과 출처부족 경고 유지.",
  "groups": [
    [
      "sgPorridge",
      "115–122,129–131",
      [
        "rice",
        [
          "sweet potatoes",
          "고구마(죽변형)",
          "variant_only"
        ],
        [
          "braised pork",
          "돼지고기조림(선택반찬)",
          "variant_only"
        ],
        [
          "steamed fish",
          "찐생선(선택반찬)",
          "variant_only"
        ],
        [
          "fried fish",
          "생선튀김(선택반찬)",
          "variant_only"
        ],
        [
          "fish cake",
          "어묵(선택반찬)",
          "variant_only"
        ],
        [
          "salted duck egg",
          "소금절임오리알",
          "variant_only"
        ],
        [
          "omelet",
          "오믈렛",
          "variant_only"
        ],
        [
          "unspecified minced meat",
          "다진고기(동물종미명시)",
          "variant_only"
        ],
        [
          "braised tau kway",
          "두부조림",
          "variant_only"
        ],
        [
          "dried shrimp",
          "말린새우(해비히암)",
          "variant_only"
        ],
        [
          "vegetables",
          "채소",
          "variant_only"
        ],
        [
          "preserved radish",
          "절임무",
          "variant_only"
        ],
        [
          "salted vegetables",
          "소금절임채소",
          "variant_only"
        ],
        [
          "olive grits",
          "올리브그리츠",
          "variant_only"
        ],
        [
          "salt fish",
          "염장생선",
          "variant_only"
        ],
        [
          "water spinach",
          "공심채",
          "variant_only"
        ],
        [
          "spring onion",
          "파(찐생선양념)",
          "variant_only"
        ],
        [
          "ginger",
          "생강",
          "variant_only"
        ],
        [
          "red pepper",
          "붉은고추",
          "variant_only"
        ],
        [
          "light soy sauce",
          "연한간장",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005 P001",
      "possible",
      "braised pork"
    ],
    [
      "P003",
      "possible",
      "steamed fish"
    ],
    [
      "P008",
      "possible",
      "spring onion"
    ],
    [
      "P002",
      "unknown",
      "unspecified minced meat"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_183",
  "name": "Vegetarian bee hoon",
  "scope": "싱가포르 채식 비훈과 HPB의 현미 볶음 비훈 예시",
  "country": "싱가포르 음식 목록 및 해당 음식 문단의 현지 제공·조리형을 직접 확인했다. 문화 기원과 식사 목적지를 구별한다.",
  "limits": "채식이라는 명칭·영양표의 콜레스테롤0을 동물성 성분 부재 증명으로 쓰지 않는다. 춘권·글루텐 모조육·소스의 완전 배합은 미확인. HPB 예시의 마늘은 기록하되 모든 불교식 비훈의 필수로 확대하지 않는다. PDF Tips의 버터·기·토마토는 재료 목록에 없으므로 추가하지 않는다.",
  "groups": [
    [
      "sgCuisine",
      "257",
      [
        "rice vermicelli",
        "vegetables",
        "beancurd"
      ]
    ],
    [
      "sgVeg",
      "110–112",
      [
        [
          "vegetarian spring rolls",
          "채식춘권(내부미확인)",
          "variant_only"
        ],
        [
          "fried tofu skin",
          "튀긴두부피",
          "variant_only"
        ],
        [
          "gluten mock meat",
          "글루텐모조육(내부미확인)",
          "variant_only"
        ]
      ]
    ],
    [
      "sgHpbVeg",
      "p1 Ingredients/Method; 현미 변형",
      [
        [
          "brown rice vermicelli",
          "현미쌀국수",
          "variant_only"
        ],
        [
          "carrots",
          "당근",
          "variant_only"
        ],
        [
          "dried mushrooms",
          "말린버섯",
          "variant_only"
        ],
        [
          "button mushrooms",
          "양송이버섯",
          "variant_only"
        ],
        [
          "bean sprouts",
          "숙주",
          "variant_only"
        ],
        [
          "sunflower oil",
          "해바라기유",
          "variant_only"
        ],
        [
          "salt",
          "소금",
          "variant_only"
        ],
        [
          "water",
          "물",
          "variant_only"
        ],
        [
          "garlic",
          "마늘",
          "variant_only"
        ],
        [
          "mock meat",
          "모조육(제품미명시)",
          "variant_only"
        ],
        [
          "choy sum",
          "초이섬",
          "variant_only"
        ],
        [
          "light soy sauce",
          "연한간장",
          "variant_only"
        ],
        [
          "pepper",
          "후추",
          "variant_only"
        ],
        [
          "sesame oil",
          "참기름",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005 P001 P002 P003",
      "unknown",
      "gluten mock meat"
    ],
    [
      "P008",
      "possible",
      "garlic"
    ]
  ],
  "refs": [
    "sgHpbParent",
    "sgHpbList"
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_184",
  "name": "Singapore fish head curry",
  "scope": "싱가포르 붉돔머리 커리와 HPB 저나트륨 조리법 예시",
  "country": "싱가포르 음식 목록 및 해당 음식 문단의 현지 제공·조리형을 직접 확인했다. 문화 기원과 식사 목적지를 구별한다.",
  "limits": "일반 백과형의 코코넛밀크·타마린드 선택과 기관의 명명된 조리법을 분리한다. 저나트륨 표시는 식이 적합 인증이 아니다. 커리페이스트의 브랜드·내부 배합이 없어 남은 동물성 재료는 미확인.",
  "groups": [
    [
      "sgFishCurry",
      "127–143",
      [
        "red snapper head",
        "coconut milk",
        "tamarind juice",
        [
          "okra",
          "오크라",
          "variant_only"
        ],
        [
          "eggplant",
          "가지",
          "variant_only"
        ],
        [
          "long bean",
          "긴콩",
          "variant_only"
        ],
        [
          "rice",
          "밥(곁들임)",
          "variant_only"
        ],
        [
          "bread",
          "빵(곁들임)",
          "variant_only"
        ]
      ]
    ],
    [
      "sgHpbFish",
      "p1 Ingredients; p2 Steps1–7",
      [
        [
          "lower-sodium salt",
          "저나트륨소금",
          "variant_only"
        ],
        [
          "turmeric powder",
          "강황가루",
          "variant_only"
        ],
        [
          "healthier oil",
          "조리용기름(종류미명시)",
          "variant_only"
        ],
        [
          "instant curry paste",
          "즉석커리페이스트(브랜드미명시)",
          "variant_only"
        ],
        [
          "curry leaves",
          "커리잎",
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
          "tomatoes",
          "토마토",
          "variant_only"
        ],
        [
          "low-fat coconut milk",
          "저지방코코넛밀크",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 P003",
      "core",
      "red snapper head"
    ],
    [
      "P008",
      "possible",
      "garlic"
    ],
    [
      "E005 P001 P002",
      "unknown",
      "instant curry paste"
    ]
  ],
  "refs": [
    "sgHpbFishParent"
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP9_AS_002",
  "name": "Biryani",
  "scope": "남아시아 일반 비리야니: 육류·해산물·채소 조리형과 명시된 선택 양념",
  "country": "남아시아 기원 일반 음식이며 동남아·싱가포르 제공은 Ingredients277과 해외 변형 문맥으로 구별. 기존 목적지 이용 근거는 그대로 보존한다.",
  "limits": "특정 국가 선택만으로 닭·소·해산물 중 하나를 고정하지 않는다. Navratan의 견과·과일, 동남아 판단잎과 달걀·유제품은 명시된 변형/선택으로 분리. 하이데라바드 등 별도 지역형의 전체 배합이나 일반형 필수 성분으로 상속하지 않는다.",
  "groups": [
    [
      "sgBiryani",
      "Ingredients275–279",
      [
        "rice",
        "spices",
        "meat",
        "seafood",
        "vegetables",
        [
          "chicken",
          "닭고기",
          "variant_only"
        ],
        [
          "goat",
          "염소고기",
          "variant_only"
        ],
        [
          "beef",
          "소고기",
          "variant_only"
        ],
        [
          "fish",
          "생선",
          "variant_only"
        ],
        [
          "prawns",
          "새우",
          "variant_only"
        ],
        [
          "ghee",
          "기(정제버터)",
          "variant_only"
        ],
        [
          "fennel seeds",
          "회향씨",
          "variant_only"
        ],
        [
          "nutmeg",
          "육두구",
          "variant_only"
        ],
        [
          "mace",
          "메이스",
          "variant_only"
        ],
        [
          "black pepper",
          "후추",
          "variant_only"
        ],
        [
          "cloves",
          "정향",
          "variant_only"
        ],
        [
          "green cardamom",
          "녹색카다멈",
          "variant_only"
        ],
        [
          "black cardamom",
          "검은카다멈",
          "variant_only"
        ],
        [
          "cinnamon",
          "계피",
          "variant_only"
        ],
        [
          "bay leaves",
          "월계수잎",
          "variant_only"
        ],
        [
          "coriander",
          "고수",
          "variant_only"
        ],
        [
          "mint",
          "민트",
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
          "tomatoes",
          "토마토",
          "variant_only"
        ],
        [
          "red chillies",
          "붉은고추",
          "variant_only"
        ],
        [
          "star anise",
          "팔각",
          "variant_only"
        ],
        [
          "turmeric",
          "강황",
          "variant_only"
        ],
        [
          "cumin",
          "쿠민",
          "variant_only"
        ],
        [
          "milk",
          "우유",
          "variant_only"
        ],
        [
          "yoghurt",
          "요구르트",
          "variant_only"
        ],
        [
          "garlic",
          "마늘",
          "variant_only"
        ],
        [
          "saffron",
          "사프란",
          "variant_only"
        ],
        [
          "kewra",
          "케우라향료",
          "variant_only"
        ],
        [
          "rose water",
          "장미수",
          "variant_only"
        ],
        [
          "mitha attar",
          "미타아타르향료",
          "variant_only"
        ],
        [
          "dried sour prunes",
          "말린신자두",
          "variant_only"
        ],
        [
          "pandan leaf",
          "판단잎(동남아변형)",
          "variant_only"
        ],
        [
          "eggs",
          "달걀",
          "variant_only"
        ],
        [
          "potatoes",
          "감자",
          "variant_only"
        ],
        [
          "paneer",
          "파니르치즈",
          "variant_only"
        ],
        [
          "soyabean",
          "대두",
          "variant_only"
        ],
        [
          "cashews",
          "캐슈너트(Navratan)",
          "variant_only"
        ],
        [
          "sultanas",
          "건포도(Navratan)",
          "variant_only"
        ],
        [
          "apple",
          "사과(Navratan)",
          "variant_only"
        ],
        [
          "pineapple",
          "파인애플(Navratan)",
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
      "fish"
    ],
    [
      "P008",
      "possible",
      "garlic"
    ],
    [
      "P001",
      "unknown",
      "meat"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
})
];

