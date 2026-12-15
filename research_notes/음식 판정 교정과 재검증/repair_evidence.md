# 확정 식이 판정 교정과 동일 패턴 전수 탐색

## 확정된 7개 음식·18개 판정을 어떤 근거로 교정하는가?

### Takeaway
2026-11-04 Wikipedia 원문의 해당 절을 다시 읽고, 이전 감사에서 확정한 7개 음식·18개 판정에 한정한 교정안을 만들었다. 기존 음식 ID·구성 ID를 유지하며 원문 재료 추가, 기존 재료의 근거 갱신, 필수 대안군 판정을 별도로 제안했다. 이 연구 파일 자체는 앱 적용 결과가 아니며, 실제 적용·시험 결과는 통합 담당의 기록을 따른다. [기계 판독 교정안](confirmed_repairs_proposed.json)

### Cited Findings
- Tirokafteri의 기재 페타·요구르트 구성은 유제품 제외와 연결할 수 있다. 페타의 젖 유래도 정의에서 확인했다. E001/E004 2쌍. [Greek cuisine](https://en.wikipedia.org/wiki/Greek_cuisine#Spreads_and_dips) · [Feta](https://en.wikipedia.org/wiki/Feta)
- Nan gyi thoke의 기술된 닭 커리 조리에는 액젓·마늘·양파가 명시된다. 액젓은 최종 혼합에도 등장한다. P003/P008 2쌍. [Nan gyi thoke](https://en.wikipedia.org/wiki/Nan_gyi_thoke#Preparation) · [Fish sauce](https://en.wikipedia.org/wiki/Fish_sauce)
- Patachi 목록의 명명 배합은 고기를 포함한다. 넓은 음식 문서는 축종 대안을 허용하므로 E003/E004/E005 3쌍만 여기서 고치고, 돼지·소 각각의 필수성은 이 근거로 확장하지 않았다. [List of Peruvian dishes](https://en.wikipedia.org/wiki/List_of_Peruvian_dishes#Traditional_dishes) · [Patachi](https://es.wikipedia.org/wiki/Patachi#Preparación)
- Parmo 도입부의 커틀릿은 닭 또는 돼지다. 이 명명 구성에서는 어느 선택도 육류이므로 E002/E003/E005 3쌍의 필수 대안군을 구성한다. [Parmo](https://en.wikipedia.org/wiki/Parmo)
- Ghanaian fried rice의 해당 절은 파와 선택한 닭·소·새우를 적는다. 이 문단의 기재 구성 안에서 E002/E004를 필수 동물성 대안군, P008을 직접 재료로 제안했다. 특정 축종을 항상 포함한다고 하지 않는다. 3쌍. [Fried rice — Ghana](https://en.wikipedia.org/wiki/Fried_rice#Ghana)
- Chirbuli는 호두·토마토 오믈렛으로 명명돼 있다. 오믈렛 정의의 달걀만 하위 구성으로 연결했다. 우유·버터·속재료는 확장하지 않았다. E001/E003 2쌍. [Georgian cuisine — Adjara](https://en.wikipedia.org/wiki/Georgian_cuisine#Adjara) · [Omelette](https://en.wikipedia.org/wiki/Omelette)
- Perkedel의 감자 패티 조리형은 파와 노른자 또는 푼 달걀 코팅을 명시한다. 두 코팅 모두 달걀인 대안군으로 E001/E003을, 파로 P008을 연결했다. 3쌍. [Perkedel — Ingredients](https://en.wikipedia.org/wiki/Perkedel#Ingredients)

### Inferences
- 필수 대안의 모든 가지가 한 제외 조건과 충돌하면 그 조건을 제외할 수 있다. 한 가지에만 해당하는 축종 조건은 가능 충돌에 머물러야 한다. `required=true`·`exhaustive=true`는 **명시된 문단 구성 안의 대안 집합**에만 해당하며 세계의 모든 조리법이 그 목록으로 닫혀 있다는 뜻이 아니다. [교정안의 choiceGroup·scope](confirmed_repairs_proposed.json)
- 원문에 없는 재료의 부재, 실제 식당의 안전성, 임상·종교 적합성을 도출하지 않는다. 감사 원본은 읽기만 했으며 이 단계의 입력 SHA256을 교정안에 기록했다. [수리 전 감사](../음식%20데이터%20독립%20표본%20검수/adjudication.json)

### Gaps
- Patachi의 개별 축종, 다른 음식의 보류 범위는 별도 범위 재판정 대상이다. 이 파일은 기존 18개 확정쌍을 고치려는 제안이며 이전 감사의 모든 불일치를 오류로 전환하지 않는다. [수리 전 판정](../음식%20데이터%20독립%20표본%20검수/adjudication.json)

## 같은 패턴은 전체 데이터에서 얼마나 보이고 무엇을 추가 확인했는가?

### Takeaway
동결된 2,244개 음식의 9,622개 재료 진술 전체를 탐색했다. **이는 기존 텍스트·메타데이터의 전수 탐색이지 2,244개 원문의 전수 재검수가 아니다.** 1,156개 음식에서 4,968개 플래그를 발견했고, 조건이 붙은 고유 음식×옵션 후보는 3,013쌍이었다. 단어 일치·대안·복합재료는 확정 오류가 아니다. [전수 탐색 목록·규칙·입력 해시](population_pattern_flags.json) · [재현 절차](scan_patterns.py)

### Cited Findings
- 플래그는 core 판정 연결 후보 774개, noncore 가능 충돌 검토 2,864개, 대안군 후보 654개, 미분류 복합/대안 구조 676개다. 같은 음식·옵션을 여러 재료가 가리킬 수 있어 합계는 고유 오류 수가 아니다. [탐색 집계](population_pattern_flags.json)
- 기존 7개와 별도로 **25개 음식의 80개 확정 충돌 제안**을 3개 공통 출처의 해당 항목에서 확인했다. 76개는 직접 core 근거이고 4개는 필수 대안군이다. 자동 키워드 결과를 적용한 것이 아니라 수동으로 원문 항목과 기존 명명 구성을 대조한 허용 목록이다. [추가 교정안](pattern_repairs_proposed.json) · [수동 근거 목록](build_pattern_repairs.py)
- Greek cuisine에서는 Sfougato의 달걀·파·치즈 선택, Staka me ayga의 달걀·크림, Skordopsomo의 마늘, Garides saganaki의 새우, Htapodi ksidato의 문어, Kotosoupa의 닭을 확인했다. [Greek cuisine](https://en.wikipedia.org/wiki/Greek_cuisine)
- Georgian cuisine에서는 Borano·Khavitsi·Brinjula·Gebzhalia·Chakhrakina·Achma·Gresta의 기재 유제품/오믈렛, Kapça Tağaney·Kapça Princoni의 생선, Lu Dudey의 양파, Kibo Kindzit의 랍스터를 대조했다. Gresta의 닭/소 대안은 육류 공통 조건에만 확정한다. [Georgian cuisine](https://en.wikipedia.org/wiki/Georgian_cuisine) · [Cheese](https://en.wikipedia.org/wiki/Cheese) · [Ghee](https://en.wikipedia.org/wiki/Ghee)
- Peruvian dishes 목록에서는 Adobo de chancho, Choclo con queso, Choros a la chalaca, Chuño cola, Inchicapi, Kapchi, Locro de zapallo, Patarashca의 명명 구성을 대조했다. 해당 재료와 선택 조건이 연결되지 않은 경우만 추가했다. [List of Peruvian dishes](https://en.wikipedia.org/wiki/List_of_Peruvian_dishes)
- 별도로 **10개 가능 충돌**을 추가 제안했다: Parmo P001; Ghana E005/P002/P003; Perkedel E002/E004/E005/P002; Nan gyi thoke P001; Gresta P002. 각각 명시 대안 또는 생략 가능한 고기 근거이며 확정 제외로 올리지 않는다. Perkedel의 E005/P002는 원문 선택 콘비프에서, Nan의 P001은 인포박스 돼지 커리 대안에서만 얻었다. [Parmo](https://en.wikipedia.org/wiki/Parmo) · [Fried rice](https://en.wikipedia.org/wiki/Fried_rice#Ghana) · [Perkedel](https://en.wikipedia.org/wiki/Perkedel#Ingredients) · [Nan gyi thoke](https://en.wikipedia.org/wiki/Nan_gyi_thoke) · [Georgian cuisine](https://en.wikipedia.org/wiki/Georgian_cuisine#Lazeti)

### Inferences
- 두 제안 파일 합계는 **32개 고유 음식·108개 고유 음식×옵션**이다. 98개 확정충돌(기존7의18 + 추가25의80)과 10개 가능충돌을 분리해야 한다. 추가 파일은 기존 음식4개를 재포함하므로 음식 수 7+29를 그대로 합산하면 안 된다. [1단계](confirmed_repairs_proposed.json) · [2단계](pattern_repairs_proposed.json)
- 파·달걀·유제품·명시 육류가 이미 기록돼도 평가가 없는 반복 문제가 관찰됐다. 따라서 전체 재료를 이름만으로 자동 확정하는 것보다, 근거가 확인된 구성별 판정 연결과 대안군 검증을 명시하는 방식으로 제안했다. [제안별 ingredientIds·evidenceUrls](pattern_repairs_proposed.json)

### Gaps
- 전체 후보 3,013쌍 중 96쌍이 이번 근거 제안의 쌍과 겹치며 **2,917쌍은 아직 검토되지 않았다**. 4,968개 세부 플래그 중 교정안 쌍에 포함되지 않은 4,836개는 미검토다. 132개 플래그가 교정안 쌍과 연결돼도 각 단어 일치 자체를 모두 검증했다는 뜻은 아니다. [검토 상태 대조표](population_pattern_review_status.json)
- 코코넛 우유·코코아 버터·대체육·선택 토핑·별도 곁들임 등은 키워드 오탐을 만들 수 있다. 기록에 단서 자체가 없는 누락 재료는 이 탐색으로 찾을 수 없다. 고수율 3개 출처를 고른 결과는 확률 표본이 아니므로 전체 오류율을 계산하지 않는다. [탐색 제한](population_pattern_flags.json)

## 재현·통합 시 어떤 범위를 보존해야 하는가?

### Takeaway
이 폴더에는 조사와 제안만 저장했다. 이전 감사·앱 원본·공유 관리 문서를 수정하지 않았다. 1단계 확정 교정안이 먼저 적용되고 추가 교정안이 이어져야 일부 가능 충돌의 재료 참조가 성립한다. [1단계 생성](build_repair_proposals.py) · [2단계 생성](build_pattern_repairs.py)

### Cited Findings
- `confirmed_repairs_proposed.json`은 원래7개·18쌍을 유지하며, `pattern_repairs_proposed.json`은 그18쌍을 중복하지 않는다. Parmo P001은 1단계 추가 돼지고기 재료 ID를 참조한다. [교정안 검증](repair_proposal_validation.json)
- 출처별 읽은 절·날짜는 각 음식 `sourceReads`에 기록했다. 사용된 Wikipedia 문서는 총13개이며 3개 공유 페이지의 선택 항목을 추가 검토했다. 보조로 연 Tirokafteri 개별문서는 변형 맥락만 읽고 추가 판정에는 쓰지 않았고, Ground meat는 탐색용 열람만 해 근거로 사용하지 않았다. [출처 읽기 영수증](repair_source_receipts.json)
- 수정 전 감사의 `runtime_before.json`과 `baseline_private.json` 해시는 각 탐색·제안 파일에 보존했다. 앱의 최종 판정·풀 결과는 통합 담당이 별도로 확인해야 한다. [입력·제안 검증](repair_proposal_validation.json)

### Inferences
- 새 표본 검수의 노출 제외 목록은 직접 교정 검토32개와 실제 주변행 설명을 읽은49개, 총81개 음식이다. 주변행 노출은 검수 완료가 아니다. 단지 같은 문서를 공유하고 실제 행을 읽지 않은 음식은 별도 정보로만 남기고 주요 제외 목록에 넣지 않았다. 이81개를 신선한 표본처럼 다시 세면 독립 재검증이 아니다. 표본 추출·신선한 표본 원문 읽기는 이 연구 담당 범위 밖이다. [실제 원문 노출 음식 ID](source_read_food_ids.json)

### Gaps
- 9개 지원 옵션 밖의 다른 식이 조건, 모든 국가의 현지 이용, 모든 조리 변형, 지도 검색 정확도는 이 작업으로 검증하지 않았다.
- 새 원문의 미기재 재료 부재를 확정하지 않았고 TRUE 판정은 제안하지 않았다. 앱 적용 이후 통합 과정의 변경 여부·시험 통과 여부는 이 연구 노트만으로 주장할 수 없다.
