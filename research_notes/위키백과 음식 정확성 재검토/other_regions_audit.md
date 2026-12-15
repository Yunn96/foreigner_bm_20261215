# 아프리카·아메리카·오세아니아 음식 정확성 재검토

검토일: 2026-10-30, Asia/Seoul. 대상은 원본 `primary_collection_region == 아프리카·아메리카·오세아니아`인 401개 음식이다. 새 음식은 추가하지 않았다.

## 1. 어떤 범위를 실제로 다시 읽고 대조했는가?

**Takeaway.** 401개 음식의 정체성, 기존 국가 관계 435개, 재료 주장 1,911개, 기존 FALSE 참조 평가 1,085개를 빠짐없이 기록했다. 알려진 Wikipedia URL 304개에 모두 접근했다. 이 중 302개는 서로 다른 primary URL이며, 294개 URL에서 실제로 표시된 본문·정보상자·음식별 목록 행을 읽었다. 나머지 10개 URL은 HTTP 429 9건과 404 1건이었다. 접근 실패를 우회하지 않았다.

**Cited Findings.** 세부 판정과 근거는 [other_regions_audit.json](</Users/jeongyun_shin/foreigner_bm/research_notes/위키백과 음식 정확성 재검토/other_regions_audit.json>)에 있다. 각 source observation은 URL, 날짜, 관찰 revision 또는 null, 실제 문단 위치, 상태를 가진다. 318개 observation 가운데 305개는 본문 일부 열람, 10개는 접근 실패, 3개는 최초 응답에서 실질 본문 표시를 얻지 못한 기록이다. 마지막 3개는 같은 단일 음식 문서의 필요한 문단을 보충 열람하여 별도 observation을 남겼다. 공유 cuisine/list 문서는 한 번씩 열어 해당 음식의 행이나 단락을 대조했다.

| 판정 대상 | 지원 | 수정 제안 | 불명확 | 접근 불가 | 합계 |
|---|---:|---:|---:|---:|---:|
| 음식 정체성 | 377 | 3 | 11 | 10 | 401 |
| 기존 국가 관계 | 399 | 0 | 24 | 12 | 435 |
| 기존 재료 주장 | 1,711 | 28 | 129 | 43 | 1,911 |

국가 관계는 최초 수집 국가뿐 아니라 원본의 부수 국가 연결도 모두 포함했다. 모든 음식·국가·재료 행에는 판정이 있으며 `not_reviewed`로 남은 행은 없다. 여기서 불명확은 **실제로 읽은 범위만으로 기존 주장을 충분히 지지하지 못했다**는 뜻이다. 실제 사실이 틀렸거나 문서 전체에 없다고 판정한 것이 아니다.

