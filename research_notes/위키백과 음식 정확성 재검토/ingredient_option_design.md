# 재료 옵션을 위한 분리 설계 제안

2026-10-30. 기존 119개 식이 옵션과 데이터 계약은 유지한다. 이 문서는 앞으로 재료 선택을 붙이기 위한 관계와 처리 원칙이며, UI·필터 코드·실제 식당 판정은 구현하지 않았다.

## 음식과 재료를 어떤 단위로 연결할까?

### Takeaway
음식명, 출처가 설명한 구성, 재료 진술, 재료 개념을 서로 다른 엔터티로 둔다. 한 음식에 여러 나라 연결과 여러 조리형을 허용하며, 별칭만 늘었다고 음식 수나 추첨권을 늘리지 않는다.

### Cited Findings
- 로티잘라의 반죽은 유제품 우유 **또는** 코코넛밀크를 사용한다. 두 원료를 모두 필수로 풀어쓰면 잘못된 제외 판정이 생긴다. — [Roti jala](https://en.wikipedia.org/wiki/Roti_jala)
- 일반 적두밥 문서는 중국 hongdou fan, 일본 sekihan, 한국 patbap을 함께 다루고 각각의 구성 차이를 설명한다. 같은 문서를 쓴다는 이유만으로 동일 레시피의 별칭으로 묶을 수 없다. — [Red bean rice](https://en.wikipedia.org/wiki/Red_bean_rice)

### Inferences
| 관계/테이블 | 보존할 내용 |
|---|---|
| food | 고정 ID, 대표 이름, 음식군·음식·변형 관계 |
| food_country | country, 관계 유형(origin/traditional/regional/current serving/related variation), 근거, 비독점성 |
| composition | food ID, 명명 변형, 나라·지역·시대·제공 맥락, 원 출처, 부분 구성 여부 |
| ingredient_assertion | composition ID, 원문 재료명, 원문 presence, 형태·부위·역할, 개념 연결 상태, 근거, 검토 상태 |
| ingredient_concept | 기본 개념 ID와 이름. 확인된 동의어만 병합하며 원료·가공품·부분·제품을 구별 |
| ingredient_alias | 언어·표기·지역·범위, exact/proposed 관계, 근거; 원문 표기는 덮어쓰지 않음 |
| composition_choice | choice_group_id, operator=OR, requiredness, 대안 assertion ID, 구성·국가·변형 scope |
| ingredient_group_membership | 탐색용 대분류와 편집 검토 상태. 알레르기·제외 규칙을 상속시키지 않음 |
| source / evidence | URL, 열람일, 관찰한 판본 또는 null, 실제 읽은 위치, 짧은 요약, 접근 상태 |
| user_ingredient_constraint | ingredient concept/미해결 원문, exclude/require/prefer, hard/soft, 범위·매개변수·버전 |
| preset_rule_mapping | 기존 식이 옵션 ID와 검증된 원료 predicate를 별도 연결. 사용자 재료 설정과 합쳐 저장하지 않음 |

### Gaps
현재 원문 재료 용어는 개념 후보다. 고유 용어 수를 고유 재료 수로 부르지 않는다. 알려지지 않은 원료종·부위·제조 방식은 null 또는 unresolved로 남기고, 전체 분류 체계나 동의어 사전 검증 완료를 주장하지 않는다.

## 선택 재료와 복합 원료는 어떻게 보존할까?

### Takeaway
presence(core/typical/optional/variant_only)와 대안 관계는 독립 필드다. 조리형에 명시된 필수 재료를 음식명 전체 또는 실제 메뉴의 필수 재료로 승격하지 않는다.

### Cited Findings
- 아게다시두부의 전분 코팅은 감자전분 또는 옥수수전분이다. 두 가지 독립 필수 재료가 아니며, 코팅 자체가 임의 생략 가능하다는 뜻도 아니다. — [Agedashi dōfu](https://en.wikipedia.org/wiki/Agedashi_dōfu)
- 스리랑카 코투와 인도 kothu parotta는 관련 조리지만 사용하는 빵을 구별한다. — [Kottu](https://en.wikipedia.org/wiki/Kottu)
- 포피아의 재료 구성은 판매자·지역별로 달라진다. — [Popiah](https://en.wikipedia.org/wiki/Popiah)

### Inferences
- 원 재료 진술을 유지한 채 `proposed_presence`와 `proposed_choice_group`를 교정안으로 둔다. 적용하려면 새 구성 버전과 영향 판정을 함께 만든다.
- `chicken or quail`은 원문 진술 하나를 보존하고 두 대안의 후보 개념을 연결한다. 특정 원료 필수 충돌은 모든 허용 대안이 조건과 충돌하거나, 선택한 명명 구성에 해당 원료가 확정될 때만 유지한다.
- `fish sauce`, `dashi`, `stock`, `curry paste`는 복합 원료 노드로 보존한다. 본문이 밝힌 하위 원료만 별도 assertion으로 연결하며 이름에 없는 우유·밀·새우·육수를 추측해 채우지 않는다. 하위 원료 미확인은 부재가 아니다.
- 기본 원료, 부위/형태(가루·잎·뿌리), 가공(발효·건조), 조리(튀김·찜), 음식 내 역할(반죽·속·고명·곁들임), presence를 분리한다. 원문에 없으면 미확정 상태를 유지한다.
- 대분류 후보는 grains_and_starches, legumes, vegetables, fruits, nuts_and_seeds, fungi, meat, poultry, fish, crustaceans, molluscs, eggs, dairy, fats_and_oils, herbs_and_spices, sweeteners, beverages_and_alcohol, composite_sauces_and_seasonings, mixed_or_unspecified, other다. 이는 화면 탐색용이며 의학·알레르기·종교 규칙이 아니다.

### Gaps
복합 원료의 전 성분, 실제 제품 배합, 교차접촉, 인증, 양·잔존 단백질·개인 내성은 이 조사로 확인하지 않았다. 별도 근거 없이는 생성하거나 추정하지 않는다.

## 사용자의 제외·필수·선호는 어떻게 다르게 평가할까?

### Takeaway
`exclude`는 해당 재료를 피하려는 조건, `require`는 반드시 포함되길 원하는 조건, `prefer`는 선호 순서다. 서로 다른 의미를 하나의 토글로 합치지 않는다.

### Cited Findings
이 절은 기존 [option_catalog.json](</Users/jeongyun_shin/foreigner_bm/research_notes/음식 룰렛 식이 규칙과 데이터/option_catalog.json>)과 [food_data_contract.json](</Users/jeongyun_shin/foreigner_bm/research_notes/음식 룰렛 식이 규칙과 데이터/food_data_contract.json>)의 TRUE/FALSE/UNKNOWN·hard/soft·범위 보존 규약을 잇는 설계 제안이다. 새로운 음식 사실이나 임상 적합성 근거를 추가하는 절이 아니다.

### Inferences
| 설정 | 처리 제안 |
|---|---|
| exclude | 확정된 해당 구성의 충돌은 제외. 선택·대안·미확인 복합 성분은 UNKNOWN으로 구별하며 임의 생략을 가정하지 않음 |
| require | 해당 구성에서 포함이 입증될 때만 충족. optional/typical이나 재료 목록 누락은 포함 또는 부재의 확정 근거가 아님 |
| prefer | hard 조건을 모두 통과한 후보의 순서·확률에만 반영. 금지 조건이나 UNKNOWN을 해제하지 않음 |

식이 프리셋과 사용자 재료 조건은 각각 활성 constraint instance로 보존한다. 같은 재료에 exclude와 require가 동시에 있으면 설정 충돌로 표시하고 조용히 취소하지 않는다. 새 근거·별칭 병합·조리형 변경은 관련 평가의 재검토를 유발한다. 현재 Wikipedia의 부분 구성만으로 새 TRUE나 production eligibility를 만들지 않는다. 명시적 조건 없는 음식 탐색도 특정 식이 적합성 배지를 뜻하지 않는다.

### Gaps
사용자에게 보여줄 최종 용어, 대분류 선택 경험, 동의어 승인 방식, 지원 범위는 후속 결정 사항이다. 기존 119개 목록을 재정의하지 않았으며, 옵션 UI나 운영 필터에 자동 반영하지 않았다.
