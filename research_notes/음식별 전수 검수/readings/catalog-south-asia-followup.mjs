import {makeFood,ingredientGroup as group} from './record.mjs';
export const pending=[];
export const sources={
  "saBharta": [
    "https://en.wikipedia.org/wiki/Baingan_bharta",
    "en",
    "도입·Variants",
    "가지 으깬 요리의 지역별 기·요구르트·파류와 기존 21표시 재료를 대조했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "saKhichdi": [
    "https://en.wikipedia.org/wiki/Khichdi",
    "en",
    "도입·Regional variations",
    "쌀/렌틸과 기장 지역형, 하리아나 유제품 및 하이데라바드 별도 쇠고기 곁들임을 구분했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "saShorshe": [
    "https://en.wikipedia.org/wiki/Shorshe_ilish",
    "en",
    "도입·Ingredients",
    "힐사와 겨자 소스의 명시 성분만 검토했다. 자기참조 변형 문장·영양 추정치는 사용하지 않는다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "saMachher": [
    "https://en.wikipedia.org/wiki/Machher_jhol",
    "en",
    "도입·본문·Pabda 사진 설명",
    "생선 커리의 파류와 코코넛 밀크형을 확인했다. 기존 파류 필수 2재료 판정을 보존한다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "saPanta": [
    "https://en.wikipedia.org/wiki/Panta_bhat",
    "en",
    "도입·Preparation",
    "물에 불린 밥과 선택 양파·생선·우유 응고물 곁들임을 분리했다. 발효/건강효과는 판정하지 않는다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "saChilli": [
    "https://en.wikipedia.org/wiki/Chilli_chicken",
    "en",
    "도입·Recipes",
    "닭·생강마늘 페이스트·레몬, 소스형과 마른형 차이를 확인했다. 소스 세부 배합은 원문 미상이다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "saGodamba": [
    "https://en.wikipedia.org/wiki/Sri_Lankan_cuisine",
    "en",
    "Roti: Godamba 문장",
    "밀가루 기본 정보만 직접 확인했다. 뒤의 pol roti/매운 roti 재료를 godamba 반죽에 전용하지 않는다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "saRoti": [
    "https://en.wikipedia.org/wiki/Roti",
    "en",
    "Sri Lanka: Godamba 문장",
    "기본 고담바 로티와 커리 곁들임/속을 넣는 형태를 확인했다. 반죽이나 속의 구체적인 성분은 미상이다.",
    "Wikipedia contributors",
    "2026-11-18"
  ]
};
export const foods=[
makeFood({
  "id": "WP_D262",
  "name": "Baingan bharta",
  "country": "인도·방글라데시·파키스탄 음식 문맥과 지역별 명칭·조리형을 대조했다.",
  "scope": "가지 바르타의 일반형 및 명명된 남아시아 지역 변형",
  "limits": "같은 이름의 모든 지역에 양파·토마토·기를 필수로 강제하지 않는다. 타밀 요구르트형과 별도 라이타 곁들임을 구별하고 버터/식물유 선택을 유지한다. 전체 소스·향신료 배합 미확정.",
  "groups": [
    [
      "saBharta",
      "도입·Variants의 기름과 채소",
      [
        "eggplant",
        "tomato",
        "onion",
        "herbs",
        "spices",
        "ginger",
        "garlic",
        "cumin",
        "ghee",
        "vegetable oil",
        "mustard oil",
        "lime juice",
        "lemon juice",
        "cilantro",
        "green chili pepper",
        "pumpkin",
        "squash",
        "sweet potato",
        "yogurt",
        "linseed oil",
        "peanut oil",
        [
          "shallot (bharta alternative)",
          "바르타 샬롯 대안",
          "variant_only"
        ],
        [
          "spring onion (Maharashtra bharta)",
          "마하라슈트라 바르타 파",
          "variant_only"
        ],
        [
          "fresh fenugreek leaves (bharta option)",
          "바르타 선택 호로파잎",
          "variant_only"
        ],
        [
          "sesame oil (Tamil variant)",
          "타밀 변형 참기름",
          "variant_only"
        ],
        [
          "mustard seed (Gujarati variant)",
          "구자라트 변형 겨자씨",
          "variant_only"
        ],
        [
          "turmeric (Gujarati variant)",
          "구자라트 변형 강황",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E004",
      "possible",
      "ghee"
    ],
    [
      "P008",
      "possible",
      "onion"
    ]
  ],
  "presence": {
    "onion": "variant_only",
    "tomato": "variant_only"
  },
  "promote": [
    "lime juice",
    "lemon juice",
    "cilantro",
    "green chili pepper",
    "pumpkin",
    "squash",
    "sweet potato",
    "yogurt",
    "linseed oil",
    "peanut oil"
  ],
  "readDate": "2026-11-18",
  "unknown": "E002 E003 E005 P001 P002 P003"
}),
makeFood({
  "id": "WP5_AS_039",
  "name": "Khichdi",
  "country": "원문에 인도·방글라데시·파키스탄·네팔·스리랑카와 명명된 인도 지역형이 있다.",
  "scope": "쌀·렌틸 키치디 및 하리아나 기장형, 하이데라바드 식사 곁들임",
  "limits": "별도 이름 sabudana/khichra/케저리를 같은 고정 레시피로 합치지 않는다. 기장형으로 쌀은 변형 재료로 정리했다. 유제품과 다진 쇠고기는 특정 지역의 혼합/곁들임이며 전체 필수 재료가 아니다. 상세 향신료 미확정.",
  "groups": [
    [
      "saKhichdi",
      "도입·Regional variations",
      [
        "rice",
        "lentils",
        "spices",
        "vegetables",
        [
          "cauliflower (khichdi)",
          "키치디 콜리플라워",
          "variant_only"
        ],
        [
          "potato (khichdi)",
          "키치디 감자",
          "variant_only"
        ],
        [
          "green peas (khichdi)",
          "키치디 완두콩",
          "variant_only"
        ],
        [
          "pearl millet (Haryana khichdi)",
          "하리아나 키치디 진주조",
          "variant_only"
        ],
        [
          "mung dal (Haryana khichdi)",
          "하리아나 키치디 녹두",
          "variant_only"
        ],
        [
          "ghee (Haryana accompaniment)",
          "하리아나 키치디 기 곁들임",
          "variant_only"
        ],
        [
          "lassi (Haryana accompaniment)",
          "하리아나 키치디 라시 곁들임",
          "variant_only"
        ],
        [
          "yogurt (Haryana accompaniment)",
          "하리아나 키치디 요구르트 곁들임",
          "variant_only"
        ],
        [
          "sorghum (Haryana option)",
          "하리아나 키치디 수수 선택",
          "variant_only"
        ],
        [
          "ground beef (Hyderabadi accompaniment)",
          "하이데라바드 다진 쇠고기 곁들임",
          "variant_only"
        ],
        [
          "tamarind (Hyderabadi sour sauce)",
          "하이데라바드 신 소스 타마린드",
          "variant_only"
        ],
        [
          "sesame (Hyderabadi sour sauce)",
          "하이데라바드 신 소스 참깨",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005 P002",
      "possible",
      "ground beef (Hyderabadi accompaniment)"
    ],
    [
      "P008",
      "unknown",
      "spices"
    ]
  ],
  "presence": {
    "rice": "variant_only"
  },
  "refs": [
    "saBharta"
  ],
  "readDate": "2026-11-18",
  "unknown": "P001 P003"
}),
makeFood({
  "id": "WP5_ASX_031",
  "name": "Shorshe ilish",
  "country": "벵골 음식과 방글라데시·인도 벵골/트리푸라/아삼 설명을 확인했다.",
  "scope": "힐사를 겨자 소스에 조리하는 쇼르셰일리시",
  "limits": "문서의 영양표와 자기참조 변형 설명은 채택하지 않는다. 소스 전체 구성·실제 업소의 파류 부재는 확인하지 못했다.",
  "groups": [
    [
      "saShorshe",
      "Ingredients",
      [
        "hilsa",
        "mustard paste",
        "turmeric",
        "salt",
        [
          "white mustard (shorshe ilish)",
          "쇼르셰일리시 백겨자",
          "variant_only"
        ],
        [
          "mustard oil (shorshe ilish)",
          "쇼르셰일리시 겨자유",
          "variant_only"
        ],
        [
          "green chili (shorshe ilish)",
          "쇼르셰일리시 풋고추",
          "variant_only"
        ],
        [
          "black cumin (shorshe ilish)",
          "쇼르셰일리시 블랙커민",
          "variant_only"
        ],
        [
          "red chili powder (shorshe ilish)",
          "쇼르셰일리시 고춧가루",
          "variant_only"
        ],
        [
          "lime juice (shorshe ilish optional)",
          "쇼르셰일리시 선택 라임즙",
          "variant_only"
        ],
        [
          "coriander leaves (shorshe ilish optional)",
          "쇼르셰일리시 선택 고수잎",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 P003",
      "core",
      "hilsa"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": "E005 P001 P002 P008"
}),
makeFood({
  "id": "WP5_ASX_032",
  "name": "Machher jhol",
  "country": "네팔 마이틸리·보지푸리, 인도 비하르·벵골·오디샤, 방글라데시의 명명된 생선 커리다.",
  "scope": "마체르졸 생선 커리와 원문 파류 양념형",
  "limits": "이전 P008의 마늘·양파 필수 판정과 ID 순서를 보존한다. 생선 종은 예시이며 특정 종을 필수로 추가하지 않는다. 코코넛 밀크는 사진 설명의 Pabda 조리형이다.",
  "groups": [
    [
      "saMachher",
      "도입·본문 및 Pabda 사진",
      [
        "fish",
        "potato",
        "tomato",
        "garlic",
        "ginger",
        "onion",
        "spices",
        [
          "turmeric (machher jhol)",
          "마체르졸 강황",
          "variant_only"
        ],
        [
          "chili (machher jhol)",
          "마체르졸 고추",
          "variant_only"
        ],
        [
          "hilsa (machher jhol option)",
          "마체르졸 힐사 선택",
          "variant_only"
        ],
        [
          "rohu (machher jhol option)",
          "마체르졸 로후 선택",
          "variant_only"
        ],
        [
          "catla (machher jhol option)",
          "마체르졸 카틀라 선택",
          "variant_only"
        ],
        [
          "coconut milk (Pabda variant)",
          "파브다 변형 코코넛 밀크",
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
      "core",
      "garlic",
      "onion"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": "E005 P001 P002"
}),
makeFood({
  "id": "WP5_ASX_033",
  "name": "Panta bhat",
  "country": "방글라데시·벵골 및 원문에 명명된 지역의 판타밧과 곁들임을 확인했다.",
  "scope": "물에 불린 익힌 밥 판타밧과 선택 고명/반찬",
  "limits": "별도 pakhala의 발효 전 요구르트를 판타밧 필수로 옮기지 않는다. 생선·우유 응고물은 곁들임이며 기본 밥의 필수가 아니다. 발효 안정성·알코올 수치·식당 부재는 미확정.",
  "groups": [
    [
      "saPanta",
      "Preparation",
      [
        "cooked rice",
        "water",
        "salt",
        "onion",
        "chili",
        [
          "lime (panta bhat)",
          "판타밧 라임",
          "variant_only"
        ],
        [
          "mustard oil (panta bhat)",
          "판타밧 겨자유",
          "variant_only"
        ],
        [
          "fried fish accompaniment (panta bhat)",
          "판타밧 튀긴 생선 곁들임",
          "variant_only"
        ],
        [
          "dried fish accompaniment (panta bhat)",
          "판타밧 말린 생선 곁들임",
          "variant_only"
        ],
        [
          "milk curd accompaniment (panta bhat)",
          "판타밧 우유 응고물 곁들임",
          "variant_only"
        ],
        [
          "jaggery accompaniment (panta bhat)",
          "판타밧 재거리 곁들임",
          "variant_only"
        ],
        [
          "flattened rice accompaniment (panta bhat)",
          "판타밧 누른쌀 곁들임",
          "variant_only"
        ],
        [
          "pickle accompaniment (panta bhat)",
          "판타밧 절임 곁들임",
          "variant_only"
        ],
        [
          "mashed potato accompaniment (panta bhat)",
          "판타밧 으깬 감자 곁들임",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 P003",
      "possible",
      "fried fish accompaniment (panta bhat)"
    ],
    [
      "P008",
      "possible",
      "onion"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": "E005 P001 P002"
}),
makeFood({
  "id": "WP9_AS_008",
  "name": "Chilli chicken with sauce",
  "country": "Wikipedia는 콜카타/인도 중화 닭요리를 확인한다. 기존 방글라데시 목적지 이용 연결과 음식 기원을 혼동하지 않는다.",
  "scope": "소스가 있는 칠리치킨의 닭·생강·마늘·레몬 부분 구성",
  "limits": "마른형과 소스형 양 차이 및 식당별 조리 변동을 유지한다. 원문에 없는 달걀·굴소스·조리유를 추정하지 않으며 소스 세부 성분은 미확인으로 남긴다.",
  "groups": [
    [
      "saChilli",
      "정보상자·Recipes",
      [
        "chicken",
        "lemon juice",
        "ginger",
        "garlic",
        [
          "sauce or gravy (chilli chicken)",
          "칠리치킨 소스 또는 그레이비",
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
      "core",
      "garlic"
    ],
    [
      "P001 P002 P003",
      "unknown",
      "sauce or gravy (chilli chicken)"
    ]
  ],
  "promote": [
    "ginger",
    "garlic"
  ],
  "readDate": "2026-11-18",
  "unknown": ""
})
];

