import json,collections,pathlib
root=pathlib.Path('/Users/jeongyun_shin/foreigner_bm/research_notes/위키백과 음식 3차 다양성 확장')
d=json.load(open(root/'europe_delta.json'));m=d['metadata'];foods=d['foods'];sources={s['source_id']:s for s in d['sources']}
names={'IT':'이탈리아','FR':'프랑스','ES':'스페인','PT':'포르투갈','DE':'독일','GR':'그리스','PL':'폴란드','UA':'우크라이나','TR':'튀르키예','GE':'조지아','LB':'레바논','IR':'이란'}
raw='['+'europe_delta.json'+']('+str(root/'europe_delta.json')+')'
def foodlink(f):return '['+f['name_en']+']('+sources[f['primary_source_id']]['url']+')'
out=['# 유럽·서아시아 Wikipedia 음식 3차 확장', '', '기준일: 2026-10-29 · 범위: IT/FR/ES/PT/DE/GR/PL/UA/TR/GE/LB/IR · 원자료: '+raw, '',
'## 기존 627개에 어떤 음식 다양성이 더해졌는가?', '', '### Takeaway', '',
'직접 읽은 Wikipedia 구성 근거로 신규 이름 174개와 비독점 국가 연결 184개를 정리했다. 각 국가에 15개 이상 연결되며, 이는 독립적인 음식 계보 174개나 독점 원산지 주장으로 해석하지 않는다. 집계는 '+raw+'의 foods/coverage에서 산출했다.', '',
'### Cited Findings', '',
'| 국가 | 기존 국가 연결 | 신규 연결 | 합계 |', '|---|---:|---:|---:|']
for c,v in d['coverage'].items():out.append(f'| {names[c]} ({c}) | {v["baseline_count"]} | {v["new_count"]} | {v["cumulative"]} |')
out+=['', '수록 이름은 아래 각 링크의 본문·정보상자·개별 음식 항목을 확인했다. 원료별 core/typical/optional, 문서 위치, 관련 변형은 JSON에 보존했다.', '']
for c in names:
 out+=['#### '+names[c], '', ' · '.join(foodlink(f) for f in foods if c in [a['code'] for a in f['country_associations']]),'']
out+=['범주 태그는 중복 가능하다. 채소 46, 수프 35, 디저트 35, 고기 28, 콩류 21, 쌀 16, 샐러드 14, 곡물 13, 생선 13, 빵 12, 간식 8개 등이다. 전체 30개 태그의 건수는 '+raw+'의 category_counts에 있다.', '',
'### Inferences', '',
'기존 대표 음식에 더해 콩·채소·지역 곡물 음식과 구체적인 조리 형태가 늘었다. 예를 들어 레바논의 [Makhlouta·Mjadrat fasoulya](https://en.wikipedia.org/wiki/Lebanese_cuisine), 조지아의 [Malakhto·Ghomi·Chakhrakina](https://en.wikipedia.org/wiki/Georgian_cuisine), 그리스의 [Lahanorizo·Prasorizo](https://en.wikipedia.org/wiki/Greek_cuisine)는 룰렛 이름의 선택 폭을 넓히는 후보다. 이 확대를 채식 적합 수 증가와 동일하게 세지 않았다.', '',
'### Gaps', '',
'국가별 15개는 조사 목표이며 음식 문화의 전수조사나 대표성 검증이 아니다. 영어를 중심으로 독일어·스페인어·포르투갈어 문서를 보완했고, 그리스어·우크라이나어·조지아어·튀르키예어·아랍어·페르시아어 본문을 검토한 것으로 주장하지 않는다. 한국어명은 번역·음역 초안이고 지도 검색은 전부 planned_untested다. 근거 범위는 '+raw+'의 source_ids/name_ko_status/maps_query_status에 기록했다.', '',
'## 실제 119개 식이 조건에 연결할 수 있는 근거는 무엇인가?', '', '### Takeaway', '',
f'968개 원료 레코드에서 고정 참조 프로필의 명시 원료 배제 하위조건 FALSE {m["dietary_known_negative_count"]}건과 관련 UNKNOWN {m["dietary_unknown_findings_count"]}건을 만들었다. TRUE는 0건이며, 이는 174×119 전체 평가 결과가 아니라 통합 작성자가 확장할 원자료다. 집계와 파라미터는 '+raw+'에 있다.', '',
'### Cited Findings', '',
'| 옵션 | 고정 배제 하위조건 FALSE | 관련 UNKNOWN |', '|---|---:|---:|']
for k in sorted(set(m['dietary_negative_counts_by_option'])|set(m['dietary_unknown_counts_by_option'])):
 out.append(f'| {k} | {m["dietary_negative_counts_by_option"].get(k,0)} | {m["dietary_unknown_counts_by_option"].get(k,0)} |')
