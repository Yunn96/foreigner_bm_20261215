import {makeFood,ingredientGroup as group} from './record.mjs';
export const sources={
  "my2Rendang": [
    "https://en.wikipedia.org/wiki/Rendang",
    "en",
    "Country174–181; base288–295; regional307–324,355–415,441",
    "육류·해물·달걀·두부형과 코코넛 없는 조리형을 구별했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my2Soto": [
    "https://en.wikipedia.org/wiki/Soto_(food)",
    "en",
    "Definition140–143; regional172–229; accompaniments237–263",
    "고기·두부·새우형 및 국물 없는 소토가링을 구별했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my2Laksa": [
    "https://en.wikipedia.org/wiki/Laksa",
    "en",
    "Identity159–172; composition193–212",
    "세 나라 연결과 면·국물·고명 대안을 확인했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my2Ayam": [
    "https://en.wikipedia.org/wiki/Ayam_goreng",
    "en",
    "Definition127; recipe134–137; named145–155",
    "닭, 지역별 파류 양념·기름·새우페이스트 곁들임을 확인했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my2Gudeg": [
    "https://en.wikipedia.org/wiki/Gudeg",
    "en",
    "Definition138; serving144; countries151",
    "잭프루트 조림과 닭·달걀·소껍질 곁들임을 구분했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my2Pecel": [
    "https://en.wikipedia.org/wiki/Pecel",
    "en",
    "Malaysia137; ingredients149–160",
    "채소·땅콩소스·지역별 전분과 곁들임을 확인했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my2PecelId": [
    "https://id.wikipedia.org/wiki/Pecel",
    "id",
    "Country147,176; description181–184; gallery208,217",
    "양념·파류 변형과 달걀·닭 곁들임을 확인했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "my2Kuning": [
    "https://en.wikipedia.org/wiki/Nasi_kuning",
    "en",
    "Base136; rice159–160; ingredients166–169; regional180–195",
    "밥·향신료와 인도네시아/말레이시아의 고기·생선 곁들임을 분리했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ]
};
export const foods=[
makeFood({
  "id": "WP_D034",
  "name": "Rendang",
  "scope": "렌당의 명명된 고기·해물·달걀·채소 조리형",
  "country": "인도네시아·말레이시아 공유 음식이며 특정 국가만의 단일 쇠고기형으로 제한하지 않는다.",
  "limits": "두부·템페·채소형과 코코넛밀크 없는 다깅마삭히탐이 있다. 열거한 양념·동물종은 해당 변형의 가능 성분이며 모든 배합·미기록 지역형은 미확정이다.",
  "groups": [
    [
      "my2Rendang",
      "Base288–295; regional307–324,355–415,441",
      [
        "meat",
        "coconut milk",
        "spices",
        [
          "beef",
          "소고기",
          "variant_only"
        ],
        [
          "chicken",
          "닭",
          "variant_only"
        ],
        [
          "pork",
          "돼지고기",
          "variant_only"
        ],
        [
          "duck",
          "오리",
          "variant_only"
        ],
        [
          "mutton",
          "양고기",
          "variant_only"
        ],
        [
          "water buffalo",
          "물소고기",
          "variant_only"
        ],
        [
          "goat",
          "염소고기",
          "variant_only"
        ],
        [
          "beef liver",
          "소간",
          "variant_only"
        ],
        [
          "egg",
          "달걀",
          "variant_only"
        ],
        [
          "tapioca flour",
          "타피오카가루",
          "variant_only"
        ],
        [
          "shrimp",
          "새우",
          "variant_only"
        ],
        [
          "shellfish",
          "조개류",
          "variant_only"
        ],
        [
          "salted fish",
          "염장생선",
          "variant_only"
        ],
        [
          "squid",
          "오징어",
          "variant_only"
        ],
        [
          "eel",
          "장어",
          "variant_only"
        ],
        [
          "anchovy",
          "멸치류",
          "variant_only"
        ],
        [
          "jackfruit",
          "잭프루트",
          "variant_only"
        ],
        [
          "cassava",
          "카사바",
          "variant_only"
        ],
        [
          "tofu",
          "두부",
          "variant_only"
        ],
        [
          "tempeh",
          "템페",
          "variant_only"
        ],
        [
          "ginger",
          "생강",
          "variant_only"
        ],
        [
          "galangal",
          "갈랑갈",
          "variant_only"
        ],
        [
          "turmeric leaves",
          "강황잎",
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
          "chili",
          "고추",
          "variant_only"
        ],
        [
          "tamarind",
          "타마린드",
          "variant_only"
        ],
        [
          "cloves",
          "정향",
          "variant_only"
        ],
        [
          "star anise",
          "팔각",
          "variant_only"
        ],
        [
          "cumin",
          "쿠민",
          "variant_only"
        ],
        [
          "cinnamon",
          "계피",
          "variant_only"
        ],
        [
          "toasted coconut",
          "볶은코코넛",
          "variant_only"
        ],
        [
          "coconut flesh",
          "코코넛과육",
          "variant_only"
        ],
        [
          "thick soy sauce",
          "진한간장",
          "variant_only"
        ],
        [
          "onion",
          "양파",
          "variant_only"
        ],
        [
          "rice",
          "쌀밥",
          "variant_only"
        ],
        [
          "ketupat",
          "크투팟",
          "variant_only"
        ],
        [
          "cassava leaves",
          "카사바잎",
          "variant_only"
        ],
        [
          "cabbage",
          "양배추",
          "variant_only"
        ],
        [
          "sambal",
          "삼발(배합 미상)",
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
      "P001",
      "possible",
      "pork"
    ],
    [
      "P003",
      "possible",
      "shrimp"
    ],
    [
      "P008",
      "possible",
      "garlic"
    ]
  ],
  "presence": {
    "meat": "variant_only",
    "coconut milk": "typical"
  },
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP_D035",
  "name": "Soto",
  "scope": "소토 고기·해물·두부 수프와 소토가링 비국물형",
  "country": "인도네시아 원형과 말레이시아·싱가포르 연결을 확인했다.",
  "limits": "소토타후·봉코의 두부형이 있어 육류를 전체 필수로 두지 않는다. 쌀면과 당면을 구별하고 포괄 offal의 종·크래커 배합·모든 지역형은 미확정이다.",
  "groups": [
    [
      "my2Soto",
      "Definition140; regional172–229; accompaniments237–263",
      [
        "broth",
        "meat",
        "vegetables",
        [
          "chicken",
          "닭",
          "variant_only"
        ],
        [
          "beef",
          "소고기",
          "variant_only"
        ],
        [
          "pork",
          "돼지고기",
          "variant_only"
        ],
        [
          "mutton",
          "양고기",
          "variant_only"
        ],
        [
          "water buffalo",
          "물소고기",
          "variant_only"
        ],
        [
          "offal",
          "내장(종 미상)",
          "variant_only"
        ],
        [
          "goat",
          "염소고기",
          "variant_only"
        ],
        [
          "duck",
          "오리",
          "variant_only"
        ],
        [
          "shrimp",
          "새우",
          "variant_only"
        ],
        [
          "cockles",
          "꼬막류",
          "variant_only"
        ],
        [
          "egg",
          "달걀",
          "variant_only"
        ],
        [
          "quail eggs",
          "메추리알",
          "variant_only"
        ],
        [
          "milk",
          "우유",
          "variant_only"
        ],
        [
          "coconut milk",
          "코코넛밀크",
          "variant_only"
        ],
        [
          "tofu",
          "두부",
          "variant_only"
        ],
        [
          "tempeh",
          "템페",
          "variant_only"
        ],
        [
          "rice",
          "쌀밥",
          "variant_only"
        ],
        [
          "rice cakes",
          "쌀떡",
          "variant_only"
        ],
        [
          "rice vermicelli",
          "쌀가는면",
          "variant_only"
        ],
        [
          "cellophane noodles",
          "당면",
          "variant_only"
        ],
        [
          "bean sprouts",
          "콩나물류",
          "variant_only"
        ],
        [
          "scallions",
          "파",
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
          "turmeric",
          "강황",
          "variant_only"
        ],
        [
          "galangal",
          "갈랑갈",
          "variant_only"
        ],
        [
          "ginger",
          "생강",
          "variant_only"
        ],
        [
          "coriander",
          "고수씨",
          "variant_only"
        ],
        [
          "salt",
          "소금",
          "variant_only"
        ],
        [
          "candlenut",
          "캔들넛",
          "variant_only"
        ],
        [
          "pepper",
          "후추",
          "variant_only"
        ],
        [
          "sweet soy sauce",
          "단간장",
          "variant_only"
        ],
        [
          "sambal",
          "삼발",
          "variant_only"
        ],
        [
          "lime",
          "라임",
          "variant_only"
        ],
        [
          "vinegar",
          "식초",
          "variant_only"
        ],
        [
          "prawn crackers",
          "새우크래커",
          "variant_only"
        ],
        [
          "potato",
          "감자",
          "variant_only"
        ],
        [
          "cabbage",
          "양배추",
          "variant_only"
        ],
        [
          "celery",
          "셀러리",
          "variant_only"
        ],
        [
          "chayote",
          "차요테",
          "variant_only"
        ],
        [
          "peanuts",
          "땅콩",
          "variant_only"
        ],
        [
          "radish",
          "무",
          "variant_only"
        ],
        [
          "soybeans",
          "대두",
          "variant_only"
        ],
        [
          "tomato",
          "토마토",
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
      "possible",
      "garlic"
    ]
  ],
  "presence": {
    "meat": "variant_only",
    "broth": "typical"
  },
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP_D039",
  "name": "Laksa",
  "scope": "락사의 코코넛·산미 국물과 닭·생선·새우 고명형",
  "country": "말레이시아·인도네시아·싱가포르 음식 연결을 확인했다.",
  "limits": "기존 가능 판정의 정확한 근거 ID를 유지한다. 달걀·고기·해물 고명과 두 산미 재료는 전체 필수 대안이 아니다. 두부튀김·삼발·국물 제품의 전체 배합은 미확정이다.",
  "groups": [
    [
      "my2Laksa",
      "Definition171; ingredients193–212",
      [
        "noodles",
        "thick rice noodles",
        "coconut curry soup",
        "chicken",
        "prawns",
        "fish",
        "garlic",
        "shallot",
        "tamarind",
        "asam gelugur",
        [
          "mint",
          "민트",
          "variant_only"
        ],
        [
          "vietnamese coriander",
          "베트남고수",
          "variant_only"
        ],
        [
          "torch ginger",
          "횃불생강꽃",
          "variant_only"
        ],
        [
          "spaghetti",
          "스파게티",
          "variant_only"
        ],
        [
          "rice noodle rolls",
          "쌀면롤",
          "variant_only"
        ],
        [
          "rice vermicelli",
          "쌀가는면",
          "variant_only"
        ],
        [
          "coconut milk",
          "코코넛밀크",
          "variant_only"
        ],
        [
          "egg",
          "달걀",
          "variant_only"
        ],
        [
          "fried tofu",
          "두부튀김",
          "variant_only"
        ],
        [
          "bean sprouts",
          "콩나물류",
          "variant_only"
        ],
        [
          "sambal",
          "삼발(배합 미상)",
          "variant_only"
        ],
        [
          "mackerel",
          "고등어",
          "variant_only"
        ],
        [
          "cucumber",
          "오이",
          "variant_only"
        ],
        [
          "onion",
          "양파",
          "variant_only"
        ],
        [
          "red chili",
          "붉은고추",
          "variant_only"
        ],
        [
          "pineapple",
          "파인애플",
          "variant_only"
        ],
        [
          "shrimp paste",
          "새우페이스트",
          "variant_only"
        ],
        [
          "turmeric",
          "강황",
          "variant_only"
        ],
        [
          "coriander",
          "고수씨",
          "variant_only"
        ],
        [
          "candlenut",
          "캔들넛",
          "variant_only"
        ],
        [
          "lemongrass",
          "레몬그라스",
          "variant_only"
        ],
        [
          "pepper",
          "후추",
          "variant_only"
        ],
        [
          "lemon basil",
          "레몬바질",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004",
      "possible",
      "chicken",
      "prawns",
      "fish"
    ],
    [
      "E005",
      "possible",
      "chicken"
    ],
    [
      "P003",
      "possible",
      "prawns",
      "fish"
    ],
    [
      "P008",
      "possible",
      "garlic",
      "shallot"
    ]
  ],
  "promote": [
    "tamarind",
    "asam gelugur"
  ],
  "readDate": "2026-11-18",
  "unknown": "P001 P002"
}),
makeFood({
  "id": "WP_D235",
  "name": "Ayam goreng",
  "scope": "아얌고렝 향신료 닭튀김과 새우삼발·간장소스 제공형",
  "country": "인도네시아·말레이 닭튀김의 연결을 확인했다.",
  "limits": "기름·파류 양념은 지역별 대안이다. 밀가루옷이 없는 형태도 있고 새우페이스트는 선택 소스다. 포괄 바삭한 튀김옷·삼발 제품의 전체 배합은 미확정이다.",
  "groups": [
    [
      "my2Ayam",
      "Definition127; cooking134–137; variants145–155",
      [
        "chicken",
        "turmeric",
        "garlic",
        "shallot",
        "coconut oil",
        [
          "palm oil",
          "팜유",
          "variant_only"
        ],
        [
          "bay leaves",
          "월계수류 잎(원문 표기)",
          "variant_only"
        ],
        [
          "lemongrass",
          "레몬그라스",
          "variant_only"
        ],
        [
          "tamarind juice",
          "타마린드즙",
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
          "salt",
          "소금",
          "variant_only"
        ],
        [
          "sugar",
          "설탕",
          "variant_only"
        ],
        [
          "spiced flour",
          "양념가루(배합 미상)",
          "variant_only"
        ],
        [
          "grated coconut",
          "간코코넛",
          "variant_only"
        ],
        [
          "rice",
          "쌀밥",
          "variant_only"
        ],
        [
          "shrimp paste",
          "새우페이스트",
          "variant_only"
        ],
        [
          "chili",
          "고추",
          "variant_only"
        ],
        [
          "sweet soy sauce",
          "단간장",
          "variant_only"
        ],
        [
          "cucumber",
          "오이",
          "variant_only"
        ],
        [
          "tomato",
          "토마토",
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
      "shrimp paste"
    ],
    [
      "P008",
      "possible",
      "garlic"
    ]
  ],
  "presence": {
    "chicken": "core",
    "coconut oil": "variant_only"
  },
  "readDate": "2026-11-18",
  "unknown": "P001 P002"
}),
makeFood({
  "id": "WP_D240",
  "name": "Gudeg",
  "scope": "구덱 잭프루트 조림과 닭·달걀·소껍질 곁들임",
  "country": "인도네시아 족자카르타 원형과 말레이시아 제공을 확인했다.",
  "limits": "채소 조림 자체와 함께 나오는 동물성 반찬을 분리했다. 향신료는 지역 조리형이고 곁들임 삼발·양념의 전 배합은 미확정이다.",
  "groups": [
    [
      "my2Gudeg",
      "Definition138; serving144",
      [
        "young jackfruit",
        "palm sugar",
        "coconut milk",
        "spices",
        "chicken accompaniment",
        "egg accompaniment",
        "beef skin accompaniment",
        [
          "garlic",
          "마늘",
          "variant_only"
        ],
        [
          "shallot",
          "샬롯",
          "variant_only"
        ],
        [
          "candlenut",
          "캔들넛",
          "variant_only"
        ],
        [
          "coriander seeds",
          "고수씨",
          "variant_only"
        ],
        [
          "galangal",
          "갈랑갈",
          "variant_only"
        ],
        [
          "bay leaves",
          "월계수류 잎(원문 표기)",
          "variant_only"
        ],
        [
          "teak leaves",
          "티크잎(조리용)",
          "variant_only"
        ],
        [
          "rice",
          "쌀밥",
          "variant_only"
        ],
        [
          "tofu",
          "두부",
          "variant_only"
        ],
        [
          "tempeh",
          "템페",
          "variant_only"
        ],
        [
          "chili",
          "고추",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005",
      "possible",
      "chicken accompaniment"
    ],
    [
      "P002",
      "possible",
      "beef skin accompaniment"
    ],
    [
      "P008",
      "possible",
      "garlic"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": "P001 P003"
}),
makeFood({
  "id": "WP_D697",
  "name": "Pecel",
  "scope": "페첼 채소·땅콩소스와 명명된 지역 반찬형",
  "country": "인도네시아 자바·말레이시아 페찰 연결을 확인했다.",
  "limits": "동명이지만 땅콩소스가 없는 페첼렐레를 이 샐러드에 섞지 않는다. 사진 설명의 달걀·닭 반찬은 해당 제공형이다. 크래커·튀김·소스의 전체 배합과 종은 미확정이다.",
  "groups": [
    [
      "my2Pecel",
      "Ingredients149–160",
      [
        "vegetables",
        "peanut sauce",
        "rice",
        "bean sprouts",
        [
          "long beans",
          "긴콩",
          "variant_only"
        ],
        [
          "cabbage",
          "양배추",
          "variant_only"
        ],
        [
          "amaranth leaves",
          "아마란스잎",
          "variant_only"
        ],
        [
          "water spinach",
          "공심채",
          "variant_only"
        ],
        [
          "cassava leaves",
          "카사바잎",
          "variant_only"
        ],
        [
          "carrot",
          "당근",
          "variant_only"
        ],
        [
          "peanuts",
          "땅콩",
          "variant_only"
        ],
        [
          "tamarind",
          "타마린드",
          "variant_only"
        ],
        [
          "coconut sugar",
          "코코넛설탕",
          "variant_only"
        ],
        [
          "rice cakes",
          "쌀떡",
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
          "crackers",
          "크래커(배합 미상)",
          "variant_only"
        ],
        [
          "river tamarind seeds",
          "은합환씨",
          "variant_only"
        ],
        [
          "cassava root",
          "카사바뿌리",
          "variant_only"
        ],
        [
          "black sesame",
          "검은참깨",
          "variant_only"
        ]
      ]
    ],
    [
      "my2PecelId",
      "Description181–184; gallery208,217",
      [
        [
          "cucumber",
          "오이",
          "variant_only"
        ],
        [
          "lemon basil",
          "레몬바질",
          "variant_only"
        ],
        [
          "papaya leaves",
          "파파야잎",
          "variant_only"
        ],
        [
          "vegetable hummingbird flowers",
          "투리꽃",
          "variant_only"
        ],
        [
          "kencur",
          "켄추르",
          "variant_only"
        ],
        [
          "brown sugar",
          "갈색설탕",
          "variant_only"
        ],
        [
          "salt",
          "소금",
          "variant_only"
        ],
        [
          "chili",
          "고추",
          "variant_only"
        ],
        [
          "torch ginger",
          "횃불생강",
          "variant_only"
        ],
        [
          "makrut lime leaves",
          "마크룻라임잎",
          "variant_only"
        ],
        [
          "scallions",
          "파",
          "variant_only"
        ],
        [
          "sweet potato",
          "고구마",
          "variant_only"
        ],
        [
          "egg",
          "달걀(반찬)",
          "variant_only"
        ],
        [
          "chicken",
          "닭(반찬)",
          "variant_only"
        ],
        [
          "noodles",
          "면(종 미상)",
          "variant_only"
        ],
        [
          "coconut milk vegetable soup",
          "코코넛채소국",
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
      "P008",
      "possible",
      "scallions"
    ],
    [
      "P001 P002 P003",
      "unknown",
      "crackers"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP_D703",
  "name": "Nasi kuning (Indonesia)",
  "scope": "나시꾸닝 코코넛 강황밥과 인도네시아·말레이시아 반찬형",
  "country": "인도네시아·말레이시아 직접 연결과 사바·트렝가누 형태를 확인했다.",
  "limits": "스리랑카·필리핀의 관련 음식과 구별한다. 밥 자체와 고기·생선·달걀 반찬은 별개며 찹쌀은 말레이시아 명명형에 한정한다. 카레·삼발 전체 배합은 미확정이다.",
  "groups": [
    [
      "my2Kuning",
      "Base136; ingredients166–169; regional180–195",
      [
        "rice",
        "coconut milk",
        "turmeric",
        [
          "garlic",
          "마늘",
          "variant_only"
        ],
        [
          "pandan",
          "판다나스",
          "variant_only"
        ],
        [
          "lemongrass",
          "레몬그라스",
          "variant_only"
        ],
        [
          "citrus leaves",
          "감귤잎",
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
          "cinnamon",
          "계피",
          "variant_only"
        ],
        [
          "cardamom",
          "카다멈",
          "variant_only"
        ],
        [
          "clove",
          "정향",
          "variant_only"
        ],
        [
          "bay leaves",
          "월계수류잎",
          "variant_only"
        ],
        [
          "omelette",
          "오믈렛",
          "variant_only"
        ],
        [
          "serundeng",
          "세룬뎅",
          "variant_only"
        ],
        [
          "urap",
          "코코넛채소무침",
          "variant_only"
        ],
        [
          "anchovy",
          "멸치류",
          "variant_only"
        ],
        [
          "peanuts",
          "땅콩",
          "variant_only"
        ],
        [
          "tempeh",
          "템페",
          "variant_only"
        ],
        [
          "potato",
          "감자",
          "variant_only"
        ],
        [
          "fried chicken",
          "닭튀김",
          "variant_only"
        ],
        [
          "shrimp",
          "새우",
          "variant_only"
        ],
        [
          "cow lung",
          "소허파",
          "variant_only"
        ],
        [
          "beef",
          "소고기",
          "variant_only"
        ],
        [
          "seafood",
          "해산물",
          "variant_only"
        ],
        [
          "shrimp crackers",
          "새우크래커",
          "variant_only"
        ],
        [
          "emping",
          "엠핑크래커",
          "variant_only"
        ],
        [
          "cucumber",
          "오이",
          "variant_only"
        ],
        [
          "tomato",
          "토마토",
          "variant_only"
        ],
        [
          "skipjack tuna",
          "가다랑어",
          "variant_only"
        ],
        [
          "snakehead fish",
          "가물치류",
          "variant_only"
        ],
        [
          "chicken broth",
          "닭육수",
          "variant_only"
        ],
        [
          "chayote",
          "차요테",
          "variant_only"
        ],
        [
          "mackerel tuna",
          "점다랑어",
          "variant_only"
        ],
        [
          "curry accompaniment",
          "카레 곁들임(배합 미상)",
          "variant_only"
        ],
        [
          "glutinous rice",
          "찹쌀",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005",
      "possible",
      "fried chicken"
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
      "possible",
      "garlic"
    ],
    [
      "P001",
      "unknown",
      "curry accompaniment"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
})
];

