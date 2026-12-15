import {makeFood,ingredientGroup as group} from './record.mjs';
export const sources={
  "khAmok": [
    "https://en.wikipedia.org/wiki/Fish_amok",
    "en",
    "120–131",
    "생선·달걀 찜형과 yellow/green kroeung·코코넛크림/밀크 대안. 닭/두부/소 대체형과 냄비 조리는 구별.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "khNum": [
    "https://en.wikipedia.org/wiki/Num_banhchok",
    "en",
    "117–146",
    "쌀국수 자체와 생선/닭/소 카레 등 지역별 국물을 구별. 문단151의 퓨전 피자는 이 국수 기록에 상속하지 않음.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "khCurry": [
    "https://en.wikipedia.org/wiki/Chicken_curry",
    "en",
    "Southeast Asia183",
    "캄보디아 kari sach moan과 코코넛밀크/커리페이스트 설명만 채택. 남아시아·카리브 배합을 복사하지 않음.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "khCuisine": [
    "https://en.wikipedia.org/wiki/Cambodian_cuisine",
    "en",
    "348–359",
    "캄보디아 이름과 현지 카레/볶음 문화 연결. 범용 캄보디아 조리법을 개별 음식의 필수 배합으로 확대하지 않음.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "khKuy": [
    "https://en.wikipedia.org/wiki/Kuyteav",
    "en",
    "125–173",
    "돼지 국물과 쌀면, 오징어·생선소스·굴소스, 마늘기름과 선택 토핑/허브. Preparation 및 Consumption 출처부족 경고를 보존.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "khCha": [
    "https://en.wikipedia.org/wiki/Chha_kroeung",
    "en",
    "118–120",
    "육류 축종 대안·채소·yellow kroeung·생선소스 또는 prahok. 두 양념은 원문의 대체 관계.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "khCrab": [
    "https://en.wikipedia.org/wiki/Kampot_pepper_crab",
    "en",
    "108–118",
    "기존 게·초록후추형과 마늘·파·생선소스를 재확인. 검은후추/오징어/새우 대체형은 별도.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "khSamlor": [
    "https://en.wikipedia.org/wiki/Samlar_machu",
    "en",
    "Types134",
    "sach ko 소 안심형의 yellow kroeung·공심채·생선소스 and/or prahok·껍질콩·가지. 이웃 돼지갈비형은 제외.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "khLok": [
    "https://en.wikipedia.org/wiki/Shaking_beef",
    "en",
    "Popularity146–148",
    "현재 캄보디아의 저렴한 소고기·중국식 굴소스·길쭉한 절단형과 초기 버터형/베트남 정육면체형을 구별.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "khKroeung": [
    "https://en.wikipedia.org/wiki/Kroeung",
    "en",
    "123–168",
    "정확한 yellow kroeung 정의의 마늘·샬롯·레몬그라스·갈랑갈·강황. green 재료 및 fish amok별 설명 차이를 유지. 전 음식으로 자동 전파하지 않음.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "khPrahok": [
    "https://en.wikipedia.org/wiki/Prahok",
    "en",
    "132–164",
    "소금·발효 생선 정의. 생선 아목 사용 설명과 일부 업소의 생략을 구별. 별개 prahok 고기 요리를 양념 자체 성분으로 상속하지 않음.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "khOyster": [
    "https://en.wikipedia.org/wiki/Oyster_sauce",
    "en",
    "211–222",
    "굴 추출물 기반 일반형과 버섯 채식 대체 제품을 구별. 유럽 우유/버터형을 중국식 소스에 상속하지 않음.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "khSchoolCurry": [
    "https://www.khmergourmetcookingclass.com/2840-2/",
    "en",
    "33–89",
    "Kari sach mao’n의 현지 수업 레시피. 기존 부분 구성을 직접 보완하는 명명된 예시.",
    "Khmer Gourmet Cooking Class, Siem Reap",
    "2026-11-18"
  ],
  "khSchoolLok": [
    "https://www.khmergourmetcookingclass.com/2849-2/",
    "en",
    "33–96",
    "sliced beef와 oyster sauce를 쓰는 Char Lok Lak 수업 예시. 마늘·양파를 가능 성분으로 보완. 방법의 soy dish는 간장 투입 재료가 아닌 그릇 표현.",
    "Khmer Gourmet Cooking Class, Siem Reap",
    "2026-11-18"
  ],
  "khSchoolAmok": [
    "https://www.khmergourmetcookingclass.com/2845-2/",
    "en",
    "33–98",
    "달걀을 쓰는 찜형과 달걀 없는 냄비형을 직접 구별한 수업 자료. 이 음식의 기존 달걀 찜형 배합에 냄비형 재료를 자동 이식하지 않음.",
    "Khmer Gourmet Cooking Class, Siem Reap",
    "2026-11-18"
  ],
  "khSchoolAbout": [
    "https://www.khmergourmetcookingclass.com/",
    "en",
    "Welcome / Sreypeo / Learn & Cook",
    "웹 읽기 timeout 뒤 공개 HTML을 정상 TLS로 받아 본문을 직접 읽었다. Executive Chef Sreypeo와 전문 강사 팀의 현지 조리교육 운영을 확인. 학교 공인 인증을 주장하지 않음.",
    "Khmer Gourmet Cooking Class, Siem Reap",
    "2026-11-18"
  ],
  "khSchoolClasses": [
    "https://www.khmergourmetcookingclass.com/our-classes/",
    "en",
    "33–89",
    "씨엠립의 정규/개인 조리수업과 교육기관 운영 확인. 교육 인증·의학 인증의 근거가 아님.",
    "Khmer Gourmet Cooking Class, Siem Reap",
    "2026-11-18"
  ]
};
export const foods=[
makeFood({
  "id": "WP5_ASX_012",
  "name": "Fish amok",
  "scope": "캄보디아 생선·달걀을 넣고 찌는 Fish amok 기록 조리형",
  "country": "Wikipedia 해당 음식 및 정확한 지역 조리형에서 캄보디아 연결을 확인. 기원 주장과 현지 제공을 구별한다.",
  "limits": "생선과 달걀을 쓰는 원문 찜형을 기준으로 한다. 교육기관의 달걀 없는 냄비형 및 닭·소·두부 대체형은 이 필수 배합에 섞지 않는다. 파류는 yellow kroeung의 정확한 구성 근거로 가능 판정하며 green형 전부를 단정하지 않는다. 모든 시판 페이스트의 배합은 미확인.",
  "groups": [
    [
      "khAmok",
      "122–131",
      [
        "fish",
        "eggs",
        "yellow kroeung",
        "green kroeung",
        "coconut cream",
        "coconut milk",
        [
          "great morinda leaves",
          "노니 잎",
          "variant_only"
        ],
        [
          "Swiss chard",
          "근대 잎",
          "variant_only"
        ],
        [
          "steamed rice",
          "쌀밥",
          "variant_only"
        ]
      ]
    ],
    [
      "khKroeung",
      "Yellow168",
      [
        [
          "garlic in yellow kroeung",
          "옐로 크루엉의 마늘",
          "variant_only"
        ],
        [
          "shallot in yellow kroeung",
          "옐로 크루엉의 샬롯",
          "variant_only"
        ],
        [
          "lemongrass in yellow kroeung",
          "옐로 크루엉의 레몬그라스",
          "variant_only"
        ],
        [
          "galangal in yellow kroeung",
          "옐로 크루엉의 갈랑갈",
          "variant_only"
        ],
        [
          "turmeric in yellow kroeung",
          "옐로 크루엉의 강황",
          "variant_only"
        ]
      ]
    ],
    [
      "khPrahok",
      "Use163–164",
      [
        [
          "prahok",
          "프라혹 발효 생선 페이스트",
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
      "garlic in yellow kroeung"
    ],
    [
      "E005 P001 P002",
      "unknown",
      "green kroeung"
    ]
  ],
  "refs": [
    "khSchoolAmok",
    "khSchoolAbout"
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP5_ASX_013",
  "name": "Num banhchok",
  "scope": "캄보디아 Num banhchok 쌀국수와 명명된 지역별 국물",
  "country": "Wikipedia 해당 음식 및 정확한 지역 조리형에서 캄보디아 연결을 확인. 기원 주장과 현지 제공을 구별한다.",
  "limits": "쌀국수 자체와 생선·고기 국물의 변형을 구별. 카레형의 닭/소고기 및 돼지 선지는 선택 조합이며 일반형 필수로 올리지 않는다. 프라혹은 발효 생선으로 정의 확인. 왕실형 인지 여부와 이용 빈도는 별도. 퓨전 피자의 치즈는 제외.",
  "groups": [
    [
      "khNum",
      "126–146",
      [
        "rice noodles",
        "prahok",
        "kroeung",
        "fish",
        "coconut milk",
        [
          "garlic",
          "마늘",
          "variant_only"
        ],
        [
          "lemongrass",
          "레몬그라스",
          "variant_only"
        ],
        [
          "kaffir lime leaves",
          "마크루트라임 잎",
          "variant_only"
        ],
        [
          "kaffir lime zest",
          "마크루트라임 껍질",
          "variant_only"
        ],
        [
          "turmeric",
          "강황",
          "variant_only"
        ],
        [
          "fingerroot",
          "핑거루트",
          "variant_only"
        ],
        [
          "coconut cream",
          "코코넛크림",
          "variant_only"
        ],
        [
          "fish sauce",
          "생선소스",
          "variant_only"
        ],
        [
          "peanuts",
          "땅콩",
          "variant_only"
        ],
        [
          "tamarind juice",
          "타마린드 즙",
          "variant_only"
        ],
        [
          "smoked fish",
          "훈제 생선",
          "variant_only"
        ],
        [
          "grated coconut",
          "간 코코넛",
          "variant_only"
        ],
        [
          "shrimp paste",
          "새우젓",
          "variant_only"
        ],
        [
          "chicken",
          "닭고기",
          "variant_only"
        ],
        [
          "beef",
          "소고기",
          "variant_only"
        ],
        [
          "pig blood curd",
          "돼지 선지",
          "variant_only"
        ],
        [
          "offal",
          "내장",
          "variant_only"
        ],
        [
          "carrots",
          "당근",
          "variant_only"
        ],
        [
          "potatoes",
          "감자",
          "variant_only"
        ],
        [
          "onions",
          "양파",
          "variant_only"
        ],
        [
          "dried shrimp",
          "말린 새우",
          "variant_only"
        ],
        [
          "fish cakes",
          "어묵",
          "variant_only"
        ],
        [
          "chicken livers",
          "닭 간",
          "variant_only"
        ],
        [
          "Cognac",
          "코냑",
          "variant_only"
        ],
        [
          "green peas",
          "완두콩",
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
      "P001",
      "possible",
      "pig blood curd"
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
  "refs": [
    "khPrahok"
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP5_ASX_014",
  "name": "Kari sach moan",
  "scope": "캄보디아 Kari sach moan 닭 커리와 씨엠립 교육기관의 닭·고구마 레시피",
  "country": "Wikipedia 해당 음식 및 정확한 지역 조리형에서 캄보디아 연결을 확인. 기원 주장과 현지 제공을 구별한다.",
  "limits": "남아시아의 전체 치킨커리 배합은 상속하지 않는다. Wikipedia의 짧은 부분 설명을 현지 전문 조리교육기관 예시로 보완. 선택 호박/오크라/어린 옥수수, 채소육수 또는 물을 구별. 커리페이스트와 육수 내부 성분 미확인.",
  "groups": [
    [
      "khCurry",
      "Southeast Asia183",
      [
        "chicken",
        "coconut milk",
        "curry paste"
      ]
    ],
    [
      "khSchoolCurry",
      "54–89",
      [
        [
          "long beans",
          "긴콩",
          "variant_only"
        ],
        [
          "sweet potato",
          "고구마",
          "variant_only"
        ],
        [
          "onion",
          "양파",
          "variant_only"
        ],
        [
          "carrot",
          "당근",
          "variant_only"
        ],
        [
          "sugar",
          "설탕",
          "variant_only"
        ],
        [
          "vegetable oil",
          "식물성 기름",
          "variant_only"
        ],
        [
          "vegetable stock",
          "채소 육수",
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
          "sweet basil",
          "스위트바질",
          "variant_only"
        ],
        [
          "fish sauce",
          "생선소스",
          "variant_only"
        ],
        [
          "lemongrass leaves",
          "레몬그라스 잎",
          "variant_only"
        ],
        [
          "pumpkin",
          "호박",
          "variant_only"
        ],
        [
          "okra",
          "오크라",
          "variant_only"
        ],
        [
          "baby corn",
          "어린 옥수수",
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
      "onion"
    ],
    [
      "P001 P002",
      "unknown",
      "curry paste"
    ]
  ],
  "refs": [
    "khCuisine",
    "khSchoolAbout",
    "khSchoolClasses"
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP5_ASX_015",
  "name": "Kuyteav",
  "scope": "캄보디아 돼지 국물 Kuyteav 쌀국수와 선택 토핑",
  "country": "Wikipedia 해당 음식 및 정확한 지역 조리형에서 캄보디아 연결을 확인. 기원 주장과 현지 제공을 구별한다.",
  "limits": "돼지 국물은 기존 기록 조리형 필수. 조리 문단의 오징어·굴소스·마늘기름, 프놈펜 선택 토핑을 분리. 원문 출처 보강 경고를 보존하고 개별 업소의 국물 완결성을 확정하지 않는다.",
  "groups": [
    [
      "khKuy",
      "125–173",
      [
        "rice noodles",
        "pork stock",
        "herbs",
        "aromatics",
        [
          "garlic oil",
          "마늘 기름",
          "variant_only"
        ],
        [
          "oyster sauce",
          "굴소스",
          "variant_only"
        ],
        [
          "soy sauce",
          "간장",
          "variant_only"
        ],
        [
          "sugar",
          "설탕",
          "variant_only"
        ],
        [
          "dried squid",
          "말린 오징어",
          "variant_only"
        ],
        [
          "fish sauce",
          "생선소스",
          "variant_only"
        ],
        [
          "pork loaf",
          "돼지고기 햄",
          "variant_only"
        ],
        [
          "minced pork",
          "다진 돼지고기",
          "variant_only"
        ],
        [
          "pork belly",
          "돼지 삼겹살",
          "variant_only"
        ],
        [
          "duck",
          "오리고기",
          "variant_only"
        ],
        [
          "dried shrimp",
          "말린 새우",
          "variant_only"
        ],
        [
          "shrimp",
          "새우",
          "variant_only"
        ],
        [
          "pig blood jelly",
          "돼지 선지",
          "variant_only"
        ],
        [
          "pork liver",
          "돼지 간",
          "variant_only"
        ],
        [
          "lettuce",
          "상추",
          "variant_only"
        ],
        [
          "bean sprouts",
          "숙주",
          "variant_only"
        ],
        [
          "spring onions",
          "쪽파",
          "variant_only"
        ],
        [
          "sawtooth coriander",
          "쿨란트로",
          "variant_only"
        ],
        [
          "holy basil",
          "홀리바질",
          "variant_only"
        ],
        [
          "black pepper",
          "흑후추",
          "variant_only"
        ],
        [
          "lime juice",
          "라임즙",
          "variant_only"
        ],
        [
          "chili",
          "고추",
          "variant_only"
        ],
        [
          "chili sauce",
          "칠리소스",
          "variant_only"
        ],
        [
          "fried breadsticks",
          "튀긴 빵",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005 P001",
      "core",
      "pork stock"
    ],
    [
      "P002",
      "unknown",
      "pork stock"
    ],
    [
      "P003",
      "possible",
      "dried squid"
    ],
    [
      "P008",
      "possible",
      "garlic oil"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_142",
  "name": "Cha kroeung",
  "scope": "캄보디아 육류·채소·옐로 크루엉 볶음 Cha kroeung",
  "country": "Wikipedia 해당 음식 및 정확한 지역 조리형에서 캄보디아 연결을 확인. 기원 주장과 현지 제공을 구별한다.",
  "limits": "원문 육류는 소·돼지·닭 대안이다. 생선소스 대신 프라혹을 쓰는 관계를 원문 범위의 필수 대안으로 기록. 양념 정의의 다른 고기 요리 재료는 상속하지 않는다.",
  "groups": [
    [
      "khCha",
      "118–120",
      [
        "meat",
        "vegetables",
        "yellow kroeung",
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
          "chicken",
          "닭고기",
          "variant_only"
        ],
        [
          "garlic",
          "마늘",
          "variant_only"
        ],
        [
          "white onions",
          "흰 양파",
          "variant_only"
        ],
        [
          "bell peppers",
          "피망",
          "variant_only"
        ],
        [
          "long beans",
          "긴콩",
          "variant_only"
        ],
        [
          "fish sauce",
          "생선소스",
          "variant_only"
        ],
        [
          "prahok",
          "프라혹",
          "variant_only"
        ],
        [
          "palm sugar",
          "야자당",
          "variant_only"
        ],
        [
          "kaffir lime leaves",
          "마크루트라임 잎",
          "variant_only"
        ],
        [
          "Asian basil",
          "아시아 바질",
          "variant_only"
        ],
        [
          "holy basil",
          "홀리바질",
          "variant_only"
        ],
        [
          "rice",
          "쌀밥",
          "variant_only"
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
      "P002",
      "possible",
      "beef"
    ],
    [
      "P003",
      "required_any_of",
      "fish sauce",
      "prahok"
    ],
    [
      "P008",
      "possible",
      "garlic"
    ]
  ],
  "refs": [
    "khPrahok"
  ],
  "requiredAlternatives": [
    {
      "groupId": "R43_WP7_AS_142_SEAFOOD_SEASONING",
      "names": [
        "fish sauce",
        "prahok"
      ],
      "expected": null,
      "sourceKey": "khCha",
      "reason": "원문120은 생선소스 대신 프라혹을 쓴다고 명시. 이 설명된 볶음형의 양념 대안이며 두 종류 모두 생선 원료다."
    }
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_143",
  "name": "Kampot pepper crab",
  "scope": "캄보디아 캄폿·켑의 게·초록 캄폿후추 볶음형",
  "country": "Wikipedia 해당 음식 및 정확한 지역 조리형에서 캄보디아 연결을 확인. 기원 주장과 현지 제공을 구별한다.",
  "limits": "기존 게/초록후추 기록 조리형을 유지하고 오징어/새우 대체형과 검은후추형은 구별. 과거 마늘·파 필수 판정을 같은 원문으로 재확인. 양념 추가 원료 미확인.",
  "groups": [
    [
      "khCrab",
      "108–118",
      [
        "crab",
        "green Kampot peppercorns",
        "fish sauce",
        "garlic",
        "spring onions",
        [
          "palm sugar",
          "야자당",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 P003",
      "core",
      "crab"
    ],
    [
      "P008",
      "core",
      "garlic",
      "spring onions"
    ],
    [
      "E005 P001 P002",
      "unknown",
      "fish sauce"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_144",
  "name": "Samlor machu kroeung sach ko",
  "scope": "캄보디아 Samlor machu kroeung sach ko 소 안심 신맛 국물형",
  "country": "Wikipedia 해당 음식 및 정확한 지역 조리형에서 캄보디아 연결을 확인. 기원 주장과 현지 제공을 구별한다.",
  "limits": "소 안심형을 돼지갈비/코코넛·돼지형과 구별. 생선소스 and/or 프라혹은 최소 한 가지가 포함되는 원문 대안이며 동시에 쓸 수도 있다. 옐로 크루엉 파류는 정확한 페이스트 정의와 대조한 가능 성분이고 제품별 완결 배합은 미확인.",
  "groups": [
    [
      "khSamlor",
      "Types134",
      [
        "beef tenderloin",
        "yellow kroeung",
        "water spinach",
        [
          "fish sauce",
          "생선소스",
          "variant_only"
        ],
        [
          "prahok",
          "프라혹",
          "variant_only"
        ],
        [
          "green beans",
          "껍질콩",
          "variant_only"
        ],
        [
          "eggplants",
          "가지",
          "variant_only"
        ]
      ]
    ],
    [
      "khKroeung",
      "Yellow168",
      [
        [
          "garlic in yellow kroeung",
          "옐로 크루엉의 마늘",
          "variant_only"
        ],
        [
          "shallot in yellow kroeung",
          "옐로 크루엉의 샬롯",
          "variant_only"
        ],
        [
          "turmeric in yellow kroeung",
          "옐로 크루엉의 강황",
          "variant_only"
        ],
        [
          "lemongrass in yellow kroeung",
          "옐로 크루엉의 레몬그라스",
          "variant_only"
        ],
        [
          "galangal in yellow kroeung",
          "옐로 크루엉의 갈랑갈",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005 P002",
      "core",
      "beef tenderloin"
    ],
    [
      "P003",
      "required_any_of",
      "fish sauce",
      "prahok"
    ],
    [
      "P008",
      "possible",
      "garlic in yellow kroeung"
    ],
    [
      "P001",
      "unknown",
      "yellow kroeung"
    ]
  ],
  "refs": [
    "khPrahok"
  ],
  "requiredAlternatives": [
    {
      "groupId": "R43_WP7_AS_144_SEAFOOD_SEASONING",
      "names": [
        "fish sauce",
        "prahok"
      ],
      "expected": null,
      "sourceKey": "khSamlor",
      "reason": "Types134의 fish sauce and/or prahok. 이 소 안심형의 명시된 성분은 최소 한 종류이며 두 종류 동시 사용도 가능하다. 각 성분을 독립 필수로 고정하지 않음."
    }
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP9_AS_015",
  "name": "Cambodian beef lok lak",
  "scope": "Wikipedia Popularity 절의 현재 캄보디아형: 저렴한 쇠고기를 길쭉하게 썰고 중국식 굴소스를 사용. 베트남 정육면체 볶음 원본의 채소·소스 성분을 상속하지 않음.",
  "country": "Wikipedia 해당 음식 및 정확한 지역 조리형에서 캄보디아 연결을 확인. 기원 주장과 현지 제공을 구별한다.",
  "limits": "기존 현재 캄보디아형을 유지하고 베트남 원본 양념·초기 버터형은 상속하지 않는다. 씨엠립 수업의 sliced beef/oyster sauce 형태를 별도 예시로 확인. 중국식 굴소스는 제품 미지정으로 해산물 가능 충돌이며 버섯 대체품의 부재를 추정하지 않는다. 레시피의 soy dish는 소스 그릇을 뜻하므로 간장 재료로 세지 않음.",
  "groups": [
    [
      "khLok",
      "Popularity148",
      [
        "beef",
        "Chinese oyster sauce"
      ]
    ],
    [
      "khSchoolLok",
      "61–96",
      [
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
        ],
        [
          "cooking oil",
          "식용유",
          "variant_only"
        ],
        [
          "tomato ketchup",
          "토마토케첩",
          "variant_only"
        ],
        [
          "lettuce",
          "상추",
          "variant_only"
        ],
        [
          "lime juice",
          "라임즙",
          "variant_only"
        ],
        [
          "rice",
          "쌀밥",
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
      "P001",
      "unknown",
      "Chinese oyster sauce"
    ],
    [
      "P003",
      "possible",
      "Chinese oyster sauce"
    ],
    [
      "P008",
      "possible",
      "garlic"
    ]
  ],
  "refs": [
    "khOyster",
    "khSchoolAbout",
    "khSchoolClasses"
  ],
  "readDate": "2026-11-18",
  "unknown": ""
})
];

