import {makeFood,ingredientGroup as group} from './record.mjs';
export const sources={
  "mmMont": [
    "https://en.wikipedia.org/wiki/Mont_di",
    "en",
    "Rakhine mont di·Infobox",
    "라카인 생선 국물·비빔형과 선택 돼지껍질을 확인했다. 만달레이형과 구분한다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "mmNgapi": [
    "https://en.wikipedia.org/wiki/Ngapi",
    "en",
    "도입·Regional variations/Rakhine ngapi",
    "라카인 응아삐의 주된 바다 생선과 몬디 사용. 발효 콩형 pè ngapi와 혼합하지 않는다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "mmKyay": [
    "https://en.wikipedia.org/wiki/Kyay_oh",
    "en",
    "도입·dry salad 단락의 like the soup 문장",
    "돼지고기 국물형과 공유 고명만 확인했다. 비빔형 마늘기름을 국물형 필수로 옮기지 않는다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "mmCuisine": [
    "https://en.wikipedia.org/wiki/Burmese_cuisine",
    "en",
    "Noodles/Ohn-no khauk swè·Curries 개별 항목",
    "닭 코코넛 국수와 돼지·닭 시뱐, 염소 낫, 힐사 생선, 신맛 달걀 커리를 각각 대조했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "mmCurry": [
    "https://en.wikipedia.org/wiki/Burmese_curry",
    "en",
    "정의·Ingredients·Terminology·List of Burmese curries",
    "명명형과 조리법을 확인했다. 일반적인 향신료 목록을 개별 음식의 필수 성분으로 올리지 않는다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "mmOhnWarning": [
    "https://en.wikipedia.org/wiki/Ohn_no_khao_sw%C3%A8",
    "en",
    "상단 LLM 경고·도입",
    "2026-07 경고가 계속 있다. 이전 생선소스·양파 출처 품질 보류를 해제하지 않는다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "mmOhnGov": [
    "https://mdn.gov.mm/index.php/en/traditional-myanmar-cuisine-5",
    "en",
    "2026-05-18 Coconut Milk Noodles: Ingredients·Method·Serving·하단 기관",
    "어묵·오리알·파류 조리표를 읽었다. 코코넛/생우유 대안과 조미분말 공백을 분리한다.",
    "Myanmar Digital News, Ministry of Information; gov.mm 및 하단 정보부 주소 확인",
    "2026-11-18"
  ],
  "mmOhnYangon": [
    "https://travelyangon.com/iconic-comfort-bowls/",
    "en",
    "Ohn No Kauk Swe/Anatomy·How to Best Savor It",
    "닭·코코넛·콩가루 국물과 생선소스·양파·달걀의 양곤 예시를 확인했다. 영양·건강 홍보는 채택하지 않았다.",
    "Yangon Regional Tourism Executive Committee; about-us에서 공공위원회와 관광부 사무국 확인",
    "2026-11-18"
  ],
  "mmYangonAuthority": [
    "https://travelyangon.com/about-us/",
    "en",
    "About·Our Structure·Contact",
    "지역정부 위원장·호텔관광부 지역 책임자의 사무국 역할·tourism.gov.mm 연락처를 직접 확인했다.",
    "Yangon Regional Tourism Executive Committee",
    "2026-11-18"
  ],
  "mmMohinga": [
    "https://en.wikipedia.org/wiki/Mohinga",
    "en",
    "Description and ingredients·Regional varieties",
    "생선국수와 메기 외 어종·지역 고명을 구분했다. Anya형 닭 육수가 페스코 가능 충돌이다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "mmNan": [
    "https://en.wikipedia.org/wiki/Nan_gyi_thoke",
    "en",
    "도입·Ingredients·Preparation·Infobox",
    "기존 닭 커리형 액젓·마늘·양파와 돼지 커리 대안, 가변 고명을 대조했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "mmFishSauce": [
    "https://en.wikipedia.org/wiki/Fish_sauce",
    "en",
    "도입·Ingredients and manufacture",
    "생선 또는 크릴 유래 액젓 정의. 정의만으로 음식 투입 여부를 추론하지 않는다.",
    "Wikipedia contributors",
    "2026-11-18"
  ]
};
export const foods=[
makeFood({
  "id": "WP5_ASX_020",
  "name": "Rakhine mont di",
  "scope": "라카인 몬디의 생선·응아삐 쌀국수. 국물형과 같은 재료를 비비는 형태 및 선택 고명.",
  "country": "Wikipedia 음식 문서 또는 Burmese cuisine 해당 항목에서 미얀마 연결을 확인했다.",
  "limits": "다른 지역 몬디와 구분한다. 돼지껍질은 선택이며 고추 양념 전체 배합은 미확인이다.",
  "groups": [
    [
      "mmMont",
      "Rakhine mont di 및 해당 infobox",
      [
        "rice vermicelli",
        "white fish",
        "ngapi",
        "lemongrass",
        "garlic",
        "coriander",
        [
          "pepper",
          "후추",
          "variant_only"
        ],
        [
          "fried onion",
          "튀긴 양파",
          "variant_only"
        ],
        [
          "fried garlic",
          "튀긴 마늘",
          "variant_only"
        ],
        [
          "red chili sauce",
          "홍고추 소스",
          "variant_only"
        ],
        [
          "green chili paste",
          "풋고추 페이스트",
          "variant_only"
        ],
        [
          "pork rind",
          "돼지껍질(선택)",
          "variant_only"
        ],
        [
          "fried fish cake",
          "튀긴 어묵(선택)",
          "variant_only"
        ],
        [
          "daggertooth pike conger flakes",
          "갯장어 살가루",
          "variant_only"
        ]
      ]
    ],
    [
      "mmNgapi",
      "Rakhine ngapi의 주된 원료",
      [
        [
          "marine fish in Rakhine ngapi",
          "라카인 응아삐 속 바다 생선",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 P003",
      "core",
      "white fish"
    ],
    [
      "E005 P001",
      "possible",
      "pork rind"
    ],
    [
      "P008",
      "possible",
      "garlic"
    ],
    [
      "P002",
      "unknown",
      "red chili sauce"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP5_ASX_021",
  "name": "Pork kyay oh",
  "scope": "돼지고기 국물형 쩨오. 닭·생선·비빔형 제외.",
  "country": "Wikipedia 음식 문서 또는 Burmese cuisine 해당 항목에서 미얀마 연결을 확인했다.",
  "limits": "닭·생선·비빔형 양념을 돼지고기 국물형에 전용하지 않는다. 미트볼·덤플링의 세부 배합은 미확인이다.",
  "groups": [
    [
      "mmKyay",
      "도입과 like the soup 공유 고명",
      [
        "rice noodles",
        "pork broth",
        "egg",
        "pork bones",
        "pork intestine",
        "marinated meatballs",
        [
          "rice vermicelli",
          "가느다란 쌀국수",
          "variant_only"
        ],
        [
          "flat rice noodles",
          "납작한 쌀국수",
          "variant_only"
        ],
        [
          "pork brain",
          "돼지뇌",
          "variant_only"
        ],
        [
          "bok choy",
          "청경채",
          "variant_only"
        ],
        [
          "tofu",
          "두부",
          "variant_only"
        ],
        [
          "crispy meat dumplings",
          "바삭한 고기 덤플링",
          "variant_only"
        ],
        [
          "tomato sauce",
          "토마토 소스",
          "variant_only"
        ],
        [
          "green pepper sauce",
          "풋고추 소스",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005 P001",
      "core",
      "pork broth"
    ],
    [
      "P002 P003 P008",
      "unknown",
      "marinated meatballs"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP5_ASX_022",
  "name": "Burmese pork sibyan",
  "scope": "버마 돼지고기 시뱐. 지방 있는 돼지고기와 향신 커리 기반을 기름이 분리되도록 익힌 형태.",
  "country": "Wikipedia 음식 문서 또는 Burmese cuisine 해당 항목에서 미얀마 연결을 확인했다.",
  "limits": "일반 커리의 파류·생선소스 예시는 이 돼지고기 배합의 직접 진술이 아니다. 상세 양념은 미확인이다.",
  "groups": [
    [
      "mmCuisine",
      "Curries/Pork sibyan 및 직전 정의",
      [
        "fatty cuts of pork",
        "aromatics",
        "oil"
      ]
    ],
    [
      "mmCurry",
      "정의·Terminology/hsibyan 및 Pork sibyan",
      [
        [
          "curry base",
          "커리 기반 양념(상세 배합 미상)",
          "core"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005 P001",
      "core",
      "fatty cuts of pork"
    ],
    [
      "P002 P003 P008",
      "unknown",
      "curry base"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP5_ASX_023",
  "name": "Burmese chicken sibyan",
  "scope": "버마 닭고기 시뱐. 닭고기에 짙은 향신 양념 국물이 붙는 명명형.",
  "country": "Wikipedia 음식 문서 또는 Burmese cuisine 해당 항목에서 미얀마 연결을 확인했다.",
  "limits": "일반 커리 향신료를 개별 필수로 고정하지 않는다. 양념 국물·기름의 세부 원료는 미확인이다.",
  "groups": [
    [
      "mmCuisine",
      "Curries/Chicken sibyan 및 시뱐 기법",
      [
        "chicken",
        "gravy of aromatics",
        "oil"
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
      "P001 P002 P003 P008",
      "unknown",
      "gravy of aromatics"
    ]
  ],
  "refs": [
    "mmCurry"
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP5_ASX_024",
  "name": "Ohn no khao swe",
  "scope": "미얀마 온노카오스웨의 닭·밀국수·코코넛 국물형 및 정보부·양곤 관광위원회의 조리 예시.",
  "country": "Wikipedia 음식 문서 또는 Burmese cuisine 해당 항목에서 미얀마 연결을 확인했다.",
  "limits": "개별 Wikipedia의 출처 품질 문제는 유지한다. 독립 기관 배합을 보강하되 기존 해산물·파류 보류는 바꾸지 않는다. 코코넛/생우유 대안·조미분말은 모든 변형의 필수로 고정하지 않는다.",
  "groups": [
    [
      "mmCuisine",
      "Noodles/Ohn-no khauk swè",
      [
        "curried chicken",
        "wheat noodles",
        "coconut milk broth"
      ]
    ],
    [
      "mmOhnGov",
      "Ingredients·Method·Serving",
      [
        [
          "fish cake (MDN recipe)",
          "어묵(정보부 조리형)",
          "variant_only"
        ],
        [
          "duck eggs",
          "오리알",
          "variant_only"
        ],
        [
          "chickpea flour",
          "병아리콩가루",
          "variant_only"
        ],
        [
          "chilli powder",
          "고춧가루",
          "variant_only"
        ],
        [
          "oil",
          "기름",
          "variant_only"
        ],
        [
          "fresh milk",
          "생우유(코코넛 대체)",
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
          "seasoning powder",
          "조미분말(배합 미상)",
          "variant_only"
        ],
        [
          "onions (MDN recipe)",
          "양파(국물·고명)",
          "variant_only"
        ],
        [
          "turmeric powder",
          "강황가루",
          "variant_only"
        ],
        [
          "crispy fritters",
          "바삭한 튀김 고명",
          "variant_only"
        ],
        [
          "lime",
          "라임",
          "variant_only"
        ],
        [
          "soy sauce",
          "간장",
          "variant_only"
        ],
        [
          "garlic (MDN recipe)",
          "마늘",
          "variant_only"
        ],
        [
          "fried beans",
          "튀긴 콩",
          "variant_only"
        ],
        [
          "water",
          "물",
          "variant_only"
        ],
        [
          "ginger",
          "생강",
          "variant_only"
        ]
      ]
    ],
    [
      "mmOhnYangon",
      "Ohn No Kauk Swe의 닭 밑간·국물·고명",
      [
        [
          "fish sauce (Yangon recipe)",
          "생선소스(양곤 관광위원회 조리형)",
          "variant_only"
        ],
        [
          "onions (Yangon recipe)",
          "양파(양곤 관광위원회 조리형)",
          "variant_only"
        ],
        [
          "hard-boiled eggs",
          "삶은 달걀(고명)",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005",
      "core",
      "curried chicken"
    ],
    [
      "P003",
      "retained_quality_hold",
      "fish cake (MDN recipe)"
    ],
    [
      "P008",
      "retained_quality_hold",
      "onions (MDN recipe)"
    ],
    [
      "P001 P002",
      "unknown",
      "seasoning powder"
    ]
  ],
  "refs": [
    "mmOhnWarning",
    "mmYangonAuthority",
    "mmFishSauce"
  ],
  "presence": {
    "coconut milk broth": "variant_only"
  },
  "retainedQualityHolds": {
    "P003": {
      "expected": {
        "id": "ADJ42_WP5_ASX_024_P003",
        "kind": "unknown",
        "ingredientIds": [
          "R42_WP5_ASX_024_I001",
          "R42_WP5_ASX_024_I002"
        ]
      },
      "sourceKeys": [
        "mmOhnWarning",
        "mmOhnGov",
        "mmOhnYangon"
      ],
      "reason": "백과의 경고는 남아 있다. 정보부 조리표의 어묵·양파 및 양곤 관광위원회의 생선소스·양파를 별도 가능 배합으로 확인했지만 기존 출처 품질 UNKNOWN 보류와 증거 ID는 그대로 보존한다."
    },
    "P008": {
      "expected": {
        "id": "ADJ42_WP5_ASX_024_P008",
        "kind": "unknown",
        "ingredientIds": [
          "R42_WP5_ASX_024_I003"
        ]
      },
      "sourceKeys": [
        "mmOhnWarning",
        "mmOhnGov",
        "mmOhnYangon"
      ],
      "reason": "백과의 경고는 남아 있다. 정보부 조리표의 어묵·양파 및 양곤 관광위원회의 생선소스·양파를 별도 가능 배합으로 확인했지만 기존 출처 품질 UNKNOWN 보류와 증거 ID는 그대로 보존한다."
    }
  },
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP5_ASX_025",
  "name": "Mohinga",
  "scope": "미얀마 모힝가의 생선 쌀국수 및 명명된 지역 육수·고명 변형.",
  "country": "Wikipedia 음식 문서 또는 Burmese cuisine 해당 항목에서 미얀마 연결을 확인했다.",
  "limits": "메기 외 생선과 Anya 닭 육수를 구별한다. 메기만 보편적 필수로 고정하지 않고 생선을 상위 재료로 유지한다. 지역 재료를 한 그릇에 동시에 합치지 않는다.",
  "groups": [
    [
      "mmMohinga",
      "도입·Description and ingredients",
      [
        "rice vermicelli",
        "catfish",
        "fish sauce",
        "fish paste",
        "ginger",
        "banana stem",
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
          "onions",
          "양파",
          "variant_only"
        ],
        [
          "gram flour",
          "병아리콩가루",
          "variant_only"
        ],
        [
          "crushed toasted rice",
          "볶아 빻은 쌀",
          "variant_only"
        ],
        [
          "turmeric",
          "강황",
          "variant_only"
        ],
        [
          "lime",
          "라임",
          "variant_only"
        ],
        [
          "fried onions",
          "튀긴 양파",
          "variant_only"
        ],
        [
          "coriander",
          "고수",
          "variant_only"
        ],
        [
          "spring onions",
          "파",
          "variant_only"
        ],
        [
          "dried chilies",
          "말린 고추",
          "variant_only"
        ],
        [
          "boiled egg",
          "삶은 달걀",
          "variant_only"
        ],
        [
          "youtiao",
          "유탸오",
          "variant_only"
        ],
        [
          "fish cake",
          "어묵",
          "variant_only"
        ],
        [
          "fritters",
          "튀김 고명",
          "variant_only"
        ],
        [
          "broth",
          "국물",
          "variant_only"
        ]
      ]
    ],
    [
      "mmMohinga",
      "도입 생선국수 정의",
      [
        [
          "fish",
          "생선",
          "core"
        ]
      ]
    ],
    [
      "mmMohinga",
      "Regional varieties 각각의 명명형",
      [
        [
          "chicken broth (Anya mohinga)",
          "닭 육수(Anya형)",
          "variant_only"
        ],
        [
          "hilsa fish",
          "힐사 생선(Hinthada형)",
          "variant_only"
        ],
        [
          "pickled shrimp",
          "절인 새우(Madauk형)",
          "variant_only"
        ],
        [
          "peanuts",
          "땅콩(양곤형)",
          "variant_only"
        ],
        [
          "black pepper",
          "후추",
          "variant_only"
        ],
        [
          "mint",
          "민트(일부 남부형)",
          "variant_only"
        ],
        [
          "raw tomatoes",
          "생토마토(일부 지역형)",
          "variant_only"
        ],
        [
          "green beans",
          "껍질콩(일부 지역형)",
          "variant_only"
        ],
        [
          "bean sprouts",
          "숙주(일부 지역형)",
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
      "E005",
      "possible",
      "chicken broth (Anya mohinga)"
    ],
    [
      "P008",
      "possible",
      "garlic"
    ],
    [
      "P001 P002",
      "unknown",
      "broth"
    ]
  ],
  "presence": {
    "catfish": "variant_only"
  },
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP5_ASX_026",
  "name": "Nan gyi thoke",
  "scope": "난지또의 기사상 닭 커리 혼합형과 별도 돼지 커리 대안. 라카인 몬디와 구분.",
  "country": "Wikipedia 음식 문서 또는 Burmese cuisine 해당 항목에서 미얀마 연결을 확인했다.",
  "limits": "이전 액젓·마늘·양파 필수 및 돼지 커리 가능 판정의 근거 ID를 보존한다. 고명은 가변이며 곁들이는 국물 전체 배합은 미확인이다.",
  "groups": [
    [
      "mmNan",
      "Ingredients·Preparation 및 infobox의 대안",
      [
        "thick rice noodles",
        "chicken curry",
        "chili oil",
        "toasted chickpea flour",
        "hard-boiled egg",
        "fish cake",
        "fish sauce",
        "garlic",
        "onion",
        "pork curry",
        [
          "peanut oil",
          "땅콩기름",
          "variant_only"
        ],
        [
          "ginger",
          "생강",
          "variant_only"
        ],
        [
          "turmeric",
          "강황",
          "variant_only"
        ],
        [
          "dried chili",
          "말린 고추",
          "variant_only"
        ],
        [
          "turmeric oil",
          "강황기름",
          "variant_only"
        ],
        [
          "bean sprouts",
          "숙주",
          "variant_only"
        ],
        [
          "fried shallots",
          "튀긴 샬롯",
          "variant_only"
        ],
        [
          "coriander",
          "고수",
          "variant_only"
        ],
        [
          "citron juice",
          "시트론즙",
          "variant_only"
        ],
        [
          "lime",
          "라임",
          "variant_only"
        ],
        [
          "lemon",
          "레몬",
          "variant_only"
        ],
        [
          "crispy noodles",
          "바삭한 면 고명",
          "variant_only"
        ],
        [
          "broth",
          "곁들이는 국물",
          "variant_only"
        ],
        [
          "pickled vegetables",
          "절인 채소",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005",
      "core",
      "chicken curry"
    ],
    [
      "P001",
      "possible",
      "pork curry"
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
      "broth"
    ]
  ],
  "refs": [
    "mmFishSauce"
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_139",
  "name": "Goat hnat",
  "scope": "버마 염소 낫. 염소고기를 마살라·계피·월계수·정향과 천천히 익힌 커리.",
  "country": "Wikipedia 음식 문서 또는 Burmese cuisine 해당 항목에서 미얀마 연결을 확인했다.",
  "limits": "명명한 향신료 외 기반 양념·마살라 전체 배합은 미확인이다. 다른 육류 낫을 합치지 않는다.",
  "groups": [
    [
      "mmCuisine",
      "Curries/Goat hnat",
      [
        "goat meat",
        [
          "masala",
          "마살라",
          "variant_only"
        ],
        [
          "cinnamon sticks",
          "계피",
          "variant_only"
        ],
        [
          "bay leaf",
          "월계수잎",
          "variant_only"
        ],
        [
          "cloves",
          "정향",
          "variant_only"
        ]
      ]
    ],
    [
      "mmCurry",
      "정의·Terminology 및 Goat hnat",
      [
        [
          "curry base",
          "커리 기반 양념(상세 배합 미상)",
          "core"
        ]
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
      "curry base"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_140",
  "name": "Nga thalaut paung",
  "scope": "버마 응아딸라우빠웅: 힐사 생선과 토마토를 오래 익히는 커리.",
  "country": "Wikipedia 음식 문서 또는 Burmese cuisine 해당 항목에서 미얀마 연결을 확인했다.",
  "limits": "생선·토마토 외 양념의 상세 배합은 미확인이다. 비슷한 이름의 다른 나라 조리법을 대입하지 않는다.",
  "groups": [
    [
      "mmCuisine",
      "Curries/Nga thalaut paung",
      [
        "hilsa fish",
        "tomato"
      ]
    ],
    [
      "mmCurry",
      "Steamed hilsa curry 및 커리 정의",
      [
        [
          "curry base",
          "커리 기반 양념(상세 배합 미상)",
          "core"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 P003",
      "core",
      "hilsa fish"
    ],
    [
      "E005 P001 P002 P008",
      "unknown",
      "curry base"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_141",
  "name": "Burmese egg curry",
  "scope": "버마 신맛 달걀 커리: 오리알 또는 닭알을 타마린드와 토마토에 익힌 형태.",
  "country": "Wikipedia 음식 문서 또는 Burmese cuisine 해당 항목에서 미얀마 연결을 확인했다.",
  "limits": "기존 egg는 종 미상으로 유지하고 닭알·오리알 대안을 별도로 기록했다. 달걀 허용 조건도 양념 배합을 몰라 적합으로 판정하지 않는다.",
  "groups": [
    [
      "mmCuisine",
      "Curries/Egg curry",
      [
        "egg",
        "tamarind",
        "tomato",
        [
          "duck eggs",
          "오리알",
          "variant_only"
        ],
        [
          "chicken eggs",
          "닭알",
          "variant_only"
        ]
      ]
    ],
    [
      "mmCurry",
      "Other/Egg curry 및 커리 정의",
      [
        [
          "curry base",
          "커리 기반 양념(상세 배합 미상)",
          "core"
        ]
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
      "E002 E004 E005 P001 P002 P003 P008",
      "unknown",
      "curry base"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
})
];

