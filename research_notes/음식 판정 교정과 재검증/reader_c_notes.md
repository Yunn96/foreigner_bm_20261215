# Packet C 블라인드 원문 판독 기록

## 1. 배정 범위와 최종 동결

### Takeaway

2026-11-04 Asia/Seoul 기준 primary 20건과 overlap_quality_check 2건을 모두 작성했다. 22건 × 9조건 = 198판정이며, 중복 2건은 주 표본의 분모에 포함하지 않는다.

### Cited Findings

- 배정과 식이 predicate는 [audit_c_blind.json](audit_c_blind.json), 처리 규칙은 [protocol_blind.md](protocol_blind.md), 출력 형식은 [output_schema.json](output_schema.json)을 따랐다.
- 최종 제출은 [audit_c_reference.json](audit_c_reference.json)이다. 전체 198쌍은 exclude 56, possible 55, unknown 87이다. primary 180쌍만 세면 exclude 56, possible 46, unknown 78이다.
- primary에서 assessable true 171쌍, false 9쌍이다. false 9쌍은 모두 BTH027의 범위 미해결이며 unknown 안전성이나 오류 부재의 증거가 아니다.
- 식사 이용 상태는 11건 supported, 1건 unresolved, 10건 not_in_scope이다. 원문 출처 기록 31개는 read 30개, unavailable 1개이다.

### Inferences

- 이 수량은 블라인드 참조 판독의 구성이다. 앱의 정오답·정확도·수정 효과를 산출하거나 추측하지 않았다.
- 원문 판독은 모델의 해석이며 독립적인 사람·기관 인증이 아니다.

### Gaps

- 앱 코드·데이터, 과거 조사·보고서, baseline_private, runtime_after, sample_manifest, correction proposals, 다른 reader 결과를 열지 않았다. 비교와 재판정은 이 참조를 동결한 뒤 별도 단계에서 수행할 일이다.
- git·STATUS·앱 파일은 수정하지 않았다. 이 작업이 추가 수집 라운드 예약을 만들지 않는다.

## 2. 재료·변형·국가 문맥의 판독 경계

### Takeaway

명시 기본 재료와 typical/optional/variant_only, 필수 OR를 구분했다. unknown은 부재 또는 적합 판정이 아니며 실제 업소·종교·임상 안전성은 평가하지 않았다.

### Cited Findings

