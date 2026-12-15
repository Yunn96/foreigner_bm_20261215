# 블라인드 판독 A: 22개 음식의 참조 구성

## 1. 배정 범위와 원문 접근

### Takeaway
2026-11-04 기준 배정 22개를 모두 제출했다. 본 표본은 20개, 중복 품질 확인은 BTF015·BTF044 2개이며 후자는 본 표본 분모에 합치지 않는다. 앱 결과·기존 교정·다른 판독자의 결과는 읽지 않았다.

### Cited Findings
- 체코어 현재형은 소고기 말이이며, 역사 절의 멸치 조리법과 분리되어 있다. 최초 URL 요청 오류 후 같은 페이지의 유니코드 URL을 열어 본문을 읽었다. — [Španělský ptáček](https://cs.wikipedia.org/wiki/%C5%A0pan%C4%9Blsk%C3%BD_pt%C3%A1%C4%8Dek)
- 박초미의 대문자 링크는 캐시 오류였으나 소문자 URL을 통해 Mee pok의 정확한 박초미 절을 읽었다. — [Bak chor mee](https://en.wikipedia.org/wiki/Bak_chor_mee)
- 말레이시아 이용 근거는 독립 나시암벵 문서의 조호르·슬랑오르 진술에서 확인했다. 제공된 Malaysian cuisine 보충 페이지는 해당 명칭을 찾지 못해 긍정 근거로 사용하지 않았다. — [Nasi ambeng](https://en.wikipedia.org/wiki/Nasi_ambeng), [Malaysian cuisine](https://en.wikipedia.org/wiki/Malaysian_cuisine)

### Inferences
- 최초 접근 오류 2건은 원문 전체의 최종 접근 불가와 다르다. 최종적으로 모든 사례의 정확한 명칭 또는 명명된 행을 읽을 수 있었다.
- 9조건씩 198개 참조는 확정 충돌 57·가능 충돌 62·미확인 79다. 이는 참조 구성의 분류 수이며 앱 결함 수·전체 정확도가 아니다.
- 각 UNKNOWN은 읽은 부분 구성에서 해당 충돌이 성립하지 않았다는 의미다. 읽을 수 없었던 사례를 문제없음으로 센 것은 아니다.

### Gaps
- 원문이 짧은 사례의 미기재 양념·조리유·복합 원료는 여전히 미확인이다. 모든 실제 레시피와 업소의 배합을 검증한 것이 아니다.

## 2. 음식 가족·대안·역사형의 판정 범위

### Takeaway
넓은 음식명은 단일 지역 레시피로 축소하지 않았다. 필수 선택군이 모두 충돌하는 경우와, 일부 선택만 충돌하는 경우를 구분했다.

### Cited Findings
- 얌운센 행의 닭 또는 돼지 선택은 모든 대안이 육상 고기이지만 돼지 자체가 필수는 아니다. — [Yam wun sen 행](https://en.wikipedia.org/wiki/List_of_Thai_dishes)
- 하리스는 일반 육류형 외에 아르메니아 금식 허브형을 설명한다. 일반 음식명에는 육류·지방을 보편 필수로 단정하지 않고 가능 충돌로 남겼다. 육류 기본형을 명시적으로 선택하면 다른 판정이 가능하다는 경계를 JSON에 기록했다. — [Harees](https://en.wikipedia.org/wiki/Harees)
- 부가차는 치즈·고기뿐 아니라 사과·감자·시금치 속이 있으며 크림 조립 문맥의 버터를 전체 가족 필수로 승격하지 않았다. — [Bougatsa](https://en.wikipedia.org/wiki/Bougatsa)
- 콘브레드의 달걀·유제품·돼지지방은 지역 조리형마다 다르다. 감자 음식인 해시브라운에는 별개 potato pancake의 달걀과 역사 인용의 버터를 상속하지 않았다. — [Cornbread](https://en.wikipedia.org/wiki/Cornbread), [Hash browns](https://en.wikipedia.org/wiki/Hash_browns)
- 무슈포크는 중국형과 미국형의 공통 돼지고기·달걀을 구별해 기록하고, 중국형 마늘·파는 일반 이름의 변형 가능성으로만 남겼다. — [Moo shu pork](https://en.wikipedia.org/wiki/Moo_shu_pork)

### Inferences
- 선택한 국가만으로 변형을 지정하지 않았다. 특히 하리스의 일반명, 무슈포크의 지역 설명, 부가차의 속 종류는 후속 비교에서 범위 해석을 먼저 확인할 쟁점이다.
- 바레니키 P002의 가능성은 고기·간의 종 미확정에서 나온 것으로 소고기를 확인했다는 뜻이 아니다. 나머지 종별 명시 충돌과 구별해야 한다.

### Gaps
- 복합 소스·국수·과자류의 내부를 일반적인 레시피 지식으로 채우지 않았다. 판정에 사용한 차지키·스페인 초리소·salo 등은 별도 Wikipedia 정의를 직접 읽고 출처를 연결했다.

## 3. 곁들임·현지 이용과 동결 인계

### Takeaway
동반 반찬·토핑·찍는 소스를 내부 필수 성분과 구분했다. 식사 목적지 주장은 제공된 정확한 음식의 친숙한 이용에 한정했고, 전국 일일 섭취 빈도로 확대하지 않았다.

### Cited Findings
- 핀란드 문장의 마늘 소스는 vendace에 붙으며 뒤의 발트 청어에는 해당하지 않는다. — [Finnish cuisine, Fish](https://en.wikipedia.org/wiki/Finnish_cuisine#Fish)
- 카투펙사유아는 미낭카바우형 아침 노점식으로 설명되고 렌당 등은 곁들임이다. — [Ketupat sayur](https://en.wikipedia.org/wiki/Ketupat#Ketupat_sayur)
- 바그리르의 꿀버터는 흔한 찍는 소스이며 잼 대안도 있다. 모로코 선택을 꿀버터 고정으로 해석하지 않았다. — [Baghrir](https://en.wikipedia.org/wiki/Baghrir)
- 하리스의 현지 식사 이용은 두바이 정부의 인기 현지 식사 서술로 보강했다. 이 정부 페이지는 재료 판정에 쓰지 않았다. — [Food in Dubai](https://www.dubai.ae/web/dubai.ae/living/sports-culture/food-in-dubai)

### Inferences
- `audit_a_reference.json`은 허용된 스키마의 모든 검증 키워드를 읽어 수행한 재귀 구조 검사와 배정 ID·역할·9조건·출처/재료 ID 연결 검사에 통과했다. 환경에 jsonschema 패키지가 없어 제공 스키마에 필요한 검증을 보조 스크립트로 실행했다.
- 비교 검증은 부모 작업에서 수행한다. 동결 뒤 앱 결과를 열어 참조 판정을 맞추지 않는다.
- JSON SHA256: `bbdfe91d22585c123749ef0a1d157ebaee146680a2a7e1c51ebfd3f9a2ea2b50`
- **FREEZE — 2026-11-04. 이 배치의 추가 조사는 종료했다.**

### Gaps
- 22개 바깥으로 일반화하지 않는다. 제2 모델 판독은 인간·제3기관 인증이 아니다. 전체 성분·UNKNOWN의 안전성·실제 업소 적합성은 미검증이다.
