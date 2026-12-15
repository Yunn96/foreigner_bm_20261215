import {makeFood,ingredientGroup as group} from './record.mjs';
export const sources={
  "my4Cuisine": [
    "https://en.wikipedia.org/wiki/Malaysian_cuisine",
    "en",
    "Malaysian Chinese465–498; nasi kandar362,411",
    "말레이시아에서 명명된 식사 구성과 지역형을 읽었다. 문단의 출처부족 표시는 유지하며 일반 중국 요리와 동일시하지 않는다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my4Kandar": [
    "https://ms.wikipedia.org/wiki/Nasi_kandar",
    "ms",
    "119–122",
    "페낭의 밥·커리·곁들임 구성. 영어판 AI 의심 범주를 확인해 지역 파생형 확대는 하지 않았다. 말레이어판과 영문 음식 목록의 공통 설명을 채택했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my4KandarEN": [
    "https://en.wikipedia.org/wiki/Nasi_kandar",
    "en",
    "134–135,158–171; hidden categories219–221",
    "영어판 비교 판독: 목록에 AI 의심 범주가 있어 단독 지역 파생형 근거로 채택하지 않는다. 영어판의 소 비장 표현은 말레이어판 비장 표현과 구별.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my4Bkt": [
    "https://en.wikipedia.org/wiki/Bak_kut_teh",
    "en",
    "135,152–158,178–192",
    "돼지갈비 국물형과 말린 오징어를 더한 말레이시아 건식형. 닭·채식형은 별도 범위이며 돼지갈비 기록에는 복사하지 않는다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my4Bean": [
    "https://en.wikipedia.org/wiki/Bean_sprouts_chicken",
    "en",
    "118–119",
    "이포 닭고기·숙주에 간장·참기름 및 쌀국수/밥을 명명. 출처보강 경고를 함께 기록한다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my4Ckt": [
    "https://en.wikipedia.org/wiki/Char_kway_teow",
    "en",
    "163–164,178–179",
    "차퀘이테오의 마늘·간장·칠리·해산물·돼지기름, 페낭 오리알·게살 예시. 싱가포르 황색면과 합치지 않는다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my4Kecap": [
    "https://en.wikipedia.org/wiki/Ayam_kecap",
    "en",
    "123–129,138–147",
    "닭·단간장 공통 구성, 인도네시아 향신료와 말레이시아 강황 선튀김·감자형을 구별.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my4Ipoh": [
    "https://en.wikipedia.org/wiki/Ipoh_cuisine",
    "en",
    "127,134",
    "이포의 하카미 다진 돼지고기 및 클레이폿치킨라이스의 소시지·소금절임 생선을 명시.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my4Hokkien": [
    "https://en.wikipedia.org/wiki/Hokkien_mee",
    "en",
    "Penang196–200; Hokkien char mee217",
    "페낭 새우 국물형과 쿠알라룸푸르 검은 간장 볶음형을 구별하고 타 지역 표 열의 재료는 복사하지 않음.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my4Clay": [
    "https://en.wikipedia.org/wiki/Claypot_chicken_rice",
    "en",
    "124–126",
    "중국 남부와 말레이시아 등 제공 연결, 닭·소시지·채소 및 간장·건염어. 일반 클레이폿의 임의 단백질형과 닭 조리형 구별.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my4Pan": [
    "https://en.wikipedia.org/wiki/Pan_mee",
    "en",
    "147–152",
    "쿠알라룸푸르 dry chilli pan mee에 돼지고기·볶은 양파·멸치·수란. 일반 판미 국물 배합은 별도 문맥. 출처부족 경고 보존.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my4Soto": [
    "https://en.wikipedia.org/wiki/Soto_mie",
    "en",
    "Singapore and Johor157–159",
    "조호르·싱가포르 닭육수 황색면과 향신 페이스트. 인도네시아 보고르 소고기·말린새우형은 이 기록에 적용하지 않음.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my4Chop": [
    "https://en.wikipedia.org/wiki/Chicken_chop",
    "en",
    "112–125,135–137",
    "말레이시아 하이난계 닭 요리, 소스 선택과 프라이·샐러드·밥. 미국 chicken fried steak의 쇠고기와 구별.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my4Sausage": [
    "https://en.wikipedia.org/wiki/Chinese_sausage",
    "en",
    "184–187",
    "라프청의 일반 돼지고기·돼지지방·장미수·쌀술·간장 정의. 닭/간 제품 대체형도 있어 특정 음식의 필수 돼지고기로 확대하지 않음.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my4Worc": [
    "https://en.wikipedia.org/wiki/Worcestershire_sauce",
    "en",
    "170–181,200–201",
    "소스의 멸치·파류 등 일반 정의와 생선 없는 제품의 존재. 닭촙에서 소스 선택 시 가능한 내부 성분으로만 연결.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my4HakkaRecipe": [
    "https://www.tourism.gov.my/files/uploads/MOMC_eMag9.pdf",
    "en",
    "MOMC May2021 issue9 p3,p9,p19; text484–538",
    "Tourism Malaysia가 공개한 Masters of Malaysian Cuisine의 Jackie M 조리법. 세렘반 하카미를 양고기로 바꾼 창작형이며 일반 돼지고기형과 분리. p19의 양고기·양념·면 및 선택 치즈/소금절임 노른자. p19 원본을 다운로드·렌더링해 Optional과 면 배합의 구획을 눈으로 대조했다.",
    "Tourism Malaysia / Masters of Malaysian Cuisine",
    "2026-11-18"
  ],
  "my4ChopRecipe": [
    "https://www.unileverfoodsolutions.com.my/en/recipe/malaysian-style-chicken-chop-R0082600.html",
    "en",
    "Ingredients270–344; Preparation368–388",
    "명명된 닭촙 버섯그레이비·마요샐러드·우유매시포테이토 조리법만 채택. 모든 치킨촙에 대한 일반화 없음.",
    "Unilever Food Solutions Malaysia",
    "2026-11-18"
  ],
  "my4UfsIdentity": [
    "https://www.unileverfoodsolutions.com.my/en/we-are-chefs-supporting-chefs.html",
    "en",
    "71–77,88–99,104–113",
    "전문 셰프팀·조리교육·요식업 레시피 조직 및 말레이시아 발행 주체를 직접 확인했다. 정부기관이 아닌 상업적 전문 조리 서비스라는 성격을 기록.",
    "Unilever Food Solutions Malaysia",
    "2026-11-18"
  ],
  "my4Gravy": [
    "https://www.unileverfoodsolutions.com.my/en/product/knorr-professional-instant-chicken-gravy-mix-1-EN-634168.html",
    "en",
    "Ingredients115–121",
    "조리법이 직접 연결한 그레이비 제품 성분; 닭고기·지방·양파·달걀 함유 향료와 부원료. may contain trace는 실제 재료와 구별.",
    "Unilever Food Solutions Malaysia",
    "2026-11-18"
  ],
  "my4Mayo": [
    "https://www.unileverfoodsolutions.com.my/en/product/lady-s-choice-real-mayonnaise-3l-1-EN-693298.html",
    "en",
    "Ingredients112–118",
    "조리법이 연결한 제품의 콩기름·달걀·향료 속 겨자/땅콩을 분리. 우유·생선 trace를 실제 성분으로 기록하지 않는다.",
    "Unilever Food Solutions Malaysia",
    "2026-11-18"
  ],
  "my4Stock": [
    "https://www.unileverfoodsolutions.com.my/en/product/knorr-professional-chicken-stock-1-EN-693206.html",
    "en",
    "Ingredients118; allergen122",
    "치킨촙 레시피가 직접 연결한 1kg 제품이다. 500g 제품과 혼동하지 않았고 달걀 함유 향료 및 기타 원료를 분리했다.",
    "Unilever Food Solutions Malaysia",
    "2026-11-18"
  ],
  "my4Potato": [
    "https://www.unileverfoodsolutions.com.my/en/product/knorr-potato-flakes-1-EN-693216.html",
    "en",
    "Ingredients119; allergen123",
    "치킨촙 레시피에서 직접 연결한 2kg 제품. 감자·유화제·안정제·산화방지제·향료·향신추출물을 분리하며 우유 trace와 조리법에서 넣는 우유를 구별한다.",
    "Unilever Food Solutions Malaysia",
    "2026-11-18"
  ]
};
export const foods=[
makeFood({
  "id": "WP5_AS_037",
  "name": "Nasi kandar",
  "scope": "나시칸다르의 선택식 밥·커리 구성",
  "country": "말레이시아의 명명된 음식·지역 조리형 연결을 직접 읽었다. 문화 기원과 현지 제공을 구별한다.",
  "limits": "커리와 반찬은 선택식이며 전부 동시에 필수인 재료가 아니다. 영어판 AI 의심 범주와 말레이어판 출처 부족을 기록하며, 관련 나시달차·나시토마토 배합은 자동 합치지 않았다. 커리 내부 성분·파류·돼지고기는 미확인.",
  "groups": [
    [
      "my4Kandar",
      "119–122; 영어판134와 대조",
      [
        "steamed rice",
        "assorted curries",
        "gravies",
        "vegetables",
        "seafood",
        "meat",
        [
          "fried chicken",
          "닭튀김",
          "variant_only"
        ],
        [
          "beef",
          "소고기",
          "variant_only"
        ],
        [
          "spleen curry",
          "비장커리(동물종미명시)",
          "variant_only"
        ],
        [
          "fish roe",
          "생선알",
          "variant_only"
        ],
        [
          "fried prawns",
          "새우튀김",
          "variant_only"
        ],
        [
          "fried squid",
          "오징어튀김",
          "variant_only"
        ],
        [
          "eggplant",
          "가지",
          "variant_only"
        ],
        [
          "okra",
          "오크라",
          "variant_only"
        ],
        [
          "bitter gourd",
          "여주",
          "variant_only"
        ]
      ]
    ],
    [
      "my4Cuisine",
      "nasi kandar362",
      [
        [
          "mutton",
          "양고기",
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
      "seafood"
    ],
    [
      "P001 P008",
      "unknown",
      "assorted curries"
    ]
  ],
  "refs": [
    "my4KandarEN"
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP5_AS_038",
  "name": "Pork-rib bak kut teh",
  "scope": "돼지갈비 바쿠테: 국물형과 말레이시아 건식형",
  "country": "말레이시아의 명명된 음식·지역 조리형 연결을 직접 읽었다. 문화 기원과 현지 제공을 구별한다.",
  "limits": "닭·채식으로 대체된 이름 유사 음식은 돼지갈비 기록에서 제외했다. ju zhi의 백과 식물명 연결이 불명확해 원문 이름으로 남긴다. 차는 곁들임 음료이고 국물 재료가 아니다. 육수·약재·튀김의 완전 배합은 미확인.",
  "groups": [
    [
      "my4Bkt",
      "135,152–156",
      [
        "pork ribs",
        "broth",
        "star anise",
        "cinnamon",
        "cloves",
        "garlic",
        [
          "dong quai",
          "당귀",
          "variant_only"
        ],
        [
          "fennel seeds",
          "회향씨",
          "variant_only"
        ],
        [
          "offal",
          "내장(세부미명시)",
          "variant_only"
        ],
        [
          "mushrooms",
          "버섯",
          "variant_only"
        ],
        [
          "choy sum",
          "초이섬",
          "variant_only"
        ],
        [
          "dried tofu",
          "말린두부",
          "variant_only"
        ],
        [
          "tofu puffs",
          "튀긴두부",
          "variant_only"
        ],
        [
          "Solomon seal rhizome",
          "옥죽뿌리줄기",
          "variant_only"
        ],
        [
          "ju zhi",
          "ju zhi(식물종미해결)",
          "variant_only"
        ],
        [
          "light soy sauce",
          "연간장",
          "variant_only"
        ],
        [
          "dark soy sauce",
          "진간장",
          "variant_only"
        ],
        [
          "coriander",
          "고수",
          "variant_only"
        ],
        [
          "green onions",
          "파",
          "variant_only"
        ],
        [
          "fried shallots",
          "튀긴샬롯",
          "variant_only"
        ],
        [
          "fried dough",
          "튀긴반죽",
          "variant_only"
        ],
        [
          "bird eye chili",
          "작은고추",
          "variant_only"
        ]
      ]
    ],
    [
      "my4Bkt",
      "dry Malaysia187",
      [
        [
          "wolfberries",
          "구기자열매",
          "variant_only"
        ],
        [
          "dried dates",
          "말린대추",
          "variant_only"
        ],
        [
          "dried chillies",
          "말린고추",
          "variant_only"
        ],
        [
          "dried squid",
          "말린오징어",
          "variant_only"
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
      "P003",
      "possible",
      "dried squid"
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
  "id": "WP7_AS_101",
  "name": "Bean sprouts chicken",
  "scope": "이포 숙주닭과 간장·참기름 및 쌀국수/밥 곁들임",
  "country": "말레이시아의 명명된 음식·지역 조리형 연결을 직접 읽었다. 문화 기원과 현지 제공을 구별한다.",
  "limits": "닭고기 자체는 필수이나 밥과 국수는 대안 곁들임이다. 소스·육수의 구체 제품과 추가 파류는 미확인. 단독 항목의 출처보강 경고를 보존한다.",
  "groups": [
    [
      "my4Cuisine",
      "Bean sprouts chicken465",
      [
        "chicken",
        "bean sprouts",
        [
          "soy sauce",
          "간장",
          "variant_only"
        ],
        [
          "sesame oil",
          "참기름",
          "variant_only"
        ],
        [
          "hor fun",
          "넓은쌀국수",
          "variant_only"
        ],
        [
          "chicken broth",
          "닭육수",
          "variant_only"
        ],
        [
          "rice",
          "밥",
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
      "P001 P002 P003 P008",
      "unknown",
      "chicken broth"
    ]
  ],
  "refs": [
    "my4Bean"
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_102",
  "name": "Cantonese fried noodles",
  "scope": "말레이시아 광둥식 바삭한 면과 달걀·전분 흰소스",
  "country": "말레이시아의 명명된 음식·지역 조리형 연결을 직접 읽었다. 문화 기원과 현지 제공을 구별한다.",
  "limits": "면·고기·해산물 선택과 유엔용의 두 면 조합을 구별했다. 차르기만 하는 와탄호는 별도 관련 조리법이다. 흰소스의 전체 육수·파류·소고기 성분은 미확인.",
  "groups": [
    [
      "my4Cuisine",
      "Cantonese fried noodles466",
      [
        "noodles",
        "egg",
        "pork",
        "seafood",
        [
          "cornstarch",
          "옥수수전분",
          "variant_only"
        ],
        [
          "white sauce",
          "흰소스",
          "variant_only"
        ],
        [
          "choy sum",
          "초이섬",
          "variant_only"
        ],
        [
          "rice vermicelli",
          "쌀가는면(유엔용)",
          "variant_only"
        ],
        [
          "hor fun",
          "넓은쌀국수(유엔용)",
          "variant_only"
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
      "E002 E004 E005 P001",
      "possible",
      "pork"
    ],
    [
      "P003",
      "possible",
      "seafood"
    ],
    [
      "P002 P008",
      "unknown",
      "white sauce"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_103",
  "name": "Penang char kway teow",
  "scope": "페낭 차퀘이테오의 새우·달걀 쌀면 볶음",
  "country": "말레이시아의 명명된 음식·지역 조리형 연결을 직접 읽었다. 문화 기원과 현지 제공을 구별한다.",
  "limits": "돼지기름·꼬막은 선택 및 전통 조리형으로 구별했다. 달걀은 닭/오리 대안이며 함께 필수라는 뜻이 아니다. 싱가포르의 황색밀면을 복사하지 않았고 소시지 세부배합은 미확인.",
  "groups": [
    [
      "my4Cuisine",
      "Penang char kway teow469",
      [
        "rice noodles",
        "prawns",
        "egg",
        "Chinese sausage",
        [
          "bean sprouts",
          "숙주",
          "variant_only"
        ],
        [
          "duck eggs",
          "오리알",
          "variant_only"
        ],
        [
          "chicken eggs",
          "달걀",
          "variant_only"
        ],
        [
          "cockles",
          "꼬막",
          "variant_only"
        ],
        [
          "lardons",
          "돼지비계조각",
          "variant_only"
        ]
      ]
    ],
    [
      "my4Cuisine",
      "chives469",
      [
        [
          "chives",
          "부추",
          "core"
        ]
      ]
    ],
    [
      "my4Ckt",
      "163–164,178",
      [
        [
          "garlic",
          "마늘",
          "variant_only"
        ],
        [
          "light soy sauce",
          "연간장",
          "variant_only"
        ],
        [
          "dark soy sauce",
          "진간장",
          "variant_only"
        ],
        [
          "chili paste",
          "고추페이스트",
          "variant_only"
        ],
        [
          "fish cake",
          "어묵",
          "variant_only"
        ],
        [
          "shrimp paste",
          "새우페이스트",
          "variant_only"
        ],
        [
          "pork fat",
          "돼지지방",
          "variant_only"
        ],
        [
          "crab meat",
          "게살",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 P003",
      "core",
      "prawns"
    ],
    [
      "E005 P001",
      "possible",
      "pork fat"
    ],
    [
      "P008",
      "core",
      "chives"
    ],
    [
      "P002",
      "unknown",
      "Chinese sausage"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_173",
  "name": "Ayam kecap",
  "scope": "아얌케찹/아얌마삭키찹 닭 단간장 조림",
  "country": "말레이시아의 명명된 음식·지역 조리형 연결을 직접 읽었다. 문화 기원과 현지 제공을 구별한다.",
  "limits": "인도네시아 양념과 말레이시아 강황·감자형을 구별한다. 세무르 조리형의 계피·팔각을 모두에게 복사하지 않았으며 단간장 제품 성분은 미확인.",
  "groups": [
    [
      "my4Kecap",
      "123–129,138",
      [
        "chicken",
        "sweet soy sauce",
        [
          "shallots",
          "샬롯",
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
          "pepper",
          "후추",
          "variant_only"
        ],
        [
          "leek",
          "리크",
          "variant_only"
        ],
        [
          "tomato",
          "토마토",
          "variant_only"
        ],
        [
          "nutmeg",
          "육두구",
          "variant_only"
        ],
        [
          "cloves",
          "정향",
          "variant_only"
        ],
        [
          "chili pepper",
          "고추",
          "variant_only"
        ],
        [
          "palm sugar",
          "단간장정의의야자당",
          "variant_only"
        ]
      ]
    ],
    [
      "my4Kecap",
      "lime139; Malaysia147",
      [
        [
          "lime juice",
          "라임즙",
          "variant_only"
        ],
        [
          "turmeric",
          "강황",
          "variant_only"
        ],
        [
          "potatoes",
          "감자",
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
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": "P001 P002 P003"
}),
makeFood({
  "id": "WP7_AS_175",
  "name": "Hakka mee",
  "scope": "말레이시아 하카미의 다진고기 면: 이포 돼지고기형과 MOMC 세렘반 양고기 창작형",
  "country": "말레이시아의 명명된 음식·지역 조리형 연결을 직접 읽었다. 문화 기원과 현지 제공을 구별한다.",
  "limits": "기관 조리법은 양고기로 바꾼 한 조리형이다. 치즈/소금절임 노른자는 선택이며 모든 하카미에 필수가 아니다. 닭분말·굴소스·어장의 전체 제품 배합은 미확인이다.",
  "groups": [
    [
      "my4Cuisine",
      "Hakka mee480",
      [
        "noodles",
        "ground meat"
      ]
    ],
    [
      "my4Ipoh",
      "Hakka mee134",
      [
        [
          "minced pork",
          "다진돼지고기",
          "variant_only"
        ]
      ]
    ],
    [
      "my4HakkaRecipe",
      "p19: 양고기창작형 재료·방법",
      [
        [
          "lamb mince",
          "다진양고기",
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
          "cumin powder",
          "쿠민가루",
          "variant_only"
        ],
        [
          "Sichuan pepper",
          "산초류",
          "variant_only"
        ],
        [
          "sesame oil",
          "참기름",
          "variant_only"
        ],
        [
          "chicken powder",
          "닭조미가루",
          "variant_only"
        ],
        [
          "fish sauce",
          "어장",
          "variant_only"
        ],
        [
          "oyster sauce",
          "굴소스",
          "variant_only"
        ],
        [
          "thick soy sauce",
          "진한간장",
          "variant_only"
        ],
        [
          "white pepper",
          "흰후추",
          "variant_only"
        ],
        [
          "water",
          "물",
          "variant_only"
        ],
        [
          "strong flour",
          "강력분",
          "variant_only"
        ],
        [
          "lye water",
          "알칼리수",
          "variant_only"
        ],
        [
          "salt",
          "소금",
          "variant_only"
        ],
        [
          "preserved green chillies",
          "절임풋고추",
          "variant_only"
        ],
        [
          "soy sauce",
          "간장",
          "variant_only"
        ]
      ]
    ],
    [
      "my4HakkaRecipe",
      "p19: Optional",
      [
        [
          "shredded cheese",
          "간치즈",
          "optional"
        ],
        [
          "salted egg yolk powder",
          "소금절임노른자가루",
          "optional"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005",
      "core",
      "ground meat"
    ],
    [
      "P001",
      "possible",
      "minced pork"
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
      "chicken powder"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_176",
  "name": "Penang Hokkien mee",
  "scope": "페낭 호키엔미 새우국물 달걀면·쌀면",
  "country": "말레이시아의 명명된 음식·지역 조리형 연결을 직접 읽었다. 문화 기원과 현지 제공을 구별한다.",
  "limits": "돼지육수형과 문헌의 닭 대체형을 구별해 돼지고기를 전 조리형 필수로 처리하지 않았다. 싱가포르 볶음·국물 및 메단 재료를 섞지 않았다. 삼발 세부 배합은 미확인.",
  "groups": [
    [
      "my4Hokkien",
      "Penang196–200",
      [
        "egg noodles",
        "rice noodles",
        "prawns",
        "pork broth",
        [
          "prawn heads",
          "새우머리",
          "variant_only"
        ],
        [
          "prawn shells",
          "새우껍질",
          "variant_only"
        ],
        [
          "pork ribs",
          "돼지갈비",
          "variant_only"
        ],
        [
          "pork slices",
          "돼지고기편",
          "variant_only"
        ],
        [
          "hard boiled egg",
          "삶은달걀",
          "variant_only"
        ],
        [
          "kangkung",
          "공심채",
          "variant_only"
        ],
        [
          "bean sprouts",
          "숙주",
          "variant_only"
        ],
        [
          "fried shallots",
          "튀긴샬롯",
          "variant_only"
        ],
        [
          "lard",
          "라드",
          "variant_only"
        ],
        [
          "sambal",
          "삼발",
          "variant_only"
        ],
        [
          "pig skin",
          "돼지껍질",
          "variant_only"
        ],
        [
          "fish cake",
          "어묵",
          "variant_only"
        ],
        [
          "scallion",
          "파",
          "variant_only"
        ],
        [
          "dried shrimp",
          "말린새우",
          "variant_only"
        ],
        [
          "white pepper",
          "흰후추",
          "variant_only"
        ],
        [
          "garlic",
          "마늘",
          "variant_only"
        ],
        [
          "vinegar",
          "식초(건식형)",
          "variant_only"
        ],
        [
          "soy sauce",
          "간장",
          "variant_only"
        ],
        [
          "oil",
          "기름",
          "variant_only"
        ],
        [
          "chili",
          "고추",
          "variant_only"
        ],
        [
          "lime juice",
          "라임즙",
          "variant_only"
        ]
      ]
    ],
    [
      "my4Cuisine",
      "Penang484닭대체형",
      [
        [
          "chicken",
          "닭고기",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 P003",
      "core",
      "prawns"
    ],
    [
      "E005 P001",
      "possible",
      "pork broth"
    ],
    [
      "P008",
      "possible",
      "garlic"
    ],
    [
      "P002",
      "unknown",
      "sambal"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_177",
  "name": "Hokkien char mee",
  "scope": "쿠알라룸푸르·클랑밸리 호키엔차미 검은간장 볶음면",
  "country": "말레이시아의 명명된 음식·지역 조리형 연결을 직접 읽었다. 문화 기원과 현지 제공을 구별한다.",
  "limits": "국물형 페낭/싱가포르 호키엔미와 별개다. 문헌의 돼지고기·오징어 조리형을 읽되 육류 대체형과 소스 전 성분은 미확정이다.",
  "groups": [
    [
      "my4Cuisine",
      "Hokkien char mee485",
      [
        "yellow noodles",
        "dark soy sauce",
        "lardons"
      ]
    ],
    [
      "my4Hokkien",
      "Hokkien char mee217",
      [
        [
          "pork",
          "돼지고기",
          "variant_only"
        ],
        [
          "squid",
          "오징어",
          "variant_only"
        ],
        [
          "fish cake",
          "어묵",
          "variant_only"
        ],
        [
          "cabbage",
          "양배추",
          "variant_only"
        ],
        [
          "pork liver",
          "돼지간",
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
      "squid"
    ],
    [
      "P002 P008",
      "unknown",
      "dark soy sauce"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_178",
  "name": "Claypot chicken rice",
  "scope": "닭고기 클레이폿라이스와 이포의 소시지·염어 곁들임",
  "country": "말레이시아의 명명된 음식·지역 조리형 연결을 직접 읽었다. 문화 기원과 현지 제공을 구별한다.",
  "limits": "기본 닭조리형만 유지했다. 소시지 일반 정의의 돼지고기/지방 등은 가능한 제품 성분이며 모든 업소 필수가 아니다. 소금절임 생선은 이포 원문으로 직접 확인했고 싱가포르 사진만으로 추정하지 않았다.",
  "groups": [
    [
      "my4Cuisine",
      "493",
      [
        "rice",
        "chicken",
        [
          "Chinese sausage",
          "중국식소시지",
          "variant_only"
        ],
        [
          "vegetables",
          "채소",
          "variant_only"
        ],
        [
          "soy sauce",
          "간장",
          "variant_only"
        ]
      ]
    ],
    [
      "my4Ipoh",
      "Claypot chicken rice127",
      [
        [
          "salted fish",
          "소금절임생선",
          "variant_only"
        ]
      ]
    ],
    [
      "my4Sausage",
      "lap cheong187; 특정소시지의가능정의",
      [
        [
          "pork",
          "소시지의돼지고기(가능)",
          "variant_only"
        ],
        [
          "pork fat",
          "소시지의돼지지방(가능)",
          "variant_only"
        ],
        [
          "rose water",
          "소시지의장미수(가능)",
          "variant_only"
        ],
        [
          "rice wine",
          "소시지의쌀술(가능)",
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
      "pork"
    ],
    [
      "P003",
      "possible",
      "salted fish"
    ],
    [
      "P002 P008",
      "unknown",
      "Chinese sausage"
    ]
  ],
  "refs": [
    "my4Clay"
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_179",
  "name": "Chilli pan mee",
  "scope": "쿠알라룸푸르 마른 칠리판미의 돼지고기·멸치·수란",
  "country": "말레이시아의 명명된 음식·지역 조리형 연결을 직접 읽었다. 문화 기원과 현지 제공을 구별한다.",
  "limits": "일반 판미의 모든 국물·면 반죽형을 이 음식의 필수로 복사하지 않는다. 곁들임 맑은 잎채소국과 삼발의 전체 육수 배합은 미확인. 원문 출처부족 표시를 유지한다.",
  "groups": [
    [
      "my4Pan",
      "dry chilli pan mee152",
      [
        "noodles",
        "minced pork",
        "egg",
        "anchovies",
        "chilli flakes",
        [
          "sambal",
          "삼발",
          "variant_only"
        ]
      ]
    ],
    [
      "my4Pan",
      "fried onions152",
      [
        [
          "fried onions",
          "볶은양파",
          "core"
        ]
      ]
    ],
    [
      "my4Cuisine",
      "Chilli pan mee498",
      [
        [
          "leafy vegetables",
          "잎채소",
          "variant_only"
        ],
        [
          "clear soup",
          "맑은국",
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
      "core",
      "anchovies"
    ],
    [
      "P008",
      "core",
      "fried onions"
    ],
    [
      "P002",
      "unknown",
      "clear soup"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_203",
  "name": "Mee soto ayam",
  "scope": "싱가포르·조호르 미소토아얌의 닭육수 황색면",
  "country": "말레이시아의 명명된 음식·지역 조리형 연결을 직접 읽었다. 문화 기원과 현지 제공을 구별한다.",
  "limits": "자바계 유래는 음식 연결이며 인도네시아 보고르의 소고기·말린새우 육수를 복사하는 근거가 아니다. 명명된 향신페이스트 구성만 판정하고 면 제품 전 성분은 미확인.",
  "groups": [
    [
      "my4Soto",
      "Mee soto Singapore/Johor157–159",
      [
        "chicken broth",
        "yellow noodles",
        [
          "ground peppercorns",
          "간후추",
          "variant_only"
        ],
        [
          "coriander",
          "고수",
          "variant_only"
        ],
        [
          "candlenut",
          "캔들넛",
          "variant_only"
        ],
        [
          "galangal",
          "갈랑갈",
          "variant_only"
        ],
        [
          "red onion",
          "적양파",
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
          "cardamom",
          "카다멈",
          "variant_only"
        ],
        [
          "cloves",
          "정향",
          "variant_only"
        ],
        [
          "cinnamon",
          "계피",
          "variant_only"
        ]
      ]
    ],
    [
      "my4Soto",
      "spice paste157",
      [
        [
          "garlic",
          "마늘",
          "core"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005",
      "core",
      "chicken broth"
    ],
    [
      "P008",
      "core",
      "garlic"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": "P001 P002 P003"
}),
makeFood({
  "id": "WP9_AS_006",
  "name": "Chicken chop",
  "scope": "말레이시아 하이난계 치킨촙과 UFS의 버섯소스·샐러드·매시포테이토 조리형",
  "country": "Wikipedia에서 말레이시아 현지 창작과 하이난계 연결을 확인했다. 싱가포르 제공은 기존 목적지 연결이며 조리법을 동일시하지 않는다.",
  "limits": "닭고기는 기본이며 소스·곁들임은 선택이다. 전문 조리기관의 특정 상업 제품 레시피를 모든 업소 배합으로 확대하지 않는다. 우스터소스 내부 정의도 가능한 조합이며 생선 없는 제품이 있다. 제품의 may contain traces는 실제 투입으로 쓰지 않았다. 향료·첨가물의 동물종과 완전 제조배합은 미확인.",
  "groups": [
    [
      "my4Chop",
      "112–125,135–137",
      [
        "chicken",
        "black pepper sauce",
        "Hainanese-style brown sauce",
        "french fries",
        "salad",
        "rice",
        [
          "tomato ketchup",
          "토마토케첩",
          "variant_only"
        ],
        [
          "A1 sauce",
          "A1소스",
          "variant_only"
        ],
        [
          "Worcestershire sauce",
          "우스터소스",
          "variant_only"
        ],
        [
          "soy sauce",
          "간장",
          "variant_only"
        ],
        [
          "thickening agent",
          "증점재료",
          "variant_only"
        ],
        [
          "coleslaw",
          "코울슬로",
          "variant_only"
        ],
        [
          "breading",
          "튀김옷",
          "variant_only"
        ]
      ]
    ],
    [
      "my4Worc",
      "170–181,200–201: 우스터소스의가능내부정의",
      [
        [
          "anchovies",
          "우스터소스의멸치(가능)",
          "variant_only"
        ],
        [
          "garlic",
          "우스터소스의마늘(가능)",
          "variant_only"
        ],
        [
          "onions",
          "우스터소스의양파(가능)",
          "variant_only"
        ],
        [
          "malt vinegar",
          "우스터소스의맥아식초(가능)",
          "variant_only"
        ],
        [
          "spirit vinegar",
          "우스터소스의증류식초(가능)",
          "variant_only"
        ],
        [
          "tamarind",
          "우스터소스의타마린드(가능)",
          "variant_only"
        ],
        [
          "molasses",
          "우스터소스의당밀(가능)",
          "variant_only"
        ]
      ]
    ],
    [
      "my4ChopRecipe",
      "270–344: 명명된 버섯소스형과곁들임",
      [
        [
          "chicken stock powder",
          "지정닭육수분말",
          "variant_only"
        ],
        [
          "corn oil",
          "옥수수기름",
          "variant_only"
        ],
        [
          "water",
          "물",
          "variant_only"
        ],
        [
          "instant chicken gravy mix",
          "지정닭그레이비믹스",
          "variant_only"
        ],
        [
          "button mushrooms",
          "양송이버섯",
          "variant_only"
        ],
        [
          "cabbage",
          "양배추",
          "variant_only"
        ],
        [
          "carrot",
          "당근",
          "variant_only"
        ],
        [
          "icing sugar",
          "분당",
          "variant_only"
        ],
        [
          "rice vinegar",
          "쌀식초",
          "variant_only"
        ],
        [
          "mayonnaise",
          "지정마요네즈",
          "variant_only"
        ],
        [
          "salt",
          "소금",
          "variant_only"
        ],
        [
          "milk",
          "우유",
          "variant_only"
        ],
        [
          "parsley",
          "파슬리",
          "variant_only"
        ],
        [
          "potato flakes",
          "지정감자플레이크",
          "variant_only"
        ]
      ]
    ],
    [
      "my4Gravy",
      "117–121: 지정그레이비제품 내부",
      [
        [
          "modified starch",
          "그레이비의변성전분",
          "variant_only"
        ],
        [
          "sugar",
          "설탕(그레이비)",
          "variant_only"
        ],
        [
          "wheat flour",
          "그레이비의밀가루",
          "variant_only"
        ],
        [
          "maltodextrin",
          "말토덱스트린",
          "variant_only"
        ],
        [
          "MSG",
          "글루탐산나트륨",
          "variant_only"
        ],
        [
          "INS635",
          "향미증진제INS635",
          "variant_only"
        ],
        [
          "chicken fat",
          "그레이비의닭지방",
          "variant_only"
        ],
        [
          "onion",
          "그레이비의양파",
          "variant_only"
        ],
        [
          "egg-containing flavouring",
          "달걀함유향료",
          "variant_only"
        ],
        [
          "caramel colour",
          "카라멜색소",
          "variant_only"
        ],
        [
          "spices",
          "향신료",
          "variant_only"
        ],
        [
          "edible gum",
          "식용검",
          "variant_only"
        ],
        [
          "citric acid",
          "구연산",
          "variant_only"
        ],
        [
          "celery",
          "셀러리",
          "variant_only"
        ],
        [
          "sulphite",
          "아황산염",
          "variant_only"
        ]
      ]
    ],
    [
      "my4Mayo",
      "114: 지정마요제품 내부",
      [
        [
          "soybean oil",
          "콩기름",
          "variant_only"
        ],
        [
          "eggs",
          "마요네즈의달걀",
          "variant_only"
        ],
        [
          "acetic acid",
          "아세트산",
          "variant_only"
        ],
        [
          "acidity regulator",
          "산도조절제",
          "variant_only"
        ],
        [
          "preservative",
          "보존료",
          "variant_only"
        ],
        [
          "mustard",
          "향료속겨자",
          "variant_only"
        ],
        [
          "peanut",
          "향료속땅콩",
          "variant_only"
        ],
        [
          "calcium disodium EDTA",
          "EDTA칼슘이나트륨",
          "variant_only"
        ]
      ]
    ],
    [
      "my4Stock",
      "118: 닭육수제품에서 추가확인한 내부성분",
      [
        [
          "corn flour",
          "옥수수가루",
          "variant_only"
        ],
        [
          "palm fat",
          "팜지방",
          "variant_only"
        ],
        [
          "hydrolysed vegetable protein",
          "가수분해식물단백",
          "variant_only"
        ],
        [
          "silicon dioxide",
          "이산화규소(제품원문Silicone Dioxide)",
          "variant_only"
        ]
      ]
    ],
    [
      "my4Potato",
      "119: 감자제품의내부성분",
      [
        [
          "potatoes",
          "감자",
          "variant_only"
        ],
        [
          "INS471",
          "지방산모노디글리세리드",
          "variant_only"
        ],
        [
          "INS450i",
          "피로인산이나트륨",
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
      "E001 E002 E003 E004 E005",
      "core",
      "chicken"
    ],
    [
      "P003",
      "possible",
      "anchovies"
    ],
    [
      "P008",
      "possible",
      "onion"
    ],
    [
      "P001 P002",
      "unknown",
      "instant chicken gravy mix"
    ]
  ],
  "refs": [
    "my4UfsIdentity"
  ],
  "readDate": "2026-11-18",
  "unknown": ""
})
];

