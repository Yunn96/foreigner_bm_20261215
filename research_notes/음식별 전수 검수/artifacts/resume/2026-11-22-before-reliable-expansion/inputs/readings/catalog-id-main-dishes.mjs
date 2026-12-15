import {makeFood,ingredientGroup as group} from './record.mjs';
export const sources={
  "idCBalap": [
    "https://en.wikipedia.org/wiki/Lontong_balap",
    "en",
    "도입·본문 구성",
    "수라바야 론통발랍의 밥떡·숙주·두부·렌토·샬롯·새우 페이스트를 확인했다. 단일 출처 경고는 남긴다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "idCPecel": [
    "https://en.wikipedia.org/wiki/Pecel_lele",
    "en",
    "도입·Preparation and serving",
    "튀긴 메기, 밥·채소 곁들임, 새우 삼발과 땅콩형을 분리했다. 채소 pecel과 다른 음식이다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "idCSate": [
    "https://id.wikipedia.org/wiki/Sate_Madura",
    "id",
    "도입·조리/지역 문단",
    "닭 사테를 검토한다. 땅콩 또는 캔들넛 소스, 페티스·샬롯을 구분하며 숯에 뿌리는 라임은 음식 재료로 세지 않는다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "idCSotoM": [
    "https://id.wikipedia.org/wiki/Soto_Madura",
    "id",
    "도입·각 지역별 Soto 목록",
    "쇠고기형 외 닭고기형, 달걀·파류·코코넛 밀크·생선 페티스를 지역별로 구분했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "idCMieA": [
    "https://en.wikipedia.org/wiki/Mie_aceh",
    "en",
    "Ingredients·Variations",
    "육류와 해산물 선택, 국수·채소·양념과 국물/볶음형을 확인했다. 종교 인증으로 확대하지 않는다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "idCAsamQuality": [
    "https://en.wikipedia.org/wiki/Asam_pedas",
    "en",
    "상단 품질 경고",
    "2026년 11월 LLM 작성 의심 경고를 확인했다. 이 문서의 새 재료 설명은 판정 근거로 채택하지 않는다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "idCSotoP": [
    "https://en.wikipedia.org/wiki/Soto_Padang",
    "en",
    "도입·본문",
    "맑은 고기국, 대개 쇠고기, 감자·당면·양파, 선택 달걀과 파류 고명을 읽었다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "idCKetupat": [
    "https://en.wikipedia.org/wiki/Ketupat",
    "en",
    "Ketupat sayur 및 Padang 사진 설명",
    "밥떡과 코코넛 채소국, 달걀·지라 렌당 곁들임의 기존 범위를 유지한다. 다른 ketupat 요리 재료는 옮기지 않는다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "idCGeprek": [
    "https://en.wikipedia.org/wiki/Ayam_geprek",
    "en",
    "도입·Origins·Popularity and variations",
    "이름에 ayam이 포함된 닭고기형만 검토했다. 다른 동물/채식 geprek 및 ayam penyet와 비교한 팜유 설명을 합치지 않는다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "idCBakar": [
    "https://en.wikipedia.org/wiki/Ayam_bakar",
    "en",
    "Marination and spices·Variants",
    "닭구이와 자바 양념·지역 차이, 삼발테라시/케찹 곁들임을 구분했다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "idCIga": [
    "https://en.wikipedia.org/wiki/Iga_penyet",
    "en",
    "본문 첫 문단",
    "쇠갈비와 테라시 삼발·생채소·밥을 확인했다. 전체 양념 배합은 미확정이다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "idCGepuk": [
    "https://en.wikipedia.org/wiki/Gepuk",
    "en",
    "Ingredients and cooking method",
    "순다 쇠고기 조리법의 마늘·샬롯·코코넛 밀크·기름·향신료를 분리했다. 사진의 별도 오징어 반찬은 넣지 않는다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "idCCelor": [
    "https://en.wikipedia.org/wiki/Mie_celor",
    "en",
    "도입·본문",
    "코코넛 밀크와 새우 육수, 생/건새우 대안 및 달걀·파류를 읽었다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "idCBuntut": [
    "https://en.wikipedia.org/wiki/Oxtail_soup",
    "en",
    "Indonesian oxtail soup",
    "인도네시아 꼬리곰탕과 볶음 변형만 확인했다. 영어권 햄·베이컨·포트와인 설명은 제외한다.",
    "Wikipedia contributors",
    "2026-11-18"
  ],
  "idCAsamBook": [
    "https://kemlu.go.id/files-service/storage/repositori/72949/172785247866fcefbe088c1_20230103_Adiboga_Ebook.pdf",
    "id",
    "Handrawina Adiboga Nusantara: 판권 PDF p.2; Ikan Asam Padeh 인쇄 p.69/PDF p.82",
    "공식 공개 PDF를 내려받아 텍스트와 두 페이지 렌더를 직접 대조했다. 미낭카바우 생선형·바다생선 예시·양념 국물만 설명하며 상세 레시피가 아니다. 인접 요리 양념은 전용하지 않는다.",
    "인도네시아 외교부와 Indonesian Gastronomy Community 공동 제작(2022); 판권에 외교부 인쇄·배포 및 IGC 발행 명시",
    "2026-11-18"
  ],
  "idCAsamNyarai": [
    "https://jadesta.kemenpar.go.id/paket/asam_padeh_ikan_panjang",
    "id",
    "Asam Padeh Ikan Panjang 소개 두 문단 및 관광부 푸터",
    "Nyarai 마을의 민물장어형과 asam kandih/gelugur, 고추·토마토·기타 미상 양념을 확인했다. 마을 제공 관광상품 설명이며 전체 레시피·독립 인증이 아니다.",
    "인도네시아 관광부 Jadesta 공식 플랫폼, Desa Wisata Nyarai 제공; 푸터 Kementerian Pariwisata Republik Indonesia 확인",
    "2026-11-18"
  ],
  "idCAsamPadang": [
    "https://padang.go.id/berita/di-idul-adha-warga-diimbau-tidak-mengonsumsi-daging-secara-berlebihan",
    "id",
    "2026-05-27, 본문 첫 문단과 asam padeh 조리 제안 문단",
    "파당시 보건당국이 제사 육류(쇠고기·염소) 문맥에서 asam padeh로 조리할 수 있다고 명시했다. 고기 조리형의 존재/제안 근거이며 전체 레시피·실제 이용 빈도·개별 종의 필수 사용을 증명하지 않는다. 건강효과는 채택하지 않는다.",
    "Pemerintah Kota Padang, IKP Diskominfo; 인용 발행 주체 Dinas Kesehatan Kota Padang 확인",
    "2026-11-18"
  ]
};
export const foods=[
makeFood({
  "id": "WP7_AS_074",
  "name": "Lontong balap",
  "country": "명시된 인도네시아 지역·음식 설명을 확인했다. 목적지의 모든 업소가 같은 조리법을 쓰는지는 미확정.",
  "scope": "수라바야 론통발랍의 밥떡·두부·숙주와 명시된 새우 페티스형",
  "limits": "단일 출처 경고, 렌토/소스 배합 및 업소 변형 미확정.",
  "groups": [
    [
      "idCBalap",
      "본문 구성",
      [
        "rice cakes",
        "bean sprouts",
        "tofu",
        [
          "lentho black-eyed pea fritters",
          "동부콩 렌토 튀김",
          "variant_only"
        ],
        [
          "sweet soy sauce",
          "단 간장",
          "variant_only"
        ]
      ]
    ],
    [
      "idCBalap",
      "본문의 명시된 양념",
      [
        [
          "shrimp paste (lontong balap petis)",
          "론통발랍 새우 페이스트",
          "core"
        ],
        [
          "fried shallots (lontong balap)",
          "론통발랍 튀긴 샬롯",
          "core"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 P003",
      "core",
      "shrimp paste (lontong balap petis)"
    ],
    [
      "P008",
      "core",
      "fried shallots (lontong balap)"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": "E005 P001 P002"
}),
makeFood({
  "id": "WP7_AS_075",
  "name": "Pecel lele",
  "country": "명시된 인도네시아 지역·음식 설명을 확인했다. 목적지의 모든 업소가 같은 조리법을 쓰는지는 미확정.",
  "scope": "라몽안의 튀긴 메기와 삼발·밥 곁들임",
  "limits": "템페·두부·땅콩은 곁들임/변형이다. 삼발과 튀김유의 상세 배합, 다른 식당 형태 미확정.",
  "groups": [
    [
      "idCPecel",
      "도입·곁들임",
      [
        "catfish",
        "rice",
        "sambal",
        [
          "tempeh accompaniment",
          "템페 곁들임",
          "variant_only"
        ],
        [
          "fried tofu accompaniment",
          "튀긴 두부 곁들임",
          "variant_only"
        ],
        [
          "raw vegetables (lalapan)",
          "생채소 곁들임",
          "variant_only"
        ],
        [
          "shrimp in sambal terasi",
          "삼발테라시 새우",
          "variant_only"
        ],
        [
          "peanut sambal variant",
          "땅콩 삼발 변형",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 P003",
      "core",
      "catfish"
    ],
    [
      "P008",
      "unknown",
      "sambal"
    ]
  ],
  "presence": {
    "rice": "variant_only"
  },
  "readDate": "2026-11-18",
  "unknown": "E005 P001 P002"
}),
makeFood({
  "id": "WP7_AS_076",
  "name": "Sate ayam Madura",
  "country": "명시된 인도네시아 지역·음식 설명을 확인했다. 목적지의 모든 업소가 같은 조리법을 쓰는지는 미확정.",
  "scope": "마두라 사테 중 닭고기 ayam 조리형",
  "limits": "염소 사테와 숯 연료/숯에 뿌리는 라임을 합치지 않는다. 땅콩 외 캔들넛 소스가 있으며 페티스의 이 조리형 원료는 미상.",
  "groups": [
    [
      "idCSate",
      "도입·땅콩/캔들넛 차이",
      [
        "chicken",
        "peanut sauce",
        [
          "candlenut sauce (Madura alternative)",
          "마두라 캔들넛 소스 대안",
          "variant_only"
        ],
        [
          "petis (Madura sauce)",
          "마두라 소스 페티스",
          "variant_only"
        ],
        [
          "shallot (Madura sauce)",
          "마두라 소스 샬롯",
          "variant_only"
        ],
        [
          "sweet soy sauce (Pamekasan)",
          "파메카산 단 간장",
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
      "shallot (Madura sauce)"
    ],
    [
      "P001 P002 P003",
      "unknown",
      "petis (Madura sauce)"
    ]
  ],
  "presence": {
    "peanut sauce": "variant_only"
  },
  "refs": [
    "idBPetis"
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_077",
  "name": "Soto Madura",
  "country": "명시된 인도네시아 지역·음식 설명을 확인했다. 목적지의 모든 업소가 같은 조리법을 쓰는지는 미확정.",
  "scope": "마두라 소토의 쇠고기·닭고기 및 명명된 지역 조리형",
  "limits": "한 지역의 양념/고명을 전체의 필수로 보지 않는다. Sumenep·Pamekasan·Bangkalan·Sabreng·Campur 범위이며 내장 종과 모든 소스 배합은 미확정.",
  "groups": [
    [
      "idCSotoM",
      "도입과 지역별 설명",
      [
        "beef",
        [
          "boiled egg (Soto Madura)",
          "소토마두라 삶은 달걀",
          "variant_only"
        ],
        [
          "fried potato",
          "튀긴 감자",
          "variant_only"
        ],
        [
          "bean sprouts (Madura)",
          "마두라 숙주",
          "variant_only"
        ],
        [
          "garlic (Madura)",
          "마두라 마늘",
          "variant_only"
        ],
        [
          "shallot (Madura)",
          "마두라 샬롯",
          "variant_only"
        ],
        [
          "ginger (Madura)",
          "마두라 생강",
          "variant_only"
        ],
        [
          "turmeric (Madura)",
          "마두라 강황",
          "variant_only"
        ],
        [
          "galangal (Madura)",
          "마두라 갈랑갈",
          "variant_only"
        ],
        [
          "candlenut (Madura)",
          "마두라 캔들넛",
          "variant_only"
        ],
        [
          "coriander (Madura)",
          "마두라 고수씨",
          "variant_only"
        ],
        [
          "kaffir lime (Madura)",
          "마두라 카피르라임",
          "variant_only"
        ],
        [
          "chicken (Pamekasan/Bangkalan)",
          "파메카산·방칼란 닭고기",
          "variant_only"
        ],
        [
          "glass noodles (Pamekasan)",
          "파메카산 당면",
          "variant_only"
        ],
        [
          "cassava (Sumenep)",
          "수메넵 카사바",
          "variant_only"
        ],
        [
          "rice vermicelli (Sumenep)",
          "수메넵 쌀국수",
          "variant_only"
        ],
        [
          "scallion (Sumenep)",
          "수메넵 파",
          "variant_only"
        ],
        [
          "peanut (Sumenep sauce)",
          "수메넵 소스 땅콩",
          "variant_only"
        ],
        [
          "unripe banana (Sumenep sauce)",
          "수메넵 소스 덜 익은 바나나",
          "variant_only"
        ],
        [
          "fish petis (Sabreng)",
          "사브렝 생선 페티스",
          "variant_only"
        ],
        [
          "coconut milk (Campur)",
          "참푸르 코코넛 밀크",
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
      "fish petis (Sabreng)"
    ],
    [
      "P008",
      "possible",
      "garlic (Madura)"
    ]
  ],
  "presence": {
    "beef": "variant_only"
  },
  "readDate": "2026-11-18",
  "unknown": "P001"
}),
makeFood({
  "id": "WP7_AS_078",
  "name": "Mie Aceh",
  "country": "명시된 인도네시아 지역·음식 설명을 확인했다. 목적지의 모든 업소가 같은 조리법을 쓰는지는 미확정.",
  "scope": "아체 국수의 국물·볶음형과 육류/해산물 선택",
  "limits": "육류/해산물 목록이 모든 조리형을 닫힌 대안으로 증명하지 않으므로 대안 전체 필수 판정을 만들지 않는다. 인용 부족 경고와 육수 배합 공백을 남긴다.",
  "groups": [
    [
      "idCMieA",
      "Ingredients 및 Variations",
      [
        "noodles",
        [
          "beef (Mie Aceh option)",
          "미아체 쇠고기 선택",
          "variant_only"
        ],
        [
          "goat meat (Mie Aceh)",
          "미아체 염소고기",
          "variant_only"
        ],
        [
          "lamb or mutton (Mie Aceh)",
          "미아체 양고기",
          "variant_only"
        ],
        [
          "shrimp (Mie Aceh option)",
          "미아체 새우 선택",
          "variant_only"
        ],
        [
          "crab (Mie Aceh option)",
          "미아체 게 선택",
          "variant_only"
        ],
        [
          "bean sprouts (Mie Aceh)",
          "미아체 숙주",
          "variant_only"
        ],
        [
          "tomato (Mie Aceh)",
          "미아체 토마토",
          "variant_only"
        ],
        [
          "cabbage (Mie Aceh)",
          "미아체 양배추",
          "variant_only"
        ],
        [
          "celery (Mie Aceh)",
          "미아체 셀러리",
          "variant_only"
        ],
        [
          "black pepper (Mie Aceh)",
          "미아체 후추",
          "variant_only"
        ],
        [
          "chili (Mie Aceh)",
          "미아체 고추",
          "variant_only"
        ],
        [
          "cardamom (Mie Aceh)",
          "미아체 카다멈",
          "variant_only"
        ],
        [
          "caraway (Mie Aceh)",
          "미아체 캐러웨이",
          "variant_only"
        ],
        [
          "cumin (Mie Aceh)",
          "미아체 커민",
          "variant_only"
        ],
        [
          "star anise (Mie Aceh)",
          "미아체 팔각",
          "variant_only"
        ],
        [
          "peanut garnish (Mie Aceh)",
          "미아체 땅콩 고명",
          "variant_only"
        ],
        [
          "scallion (Mie Aceh)",
          "미아체 파",
          "variant_only"
        ],
        [
          "fried shallot (Mie Aceh)",
          "미아체 튀긴 샬롯",
          "variant_only"
        ]
      ]
    ],
    [
      "idCMieA",
      "명시된 bumbu",
      [
        [
          "garlic (Mie Aceh bumbu)",
          "미아체 양념 마늘",
          "core"
        ],
        [
          "shallot (Mie Aceh bumbu)",
          "미아체 양념 샬롯",
          "core"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005 P002",
      "possible",
      "beef (Mie Aceh option)"
    ],
    [
      "P003",
      "possible",
      "shrimp (Mie Aceh option)"
    ],
    [
      "P008",
      "core",
      "garlic (Mie Aceh bumbu)"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": "P001"
}),
makeFood({
  "id": "WP7_AS_079",
  "name": "Asam padeh",
  "country": "Wikipedia Indonesian cuisine의 파당 설명과 외교부/IGC의 미낭카바우 생선형, 관광부 Nyarai 지역 설명을 확인했다.",
  "scope": "인도네시아 아삼파데의 문서화된 생선형·Nyarai 장어형과 파당 공공기관의 고기 조리 제안",
  "limits": "Asam pedas 영어 문서의 LLM 작성 의심 경고로 새 성분 주장은 채택하지 않았다. 인도네시아어 문서 429, 교육부 식재료 교재 연결 실패는 확인 완료로 세지 않는다. 외교부 책은 생선형 소개, 관광부는 마을 제공 부분 구성, 파당시는 고기 조리 제안이며 어느 것도 전체 레시피/모든 변형/건강 인증이 아니다. 생선을 모든 형태의 필수로 고정하지 않으며 육류의 개별 종과 미상 양념은 보류한다.",
  "groups": [
    [
      "idBCuisine",
      "Padang food의 asam padeh 생선형",
      [
        "fish"
      ]
    ],
    [
      "idCAsamBook",
      "인쇄 p.69/PDF p.82 Ikan Asam Padeh",
      [
        [
          "sea fish (public Minangkabau example)",
          "공공자료 미낭카바우 바다생선 예시",
          "variant_only"
        ]
      ]
    ],
    [
      "idCAsamNyarai",
      "Asam Padeh Ikan Panjang 소개",
      [
        [
          "freshwater eel (Nyarai)",
          "냐라이 민물장어",
          "variant_only"
        ],
        [
          "asam kandih (Nyarai option)",
          "냐라이 아삼칸디 대안",
          "variant_only"
        ],
        [
          "asam gelugur (Nyarai option)",
          "냐라이 아삼겔루구르 대안",
          "variant_only"
        ],
        [
          "chili (Nyarai)",
          "냐라이 고추",
          "variant_only"
        ],
        [
          "tomato (Nyarai)",
          "냐라이 토마토",
          "variant_only"
        ],
        [
          "unspecified spices (Nyarai)",
          "냐라이 미상 향신료",
          "variant_only"
        ]
      ]
    ],
    [
      "idCAsamPadang",
      "육류 문맥의 asam padeh 조리 제안",
      [
        [
          "meat (Padang public preparation suggestion)",
          "파당 공공기관 조리 제안의 육류",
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
      "meat (Padang public preparation suggestion)"
    ],
    [
      "P001 P002",
      "unknown",
      "meat (Padang public preparation suggestion)"
    ],
    [
      "P008",
      "unknown",
      "unspecified spices (Nyarai)"
    ]
  ],
  "presence": {
    "fish": "variant_only"
  },
  "refs": [
    "idCAsamQuality"
  ],
  "readDate": "2026-11-18",
  "unknown": ""
}),
makeFood({
  "id": "WP7_AS_080",
  "name": "Soto Padang",
  "country": "명시된 인도네시아 지역·음식 설명을 확인했다. 목적지의 모든 업소가 같은 조리법을 쓰는지는 미확정.",
  "scope": "파당 맑은 고기국과 주로 쇠고기를 쓰는 설명",
  "limits": "usually beef를 모든 조리형 쇠고기로 고정하지 않는다. 감자 패티·고명·국물 전체 성분과 고기 종 미확정.",
  "groups": [
    [
      "idCSotoP",
      "본문 구성",
      [
        "meat broth",
        [
          "beef (usual Soto Padang)",
          "일반 소토파당 쇠고기",
          "variant_only"
        ],
        [
          "onion (Soto Padang)",
          "소토파당 양파",
          "variant_only"
        ],
        [
          "potato patties",
          "감자 패티",
          "variant_only"
        ],
        [
          "white vermicelli",
          "흰 당면",
          "variant_only"
        ],
        [
          "boiled egg (optional Soto Padang)",
          "소토파당 선택 삶은 달걀",
          "variant_only"
        ],
        [
          "celery (Soto Padang)",
          "소토파당 셀러리",
          "variant_only"
        ],
        [
          "scallion (Soto Padang)",
          "소토파당 파",
          "variant_only"
        ],
        [
          "fried shallot (Soto Padang)",
          "소토파당 튀긴 샬롯",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005",
      "core",
      "meat broth"
    ],
    [
      "P002",
      "possible",
      "beef (usual Soto Padang)"
    ],
    [
      "P001",
      "unknown",
      "meat broth"
    ],
    [
      "P008",
      "possible",
      "onion (Soto Padang)"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": "P003"
}),
makeFood({
  "id": "WP7_AS_081",
  "name": "Katupek sayua",
  "country": "명시된 인도네시아 지역·음식 설명을 확인했다. 목적지의 모든 업소가 같은 조리법을 쓰는지는 미확정.",
  "scope": "미낭카바우/파당 katupek sayua의 밥떡·채소국과 선택 곁들임",
  "limits": "기존 달걀·지라 렌당 가능/종 미확인 판정과 근거 ID 순서를 유지한다. 다른 ketupat 조리형의 생선·양념을 전용하지 않으며 크루푹·국물 세부 성분 미확정.",
  "groups": [
    [
      "idCKetupat",
      "Ketupat sayur 및 지라 렌당 사진",
      [
        "rice cakes",
        "vegetables",
        "spiced boiled egg garnish",
        "spleen rendang accompaniment",
        [
          "coconut milk soup (katupek)",
          "카투펙 코코넛 밀크 국물",
          "variant_only"
        ],
        [
          "chayote (katupek option)",
          "카투펙 차요테 선택",
          "variant_only"
        ],
        [
          "unripe jackfruit (katupek option)",
          "카투펙 덜 익은 잭프루트 선택",
          "variant_only"
        ],
        [
          "cooked tofu (katupek)",
          "카투펙 익힌 두부",
          "variant_only"
        ],
        [
          "krupuk (katupek accompaniment)",
          "카투펙 크루푹 곁들임",
          "variant_only"
        ],
        [
          "fiddlehead greens (gulai pakis)",
          "굴라이파키스 고사리순",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E003",
      "possible",
      "spiced boiled egg garnish",
      "spleen rendang accompaniment"
    ],
    [
      "E002 E004",
      "possible",
      "spleen rendang accompaniment"
    ],
    [
      "E005 P001 P002",
      "unknown",
      "spleen rendang accompaniment"
    ],
    [
      "P003",
      "unknown",
      "krupuk (katupek accompaniment)"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": "P008"
}),
makeFood({
  "id": "WP7_AS_168",
  "name": "Ayam geprek",
  "country": "명시된 인도네시아 지역·음식 설명을 확인했다. 목적지의 모든 업소가 같은 조리법을 쓰는지는 미확정.",
  "scope": "욕야카르타 바삭한 닭튀김을 삼발에 으깨는 ayam geprek",
  "limits": "다른 이름의 육류/채식 geprek 및 penyet의 팜유 설명은 제외한다. 튀김옷·삼발의 달걀/젓갈/파류 등 상세 배합은 미확정.",
  "groups": [
    [
      "idCGeprek",
      "도입·닭고기형 변형",
      [
        "chicken",
        "batter",
        "sambal",
        [
          "mozzarella topping (ayam geprek)",
          "아얌게프렉 모차렐라 토핑",
          "variant_only"
        ],
        [
          "fried cabbage (ayam geprek)",
          "아얌게프렉 튀긴 양배추",
          "variant_only"
        ],
        [
          "green bird eye chili (sambal ijo)",
          "삼발이조 청양계 고추",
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
      "P003 P008",
      "unknown",
      "sambal"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": "P001 P002"
}),
makeFood({
  "id": "WP7_AS_169",
  "name": "Ayam bakar",
  "country": "명시된 인도네시아 지역·음식 설명을 확인했다. 목적지의 모든 업소가 같은 조리법을 쓰는지는 미확정.",
  "scope": "인도네시아 닭구이와 자바 양념·곁들임 조리형",
  "limits": "지역별 양념 차이를 보존한다. 테라시는 선택 삼발의 성분이며 모든 닭구이에 필수라고 하지 않는다.",
  "groups": [
    [
      "idCBakar",
      "Marination and spices",
      [
        "chicken",
        [
          "sweet soy marinade",
          "단 간장 양념",
          "variant_only"
        ],
        [
          "coconut oil marinade",
          "코코넛 오일 양념",
          "variant_only"
        ],
        [
          "shallot (ayam bakar)",
          "아얌바카르 샬롯",
          "variant_only"
        ],
        [
          "garlic (ayam bakar)",
          "아얌바카르 마늘",
          "variant_only"
        ],
        [
          "chili (ayam bakar)",
          "아얌바카르 고추",
          "variant_only"
        ],
        [
          "coriander (ayam bakar)",
          "아얌바카르 고수씨",
          "variant_only"
        ],
        [
          "tamarind (ayam bakar)",
          "아얌바카르 타마린드",
          "variant_only"
        ],
        [
          "candlenut (ayam bakar)",
          "아얌바카르 캔들넛",
          "variant_only"
        ],
        [
          "turmeric (ayam bakar)",
          "아얌바카르 강황",
          "variant_only"
        ],
        [
          "galangal (ayam bakar)",
          "아얌바카르 갈랑갈",
          "variant_only"
        ],
        [
          "terasi in sambal accompaniment",
          "곁들임 삼발의 테라시",
          "variant_only"
        ],
        [
          "cucumber accompaniment",
          "오이 곁들임",
          "variant_only"
        ],
        [
          "tomato accompaniment",
          "토마토 곁들임",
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
      "garlic (ayam bakar)"
    ],
    [
      "P003",
      "possible",
      "terasi in sambal accompaniment"
    ]
  ],
  "refs": [
    "idBTerasi"
  ],
  "readDate": "2026-11-18",
  "unknown": "P001 P002"
}),
makeFood({
  "id": "WP7_AS_171",
  "name": "Iga penyet",
  "country": "명시된 인도네시아 지역·음식 설명을 확인했다. 목적지의 모든 업소가 같은 조리법을 쓰는지는 미확정.",
  "scope": "인도네시아 이가페녯 쇠갈비와 테라시 삼발",
  "limits": "소스의 테라시 이외 상세 성분 및 육류 양념은 미확정. 식당마다의 부재는 추정하지 않는다.",
  "groups": [
    [
      "idCIga",
      "본문 첫 문단",
      [
        "beef ribs",
        "sambal",
        [
          "steamed rice (iga penyet accompaniment)",
          "이가페녯 밥 곁들임",
          "variant_only"
        ],
        [
          "raw vegetables (iga penyet lalab)",
          "이가페녯 생채소",
          "variant_only"
        ]
      ]
    ],
    [
      "idCIga",
      "명시된 sambal terasi",
      [
        [
          "terasi (iga penyet sambal)",
          "이가페녯 삼발 테라시",
          "core"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005 P002",
      "core",
      "beef ribs"
    ],
    [
      "P003",
      "core",
      "terasi (iga penyet sambal)"
    ],
    [
      "P008",
      "unknown",
      "sambal"
    ]
  ],
  "refs": [
    "idBTerasi"
  ],
  "readDate": "2026-11-18",
  "unknown": "P001"
}),
makeFood({
  "id": "WP7_AS_172",
  "name": "Empal gepuk",
  "country": "명시된 인도네시아 지역·음식 설명을 확인했다. 목적지의 모든 업소가 같은 조리법을 쓰는지는 미확정.",
  "scope": "서자바 순다식 쇠고기 게푹의 명시된 조리법",
  "limits": "사진의 별도 오징어 반찬은 포함하지 않는다. 기록한 조리법 밖의 변형과 소스 완결성은 미확정.",
  "groups": [
    [
      "idCGepuk",
      "Ingredients and cooking method",
      [
        "beef",
        [
          "chili (gepuk)",
          "게푹 고추",
          "variant_only"
        ],
        [
          "coriander (gepuk)",
          "게푹 고수씨",
          "variant_only"
        ],
        [
          "palm sugar (gepuk)",
          "게푹 야자설탕",
          "variant_only"
        ],
        [
          "lemongrass (gepuk)",
          "게푹 레몬그라스",
          "variant_only"
        ],
        [
          "galangal (gepuk)",
          "게푹 갈랑갈",
          "variant_only"
        ],
        [
          "Indonesian bay leaf (gepuk)",
          "게푹 인도네시아 월계수잎",
          "variant_only"
        ],
        [
          "coconut milk (gepuk)",
          "게푹 코코넛 밀크",
          "variant_only"
        ],
        [
          "turmeric water (gepuk)",
          "게푹 강황물",
          "variant_only"
        ],
        [
          "coconut oil (gepuk frying)",
          "게푹 튀김 코코넛유",
          "variant_only"
        ],
        [
          "fried shallot garnish (gepuk)",
          "게푹 튀긴 샬롯 고명",
          "variant_only"
        ]
      ]
    ],
    [
      "idCGepuk",
      "명시된 양념",
      [
        [
          "garlic (gepuk)",
          "게푹 마늘",
          "core"
        ],
        [
          "shallot (gepuk)",
          "게푹 샬롯",
          "core"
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
      "garlic (gepuk)"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": "P001 P003"
}),
makeFood({
  "id": "WP7_AS_174",
  "name": "Mie celor",
  "country": "명시된 인도네시아 지역·음식 설명을 확인했다. 목적지의 모든 업소가 같은 조리법을 쓰는지는 미확정.",
  "scope": "팔렘방 코코넛 밀크·새우 국수의 생/건새우 조리형",
  "limits": "새우 형태 차이를 유지하고 코코넛 밀크를 유제품으로 분류하지 않는다. 달걀·파 고명과 별도 삼발의 완전 배합 미확정.",
  "groups": [
    [
      "idCCelor",
      "도입·본문",
      [
        "wheat noodles",
        "coconut milk",
        "shrimp",
        [
          "bean sprouts (mie celor)",
          "미첼로르 숙주",
          "variant_only"
        ],
        [
          "hard boiled egg (mie celor)",
          "미첼로르 삶은 달걀",
          "variant_only"
        ],
        [
          "celery (mie celor)",
          "미첼로르 셀러리",
          "variant_only"
        ],
        [
          "scallion (mie celor)",
          "미첼로르 파",
          "variant_only"
        ],
        [
          "fried shallot (mie celor)",
          "미첼로르 튀긴 샬롯",
          "variant_only"
        ],
        [
          "dried shrimp powder topping",
          "건새우 가루 토핑",
          "variant_only"
        ],
        [
          "separate sambal (mie celor)",
          "미첼로르 별도 삼발",
          "variant_only"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 P003",
      "core",
      "shrimp"
    ],
    [
      "P008",
      "possible",
      "scallion (mie celor)"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": "E005 P001 P002"
}),
makeFood({
  "id": "WP7_AS_189",
  "name": "Indonesian sop buntut",
  "country": "명시된 인도네시아 지역·음식 설명을 확인했다. 목적지의 모든 업소가 같은 조리법을 쓰는지는 미확정.",
  "scope": "인도네시아 쇠꼬리 국물과 따로 국물을 내는 goreng 변형",
  "limits": "영어권 꼬리수프의 돼지 햄·베이컨·와인을 옮기지 않는다. 양념 전체 및 업소 변형 미확정.",
  "groups": [
    [
      "idCBuntut",
      "Indonesian oxtail soup",
      [
        "oxtail",
        "beef broth",
        "potatoes",
        "carrots",
        [
          "tomato (sop buntut)",
          "솝분툿 토마토",
          "variant_only"
        ],
        [
          "leek (sop buntut)",
          "솝분툿 리크",
          "variant_only"
        ],
        [
          "celery (sop buntut)",
          "솝분툿 셀러리",
          "variant_only"
        ],
        [
          "fried shallot (sop buntut)",
          "솝분툿 튀긴 샬롯",
          "variant_only"
        ],
        [
          "dried black mushroom (sop buntut)",
          "솝분툿 말린 검은버섯",
          "variant_only"
        ]
      ]
    ],
    [
      "idCBuntut",
      "인도네시아 조리법 양념",
      [
        [
          "garlic (sop buntut)",
          "솝분툿 마늘",
          "core"
        ],
        [
          "shallot (sop buntut seasoning)",
          "솝분툿 양념 샬롯",
          "core"
        ]
      ]
    ]
  ],
  "predicates": [
    [
      "E001 E002 E003 E004 E005 P002",
      "core",
      "oxtail"
    ],
    [
      "P008",
      "core",
      "garlic (sop buntut)"
    ]
  ],
  "readDate": "2026-11-18",
  "unknown": "P001 P003"
})
];