out+=['',
'- E001–E005를 같은 결과로 복제하지 않았다. [Taramasalata](https://en.wikipedia.org/wiki/Taramasalata)의 어란은 어류 배제 근거이고, [Kig ha farz](https://en.wikipedia.org/wiki/Kig_ha_farz)의 일반 고기 표현만으로 모든 지상동물 종을 확정하지 않았다.',
'- [Canelé](https://en.wikipedia.org/wiki/Canel%C3%A9)의 직접 기재 우유·노른자·럼, [Cebularz](https://en.wikipedia.org/wiki/Cebularz)의 밀, [Sarde in saor](https://en.wikipedia.org/wiki/Sarde_in_saor)의 정어리·잣·양파처럼 이름이 명시된 원료를 해당 A/P 하위조건에 연결했다.',
'- [Jägerschnitzel](https://en.wikipedia.org/wiki/J%C3%A4gerschnitzel)은 이름에 지정한 고전적 송아지고기 형태에만 소고기·조리술 등의 배제를 적용했다. 문서에 함께 나오는 돼지고기·소시지 형태를 동시에 넣는 배합으로 만들지 않았다.',
'- P009는 chilli/chilli powder/Urfa biber의 완전 제외만, P016은 potato/carrot/beet/turnip/celery root/parsley root의 명시 원료 제외만 평가한다. [Penne all’arrabbiata의 소스](https://en.wikipedia.org/wiki/Arrabbiata_sauce), [Patatas a lo pobre](https://en.wikipedia.org/wiki/Patatas_a_lo_pobre)처럼 기록된 조리 구성에 한정한다. 맵기 임계값·모든 지하부 식물·종교 실천 전체를 대신하지 않는다.',
'- [Caprese salad](https://en.wikipedia.org/wiki/Caprese_salad)의 발사믹식초는 본문에서 선택 차이가 나타나므로 optional로 정리했다. [Kaszanka](https://en.wikipedia.org/wiki/Kaszanka)의 메밀/보리 대안은 어느 한 원료의 보편적 필수를 뜻하지 않는다.', '',
'### Inferences', '',
'문서상 필수 원료 하나가 명시된 참조 회피 대상과 충돌하면 그 하위조건의 FALSE를 적을 수 있다. 그 외에는 성분 부재를 추론할 수 없다. 버터→우유, 오믈렛→달걀, 일반 flour/bulgur/pasta→밀, 베이컨/햄→돼지를 문서의 미기재 하위 성분으로 채우지 않았다. 선택·통상·대안 원료와 이처럼 유래가 미확정인 복합 원료는 UNKNOWN으로 남겼다. 고정 참조값은 사용자 실제 설정이 아니며, 전체 프로필은 '+raw+'의 reference_profiles에 있다.', '',
'### Gaps', '',
'전체 레시피, 사용 분량·잔류량, 교차 접촉, 제품 규격, 알레르기 임상 적합, 종교 인증과 조리 공정은 확인되지 않았다. 모든 composition은 partial, production_eligible은 false다. 원문 vegetarian/vegan 표현은 reported_dietary_labels에만 저장하며 통과로 바꾸지 않았다. 근거가 없는 나머지 119 옵션의 행은 UNKNOWN으로 확장해야 한다. 범위와 보류 이유는 '+raw+'의 composition_scope/unresolved_components/remaining_options_policy에 있다.', '',
'## 중복·정체성·접근 공백은 어떻게 처리했는가?', '', '### Takeaway', '',
f'기존 627개와 정규화 이름·주 문서 URL의 일치는 0건이다. 새 기록은 {len(d["sources"])}개 Wikipedia URL에 근거하며, 구성 출처 113개와 정체성 보충 출처 1개를 구분했다. ID·근거·실제119 옵션 참조 검사를 통과했다. 재현 가능한 검토 결과는 '+raw+'의 qa에 있다.', '',
'### Cited Findings', '',
'- 원자료의 출처 언어는 영어 103, 독일어 4, 스페인어 3, 포르투갈어 4개다. 실제 관찰한 revision_id가 있는 문서는 '+str(m['observed_revision_source_count'])+'개이며 나머지는 null이다. URL 및 접근 이력은 '+raw+'의 sources/access_observations에 보존했다.',
'- [Rosolnyk/Rassolnik](https://en.wikipedia.org/wiki/Rassolnik)은 기존 폴란드 Zupa ogórkowa와 비슷한 음식으로 설명된다. 새로운 우크라이나 사용명과 별도 음식 항목으로 보존하면서 관련 ID WP_D366을 명시했다. 러시아 일반형 배합을 우크라이나형 전체에 전이하지 않았다.',
'- [Shirin polo](https://en.wikipedia.org/wiki/Shirin_polo)는 Morasa polo의 간소화 형태라는 관계를 기록했다. [Käsespätzle](https://en.wikipedia.org/wiki/K%C3%A4sesp%C3%A4tzle)는 기존 Spätzle, [Pan bagnat](https://en.wikipedia.org/wiki/Pan_bagnat)는 기존 Salade niçoise, [Quarkkäulchen](https://en.wikipedia.org/wiki/Quarkk%C3%A4ulchen)은 기존 Syrniki와의 관계를 기록했다.',
'- [조지아 음식 문서](https://en.wikipedia.org/wiki/Georgian_cuisine)의 Chakhrakina/Achma–Khachapuri, Ghomi–Elarji 관계와 [레바논 음식 문서](https://en.wikipedia.org/wiki/Lebanese_cuisine)의 Mjadrat fasoulya–Mujaddara 관계 후보를 보존했다. 이름 있는 지역 구성과 단순 별칭을 구별하며, 동일 cuisine URL만으로 다른 항목을 합치지 않았다.',
'- [Şakşuka](https://en.wikipedia.org/wiki/%C5%9Eak%C5%9Fuka)는 북아프리카 달걀 요리 Shakshouka와 다른 튀르키예 채소 요리로 원문이 구별한다. 다른 지역 수집과 병합할 때 이름의 유사성만으로 합치면 안 된다.',
'- 원문 품질 문제도 기록했다. [Kaszanka](https://en.wikipedia.org/wiki/Kaszanka), [Jägerschnitzel](https://en.wikipedia.org/wiki/J%C3%A4gerschnitzel), [Quarkkäulchen](https://en.wikipedia.org/wiki/Quarkk%C3%A4ulchen), [Rassolnik](https://en.wikipedia.org/wiki/Rassolnik)에 보인 인용 보강 표시는 source_quality_notes에 남겼다.', '',
'### Inferences', '',
'국가 연결 184개와 음식 이름 174개를 분리하면 공유 음식의 수를 부풀리지 않고 국가별 검색 후보를 늘릴 수 있다. 관계 후보 16건은 향후 별칭·음식군·변형 모델 검토용이며, 모두 독립 계보라고 확정하는 자료가 아니다. 관련 음식 ID와 근거는 '+raw+'의 identity_relationship_candidates에 있다.', '',
'### Gaps', '',
f'접근 관찰 {m["access_observation_count"]}건 중 실패 URL은 {m["failed_unique_urls"]}개다. HTTP 404/429, cache miss 등 실제 도구 응답을 그대로 기록했으며 차단을 우회하지 않았다. 실패 URL에서 음식 사실을 확보한 것으로 세지 않았다. 다른 정상 문서에서 확인한 음식은 그 정상 출처로만 수록했다. 전체 실패 URL·상태·이유는 '+raw+'의 discovery_queue/access_observations에 있다.', '',
'영어 Kartoffelsalat(영화), Pyzy(마을), Balila(도시), 포르투갈어 Jardineira(의류), Queijada(행정구역)는 동명 오연결로 분리했다. Panisse·Canederli·Fava Santorinis·Kourabiedes 후보는 별칭/음식 정체성/식물 문서와의 관계가 불충분해 새 음식 수에서 제외했다. 이런 제외는 '+raw+'의 discovery_queue에서 확인할 수 있다.', '',
'기존 627개 및 이전 평가 자료는 이 원자료 작성 과정에서 수정하지 않았다. 이번 산출물은 병합 전 조사 단계이며 지도 검색·현지어 검수·완전 레시피 확보·개별 식당 적합성 검증은 남아 있다.', '']
(root/'europe_delta.md').write_text('\n'.join(out))
print('Saved europe_delta.md',len(out),'lines')
