import {makeFood,ingredientGroup as group} from './record.mjs';
export const sources={
  "my1Klepon": [
    "https://en.wikipedia.org/wiki/Klepon",
    "en",
    "Traditional248–249; modern255–257",
    "기본 찹쌀떡과 치즈·달걀·볼로네제 현대형을 구분했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my1Bolognese": [
    "https://en.wikipedia.org/wiki/Bolognese_sauce",
    "en",
    "Ingredients159–165",
    "선택 볼로네제 소의 정의 연결. 해외 소스가 이탈리아 배합과 다름을 명시한다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my1Roti": [
    "https://en.wikipedia.org/wiki/Roti_jala",
    "en",
    "Country126–130; preparation153–158",
    "밀가루·달걀 반죽, 우유/코코넛 대안, 선택 닭카레 곁들임을 확인했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my1Seri": [
    "https://en.wikipedia.org/wiki/Seri_muka",
    "en",
    "Description124–126",
    "말레이·반자르의 두 층 디저트, 판다나스·찹쌀·코코넛밀크를 확인했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my1Sari": [
    "https://id.wikipedia.org/wiki/Sari_muka",
    "id",
    "Description128–130; preparation135–136",
    "반자르형 쌀/찹쌀 대안과 달걀·갈색설탕·바닐라 층을 확인했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my1Lapis": [
    "https://id.wikipedia.org/wiki/Kue_lapis",
    "id",
    "Ingredients141–144; Hula-hula164",
    "찐 쌀·타피오카 층과 명명된 훌라훌라 밀·달걀·연유 변형을 구별했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my1LapisEn": [
    "https://en.wikipedia.org/wiki/Kue_lapis",
    "en",
    "Penang162; ingredients170–172; source warning category231",
    "말레이시아 연결·사고 전분형을 참고. AI 생성 의심 문단 표식이 있어 역사·현대 유행 설명은 채택하지 않았다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my1Serabi": [
    "https://en.wikipedia.org/wiki/Serabi",
    "en",
    "Country128; base133–134; variants152–160",
    "코코넛 반죽과 육류·치즈·소스 토핑, 지역형을 구분했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my1Lemang": [
    "https://en.wikipedia.org/wiki/Lemang",
    "en",
    "Country138; base143; cooking163; serving169–172",
    "대나무와 잎은 조리용 포장. 쌀과 곁들임을 구분했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ]
};
export const foods=[
makeFood({
  "id": "WP_D036",
  "name": "Klepon",
  "scope": "클레폰 기본형과 명명된 현대 소·토핑 변형",
  "country": "인도네시아·말레이시아 공유 전통과 현대형을 확인했다.",
  "limits": "볼로네제 정의는 선택 소의 가능 성분이다. 해외 소스의 실제 배합을 이탈리아 배합으로 단정하지 않는다. 이전 묶음 근거를 보존하고 4성분을 분리했으며 치즈·달걀형도 기본형 필수가 아니다.",
  "groups": [
    [
      "my1Klepon",
      "Traditional248–249; modern255–257",
      [
        "glutinous rice flour",
        "palm sugar",
        "grated coconut",
        "pandan extract",
        "suji leaf extract",
        "cheese / cheddar",
        "salted egg yolk",
        [
          "tapioca flour",
          "타피오카가루",
          "variant_only"
        ],
        [
          "sweet potato",
          "고구마",
          "variant_only"
        ],
        [
          "yam",
          "얌",
          "variant_only"
        ],
        [
          "chocolate",
          "초콜릿",
          "variant_only"
        ],
        [
          "red bean paste",
          "팥소",
          "variant_only"
        ],
        [
          "mung bean",
          "녹두",
          "variant_only"
        ],
        [
          "oreo",
          "오레오(제품 미상)",
          "variant_only"
        ],
        [
          "bolognese filling",
          "볼로네제 소(배합 미상)",
          "variant_only"
        ],
        [
          "food colouring",
          "식용색소",
          "variant_only"
        ],
        [
          "potato",
          "감자",
          "variant_only"
        ]
      ]
    ],
    [
      "my1Bolognese",
      "Definition159–165",
      [
        "beef; pork; milk; onion",
        [
          "beef",
          "소고기(선택 소의 정의)",
          "variant_only"
        ],
        [
          "pork",
          "돼지고기(선택 소의 정의)",
          "variant_only"
        ],
        [
          "milk",
          "우유(선택 소의 정의)",
          "variant_only"
        ],
        [
          "onion",
          "양파(선택 소의 정의)",
          "variant_only"
        ],
        [
          "celery",
          "셀러리(선택 소의 정의)",
          "variant_only"
        ],
        [
          "carrot",
          "당근(선택 소의 정의)",
          "variant_only"
        ],
        [
          "wine",
          "와인(선택 소의 정의)",
          "variant_only"
        ],
        [
          "tomato paste",
          "토마토페이스트(선택 소의 정의)",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001",
      "possible",
      "cheese / cheddar",
      "salted egg yolk",
      "beef; pork; milk; onion"
    ],
    [
      "E002 E005 P001 P002 P008",
      "possible",
      "beef; pork; milk; onion"
    ],
    [
      "E003",
      "possible",
      "salted egg yolk",
      "beef; pork; milk; onion"
    ],
    [
      "E004",
      "possible",
      "cheese / cheddar",
      "beef; pork; milk; onion"
    ]
  ],
  "promote": [
    "pandan extract",
    "suji leaf extract"
  ],
  "presence": {
    "glutinous rice flour": "typical",
    "palm sugar": "typical",
    "grated coconut": "typical"
  },
  "showExisting": [
    [
      "R42_WP_D036_I001",
      "cheese / cheddar",
      "치즈·체더",
      "my1Klepon"
    ],
    [
      "R42_WP_D036_I002",
      "salted egg yolk",
      "소금절임 달걀노른자",
      "my1Klepon"
    ],
    [
      "R42_WP_D036_I003",
      "beef; pork; milk; onion",
      "볼로네제 정의의 소·돼지·우유·양파(이전 묶음)",
      "my1Bolognese"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": "P003"
}),
makeFood({
  "id": "WP_D713",
  "name": "Roti jala",
  "scope": "로티잘라 달걀 반죽과 우유/코코넛 대안·카레 곁들임",
  "country": "말레이시아·인도네시아 공유 음식임을 확인했다.",
  "limits": "연유 통은 반죽 도구 설명이므로 연유 함유 근거가 아니다. 닭카레는 곁들임이고 전체 카레 양념은 미확정이다.",
  "groups": [
    [
      "my1Roti",
      "Preparation153–158",
      [
        "wheat flour",
        "egg",
        "water",
        "turmeric",
        [
          "milk",
          "우유",
          "variant_only"
        ],
        [
          "coconut milk",
          "코코넛밀크",
          "variant_only"
        ]
      ]
    ],
    [
      "my1Roti",
      "Serving130",
      [
        [
          "chicken curry",
          "닭카레(양념 미상)",
          "variant_only"
        ],
        [
          "chicken",
          "닭고기(곁들임)",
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
      "E002 E005",
      "possible",
      "chicken"
    ],
    [
      "E004",
      "possible",
      "milk",
      "chicken"
    ],
    [
      "P001 P002 P003 P008",
      "unknown",
      "chicken curry"
    ]
  ],
  "presence": {
    "egg": "core"
  },
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP_D715",
  "name": "Seri muka",
  "scope": "세리무카 찹쌀 판다나스형과 반자르 사리무카 쌀·달걀형",
  "country": "말레이시아·인도네시아의 명명된 두 층 과자다.",
  "limits": "갈색설탕의 반자르형과 초록 판다나스형을 구별한다. 커스터드라는 단어만으로 모든 형태의 우유·달걀 함유를 확정하지 않는다.",
  "groups": [
    [
      "my1Seri",
      "Definition124–125",
      [
        "glutinous rice",
        "pandan custard",
        "coconut milk",
        [
          "pandan juice",
          "판다나스즙",
          "variant_only"
        ]
      ]
    ],
    [
      "my1Sari",
      "Preparation135–136",
      [
        [
          "rice",
          "쌀",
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
          "pandan leaves",
          "판다나스잎",
          "variant_only"
        ],
        [
          "brown sugar",
          "갈색설탕",
          "variant_only"
        ],
        [
          "egg",
          "달걀",
          "variant_only"
        ],
        [
          "vanilla",
          "바닐라",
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
      "E004",
      "unknown",
      "pandan custard"
    ]
  ],
  "presence": {
    "glutinous rice": "variant_only",
    "pandan custard": "variant_only"
  },
  "readDate": "2026-11-18",
  "unknown": "E002 E005 P001 P002 P003 P008"
}),
makeFood({
  "id": "WP_D716",
  "name": "Kue lapis",
  "scope": "찐 쿠에라피스와 명명된 반자르 훌라훌라 변형",
  "country": "인도네시아 기본형·훌라훌라와 말레이시아 페낭의 공유 연결을 확인했다.",
  "limits": "구운 라피스레깃과 섞지 않는다. 영문에 AI 생성 의심 표식이 있어 역사·현대 유행은 채택하지 않고 재료는 인도네시아어 직접 설명을 우선했다. 훌라훌라 연유·달걀은 모든 쿠에라피스의 필수가 아니다.",
  "groups": [
    [
      "my1Lapis",
      "Ingredients141–144",
      [
        "rice flour",
        "sugar",
        "coconut milk",
        "pandan",
        "tapioca flour",
        [
          "salt",
          "소금",
          "variant_only"
        ],
        [
          "food colouring",
          "식용색소",
          "variant_only"
        ],
        [
          "rose syrup",
          "장미시럽",
          "variant_only"
        ]
      ]
    ],
    [
      "my1Lapis",
      "Hula-hula164",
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
          "sweetened condensed milk",
          "가당연유",
          "variant_only"
        ]
      ]
    ],
    [
      "my1LapisEn",
      "Ingredients170",
      [
        [
          "sago",
          "사고전분",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E004",
      "possible",
      "sweetened condensed milk"
    ],
    [
      "E003",
      "possible",
      "egg"
    ]
  ],
  "presence": {
    "rice flour": "typical"
  },
  "readDate": "2026-11-18",
  "unknown": "E002 E005 P001 P002 P003 P008"
}),
makeFood({
  "id": "WP_D243",
  "name": "Serabi",
  "scope": "세라비 코코넛 반죽과 전통·현대 토핑 및 소스형",
  "country": "인도네시아 자바·발리와 말레이시아 세라바이 연결을 확인했다.",
  "limits": "고기·치즈 토핑을 기본 반죽 필수로 확대하지 않는다. 소시지·마요네즈·아이스크림 제품 배합과 추가 국물·소스 전체 원료는 미확정이다.",
  "groups": [
    [
      "my1Serabi",
      "Definition133–134; variants152–160",
      [
        "rice flour",
        "shredded coconut",
        "coconut milk",
        "coconut cream",
        "coconut sugar syrup",
        "oncom",
        [
          "coconut sugar",
          "코코넛설탕",
          "variant_only"
        ],
        [
          "pandan juice",
          "판다나스즙",
          "variant_only"
        ],
        [
          "sugar",
          "설탕",
          "variant_only"
        ],
        [
          "peanuts",
          "땅콩",
          "variant_only"
        ],
        [
          "banana",
          "바나나",
          "variant_only"
        ],
        [
          "jackfruit",
          "잭프루트",
          "variant_only"
        ],
        [
          "chocolate sprinkles",
          "초콜릿스프링클",
          "variant_only"
        ],
        [
          "black glutinous rice",
          "흑찹쌀",
          "variant_only"
        ],
        [
          "cheddar cheese",
          "체더치즈",
          "variant_only"
        ],
        [
          "corned beef",
          "콘비프",
          "variant_only"
        ],
        [
          "shredded chicken",
          "잘게찢은닭",
          "variant_only"
        ],
        [
          "strawberry",
          "딸기",
          "variant_only"
        ],
        [
          "sausage",
          "소시지(축종 미상)",
          "variant_only"
        ],
        [
          "strawberry ice cream",
          "딸기아이스크림",
          "variant_only"
        ],
        [
          "chocolate syrup",
          "초콜릿시럽",
          "variant_only"
        ],
        [
          "strawberry syrup",
          "딸기시럽",
          "variant_only"
        ],
        [
          "durian syrup",
          "두리안시럽",
          "variant_only"
        ],
        [
          "mayonnaise",
          "마요네즈(제품 미상)",
          "variant_only"
        ],
        [
          "cream cheese",
          "크림치즈",
          "variant_only"
        ],
        [
          "coconut milk soup",
          "코코넛밀크국",
          "variant_only"
        ],
        [
          "bubur sumsum",
          "부부르숨숨(별도 푸딩)",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005",
      "possible",
      "shredded chicken"
    ],
    [
      "P002",
      "possible",
      "corned beef"
    ],
    [
      "P001 P003 P008",
      "unknown",
      "sausage"
    ]
  ],
  "presence": {
    "shredded coconut": "typical"
  },
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP_D1144",
  "name": "Lemang",
  "scope": "르망 대나무 찹쌀밥과 렌당·세룬뎅·타파이·닭카레 제공형",
  "country": "말레이시아·인도네시아와 이반·미낭카바우 제공 관행을 구별했다.",
  "limits": "대나무·바나나잎은 조리·포장 재료다. 곁들임 고기는 밥 자체의 필수가 아니며 일반 렌당·카레의 종과 세부 양념은 이 항목에서 미확정이다.",
  "groups": [
    [
      "my1Lemang",
      "Base143; cooking163",
      [
        "glutinous rice",
        "coconut milk",
        "salt"
      ]
    ],
    [
      "my1Lemang",
      "Serving163,169–172",
      [
        [
          "rendang accompaniment",
          "렌당 곁들임(조리형 미상)",
          "variant_only"
        ],
        [
          "serundeng",
          "세룬뎅 곁들임",
          "variant_only"
        ],
        [
          "tapai",
          "타파이 곁들임",
          "variant_only"
        ],
        [
          "chicken curry",
          "닭카레 곁들임",
          "variant_only"
        ],
        [
          "chicken",
          "닭고기(곁들임)",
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
      "P001 P002 P003 P008",
      "unknown",
      "rendang accompaniment"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
})
];

