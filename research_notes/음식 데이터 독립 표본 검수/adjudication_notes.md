# 독립 표본 검수 — 최종 한정 이견 판정

## 1. 원문 재판독으로 확정한 충돌은 무엇인가?

### Takeaway

사전에 선정한 18개 사례에서 **앱의 확정 누락 18쌍·7음식**을 확인했다. 이는 이견 묶음의 건수다. 확률 표본과 위험 표본을 합친 오류율이나 전체 목록의 오류율이 아니다. 앱·데이터는 수정하지 않았다.

### Cited Findings

| 사례 | 확정 옵션 | 확인한 원문과 동결 기록의 차이 | 분류 |
|---|---|---|---|
| BTI038 Nan gyi thoke | P003, P008 | 기술된 닭고기 조리에 액젓·양파·마늘이 있지만 동결 재료에 없다. 액젓의 유래도 별도로 확인했다. [음식 조리](https://en.wikipedia.org/wiki/Nan_gyi_thoke#Preparation), [액젓 정의](https://en.wikipedia.org/wiki/Fish_sauce#Ingredients_and_manufacture) | confirmed_data_omission 2쌍 |
| BTI056 Patachi | E003, E004, E005 | 특정 목록 배합과 일반 고기 수프 설명 모두 해당 범위와 충돌한다. 동결 기록에 core 베이컨·쇠고기가 있는데 세 평가가 없다. [목록](https://en.wikipedia.org/wiki/List_of_Peruvian_dishes), [일반 설명](https://es.wikipedia.org/wiki/Patachi#Preparación) | confirmed_rule_gap 3쌍 |
| BTI101 Chirbuli | E001, E003 | 명명된 음식은 오믈렛이며 그 정의가 달걀이다. 동결 core omelette에서 두 평가로 연결되지 않았다. 다른 오믈렛의 우유·버터·속은 가져오지 않았다. [Chirbuli](https://en.wikipedia.org/wiki/Georgian_cuisine#Adjara), [오믈렛 정의](https://en.wikipedia.org/wiki/Omelette) | confirmed_rule_gap 2쌍 |
| BTI080 Parmo | E002, E003, E005 | 닭 또는 돼지 커틀릿이 필수 구성이다. 동결 재료에는 베샤멜·치즈만 남았다. [현재 음식 정의](https://en.wikipedia.org/wiki/Parmo) | confirmed_data_omission 3쌍 |
| BTI097 Ghanaian fried rice | E002, E004, P008 | Ghana 문단의 포함 성분인 고기 선택군을 optional 예시로만 저장했다. 직접 명명된 spring onions도 일반 vegetables에 가려졌다. 육수·shito의 usually는 별도로 유지했다. [Ghana 문단](https://en.wikipedia.org/wiki/Fried_rice#Ghana) | confirmed_rule_gap 2쌍, confirmed_data_omission 1쌍 |
| BTI014 Tirokafteri | E001, E004 | 동결 core 페타·요구르트와 명명된 행이 일치한다. 넓은 정의도 치즈 기반이지만 두 평가가 없다. [원래 행](https://en.wikipedia.org/wiki/Greek_cuisine#Dips), [음식 정의](https://en.wikipedia.org/wiki/Tirokafteri) | confirmed_rule_gap 2쌍 |
| BTI116 Perkedel | E001, E003, P008 | 선택한 조리형의 달걀 코팅·파가 원문과 동결 core에 모두 있지만 평가가 없다. 고기는 별도의 생략 가능 성분이다. [Ingredients](https://en.wikipedia.org/wiki/Perkedel#Ingredients) | confirmed_rule_gap 3쌍 |

### Inferences

`confirmed_rule_gap` 12쌍은 자동 판정에 연결할 평가·분류가 빠졌다는 뜻이다. `snapshot_private/engine.js`의 `assessOption`을 직접 읽어, 해당 런타임이 기존 evaluation을 소비하고 없는 평가를 자동 생성하지 않음을 확인했다. 따라서 이 명칭을 기존 함수의 구현 계약 위반이나 정규식 오류로 바꾸어 보고하면 안 된다. `confirmed_data_omission`은 6쌍이다.

### Gaps

정확한 전체 레시피, 현재 업소의 재료와 대체품, 교차접촉은 확인하지 않았다. 각 건은 위 원문과 동결된 부분 구성 사이의 비교다. 새 평가·수리·재검증은 이번 판정과 별개의 후속 작업이다.

## 2. 판독 이견과 변형 범위는 어떻게 처리했는가?

### Takeaway

**14쌍은 판독 교정이며 앱 결함 수에 넣지 않는다. 33쌍은 미해결로 최종 확정·가능 충돌 비교 분자와 분모 모두에서 뺀다.** 과잉 제외 0쌍을 확정했지만, 과잉 제외가 없다는 결론은 아니다.

### Cited Findings

| 사례 | 최종 처리 | 원문에 근거한 이유 |
|---|---|---|
| BTI038 | P001 possible | 돼지고기는 닭고기의 대안이다. 주 판독 C의 단일 종 exclude를 교정하며 겹침 판독 B의 possible과 일치한다. [Infobox·조리](https://en.wikipedia.org/wiki/Nan_gyi_thoke) |
| BTI107 Wiener schnitzel (veal) | P001 possible; P008 unknown | 라드 OR 정제버터 중 라드만 돼지 유래다. 양파·차이브는 별도 선택 샐러드이며 송아지고기 커틀릿 성분으로 이전하지 않는다. unknown은 부재 확인이 아니다. [Preparation](https://en.wikipedia.org/wiki/Wiener_schnitzel#Preparation), [라드 정의](https://en.wikipedia.org/wiki/Lard) |
| BTI108 Chilean cazuela | E001–E005 possible | most common·typical의 설명을 모든 조리형의 닫힌 필수 대안군으로 승격하지 않는다. [Chilean cazuelas](https://en.wikipedia.org/wiki/Cazuela#Chilean_cazuelas) |
| BTI050 Chuchito | E001–E005 possible | generalmente·puede·suele의 범위에서 필수 속을 확정하지 않는다. 보통 배합의 가능 충돌은 남긴다. [본문](https://es.wikipedia.org/wiki/Chuchito) |
| BTI026 Kenyan nyama choma | E005 possible | 일반 grilled meat의 보통 종과 성탄 예시를 닫힌 종 목록으로 만들지 않는다. [Cuisine·Christmas](https://en.wikipedia.org/wiki/Culture_of_Kenya) |
| BTI056 Patachi | P001·P002 보류 | 목록 인용 배합은 두 종을 함께 적고 넓은 음식 설명은 고기 대안을 적는다. 무수식 음식명과 인용 배합의 대응이 미해결이다. [목록](https://en.wikipedia.org/wiki/List_of_Peruvian_dishes), [대안](https://es.wikipedia.org/wiki/Patachi) |
| BTI020 Gỏi cuốn | 9쌍 보류 | 동결 scope는 전통 돼지·새우 배합으로 FALSE를 지지한다. 주 판독은 비건형까지 포함한 음식군이다. 비교 범위를 임의로 바꾸어 과잉 제외나 새로운 확정 누락을 만들지 않는다. [전통 배합·변형](https://en.wikipedia.org/wiki/G%E1%BB%8Fi_cu%E1%BB%91n) |
| BTI062 Pörkölt | E001–E004 보류 | 원래 고기 배합과 별명 gombapörkölt의 버섯 대체형은 구분된다. 일반 표시 이름이 어느 범위를 대표하는지 확정되지 않았다. [원래 행](https://en.wikipedia.org/wiki/Hungarian_cuisine), [변형](https://en.wikipedia.org/wiki/P%C3%B6rk%C3%B6lt#In_Hungary) |
| BTI077 Bansh | E001–E004 보류 | 정보상자의 주재료 meat와 본문의 usually filling은 선택 배합·음식군을 다르게 읽게 한다. 고기 부재를 입증하지 않는다. [정보상자·Preparation](https://en.wikipedia.org/wiki/Bansh) |
| BTI082 Älplermagronen | E002·E003 보류 | 원래 행의 베이컨 포함 배합과 전용 문서의 지역별 첨가 설명이 다르다. 기존 출처를 버리고 과잉 제외를 확정하지 않는다. [원래 행](https://en.wikipedia.org/wiki/Swiss_cuisine), [전용 문서](https://en.wikipedia.org/wiki/%C3%84lplermagronen) |
| BTI104 Gołąbki | P008 보류 | 정보상자의 generally used와 첫 문장의 양파 배합이 병존한다. 다른 속을 넣는다는 문장만으로 양파 부재를 주장할 수 없다. [정보상자·본문](https://en.wikipedia.org/wiki/Go%C5%82%C4%85bki) |
| BTI087 Knafeh (künefe) | E001·E004 보류 | Hatay künefe의 치즈 속은 확인된다. 그러나 동결 레코드는 TR·LB·EG 공용 일반형이다. 지역형 참조를 공용 레코드의 확정 누락으로 세지 않는다. [Künefe](https://en.wikipedia.org/wiki/Knafeh#K%C3%BCnefe_(Hatay,_Turkey)) |
| BTI096 Moussaka | 9쌍 보류 | 동결 음식의 문화 연결은 GR·TR이며 RS는 목적지 추가다. 목적지 선택이 Serbian 고기 조리형 선택을 뜻하지 않는다. [일반·지역형](https://en.wikipedia.org/wiki/Moussaka), [Serbian row](https://en.wikipedia.org/wiki/Serbian_cuisine) |

### Inferences

모든 대안이 동물 살이면 그 필수 대안군은 동물 살 제외를 지지할 수 있다. 일부 대안만 돼지라면 돼지고기 단독 제외를 지지하지 않는다. 단, 보통·선택·예시 목록을 먼저 필수 대안군으로 승격해서는 안 된다. 이 구분을 Parmo, Ghanaian fried rice, Wiener schnitzel, Chilean cazuela에 각각 적용했다.

두 음식 전체의 범위 불일치가 다른 옵션 비교에도 영향을 주므로 Gỏi cuốn과 Moussaka는 각각 9쌍을 보류했다. 이는 원래 packet의 55쌍에 종속된 10쌍을 더 기록한 것이며 새 음식 조사가 아니다.

### Gaps

보류는 해당 원문에 접근하지 못했기 때문이 아니다. 원문은 읽었지만 같은 배합끼리 비교하는지, 혹은 요약과 본문의 역할 범위가 같은지 해결되지 않았기 때문이다. 새 범위 결정을 먼저 내리기 전에는 기존 FALSE를 확정 오류로 부르거나 UNKNOWN을 안전한 결과로 부르면 안 된다.

## 3. 어떤 파일과 수치를 최종 통합에 사용해야 하는가?

### Takeaway

`adjudication.json`을 별도 동결했다. **18사례·65결정 = exclude 18 + possible 13 + unknown 1 + 미해결 33**이다. 원래 3명 판독·packet·snapshot 파일의 해시가 유지됐다. 최종 통합은 원래 판독에 이 결정만 적용하고 최초 결과도 보존해야 한다.

### Cited Findings

- 원문 재판독 1회, 웹 도구 호출 6회, Wikipedia 고유 페이지 27개다. JSON의 caseFindings에 직접 읽은 문단·행과 URL, 접근 상태를 기록했다. 보조 [Bacon 정의](https://en.wikipedia.org/wiki/Bacon)도 별도 읽기 기록에 남겼으며 종 필수성을 확정하는 근거로 전용하지 않았다.
- 출처 읽기 날짜는 **2026-11-03 UTC**다. 한국 시간으로는 11월 3일 밤부터 4일 새벽까지 이어졌다. JSON 완료 시각은 `2026-11-03T15:50:51.534242+00:00`이다. 기존 11월 3일 seed와 최초 동결 날짜를 바꾸지 않았다.
- 최종 파일: [adjudication.json](adjudication.json). SHA256: `e1c30f97d4608b840e0c2a4b7f1d2470bc8cafd0cfe5698ba3cbc5ffad6a677c`.
- 보류 목록은 JSON 최상위 `excludeFromDefinitiveMetrics`의 33행이다. 각 결정에도 동일한 불리언과 이유가 있다. 원래 판독자의 expected·assessable 값은 `originalReaderOutcomes`로 보존했다.
- **서술 정정:** 동결 JSON의 `BTI038_F1.reason`은 주/겹침 판독 역할을 반대로 적었다. 정확한 원래 값은 주 판독 C `exclude`, 겹침 판독 B `possible`이다. 구조화된 `originalReaderOutcomes`와 최종 `possible`은 정확하며, 이 메모로 서술만 정정한다. 동결 JSON 해시는 유지한다.
- 확정 앱 결함 집계는 `confirmed_data_omission`, `confirmed_rule_gap`, `confirmed_over_exclusion`의 명시 목록만 사용한다. `reader_correction`, `scope_unresolved`, `unresolved`를 앱 오류에 합치지 않는다.

### Inferences

이 문서의 18쌍은 의도적으로 고른 이견 묶음에서 확정한 누락 수다. 전체 120개 표본의 최종 누락 수·노출 수·확률/위험 표본별 분모는 통합 담당자가 동결 실행 결과와 최종 조정 참조로 다시 계산해야 한다. 사전 부분 집계의 백분율을 최종 결과로 가져오지 않는다.

### Gaps

앱 수리·배포·재검증은 하지 않았다. 실제 업소 적합성, 인증, 임상·알레르기 안전, 전체 2,244개 음식의 완전 검증을 주장하지 않는다. 미해결 33쌍의 제외는 비응답·범위 불확실성을 없애지 않으며, 나머지 결과의 해석 범위를 제한한다.