- BTH002: 마라탕의 선택 재료는 중국 일반형으로 읽고 한국 식사 이용은 별도 현지 칼럼으로 읽었다. 칼럼의 재료 설명을 식이 근거로 전용하지 않았다. — [Wikipedia](https://en.wikipedia.org/wiki/Malatang), [한국 이용 칼럼](https://www.koreajoongangdaily.com/bilingual-news/from-hot-pot-to-malatang-kor/12751425)
- BTH011: 청어 샐러드 행의 양파·사워크림과 선택 계란을 사용했다. 바로 위 감자샐러드의 베이컨을 가져오지 않았다. — [정확한 샐러드 행](https://en.wikipedia.org/wiki/Polish_cuisine#Side_dishes_and_salads)
- BTH019: 우크라이나 붉은 형태만 평가했다. 구체 행에 명시된 양파·마늘과 다양한 고기·생선 선택을 구분했다. — [붉은 보르시 행](https://en.wikipedia.org/wiki/Ukrainian_cuisine#Borscht), [변형 설명](https://en.wikipedia.org/wiki/Borscht#Ukrainian)
- BTH030: 기본 라블라비와 Hergma를 분리했다. 소 발은 이 배정의 기본 범위 밖이다. — [Lablabi](https://en.wikipedia.org/wiki/Lablabi)
- BTH031: 식당에서 따로 내는 치즈를 바르바리 빵의 반죽 성분으로 넣지 않았다. — [Barbari bread](https://en.wikipedia.org/wiki/Barbari_bread)
- BTH037: often으로 설명된 물소고기·양파를 고정 재료로 승격하지 않았다. 물소를 cattle predicate와 자동 동치로 놓지 않았다. — [네팔 차우멘](https://en.wikipedia.org/wiki/Chow_mein#Nepalese_cuisine)
- BTH047: 도입부 혼합육 형태와 후대 돼지고기 교체형을 별도 OR로 기록했다. 이 읽기에서 현재 설명 두 형태의 돼지 충돌은 definite, 쇠고기는 possible로 처리했다. 역사적 소·양 형태의 범위를 다르게 해석할 경우 비교 단계의 재판정 쟁점이 될 수 있다. — [Mititei](https://en.wikipedia.org/wiki/Mititei)
- BTH053: 본문의 egg fried rice 정의와 typical 돼지고기·새우를 구별했다. 파는 완두로 대체 가능하므로 possible이다. — [Yangzhou fried rice](https://en.wikipedia.org/wiki/Yangzhou_fried_rice)
- BTH056: usually에 한정된 토핑은 typical로 두었다. BTH039의 치즈도 명명된 도클라 변형에만 두었다. — [Flammekueche](https://en.wikipedia.org/wiki/Flammekueche), [Dhokla](https://en.wikipedia.org/wiki/Dhokla)

### Inferences

- 필수 OR는 모든 명시 대안이 충돌할 때만 확정 제외 근거로 썼다. 예를 들어 혈액 종이 다른 체르니나는 모두 동물 몸 재료이나 돼지 피 개별 조건은 possible이다. — [Czernina](https://en.wikipedia.org/wiki/Czernina)
- broad dish의 현재 배합과 과거/지역형 경계에는 해석 여지가 남는다. 특히 BTH047은 명시한 범위를 보존한 채 후속 비교자가 독립적으로 검토해야 한다. 다른 reader 결과를 보고 이 파일을 소급 수정하지 않는다.

### Gaps

- 복합 소스·아이싱·튀김가루·국물의 미기재 성분은 채우지 않았다. 완전한 레시피, 재료 부재, 교차접촉, 판매점 배합을 확인하지 않았다.
- 현지 음식의 친숙함과 매일·전국 섭취 빈도를 구별했다. 식사 역할이 없는 배정은 not_in_scope로 남겼다.

## 3. 접근 실패·미확정과 검증

### Takeaway

스키마의 사용 키워드와 모든 참조 연결을 로컬에서 검사했다. 원문을 읽지 못한 보충 자료는 읽음으로 처리하지 않았다.

### Cited Findings

- BTH027: 지정 문서에는 집에서 조리하는 generic bean soup 문장만 있고 정확한 Fazolová polévka 이름 및 구성 행을 확보하지 못했다. 인접 수프 재료를 전용하지 않았다. 9조건 모두 assessable false / scope_unresolved이다. — [Czech cuisine](https://en.wikipedia.org/wiki/Czech_cuisine#Soups)
- BTH043: Wikipedia로 닭·마늘 조리형과 오이타 지역 인기는 읽었다. 보충 관광협회 페이지는 검색으로 존재만 확인했고 직접 열기는 두 번 모두 502였다. 식사 이용은 unresolved로 두었으며 이 실패가 음식 구성 판정까지 불능으로 만들지는 않는다. — [Toriten](https://en.wikipedia.org/wiki/Toriten), [직접 열기 실패한 관광협회 자료](https://business.visit-oita.jp/topics/detail/e386fa71-cfb2-49f1-899e-bc54441132ba)
- BTH002의 첫 Wikipedia 열기는 UnexpectedStatusCode였지만 같은 원문 재열기에 성공했다. 최초 실패와 성공한 실제 판독을 출처 기록에 함께 남겼다. — [Malatang](https://en.wikipedia.org/wiki/Malatang)

### Inferences

- Python jsonschema 패키지가 없어서 설치하지 않았다. 제공 스키마에서 실제 사용한 const, enum, type, required, properties, items, additionalProperties를 재귀 검사했다.
- 22개 고유 case ID·순서·정확한 assignmentRole, 각 9옵션, sourceId/ingredientId 참조 유효성, non-unknown의 읽은 음식 사실 출처 연결, unknown의 명시 unassessableReason을 검사했다. 앱 import 없이 통과했다.
- 식사 이용 전용 출처가 제외/가능 판정의 원료 근거로 연결되지 않았음을 검사했다.

### Gaps

- 모든 ingredient statement의 독립 외부 사실성이나 해당 Wikipedia의 인용 원출처까지 재감사한 것은 아니다. 출처 내 인용 부족 표지는 해당 음식의 uncertainties에 남겼다.
- inaccessible 원문을 우회하거나 스니펫을 read로 올리지 않았다. 추가 조사 라운드를 시작하지 않았다.

최종 참조 SHA256 (audit_c_reference.json의 UTF-8 파일 바이트):

`7a8b5cf985217d22d214467d052e695d4285b6db7478ccfb24243e2a37b666be`

이 해시 이후 참조 내용은 동결한다. reader_c_notes.md에는 검증과 한계만 기록하며 독립 판독 결과를 동료 출력에 맞춰 바꾸지 않는다.
