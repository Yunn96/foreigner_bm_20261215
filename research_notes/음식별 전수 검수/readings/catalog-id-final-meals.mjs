import {makeFood,ingredientGroup as group} from './record.mjs';
export const sources={
  "idDTong": [
    "https://en.wikipedia.org/wiki/Tongseng",
    "en",
    "도입·Ingredients and cooking method",
    "염소·양·소의 예시를 닫힌 목록으로 바꾸지 않으며, 고기 스튜와 파류 양념·선택 코코넛 밀크를 분리했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "idDPallu": [
    "https://en.wikipedia.org/wiki/Pallubasa",
    "en",
    "본문 전체 음식 설명",
    "마카사르 소/물소 고기·내장 스튜, 코코넛 밀크·코코넛, 선택 날달걀과 라임을 읽었다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "idDSaudara": [
    "https://en.wikipedia.org/wiki/Sop_saudara",
    "en",
    "도입·Ingredients",
    "소/물소 고기·내장과 쇠고기 육수, 파류·달걀·감자 패티·별도 밀크피시 곁들임을 분리했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "idDSei": [
    "https://en.wikipedia.org/wiki/Se'i",
    "en",
    "도입·History",
    "로테/쿠팡의 훈제 고기와 돼지·소·사슴 예시, 미상 향신료 및 별도 곁들임을 확인했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "idDSemur": [
    "https://en.wikipedia.org/wiki/Semur_(Indonesian_stew)",
    "en",
    "도입·History and origins 끝부분",
    "세무르는 쇠고기형 외 두부·템페·달걀·생선형 등이 있으므로 고기를 보편적 필수로 고정하지 않는다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "idDMie": [
    "https://en.wikipedia.org/wiki/Mie_ayam",
    "en",
    "Preparation and serving·Variants",
    "닭국수의 기름 대안에 라드가 명시된다. 새우 만두 곁들임과 오징어 먹물 면 변형을 별도로 연결한다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "idDTim": [
    "https://id.wikipedia.org/wiki/Nasi_tim",
    "id",
    "도입 본문 및 변형 문단",
    "닭·버섯·달걀의 기본형과 소·돼지·생선 대안을 확인했다. 영어 문서 접속 실패/검색 요약의 추가 소스 성분은 판독 완료로 세지 않는다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "idDSoto": [
    "https://en.wikipedia.org/wiki/Soto_(food)",
    "en",
    "By regions: Lamongan; By primary ingredient: babat/ceker; Accompaniments: koya",
    "해당 이름이 명시된 행만 연결한다. 일반 소토의 모든 재료를 각 하위 조리형의 필수로 전용하지 않는다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "idDLam": [
    "https://id.wikipedia.org/wiki/Soto_Lamongan",
    "id",
    "도입·Sejarah의 구성 설명",
    "라몽안 닭고기형과 새우 코야·명시 양념을 확인했다. 기원 주장과 실제 이용빈도 검증은 하지 않았다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "idDCap": [
    "https://en.wikipedia.org/wiki/Cap_cai",
    "en",
    "도입·Ingredients",
    "채소 구성 변동과 선택 육류·해산물, 마늘·양파·굴소스·중국 조리술을 구분했다. 채소 요리명만으로 비건을 보장하지 않는다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "idDTali": [
    "https://en.wikipedia.org/wiki/Ayam_Taliwang",
    "en",
    "Preparation·Presentation",
    "탈리왕 닭구이의 새우 페이스트·마늘·고추, 미상 조리유와 선택 채소 반찬을 확인했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "idDBogor": [
    "https://en.wikipedia.org/wiki/Soto_mie",
    "en",
    "Soto mie (Bogor and Jakarta) 중 Bogor 문단·사진",
    "보고르 쇠고기 육수와 새우·파류, 소고기/소족 및 리솔을 확인했다. 싱가포르/조호르 닭고기형을 합치지 않는다.",
    "Wikipedia contributors",
    "2026-11-18"
  ]
};
export const foods=[
makeFood({
  "id": "WP7_AS_190",
  "name": "Tongseng",
  "scope": "중부 자바 통셍 고기 스튜와 염소·양·쇠고기 예시",
  "country": "음식별 원문의 인도네시아·명명된 지역 설명을 대조했다. 개별 목적지 업소의 같은 배합 사용은 미확정.",
  "limits": "육종 예시를 완결 대안 목록으로 바꾸지 않는다. Gulai의 내장 설명은 통셍에 전용하지 않는다. 코코넛 밀크·매운 고추는 선택형이다.",
  "groups": [
    [
      "idDTong",
      "도입·Ingredients",
      [
        "sweet soy sauce",
        "cabbage",
        "goat meat",
        "mutton",
        "beef",
        [
          "black pepper (tongseng)",
          "통셍 후추",
          "variant_only"
        ],
        [
          "ginger (tongseng)",
          "통셍 생강",
          "variant_only"
        ],
        [
          "coriander (tongseng)",
          "통셍 고수씨",
          "variant_only"
        ],
        [
          "galangal (tongseng)",
          "통셍 갈랑갈",
          "variant_only"
        ],
        [
          "Indonesian bay leaf (tongseng)",
          "통셍 인도네시아 월계수잎",
          "variant_only"
        ],
        [
          "lemongrass (tongseng)",
          "통셍 레몬그라스",
          "variant_only"
        ],
        [
          "palm oil (tongseng)",
          "통셍 팜유",
          "variant_only"
        ],
        [
          "tamarind (tongseng)",
          "통셍 타마린드",
          "variant_only"
        ],
        [
          "tomato (tongseng)",
          "통셍 토마토",
          "variant_only"
        ],
        [
          "coconut milk (tongseng variant)",
          "통셍 코코넛 밀크 변형",
          "variant_only"
        ],
        [
          "bird eye chili (spicy tongseng)",
          "매운 통셍 고추",
          "variant_only"
        ]
      ]
    ],
    [
      "idDTong",
      "고기 스튜와 양념 조리",
      [
        [
          "meat (tongseng base)",
          "통셍 기본 육류",
          "core"
        ],
        [
          "garlic (tongseng)",
          "통셍 마늘",
          "core"
        ],
        [
          "shallot (tongseng)",
          "통셍 샬롯",
          "core"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005",
      "core",
      "meat (tongseng base)"
    ],
    [
      "P002",
      "possible",
      "beef"
    ],
    [
      "P008",
      "core",
      "garlic (tongseng)"
    ]
  ],
  "promote": [
    "goat meat",
    "mutton",
    "beef"
  ],
  "readDate": "2026-11-18",
  "unknown": "P001 P003"
}),
makeFood({
  "id": "WP7_AS_191",
  "name": "Pallubasa",
  "scope": "마카사르 소/물소 고기 또는 내장 팔루바사",
  "country": "음식별 원문의 인도네시아·명명된 지역 설명을 대조했다. 개별 목적지 업소의 같은 배합 사용은 미확정.",
  "limits": "기존 소/물소 대안은 미완결 표시를 보존한다. 육류 스튜라는 공통 범위와 선택 날달걀은 구별하며 상세 양념은 미상이다.",
  "groups": [
    [
      "idDPallu",
      "본문",
      [
        "coconut milk",
        "grated coconut",
        "beef",
        "water buffalo meat",
        [
          "raw egg (pallubasa option)",
          "팔루바사 선택 날달걀",
          "variant_only"
        ],
        [
          "lime juice (pallubasa)",
          "팔루바사 라임즙",
          "variant_only"
        ],
        [
          "white rice (pallubasa accompaniment)",
          "팔루바사 흰밥 곁들임",
          "variant_only"
        ]
      ]
    ],
    [
      "idDPallu",
      "고기 및/또는 내장 스튜 정의",
      [
        [
          "meat or offal (pallubasa base)",
          "팔루바사 기본 육류 또는 내장",
          "core"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005",
      "core",
      "meat or offal (pallubasa base)"
    ],
    [
      "P002",
      "possible",
      "beef"
    ]
  ],
  "promote": [
    "beef",
    "water buffalo meat"
  ],
  "readDate": "2026-11-18",
  "unknown": "P001 P003 P008"
}),
makeFood({
  "id": "WP7_AS_192",
  "name": "Sop saudara",
  "scope": "마카사르 솝사우다라 소/물소 고기 수프와 문서의 쇠고기 육수",
  "country": "음식별 원문의 인도네시아·명명된 지역 설명을 대조했다. 개별 목적지 업소의 같은 배합 사용은 미확정.",
  "limits": "소고기와 물소 대안을 구분한다. 밀크피시는 별도 곁들임이며 소젖이 아니다. 감자 패티·기타 양념 전체 성분 미확정.",
  "groups": [
    [
      "idDSaudara",
      "도입·Ingredients",
      [
        "rice vermicelli",
        "cow lung",
        "beef",
        "buffalo meat",
        [
          "potato patty (sop saudara)",
          "솝사우다라 감자 패티",
          "variant_only"
        ],
        [
          "hard boiled egg (sop saudara)",
          "솝사우다라 삶은 달걀",
          "variant_only"
        ],
        [
          "candlenut (sop saudara)",
          "솝사우다라 캔들넛",
          "variant_only"
        ],
        [
          "coriander (sop saudara)",
          "솝사우다라 고수씨",
          "variant_only"
        ],
        [
          "caraway (sop saudara)",
          "솝사우다라 캐러웨이",
          "variant_only"
        ],
        [
          "ginger (sop saudara)",
          "솝사우다라 생강",
          "variant_only"
        ],
        [
          "galangal (sop saudara)",
          "솝사우다라 갈랑갈",
          "variant_only"
        ],
        [
          "lime leaf (sop saudara)",
          "솝사우다라 라임잎",
          "variant_only"
        ],
        [
          "lemongrass (sop saudara)",
          "솝사우다라 레몬그라스",
          "variant_only"
        ],
        [
          "nutmeg (sop saudara)",
          "솝사우다라 육두구",
          "variant_only"
        ],
        [
          "cinnamon (sop saudara)",
          "솝사우다라 계피",
          "variant_only"
        ],
        [
          "scallion garnish (sop saudara)",
          "솝사우다라 파 고명",
          "variant_only"
        ],
        [
          "fried shallot garnish (sop saudara)",
          "솝사우다라 튀긴 샬롯",
          "variant_only"
        ],
        [
          "grilled milkfish accompaniment",
          "구운 밀크피시 곁들임",
          "variant_only"
        ]
      ]
    ],
    [
      "idDSaudara",
      "Ingredients의 육수·양념",
      [
        [
          "beef stock (sop saudara)",
          "솝사우다라 쇠고기 육수",
          "core"
        ],
        [
          "garlic (sop saudara)",
          "솝사우다라 마늘",
          "core"
        ],
        [
          "shallot (sop saudara)",
          "솝사우다라 샬롯",
          "core"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005 P002",
      "core",
      "beef stock (sop saudara)"
    ],
    [
      "P003",
      "possible",
      "grilled milkfish accompaniment"
    ],
    [
      "P008",
      "core",
      "garlic (sop saudara)"
    ]
  ],
  "promote": [
    "beef",
    "buffalo meat"
  ],
  "readDate": "2026-11-18",
  "unknown": "P001"
}),
makeFood({
  "id": "WP7_AS_193",
  "name": "Se'i",
  "scope": "로테·쿠팡 세이 훈제 고기의 돼지·소·사슴 조리형",
  "country": "음식별 원문의 인도네시아·명명된 지역 설명을 대조했다. 개별 목적지 업소의 같은 배합 사용은 미확정.",
  "limits": "돼지와 소만 존재하는 닫힌 대안으로 만들지 않는다. 조미 향신료와 sambal luat/jagung bose의 상세 성분은 미확정.",
  "groups": [
    [
      "idDSei",
      "도입·History",
      [
        "pork",
        "beef",
        [
          "venison (sei example)",
          "세이 사슴고기 예시",
          "variant_only"
        ],
        [
          "unspecified spices (sei)",
          "세이 미상 향신료",
          "variant_only"
        ],
        [
          "sambal luat accompaniment",
          "삼발루앗 곁들임",
          "variant_only"
        ],
        [
          "jagung bose accompaniment",
          "자궁보세 곁들임",
          "variant_only"
        ]
      ]
    ],
    [
      "idDSei",
      "훈제 고기 정의",
      [
        [
          "smoked meat (sei base)",
          "세이 기본 훈제 육류",
          "core"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005",
      "core",
      "smoked meat (sei base)"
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
      "P008",
      "unknown",
      "unspecified spices (sei)"
    ]
  ],
  "promote": [
    "pork",
    "beef"
  ],
  "readDate": "2026-11-18",
  "unknown": "P003"
}),
makeFood({
  "id": "WP7_AS_194",
  "name": "Semur",
  "scope": "인도네시아 세무르의 갈색 소스와 육류·채소·달걀·생선 변형",
  "country": "음식별 원문의 인도네시아·명명된 지역 설명을 대조했다. 개별 목적지 업소의 같은 배합 사용은 미확정.",
  "limits": "일반 이름에 쇠고기형만 강제하지 않는다. 소스의 파류는 명시 배합 범위이며 나머지 양념·선택 재료의 부재는 미확정.",
  "groups": [
    [
      "idDSemur",
      "도입·변형",
      [
        "sweet soy sauce",
        "beef",
        [
          "potato (semur)",
          "세무르 감자",
          "variant_only"
        ],
        [
          "beef tongue (semur)",
          "세무르 소혀",
          "variant_only"
        ],
        [
          "tofu (semur)",
          "세무르 두부",
          "variant_only"
        ],
        [
          "tempeh (semur)",
          "세무르 템페",
          "variant_only"
        ],
        [
          "egg (semur option)",
          "세무르 달걀 선택",
          "variant_only"
        ],
        [
          "chicken (semur option)",
          "세무르 닭고기 선택",
          "variant_only"
        ],
        [
          "fish (semur option)",
          "세무르 생선 선택",
          "variant_only"
        ],
        [
          "tomato (semur)",
          "세무르 토마토",
          "variant_only"
        ],
        [
          "ginger (semur)",
          "세무르 생강",
          "variant_only"
        ],
        [
          "candlenut (semur)",
          "세무르 캔들넛",
          "variant_only"
        ],
        [
          "nutmeg (semur)",
          "세무르 육두구",
          "variant_only"
        ],
        [
          "clove (semur)",
          "세무르 정향",
          "variant_only"
        ],
        [
          "black pepper (semur option)",
          "세무르 후추 선택",
          "variant_only"
        ],
        [
          "coriander (semur option)",
          "세무르 고수씨 선택",
          "variant_only"
        ],
        [
          "cumin (semur option)",
          "세무르 커민 선택",
          "variant_only"
        ],
        [
          "cinnamon (semur option)",
          "세무르 계피 선택",
          "variant_only"
        ],
        [
          "eggplant (semur)",
          "세무르 가지",
          "variant_only"
        ],
        [
          "jengkol (Betawi semur)",
          "브타위 세무르 젱콜",
          "variant_only"
        ]
      ]
    ],
    [
      "idDSemur",
      "명시된 소스",
      [
        [
          "garlic (semur gravy)",
          "세무르 소스 마늘",
          "core"
        ],
        [
          "shallot (semur gravy)",
          "세무르 소스 샬롯",
          "core"
        ],
        [
          "onion (semur gravy)",
          "세무르 소스 양파",
          "core"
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
      "fish (semur option)"
    ],
    [
      "P008",
      "core",
      "garlic (semur gravy)"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": "P001"
}),
makeFood({
  "id": "WP7_AS_195",
  "name": "Mie ayam",
  "scope": "인도네시아 닭고기 밀국수와 기름·면색·곁들임 변형",
  "country": "음식별 원문의 인도네시아·명명된 지역 설명을 대조했다. 개별 목적지 업소의 같은 배합 사용은 미확정.",
  "limits": "일반 bakmi 역사상 돼지고기를 닭국수 기본 고기로 전용하지 않는다. 현행 조리유 대안의 라드와 먹물면은 별도로 명시돼 있다. 완자·만두의 정확한 배합은 미확정.",
  "groups": [
    [
      "idDMie",
      "Preparation and serving",
      [
        "wheat noodles",
        "chicken",
        "soy sauce",
        [
          "chicken fat (mie ayam oil)",
          "미아얌 조리유 닭 지방",
          "variant_only"
        ],
        [
          "lard (mie ayam oil option)",
          "미아얌 선택 라드",
          "variant_only"
        ],
        [
          "vegetable oil (mie ayam option)",
          "미아얌 식물유 대안",
          "variant_only"
        ],
        [
          "garlic oil (mie ayam option)",
          "미아얌 마늘기름 대안",
          "variant_only"
        ],
        [
          "mushrooms (mie ayam)",
          "미아얌 버섯",
          "variant_only"
        ],
        [
          "spring onions (mie ayam)",
          "미아얌 파",
          "variant_only"
        ],
        [
          "chicken broth (mie ayam)",
          "미아얌 닭 육수",
          "variant_only"
        ],
        [
          "Chinese cabbage (mie ayam)",
          "미아얌 배추",
          "variant_only"
        ],
        [
          "meatballs (mie ayam optional bakso)",
          "미아얌 선택 완자",
          "variant_only"
        ],
        [
          "wontons (mie ayam optional)",
          "미아얌 선택 만두",
          "variant_only"
        ],
        [
          "fried shallots (mie ayam)",
          "미아얌 튀긴 샬롯",
          "variant_only"
        ],
        [
          "leek (mie ayam)",
          "미아얌 리크",
          "variant_only"
        ]
      ]
    ],
    [
      "idDMie",
      "Regional/colour variants",
      [
        [
          "prawn dumpling accompaniment (Jakarta mie ayam)",
          "자카르타 미아얌 새우만두 곁들임",
          "variant_only"
        ],
        [
          "squid ink (black mie ayam)",
          "검은 미아얌 오징어 먹물",
          "variant_only"
        ],
        [
          "spinach (green mie ayam)",
          "초록 미아얌 시금치",
          "variant_only"
        ],
        [
          "choy sum (green mie ayam)",
          "초록 미아얌 초이삼",
          "variant_only"
        ],
        [
          "spirulina (green mie ayam)",
          "초록 미아얌 스피룰리나",
          "variant_only"
        ],
        [
          "charcoal (black mie ayam alternative)",
          "검은 미아얌 숯 대안",
          "variant_only"
        ],
        [
          "beetroot (red mie ayam)",
          "빨간 미아얌 비트",
          "variant_only"
        ],
        [
          "dragon fruit (red mie ayam)",
          "빨간 미아얌 용과",
          "variant_only"
        ],
        [
          "blue pea (blue mie ayam)",
          "파란 미아얌 나비완두꽃",
          "variant_only"
        ],
        [
          "taro (purple mie ayam)",
          "보라 미아얌 타로",
          "variant_only"
        ]
      ]
    ],
    [
      "idDMie",
      "명시된 면/닭 양념",
      [
        [
          "garlic (mie ayam seasoning)",
          "미아얌 양념 마늘",
          "core"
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
      "lard (mie ayam oil option)"
    ],
    [
      "P002",
      "unknown",
      "meatballs (mie ayam optional bakso)"
    ],
    [
      "P003",
      "possible",
      "squid ink (black mie ayam)"
    ],
    [
      "P008",
      "core",
      "garlic (mie ayam seasoning)"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_196",
  "name": "Nasi tim",
  "scope": "중국계 인도네시아 나시팀의 일반 닭고기형과 명시된 소·돼지·생선형",
  "country": "음식별 원문의 인도네시아·명명된 지역 설명을 대조했다. 개별 목적지 업소의 같은 배합 사용은 미확정.",
  "limits": "인도네시아어 본문을 직접 읽었다. 영어 문서 접속 실패로 검색 요약의 굴소스·조리술까지 확인했다고 세지 않는다. 닭·달걀·마늘을 다른 모든 변형에 강제하지 않으며 전체 배합·건강효과는 미확정.",
  "groups": [
    [
      "idDTim",
      "도입·변형 본문",
      [
        "rice",
        "chicken",
        "mushrooms",
        "egg",
        [
          "garlic (nasi tim usual recipe)",
          "일반 나시팀 마늘",
          "variant_only"
        ],
        [
          "salty soy sauce (nasi tim)",
          "나시팀 간장",
          "variant_only"
        ],
        [
          "chicken broth (nasi tim accompaniment)",
          "나시팀 닭 육수 곁들임",
          "variant_only"
        ],
        [
          "scallion (nasi tim broth)",
          "나시팀 국물 파",
          "variant_only"
        ],
        [
          "beef (nasi tim variant)",
          "나시팀 쇠고기형",
          "variant_only"
        ],
        [
          "pork (nasi tim variant)",
          "나시팀 돼지고기형",
          "variant_only"
        ],
        [
          "fish (nasi tim variant)",
          "나시팀 생선형",
          "variant_only"
        ],
        [
          "red rice (nasi tim variant)",
          "나시팀 붉은쌀형",
          "variant_only"
        ],
        [
          "chicken liver (nasi tim variant)",
          "나시팀 닭간형",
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
      "pork (nasi tim variant)"
    ],
    [
      "P002",
      "possible",
      "beef (nasi tim variant)"
    ],
    [
      "P003",
      "possible",
      "fish (nasi tim variant)"
    ],
    [
      "P008",
      "possible",
      "garlic (nasi tim usual recipe)"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_197",
  "name": "Soto Lamongan",
  "scope": "라몽안 닭 소토와 새우 과자 코야",
  "country": "음식별 원문의 인도네시아·명명된 지역 설명을 대조했다. 개별 목적지 업소의 같은 배합 사용은 미확정.",
  "limits": "일반 소토의 모든 고기/고명을 합치지 않는다. 새우 과자·육수·기타 소스의 전체 성분은 미확정이다.",
  "groups": [
    [
      "idDSoto",
      "By regions Lamongan 및 Accompaniments koya",
      [
        "broth",
        "prawn cracker powder",
        [
          "fried garlic (Lamongan koya)",
          "라몽안 코야 튀긴 마늘",
          "variant_only"
        ]
      ]
    ],
    [
      "idDLam",
      "도입·성분 설명",
      [
        [
          "chicken (Soto Lamongan)",
          "소토라몽안 닭고기",
          "core"
        ]
      ]
    ],
    [
      "idDLam",
      "Sejarah의 명시 구성",
      [
        [
          "bean sprouts (Lamongan)",
          "라몽안 숙주",
          "variant_only"
        ],
        [
          "glass noodles (Lamongan)",
          "라몽안 당면",
          "variant_only"
        ],
        [
          "soy sauce (Lamongan)",
          "라몽안 간장",
          "variant_only"
        ],
        [
          "turmeric (Lamongan)",
          "라몽안 강황",
          "variant_only"
        ],
        [
          "ginger (Lamongan)",
          "라몽안 생강",
          "variant_only"
        ],
        [
          "galangal (Lamongan)",
          "라몽안 갈랑갈",
          "variant_only"
        ],
        [
          "lemongrass (Lamongan)",
          "라몽안 레몬그라스",
          "variant_only"
        ],
        [
          "Indonesian bay leaf (Lamongan)",
          "라몽안 인도네시아 월계수잎",
          "variant_only"
        ],
        [
          "coriander (Lamongan)",
          "라몽안 고수씨",
          "variant_only"
        ],
        [
          "pepper (Lamongan)",
          "라몽안 후추",
          "variant_only"
        ],
        [
          "celery (Lamongan)",
          "라몽안 셀러리",
          "variant_only"
        ],
        [
          "cabbage (Lamongan)",
          "라몽안 양배추",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005",
      "core",
      "chicken (Soto Lamongan)"
    ],
    [
      "P003",
      "core",
      "prawn cracker powder"
    ],
    [
      "P008",
      "possible",
      "fried garlic (Lamongan koya)"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": "P001 P002"
}),
makeFood({
  "id": "WP7_AS_198",
  "name": "Soto babat",
  "scope": "소 또는 염소 위를 쓰는 소토바밧의 코코넛 국물형",
  "country": "음식별 원문의 인도네시아·명명된 지역 설명을 대조했다. 개별 목적지 업소의 같은 배합 사용은 미확정.",
  "limits": "원문 babat 행의 소/염소만 분리한다. 일반 소토의 파류 목록을 이 조리형의 확정 성분으로 전용하지 않는다. 국물 양념 배합 미확정.",
  "groups": [
    [
      "idDSoto",
      "By primary ingredient: Soto babat",
      [
        "tripe",
        "coconut milk",
        "vermicelli",
        [
          "cow tripe (soto babat option)",
          "소토바밧 소 위 선택",
          "variant_only"
        ],
        [
          "goat tripe (soto babat option)",
          "소토바밧 염소 위 선택",
          "variant_only"
        ],
        [
          "potato (soto babat)",
          "소토바밧 감자",
          "variant_only"
        ],
        [
          "vegetables (soto babat)",
          "소토바밧 채소",
          "variant_only"
        ],
        [
          "rice accompaniment (soto babat)",
          "소토바밧 밥 곁들임",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005",
      "core",
      "tripe"
    ],
    [
      "P002",
      "possible",
      "cow tripe (soto babat option)"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": "P001 P003 P008"
}),
makeFood({
  "id": "WP7_AS_199",
  "name": "Soto ceker",
  "scope": "소토체케르 닭발·맑은 황색 국물형",
  "country": "음식별 원문의 인도네시아·명명된 지역 설명을 대조했다. 개별 목적지 업소의 같은 배합 사용은 미확정.",
  "limits": "해당 ceker 행에 명시된 양념만 연결한다. 삼발·간장·육수의 전체 세부 배합 미확정.",
  "groups": [
    [
      "idDSoto",
      "By primary ingredient: Soto ceker",
      [
        "chicken feet",
        "rice noodles",
        "broth",
        [
          "lemongrass (soto ceker)",
          "소토체케르 레몬그라스",
          "variant_only"
        ],
        [
          "turmeric (soto ceker)",
          "소토체케르 강황",
          "variant_only"
        ],
        [
          "cabbage (soto ceker)",
          "소토체케르 양배추",
          "variant_only"
        ],
        [
          "celery (soto ceker)",
          "소토체케르 셀러리",
          "variant_only"
        ],
        [
          "sambal garnish (soto ceker)",
          "소토체케르 삼발",
          "variant_only"
        ],
        [
          "lime garnish (soto ceker)",
          "소토체케르 라임",
          "variant_only"
        ],
        [
          "soy sauce (soto ceker)",
          "소토체케르 간장",
          "variant_only"
        ]
      ]
    ],
    [
      "idDSoto",
      "ceker 행의 명시 양념",
      [
        [
          "garlic (soto ceker)",
          "소토체케르 마늘",
          "core"
        ],
        [
          "shallot (soto ceker)",
          "소토체케르 샬롯",
          "core"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005",
      "core",
      "chicken feet"
    ],
    [
      "P008",
      "core",
      "garlic (soto ceker)"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": "P001 P002 P003"
}),
makeFood({
  "id": "WP7_AS_200",
  "name": "Cap cai",
  "scope": "중국계 인도네시아 차프차이 채소볶음/국물형과 선택 단백질",
  "country": "음식별 원문의 인도네시아·명명된 지역 설명을 대조했다. 개별 목적지 업소의 같은 배합 사용은 미확정.",
  "limits": "채소 조합은 고정되지 않으며 채식형도 명시된다. 굴소스·고기를 모든 형태에 필수로 고정하지 않는다. 조리유·굴소스 대체품/완자의 전체 배합은 미확정.",
  "groups": [
    [
      "idDCap",
      "Ingredients",
      [
        "mixed vegetables",
        "oyster sauce",
        [
          "cauliflower (cap cai)",
          "차프차이 콜리플라워",
          "variant_only"
        ],
        [
          "cabbage (cap cai)",
          "차프차이 양배추",
          "variant_only"
        ],
        [
          "Chinese cabbage (cap cai)",
          "차프차이 배추",
          "variant_only"
        ],
        [
          "napa cabbage (cap cai)",
          "차프차이 나파배추",
          "variant_only"
        ],
        [
          "carrot (cap cai)",
          "차프차이 당근",
          "variant_only"
        ],
        [
          "baby corn (cap cai)",
          "차프차이 영콘",
          "variant_only"
        ],
        [
          "mushrooms (cap cai)",
          "차프차이 버섯",
          "variant_only"
        ],
        [
          "leek (cap cai)",
          "차프차이 리크",
          "variant_only"
        ],
        [
          "cooking oil (cap cai)",
          "차프차이 조리유",
          "variant_only"
        ],
        [
          "soy sauce (cap cai)",
          "차프차이 간장",
          "variant_only"
        ],
        [
          "Chinese cooking wine (cap cai)",
          "차프차이 중국 조리술",
          "variant_only"
        ],
        [
          "corn starch (cap cai)",
          "차프차이 옥수수전분",
          "variant_only"
        ],
        [
          "chicken (cap cai option)",
          "차프차이 닭고기 선택",
          "variant_only"
        ],
        [
          "beef (cap cai option)",
          "차프차이 쇠고기 선택",
          "variant_only"
        ],
        [
          "fish (cap cai option)",
          "차프차이 생선 선택",
          "variant_only"
        ],
        [
          "shrimp (cap cai option)",
          "차프차이 새우 선택",
          "variant_only"
        ],
        [
          "cuttlefish (cap cai option)",
          "차프차이 갑오징어 선택",
          "variant_only"
        ],
        [
          "liver (cap cai option)",
          "차프차이 간 선택",
          "variant_only"
        ],
        [
          "gizzard (cap cai option)",
          "차프차이 모래집 선택",
          "variant_only"
        ],
        [
          "beef meatballs (cap cai option)",
          "차프차이 쇠고기완자 선택",
          "variant_only"
        ],
        [
          "fish meatballs (cap cai option)",
          "차프차이 생선완자 선택",
          "variant_only"
        ]
      ]
    ],
    [
      "idDCap",
      "명시된 볶음 양념",
      [
        [
          "garlic (cap cai)",
          "차프차이 마늘",
          "core"
        ],
        [
          "onion (cap cai)",
          "차프차이 양파",
          "core"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005",
      "possible",
      "chicken (cap cai option)"
    ],
    [
      "P002",
      "possible",
      "beef (cap cai option)"
    ],
    [
      "P003",
      "possible",
      "shrimp (cap cai option)"
    ],
    [
      "P008",
      "core",
      "garlic (cap cai)"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": "P001"
}),
makeFood({
  "id": "WP7_AS_201",
  "name": "Ayam Taliwang",
  "scope": "롬복/탈리왕 닭구이의 새우 페이스트·마늘·고추 조리형",
  "country": "음식별 원문의 인도네시아·명명된 지역 설명을 대조했다. 개별 목적지 업소의 같은 배합 사용은 미확정.",
  "limits": "인스턴트면 맛 변형을 닭요리에 합치지 않는다. 조리유 유래와 채소 반찬 양념의 상세 성분은 미확정.",
  "groups": [
    [
      "idDTali",
      "Preparation 및 Presentation",
      [
        "chicken",
        "shrimp paste",
        "garlic",
        "chilli",
        [
          "cooking oil (ayam taliwang)",
          "아얌탈리왕 조리유",
          "variant_only"
        ],
        [
          "water spinach side (ayam taliwang)",
          "아얌탈리왕 공심채 곁들임",
          "variant_only"
        ],
        [
          "eggplant side (ayam taliwang)",
          "아얌탈리왕 가지 곁들임",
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
      "core",
      "shrimp paste"
    ],
    [
      "P008",
      "core",
      "garlic"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": "P001 P002"
}),
makeFood({
  "id": "WP7_AS_202",
  "name": "Soto mie Bogor",
  "scope": "보고르 소토미의 쇠고기 육수·새우 양념과 소고기/소족",
  "country": "음식별 원문의 인도네시아·명명된 지역 설명을 대조했다. 개별 목적지 업소의 같은 배합 사용은 미확정.",
  "limits": "싱가포르/조호르 닭고기형 및 일반 soto mi의 모든 고명을 합치지 않는다. 리솔 피·소스·면의 전체 배합과 달걀 여부는 미확정이다.",
  "groups": [
    [
      "idDBogor",
      "Bogor 문단·사진",
      [
        "beef broth",
        "noodles",
        "beef",
        "cow trotters",
        [
          "candlenut (soto mie Bogor)",
          "소토미보고르 캔들넛",
          "variant_only"
        ],
        [
          "peppercorn (soto mie Bogor)",
          "소토미보고르 통후추",
          "variant_only"
        ],
        [
          "Indonesian bay leaf (soto mie Bogor)",
          "소토미보고르 인도네시아 월계수잎",
          "variant_only"
        ],
        [
          "lime leaf (soto mie Bogor)",
          "소토미보고르 라임잎",
          "variant_only"
        ],
        [
          "lemongrass (soto mie Bogor)",
          "소토미보고르 레몬그라스",
          "variant_only"
        ],
        [
          "lime juice (soto mie Bogor)",
          "소토미보고르 라임즙",
          "variant_only"
        ],
        [
          "risole spring roll (Bogor)",
          "보고르 리솔",
          "variant_only"
        ],
        [
          "rice vermicelli in risole",
          "리솔 속 쌀국수",
          "variant_only"
        ],
        [
          "vegetables in risole",
          "리솔 속 채소",
          "variant_only"
        ],
        [
          "tomato (soto mie Bogor)",
          "소토미보고르 토마토",
          "variant_only"
        ],
        [
          "cabbage (soto mie Bogor)",
          "소토미보고르 양배추",
          "variant_only"
        ],
        [
          "potato (soto mie Bogor)",
          "소토미보고르 감자",
          "variant_only"
        ],
        [
          "celery (soto mie Bogor)",
          "소토미보고르 셀러리",
          "variant_only"
        ]
      ]
    ],
    [
      "idDBogor",
      "Bogor 육수 양념",
      [
        [
          "dried shrimp (soto mie Bogor ebi)",
          "소토미보고르 건새우",
          "core"
        ],
        [
          "garlic (soto mie Bogor)",
          "소토미보고르 마늘",
          "core"
        ],
        [
          "shallot (soto mie Bogor)",
          "소토미보고르 샬롯",
          "core"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005 P002",
      "core",
      "beef broth"
    ],
    [
      "P003",
      "core",
      "dried shrimp (soto mie Bogor ebi)"
    ],
    [
      "P008",
      "core",
      "garlic (soto mie Bogor)"
    ]
  ],
  "promote": [
    "beef",
    "cow trotters"
  ],
  "readDate": "2026-11-18",
  "unknown": "P001"
})
];