접근 실패로 원본을 보존하고 적용을 보류한 음식은 Empanada, Alfajor, Om Ali, Seffa, Miyar kuka, Chile relleno, Conti roll, Bacon and egg pie, Lolly cake, Boil-up이다. Miyar kuka의 기존 [Miyan_kuka URL](https://en.wikipedia.org/wiki/Miyan_kuka)은 404였고 나머지는 429였다. 뉴질랜드 cuisine 문서 실패는 다른 문서로 음식 구성을 확인한 Fish and chips·Sausage roll의 뉴질랜드 관계에도 별도 불확실성으로 남았다.

**Inferences.** 원본 데이터가 특정 레시피나 제공 구성으로 이미 범위를 좁혔는지를 함께 읽어야 한다. 다른 변형이 존재한다는 이유만으로 그 한정 구성의 `core`를 강등하면 새로운 오류가 된다. 이 기준으로 Amala의 얌가루형, Chakalaka의 통조림 콩·토마토 예시, 붉은 Menudo 등의 좁힌 범위를 보존했다. 일반 음식명이나 지도 검색어가 그 조합을 보장한다는 의미는 부여하지 않았다. [Amala](https://en.wikipedia.org/wiki/Amala_(food)), [Chakalaka](https://en.wikipedia.org/wiki/Chakalaka), [Menudo](https://en.wikipedia.org/wiki/Menudo_(soup))

**Gaps.** URL 응답, 키워드 탐색, HTML 전체 수신은 원문 의미 검증으로 세지 않았다. 각 observation의 표시 문단만 실제 읽기 범위다. 이번 결과는 Wikipedia와 기존 주장 사이의 일관성 점검이며, Wikipedia 내용 자체의 현실 정확성·모든 요리 변형·업소 판매·식당 조리법을 검증하지 않았다. 현재 revision을 찾지 못한 기록은 null로 남겼다.

## 2. 음식 정체성·나라 연결·재료에서 무엇을 구별해야 하는가?

**Takeaway.** 음식명과 용기·원재료·조리법·브랜드의 관계를 구분했고, 나라 연결은 유래와 현재 음식 문화·섭취 관계를 나눠 해석했다. 넓은 지역명이나 주변 나라의 사례만으로 특정 국가를 지원하지 않았다.

**Cited Findings.** 정체성 수정 제안은 세 건이다.

| 음식 | 제안 | 이유 |
|---|---|---|
| Provoleta | Grilled provoleta (Argentina) | 치즈의 일반명과 구워 먹는 음식 범위를 구별한다. [Provoleta](https://en.wikipedia.org/wiki/Provoleta) |
| Tangia | Tangia stew (Marrakesh) | 동명 조리 용기와 안에 익힌 스튜를 구별한다. [Tanjia](https://en.wikipedia.org/wiki/Tanjia) |
| Méchoui | Moroccan whole lamb/sheep roast | 통양을 굽는 방법이라는 의미와 음식 룰렛의 완성 음식 범위를 구별한다. [Méchoui](https://en.wikipedia.org/wiki/Mechoui) |

원재료 문서로 연결된다는 이유만으로 잘못된 링크로 처리하지 않았다. Egusi는 씨앗 문서 안의 **Soups and stews** 절에서 수프와 나이지리아 조리 관계를 직접 확인했고, Whitebait는 **New Zealand** 절에서 fritter와 달걀 구성을 확인했다. [Egusi](https://en.wikipedia.org/wiki/Egusi), [Whitebait](https://en.wikipedia.org/wiki/Whitebait)

Merguez는 프랑스에서 먹는 역사와 모로코 음식 목록의 해당 행을 각각 사용했다. 특정 기원 주장이 다른 국가의 음식 문화 연결을 자동으로 무효화하지 않는다. Halal snack pack은 호주 관계를 지원했으나 뉴질랜드 `meat on chips` 문장에 현재 `failed verification` 표시가 있어 NZ 관계를 불명확으로 보류했다. 음식 이름으로 실제 인증을 판정하지 않았다. [Merguez](https://en.wikipedia.org/wiki/Merguez), [모로코 음식 목록](https://en.wikipedia.org/wiki/List_of_Moroccan_dishes), [Halal snack pack](https://en.wikipedia.org/wiki/Halal_snack_pack)

재료의 대안과 형태도 별도로 남겼다. Colonial goose의 `lamb or mutton`은 거위 고기가 아니라 양고기 연령 대안으로 이루어진 핵심 묶음이며, 묶음 전체를 `variant_only`로만 두는 표현을 조정했다. Curau의 덜 익은 옥수수는 짜낸 즙을 사용하는 형태를 보강했다. Queso y dulce의 단 페이스트에는 고구마도 있으므로 `fruit paste`라는 상위 라벨을 넓히는 제안을 남겼다. [Colonial goose](https://en.wikipedia.org/wiki/Colonial_goose), [Curau](https://en.wikipedia.org/wiki/Curau), [Queso y dulce](https://es.wikipedia.org/wiki/Postre_vigilante)

**Inferences.** 음식 정체성·원료·국가 관계 중 하나가 지원되어도 나머지가 자동으로 지원되지는 않는다. 국가에 연결된 목록의 다른 행에서 재료를 옮기거나, 일반 음식 설명을 특정 국가 변형의 배합으로 전용하지 않았다. 공유 음식은 복수 국가에 연결할 수 있지만 각 연결의 식문화 문맥이 필요하다.

**Gaps.** 정체성 불명확 11개는 Ful nabet, Mole rojo, Pastel (Brazilian), Maakouda, Ofada stew, Ofe owerri, Ofe okazi, Kabab halla, Rozz be-laban, Ensalada de pallares, Cheese scone (New Zealand preparation)이다. 일반 문서나 선택된 목록 문단에 해당 변형의 설명이 충분히 잡히지 않은 항목들이다. 이는 삭제 권고가 아니라 정확한 해당 행·변형을 확보하기 전 적용 보류다. 한글 음식명의 현지 발음·표준 음역 전체를 별도로 검증한 결과는 아니다.

## 3. 재료 옵션 초안과 기존 FALSE를 어떻게 사용할 수 있는가?

**Takeaway.** 재료 주장 1,911개 모두에 탐색·편집용 분류 초안을 만들었다. 이 분류는 자동 알레르기·식이 필터 연결을 제공하지 않는다. 기존 FALSE는 973개 유지, 90개 UNKNOWN으로 낮춤 제안, 22개 미재평가로 나눴다. TRUE나 실제 업소 적합 판정은 생성하지 않았다.

**Cited Findings.** `ingredient_option_staging`에는 원래 assertion ID와 영문·한글 이름을 보존하고 제안 라벨, base concept, 명시 가공 형태, 역할, 포함 범위, 그룹, 개념 해결 상태를 추가했다. 제안 그룹은 곡물·전분, 콩류, 채소, 과일, 견과·씨앗, 균류, 육류, 가금류, 어류, 갑각류, 연체동물, 달걀, 유제품, 지방·기름, 허브·향신료, 감미료, 음료·알코올, 복합 소스·양념, 혼합·미지정, 기타의 20개다. 원래 미지정인 가루·기름·고기·육수는 특정 곡물·동물·성분으로 채우지 않았다.

개념 해결 상태는 원문 라벨 보존 `exact_label` 1,323개, 동의어·표기 정리 제안 `proposed_alias` 77개, 추가 검토 `needs_review` 511개다. `exact_label`도 실제 음식의 필수 성분, 알레르겐 상속 또는 생산 적용 승인을 뜻하지 않는다. 복합식품의 내용은 `unresolved_not_expanded`로 남기고, 모든 행의 `automatic_filter_inheritance`는 false다.

740개 고유 영문·한글 원료 라벨 쌍을 읽으며 발견한 범위 차이 23개 assertion에는 `proposed_name_ko`, 사유와 연결 보류를 남겼다. 예를 들어 `tripe → 천엽`은 특정 위 부위로 좁혀지고, `shellfish → 조개류`는 범주를 좁힐 수 있으며, `raw fish → 생선`은 날것이라는 형태를 생략한다. 이것은 전체 번역의 완전 검증 선언이 아니다. 출처 문맥이 더 구체적인 경우는 예외를 보존했다. Key lime pie는 영문 원료 라벨이 `condensed milk`로 축약되어 있어도 새 본문이 가당 연유를 명시하므로 기존 한국어를 지원했다. [Key lime pie](https://en.wikipedia.org/wiki/Key_lime_pie)

| 기존 FALSE 검토 결과 | 건수 | 처리 의미 |
|---|---:|---|
| retain | 973 | 읽은 본문이 지원하는 한정 구성의 core 원료가 기존 고정 참조 프로필의 직접 배제 조건에 해당 |
| downgrade_to_unknown | 90 | 정체성·core 범위·직접 원료 연결을 모두 재확인한 충돌 근거가 부족하여 UNKNOWN 제안 |
| not_reassessed | 22 | 현재 원문 확보 실패로 새 근거 재평가를 하지 못함 |

FALSE 대조는 기존 관련 참조 프로필 53개의 매개변수 문구를 읽고, 수동으로 지원한 원료 주장에 직접 연결하는 범위에서 수행했다. 옵션 119개 자체의 정의를 바꾸지 않았다. 선택·전형·변형 전용 재료나 미확인 복합재료 성분만으로 core 기반 FALSE를 유지하지 않았으며, 분류 staging 그룹을 평가에 사용하지 않았다. 각 평가에는 기존 evaluation ID, profile ID, 판단 사유, 근거 ID, 직접 연결한 ingredient assertion ID를 남겼다.

**Inferences.** 이 결과는 향후 설정 화면의 원료 탐색·편집 대기열에 활용할 수 있다. 배제 규칙과 연결하려면 사용자의 선택 범위, 원료 정체성, 특정 구성, 실제 조리 정보가 맞아야 한다. 일반 음식 검색명이 좁혀진 참조 구성을 보장하지 않으므로, 참조 FALSE와 음식군 전체 판정을 분리해야 한다.

**Gaps.** 임상 허용량·개인 예외·교차접촉·복합식품의 실제 성분·종교 인증·식당 레시피는 평가하지 않았다. [other_validation.json](</Users/jeongyun_shin/foreigner_bm/research_notes/위키백과 음식 정확성 재검토/other_validation.json>)은 정확한 401개 partition, 기존 435개 국가 관계, 1,911개 재료와 staging의 일대일 대응, 기존 FALSE 1,085개, ID·근거 참조, 유지 판정의 지원된 core 조건을 검사해 통과했다. 구조 검사는 현실의 음식 안전성 검사가 아니다.

최종 JSON SHA-256: `3a663878270f62953f5de24ada2c6a35862a44ec77aa4a60745b07b3b8f3a452`. 원본 음식·평가 파일은 수정하지 않았다.
