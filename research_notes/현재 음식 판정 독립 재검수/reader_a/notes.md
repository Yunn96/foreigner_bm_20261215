# Reader A — 초기 독립 원문 판독

## 23개 음식의 9개 제외 조건은 원문에서 어디까지 판단 가능한가?

### Takeaway
2026-11-10 중립 패킷의 주사례 18개·겹침 5개, 총 23개에 207개 참조 판정을 작성했다. 앱·기존 감사·다른 판독 결과는 열지 않았다. 참조와 출처 원장은 같은 폴더의 `reference.json`·`source_ledger.json`이며 구조 검증은 `validation.json`에 남겼다.

### Cited Findings
- 음식명 범위에 영향을 주는 차이를 별도로 보존했다. Shiro는 명명된 버터·고기 변형을 구분하며, Dwida는 Jijel과 Annaba의 설명이 다르다. — [Shiro](https://en.wikipedia.org/wiki/Shiro_(food)), [Dwida가 있는 Cuisine algérienne](https://fr.wikipedia.org/wiki/Cuisine_alg%C3%A9rienne)
- Paprikás krumpli는 [헝가리어](https://hu.wikipedia.org/wiki/Paprik%C3%A1s_krumpli)·[프랑스어](https://fr.wikipedia.org/wiki/Paprik%C3%A1s_krumpli) 설명과 [러시아어](https://ru.wikipedia.org/wiki/%D0%9A%D0%B0%D1%80%D1%82%D0%BE%D1%84%D0%B5%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9_%D0%BF%D0%B0%D0%BF%D1%80%D0%B8%D0%BA%D0%B0%D1%88)의 반찬/주식 범위가 달라 소시지의 필수성을 일반화하지 않았다.
- 명명 복합 원료는 음식과 정의를 따로 연결했다. Dominican salami의 종과 일부 청어 첨가는 제품별 가능성이고, 일반 유럽 salami의 마늘 설명은 이 국가형으로 옮기지 않았다. — [Salami dominicano](https://es.wikipedia.org/wiki/Salami_dominicano), [도미니카 범위의 Salami](https://es.wikipedia.org/wiki/Salami#En_la_República_Dominicana)
- Ohn no의 별도 본문은 공개 URL의 철자·악센트를 해결해 읽었으나 LLM 문장 경고가 있었다. 닭 구성은 별도 cuisine entry에서도 읽었고, 추가 세부의 근거 품질 한계를 명시했다. — [Ohn no khao swè](https://en.wikipedia.org/wiki/Ohn_no_khao_sw%C3%A8), [Burmese cuisine](https://en.wikipedia.org/wiki/Burmese_cuisine)

### Inferences
- 판정은 공개 문장의 재료·포함 방식에 대한 이 판독자의 해석이다. 일반 고기를 돼지·소·육상 동물로, 일반적 재료를 필수 재료로 자동 확장하지 않았다.
- 별도 곁들임·지역형·일부 선택 가지는 possible에 한정했다. Waterzooi의 명시된 공통 구성/필수 대안은 별도로 다뤘다. — [Waterzooi](https://en.wikipedia.org/wiki/Waterzooi)

### Gaps
- 완전 레시피·제품 원료·모든 지역 변형은 검증되지 않았다. 모든 no_documented_conflict는 읽은 범위에 충돌이 기록되지 않았다는 뜻이며 부재·허용·안전이 아니다.
- 공공기관 보충 자료는 확보하거나 사용하지 않았다. 두 Ohn no alias URL의 Cache miss를 원장에 남겼으며 악센트가 있는 본문은 확보했다.
- web 도구는 캐시된 크롤 본문을 반환할 수 있다. 이번에는 과거 로컬 발췌문을 재사용하지 않았지만, 모든 페이지의 실시간 HTTP 재수집·최신 수정본을 보장하지는 않는다. 정확한 수정 ID·날짜는 반환 본문에서 보인 경우만 기록했다.
- 일부 원문은 짧거나 Wikipedia의 인용/작성 품질 경고가 있다. 국가·종·복합 성분을 확인하지 못한 점은 각 case의 uncertainties에 보존했다. AI 판독이며 실제 사람 독립 검수나 식당 적합 시험은 아니다.
