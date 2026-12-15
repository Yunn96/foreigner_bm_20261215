# B 표본 독립 원문 재판독

## 원문에서 무엇을 확인했는가

### Takeaway
2026-11-04(Asia/Seoul)에 배정된 22건을 모두 판독했다. 본표본 20건과 중복 품질점검 2건(BTH043, BTH015)을 구분했고, 각각 9개 옵션을 기록했다. 결과는 [audit_b_reference.json](audit_b_reference.json)이다.

### Cited Findings
- 옥파의 가재는 선택 재료로 명시되어 있다. — [Okpa](https://en.wikipedia.org/wiki/Okpa)
- Ražnjići 지정 행에는 육류 또는 채소가 있어 모든 꼬치를 고기형으로 확정할 수 없다. — [Serbian cuisine](https://en.wikipedia.org/wiki/Serbian_cuisine#Ro%C5%A1tilj_(barbecue))
- 터키 만트에는 속 없는 boş mantı가 있고, 일반형·지역형·토핑을 분리했다. — [Manti](https://en.wikipedia.org/wiki/Manti_(food))
- 쿠바 볶음밥은 Cuba 절만 읽어 정리하고, 인접 Dominican 절의 마늘·양파를 복사하지 않았다. — [Fried rice](https://en.wikipedia.org/wiki/Fried_rice#Cuba)
- 파블로바의 현대 머랭과 과거 동명 젤리를 구분했다. — [Pavlova](https://en.wikipedia.org/wiki/Pavlova)

### Inferences
원문의 음식명·부재가 아닌 양성 재료 진술을 9개 성분 제외 정의에 대응했다. 이는 작성자의 분석이며 외부 인증이 아니다. 단일 음식명에 여러 형태가 존재하면 대표형을 모든 조리법의 고정 배합으로 만들지 않았다.

### Gaps
성분 전체, 실제 업소 배합, 교차접촉, 의학·종교적 적합성, 전국 일일 섭취 빈도는 확인하지 않았다. UNKNOWN은 허용·안전·부재가 아니다.

## 범위와 접근상의 불확실성은 무엇인가

### Takeaway
음식 정체성, 선택 국가 연결, 식사 이용, 구성 범위를 각각 기록했다. 비식사 배정 7건은 mealUsage=not_in_scope로 유지했다. 식사 배정의 supported는 원문이 지지하는 지역·이용 맥락에 한정된다.

### Cited Findings
- 칠면조밥의 전통 Chiayi형에 라드·샬롯이 있으나 식당별 차이가 명시되어, 일반명에서는 변형으로 남겼다. — [Chiayi turkey rice](https://en.wikipedia.org/wiki/Chiayi_turkey_rice)
- 전통 로코모코는 패티·그레이비·달걀을 명명한다. 패티 축종과 그레이비 내부 배합은 이 문장으로 확정하지 않았다. — [Loco moco](https://en.wikipedia.org/wiki/Loco_moco)
- 자메이카 커리 고트의 이용 근거는 파티·특별한 때의 인기이다. 이를 일상 점심·저녁의 빈도 근거로 바꾸지 않았다. — [Goat curry](https://en.wikipedia.org/wiki/Goat_curry)
- 락사는 인도네시아 지역형과 공통 명칭의 관계를 구분해야 한다. — [Laksa](https://en.wikipedia.org/wiki/Laksa)

### Inferences
읽은 부분에서 해당 옵션의 양성 충돌을 찾지 못한 경우 assessable=true/unknown/none으로 기록했다. 원문 전체 레시피가 완전하다는 뜻이 아니다. 이번 배정은 최종적으로 정확한 음식 위치를 모두 찾아 source_unread/scope_unresolved로 남은 사례가 없다.

### Gaps
지정 Pavlova_(dessert) 주소는 두 번의 open에서 Timeout fetching(400)으로 실패했다. 검색으로 현재 /Pavlova를 찾은 뒤 그 원문을 직접 열었다. 지정 주소는 unavailable로 보존하고 회복 주소를 별도 read 출처로 기록했다. Fried rice의 find(Cuba), Turkish cuisine의 find(Mantı) 각 1회는 UnexpectedStatusCode였으며 이후 해당 원문 구간을 성공적으로 읽었다. 회복 전 실패를 최종 읽기 성공으로 지우지 않았다.

## 결과가 완결되고 동결되었는가

### Takeaway
로컬 검증을 통과한 최종 참고판정 파일을 SHA256으로 동결했다. 이후 앱·기존 판정과의 비교는 이 읽기 단계 밖이다.

### Cited Findings
- 배정 대조: 22개 고유 caseId, 정확한 assignmentRole, 본표본 20 + 중복 2.
- 전체 198개 옵션: exclude 86, possible 38, unknown 74.
- 본표본 180개 옵션: exclude 74, possible 38, unknown 68.
- 모든 사례의 sourceId·ingredientId 참조 무결성, 9개 옵션 누락 없음, unknown 이유 필드, 판정용 출처의 read 상태 및 food_facts 용도를 확인했다.
- 공급된 output_schema.json의 사용된 검증 키워드(type, enum, const, required, properties, items, additionalProperties)를 로컬 검증기로 모두 검사했다. jsonschema 패키지가 없어 사용한 방식이며 앱 모듈은 불러오지 않았다.
- 최종 파일: `audit_b_reference.json`
- SHA256: `0553feace35fd39394cc27089c73c93179c296633437957819a91da3bf193d5b`

### Inferences
중복 2건은 본표본 분모에 더하지 않는다. 이 수치는 독립 참고판정의 분포이고 앱 오류율이 아니다. 모델 간 판독 점검이며 독립 인간·제3자 인증이 아니다.

### Gaps
배정 파일 audit_b_blind.json, protocol_blind.md, output_schema.json과 본인이 작성한 두 결과물만 이 감사 폴더에서 열었다. 앱 코드·데이터, 기존 연구/보고서, baseline_private, runtime_after, sample_manifest, 동료 결과는 읽지 않았다. 원문 수집을 추가 예약하거나 후속 라운드를 시작하지 않았다.
