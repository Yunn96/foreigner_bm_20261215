# 아시아 음식 Wikipedia 정확성 재검토

2026-10-30, Asia/Seoul. 기존 1,083개 통합 카탈로그 중 `primary_collection_region=아시아`인 **288개 음식 전체**를 검토했다. 결과는 [asia_audit.json](</Users/jeongyun_shin/foreigner_bm/research_notes/위키백과 음식 정확성 재검토/asia_audit.json>)에 원본 ID별로 남겼다. 기존 음식·재료·판정 파일은 수정하지 않았다.

## 음식 이름과 국가 연결이 Wikipedia 문맥에 맞는가?

### Takeaway
기본 문서 270개와 기존 보조 문서 Indian cuisine 1개, 합계 **271개 URL**의 관련 본문을 새로 열었다. 최종 접근 불가 URL은 0개다. 415개 기존 국가 연결은 모두 비독점적 음식권·제공·관련 지역 변형 연결로 뒷받침되지만, 음식·구성·별칭·현지명 메타데이터는 14개 음식에서 교정 제안이 있다.

### Cited Findings
- 일반 적두밥 문서에 중국 hongdou fan, 일본 sekihan, 한국 patbap이 함께 있다. 이들을 동일 레시피의 동등 별칭으로 합치지 않고 조리형을 나눌 필요가 있다. — [Red bean rice](https://en.wikipedia.org/wiki/Red_bean_rice)
- 코투의 인도 연결은 로티 대신 파로타를 쓰는 kothu parotta 관련형이다. 국가 연결은 유지하되 명명 구성을 분리한다. — [Kottu](https://en.wikipedia.org/wiki/Kottu)
- Green papaya salad에 기록된 태국어 `ส้มตำลาว`는 본문에서 라오스/이산 방식의 이름이다. 여섯 나라의 일반 파파야 샐러드 전체 별칭으로 확대하지 않는다. — [Green papaya salad](https://en.wikipedia.org/wiki/Green_papaya_salad)
- Litti의 현지 표기는 본문에서 Magahi로 설명되어 기존 `bho` 태그와 어긋난다. Popiah의 `薄餅`은 Traditional Chinese 표기이므로 기존 `ms` 태그를 중국어로 교정하는 안을 남겼다. — [Litti](https://en.wikipedia.org/wiki/Litti_(cuisine)), [Popiah](https://en.wikipedia.org/wiki/Popiah)
- Rogan josh의 인도 음식권 연결에는 기존 보조 자료인 Indian cuisine의 North 절도 다시 읽었다. 이 절은 카슈미르 와즈완에 로간 조시를 예시하며, 독점 기원이나 영토 판정을 뜻하지 않는다. — [Indian cuisine](https://en.wikipedia.org/wiki/Indian_cuisine)

### Inferences
`supported`는 새로 읽은 관련 문장과 기존 진술의 대응을 뜻한다. 국가 관계를 자동으로 `origin`으로 바꾸지 않았다. 특정 조리형 교정은 북부 태국 카오소이, 대만 홍소 우육면, 스리랑카 kaha buth 관련형, 커리 없는 인도네시아 pastel 등에도 적용했다. 본문 표제와 선택 음식이 다른 경우에는 문서 안의 해당 명명 하위형을 확인했다.

### Gaps
음식 설명에 대한 Wikipedia 내부 대조이며, 다른 자료로 독립 검증한 결과는 아니다. 한국어 음역의 원어민 검수 완료를 의미하지 않는다. `observed_revision`은 직접 확보하지 못한 문서에서 null이다. 페이지 전체 문장을 모두 읽었다는 주장도 하지 않는다. 실제 확인 범위는 도입부·정보상자·재료/조리/변형 문단과 공통 요리 문서의 해당 음식 행이다.

## 재료 진술과 선택·변형 관계는 적절한가?

### Takeaway
기존 **1,583개 재료 진술을 모두 연결**했다. supported 1,536개, corrected 43개, unsupported 1개, unclear 3개다. 288개 음식의 종합 상태는 supported 250개, corrected 35개, unclear 3개다. `unsupported`는 현재 읽은 Wikipedia 근거가 부족하다는 뜻이며 실제 음식 사실이 거짓이라는 반증은 아니다.

### Cited Findings
- 로티잘라의 우유/코코넛밀크, 미르부스의 건새우/tauchu 그레이비, 아게다시두부의 감자전분/옥수수전분처럼 대안으로 쓰인 원료는 OR 선택군으로 제안했다. presence와 별도 필드에 저장하며 기존 열거형을 바꾸지 않는다. — [Roti jala](https://en.wikipedia.org/wiki/Roti_jala), [Mee rebus](https://en.wikipedia.org/wiki/Mee_rebus), [Agedashi dōfu](https://en.wikipedia.org/wiki/Agedashi_dōfu)
- 타로볼의 고구마가루/감자가루는 결합재 대안이며 시럽은 제공할 수 있는 선택사항이다. — [Taro ball](https://en.wikipedia.org/wiki/Taro_ball)
- Hujiao bing의 기존 `fat` 선택 원료는 이번 본문에서 독립 재료로 밝힌 근거를 찾지 못해 unsupported로 남겼다. — [Hujiao bing](https://en.wikipedia.org/wiki/Hujiao_bing)
- Chả cá Lã Vọng의 본문은 bún 국수라고 쓰지만 이번 해당 문맥만으로 원료를 쌀까지 확정하지 못해 기존 rice noodles 진술 1개를 unclear로 남겼다. — [Chả cá Lã Vọng](https://en.wikipedia.org/wiki/Ch%E1%BA%A3_c%C3%A1_L%C3%A3_V%E1%BB%8Dng)
- Lunumiris 문서 서두는 katta sambol을 다른 조미료라 구분하지만 Ingredients 절에는 샬럿·몰디브피시 구성이 섞여 있다. 두 진술의 귀속을 unclear로 남기고 범위 분리를 제안했다. — [Lunumiris](https://en.wikipedia.org/wiki/Lunumiris)

### Inferences
원래 `composition_scope`가 가리키는 설명된 특정 조리를 기준으로 core를 해석했다. 다른 변형이 있다는 이유만으로 기존 특정 조리의 기본 원료를 오류로 처리하지 않았다. 반대로 보통 곁들이는 오이, 대체 가능한 전분, 특정 지역의 깨소금 등을 모든 구성의 필수 재료로 확대하지 않았다.

### Gaps
복합 소스·육수·반죽의 이름만으로 하위 성분을 생성하지 않았다. 문서에 없는 성분 부재·정량·제품 배합·실제 업소·교차접촉은 미확인이다. 새 재료 수집이나 기존 원본 교정 적용은 하지 않았다.

## 기존 FALSE 판정과 향후 재료 옵션에 어떤 영향을 주는가?

### Takeaway
이 분할의 기존 **FALSE 536건을 모두 원래 식이 참조와 매칭 재료 진술에 다시 연결**했다. 유지 536건, UNKNOWN 하향 0건, 미재검토 0건이다. 이는 원래의 좁은 ‘명시 원료 제외’ 참조 범위에 한정된다. 새 TRUE·운영 적격·임상/실제 식당 인증 판정은 0건이다.

### Cited Findings
- 삼계탕의 닭 또는 메추라기는 두 대안 모두 기존 동물성 제외 참조와 충돌한다. 이 좁은 FALSE는 유지하지만 닭 자체가 언제나 필수라고 펼치지 않는다. — [Samgye-tang](https://en.wikipedia.org/wiki/Samgye-tang)
- Watalappam의 코코넛밀크/연유는 대안이므로 우유 필수를 만들지 않는다. 기존 FALSE는 별도로 명시된 달걀에 연결되어 있어 그대로 유지된다. — [Watalappam](https://en.wikipedia.org/wiki/Watalappam)
- 이번에 보류한 Hujiao bing의 fat, Chả cá Lã Vọng의 쌀국수 원료, Lunumiris의 두 변형 재료는 해당 음식의 기존 FALSE 판정을 지탱한 재료가 아니다. 따라서 이 교정만으로 기존 FALSE를 강제로 낮추지는 않았다. — [Hujiao bing](https://en.wikipedia.org/wiki/Hujiao_bing), [Chả cá Lã Vọng](https://en.wikipedia.org/wiki/Ch%E1%BA%A3_c%C3%A1_L%C3%A3_V%E1%BB%8Dng), [Lunumiris](https://en.wikipedia.org/wiki/Lunumiris)

### Inferences
1,583개 진술 각각에 원 이름·제안 정규화 이름·기본 개념 후보·형태/가공·역할·탐색용 대분류·해결 상태를 staging했다. 영어 raw 이름은 **609개 후보 용어**이며 고유 재료 개념 609개라는 뜻이 아니다. 분류 후보는 원문 확인과 별개의 편집 작업이고, `rule_inheritance=false`다. 전체 설계는 [ingredient_option_design.md](</Users/jeongyun_shin/foreigner_bm/research_notes/위키백과 음식 정확성 재검토/ingredient_option_design.md>)에 있다.

구조 검증은 288개 음식 ID, 415개 국가 연결, 1,583개 재료 ID, 536개 FALSE ID의 완전 일치, 271개 출처/289개 evidence 참조, 유효 presence와 별도 OR 필드, 새 TRUE/production eligibility 미생성을 확인했다. 검증 결과는 [asia_validation.json](</Users/jeongyun_shin/foreigner_bm/research_notes/위키백과 음식 정확성 재검토/asia_validation.json>)에 있다. 구조 검증과 실제 본문 의미 대조는 구분한다.

### Gaps
기존 119개 식이 카탈로그를 재정의하지 않았고 사용자 UI나 운영 필터를 구현하지 않았다. 향후 exclude/require/prefer, 명명 구성, OR requiredness, 미확인 복합 성분을 별도 관계로 적용해야 한다. 원료 제외 참조 FALSE를 의료·종교·실제 음식점 적합성의 전체 판정으로 재사용해서는 안 된다.
