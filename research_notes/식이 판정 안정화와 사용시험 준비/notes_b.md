# 38단계 B: 이전 23사례 원문 재판정

## 과거 신호는 무엇이었고 현재 판단은 무엇인가?

### Takeaway
23음식·207옵션을 검토했다. 이전 확정 누락 신호 21쌍 중 앱 결함 20쌍, 참조 과잉 확정 1쌍을 구분했다. 111운용 결정은 확정 결함 수가 아니다.

### Cited Findings
- **BTF025 Irish stew**: Irish stew 도입부의 양·소·염소 고기 대안 및 기본 양파 구성. 고기 종류별 동시 필수로 합산하지 않는다. 원인: required_alternative_unmodeled_and_core_onion_omitted. 확정 결함 옵션: E001, E002, E003, E004, E005, P008. [원문 1](https://en.wikipedia.org/wiki/Irish_stew)
- **BTF010 Yam wun sen**: List of Thai dishes의 Yam wun sen 행. 닭 또는 돼지는 필수 대안, 해산물은 often 구성이다. 인접 샐러드 양념은 전용하지 않는다. 원인: required_chicken_pork_alternative_lost_during_prior_ingredient_hold. 확정 결함 옵션: E001, E002, E003, E004, E005. [원문 1](https://en.wikipedia.org/wiki/List_of_Thai_dishes)
- **BTF051 Nasi ambeng**: Nasi ambeng 도입부가 정의한 밥·닭 요리·렌당 한 상. 열린 추가 항목 목록을 음식 종류 전부의 완전 레시피로 취급하지 않는다. 원인: explicit_chicken_component_understated_as_typical_and_unlinked. 확정 결함 옵션: E001, E002, E003, E004, E005. [원문 1](https://en.wikipedia.org/wiki/Nasi_ambeng)
- **BTF040 Feteer meshaltet**: 속을 넣는 일반 feteer가 아닌 plain feteer meshaltet의 반죽·ghee 층. 원인: source_supported_compound_dairy_origin_not_linked. 확정 결함 옵션: E001, E004. [원문 1](https://en.wikipedia.org/wiki/Feteer_meshaltet) [원문 2](https://en.wikipedia.org/wiki/Ghee)
- **BTF013 Machher jhol**: Machher jhol 원문에 직접 설명된 마늘·양파 양념의 생선 커리. 원인: explicit_allium_ingredient_understated_as_typical. 확정 결함 옵션: P008. [원문 1](https://en.wikipedia.org/wiki/Machher_jhol)
- **BTF021 Tantuni**: 현재 Tantuni 도입부의 소 또는 양고기, 조립 시 양파 구성. 역사적 내장이나 요거트 변형을 기본형 필수로 합산하지 않는다. 원인: generic_meat_cannot_support_E005_until_species_alternative_is_modeled. 확정 결함 옵션: E005. [원문 1](https://en.wikipedia.org/wiki/Tantuni)
- **BTF048 Pachamanca**: Pachamanca의 고기를 돌로 익히는 구성. 일반적으로 쓰는 동물 목록은 exhaustive 필수 OR가 아니다. 원인: typical_species_examples_misread_as_exhaustive_required_alternative. 확정 결함 옵션: 없음. [원문 1](https://en.wikipedia.org/wiki/Pachamanca)
- **BTF015 Varenyky (savory fillings)**: Varenyky savory fillings의 여러 속과 반죽·토핑을 유지. 종별 고기를 특정하거나 모든 만두를 고기형으로 고정하지 않는다. 원인: broad_filling_scope_and_reader_disagreement_on_meat_species. 확정 결함 옵션: 없음. [원문 1](https://en.wikipedia.org/wiki/Varenyky) [원문 2](https://en.wikipedia.org/wiki/Pierogi) [원문 3](https://en.wikipedia.org/wiki/Salo_(food)) [원문 4](https://en.wikipedia.org/wiki/Ukrainian_cuisine)
- **BTF052 Pizza-ghetti**: Pizza-ghetti의 피자 한 조각+토마토 소스 스파게티. 합성 요리의 피자·소스 세부 성분을 기본형으로 추정하지 않는다. 원인: compound_dish_component_scope_unresolved. 확정 결함 옵션: 없음. [원문 1](https://en.wikipedia.org/wiki/Pizza-ghetti)
- **BTF002 Panellets**: Panellets 전체명과 가장 인기 있는 잣·달걀 글레이즈 변형을 구분한다. 원인: usual_variant_conflict_not_linked. 확정 결함 옵션: 없음. [원문 1](https://en.wikipedia.org/wiki/Panellets)
- **BTF004 Hausa koko**: Hausa koko의 선택 우유 첨가를 기본 곡물과 구분한다. 원인: optional_dairy_conflict_not_linked. 확정 결함 옵션: 없음. [원문 1](https://en.wikipedia.org/wiki/Hausa_koko)
- **BTF008 Fakhfakhina**: Fakhfakhina 넓은 이름. 한 조리법의 eshta와 자주/선택 아이스크림·꿀을 모든 형태에 필수로 고정하지 않는다. 원인: variant_dairy_component_and_definition_link_missing. 확정 결함 옵션: 없음. [원문 1](https://en.wikipedia.org/wiki/Fakhfakhina) [원문 2](https://en.wikipedia.org/wiki/Qishta)
- **BTF012 Pizza**: Pizza라는 세계 일반명. 국가 선택만으로 토핑을 고정하지 않고 명시된 각 변형을 가능 충돌로 둔다. 원인: broad_family_toppings_cannot_be_universal_core. 확정 결함 옵션: 없음. [원문 1](https://en.wikipedia.org/wiki/Pizza) [원문 2](https://en.wikipedia.org/wiki/Ham)
- **BTF016 Bak chor mee**: Bak chor mee의 dry/soup 형태. 인접 fish-ball mee pok의 토핑을 그대로 전용하지 않는다. 원인: optional_named_fish_component_missing. 확정 결함 옵션: 없음. [원문 1](https://en.wikipedia.org/wiki/Bak_chor_mee) [원문 2](https://en.wikipedia.org/wiki/Ikan_bilis)
- **BTF019 Harees**: Harees 일반명은 고기·버터 기본형과 금식용 허브 변형을 함께 포괄한다. UAE 선택만으로 원문 전체의 단일 조리형을 고정하지 않는다. 원인: cross_regional_name_scope_not_fixed_by_destination. 확정 결함 옵션: 없음. [원문 1](https://en.wikipedia.org/wiki/Harees) [원문 2](https://en.wikipedia.org/wiki/Emirati_cuisine)
- **BTF023 Shami kebab**: Shami kebab의 고기·생선 및 양념 변형. Pakistan 식사 이용 신호와 성분 판정을 구분한다. 원인: species_and_seasoning_variations_unlinked. 확정 결함 옵션: 없음. [원문 1](https://en.wikipedia.org/wiki/Shami_kebab) [원문 2](https://en.wikipedia.org/wiki/Pakistani_cuisine)
- **BTF027 Chipa**: Chipa 일반명은 치즈 롤뿐 아니라 약 70종의 넓은 음식군이다. 기본 infobox의 우유·달걀을 모든 종류에 필수로 고정하지 않는다. 원인: broad_family_infobox_vs_variant_scope. 확정 결함 옵션: 없음. [원문 1](https://en.wikipedia.org/wiki/Chipa)
- **BTF029 Xiaolongbao**: Xiaolongbao 일반명은 돼지고기·해산물·채식·디저트 속을 모두 포함한다. 원인: broad_filling_family_and_unidentified_other_meat. 확정 결함 옵션: 없음. [원문 1](https://en.wikipedia.org/wiki/Xiaolongbao)
- **BTF034 Bougatsa**: Bougatsa 일반명은 크림·치즈·고기·감자·시금치 등 여러 속을 포괄한다. 원인: optional_filling_and_recipe_specific_butter_not_linked. 확정 결함 옵션: 없음. [원문 1](https://en.wikipedia.org/wiki/Bougatsa)
- **BTF039 Rafute**: Rafute는 돼지 뱃살 음식이며 dashi는 generally used 복합 육수다. 원인: compound_stock_origin_and_usual_presence_not_linked. 확정 결함 옵션: 없음. [원문 1](https://en.wikipedia.org/wiki/Rafute) [원문 2](https://en.wikipedia.org/wiki/Dashi)
- **BTF044 Baghrir**: Baghrir 자체의 곡물 반죽과 꿀·버터 dipping accompaniment를 구분한다. 원인: optional_accompaniment_conflict_not_linked. 확정 결함 옵션: 없음. [원문 1](https://en.wikipedia.org/wiki/Baghrir)
- **BTF050 Katupek sayua**: Minangkabau katupek sayua의 채소·코코넛 국물 밥떡. 달걀과 spleen rendang은 garnish/accompaniment로 분리한다. 원인: garnish_and_accompaniment_partial_scope_missing. 확정 결함 옵션: 없음. [원문 1](https://en.wikipedia.org/wiki/Ketupat)
- **BTF055 Waldorf salad**: Waldorf salad의 마요네즈·요거트 dressing 및 선택 닭/칠면조 변형. 전통형을 모든 현대형의 필수로 확정하지 않는다. 원인: optional_poultry_and_compound_dressing_origin_not_linked. 확정 결함 옵션: 없음. [원문 1](https://en.wikipedia.org/wiki/Waldorf_salad) [원문 2](https://en.wikipedia.org/wiki/Mayonnaise)

### Inferences
- 필수 대안은 원문이 닫힌 조리 대안으로 제시한 범위에서만 사용한다. 일반적 종 목록, 다양한 속, 선택 토핑을 같은 방식으로 확정하지 않는다.
- Chipa·Harees의 넓은 이름은 전향적으로 가능 충돌 보류로 정리한다. 기존 범위 차이를 과거 확정 결함으로 소급하지 않는다.

### Gaps
- Varenyky의 P002, Pizza-ghetti의 일곱 합성 구성 조건, Xiaolongbao의 P002, Katupek sayua의 종별 곁들임 조건은 미확인 hold다.
- Shami kebab의 파키스탄 전국 친숙함은 확인하지만 점심·저녁 역할 쟁점은 현재 식사 연결을 바꾸지 않은 채 남긴다.
- 모든 실제 업소·교차접촉·완전 재료 부재·임상 및 종교 적합성은 미확인이다.

## 어떤 범위가 직접 노출되었고 다음 검증에서 제외되어야 하는가?

### Takeaway
직접 재판독은 23음식이다. 공유 Wikipedia 페이지까지 보수적으로 묶은 노출 80음식은 직접 재판독 수가 아니다.

### Cited Findings
- 공유 목록 문맥은 [태국 음식 목록](https://en.wikipedia.org/wiki/List_of_Thai_dishes), [우크라이나 음식](https://en.wikipedia.org/wiki/Ukrainian_cuisine), [파키스탄 음식](https://en.wikipedia.org/wiki/Pakistani_cuisine) 등 원문 반환 인접 문맥을 포함한다.

### Inferences
- 새 눈가림 표본에서는 직접 대상과 conservativeExposedFoodIds를 모두 빼는 것이 보수적이다.

### Gaps
- URL 연결 밖의 동일 음식/동의명/인접 문맥 노출은 부모 작업의 전체 제외 합집합에서 추가 정리해야 한다.
