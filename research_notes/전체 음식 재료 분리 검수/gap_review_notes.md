# 빈 재료 기록 57개와 삼계탕 구성 누락 검수

## 어떤 범위를 직접 읽고 보완했는가?

### Takeaway
기존 활성 재료 배열이 비었던 57개와 삼계탕 1개, 총 58개 음식의 이름에 대응하는 Wikipedia 문단을 직접 읽었다. 그중 52개 공백 음식과 삼계탕에 합계 551개 개별 성분 진술을 보완했고, 5개는 구성 미확정으로 남겼다. 551은 고유 재료 수나 완전한 레시피 수가 아니다.

### Cited Findings
서로 다른 가금류를 동시에 필수로 쓰지 않고 삼계탕의 닭/메추라기를 필요한 대안 관계로 보존했다. — [Samgye-tang](https://en.wikipedia.org/wiki/Samgye-tang)
량피의 밀/쌀가루, 타코의 옥수수/밀 토르티야 등 직접 명시된 대안을 각각 분리했다. — [Liangpi](https://en.wikipedia.org/wiki/Liangpi), [Taco](https://en.wikipedia.org/wiki/Taco)
전체 기록: `gap_review_additions.json`; 출처 대장: `gap_review_source_ledger.json`. 출처 레코드 60건은 동일 URL을 서로 다른 문맥에서 읽은 기록 및 구성 없는 이름 확인도 포함한다. 접근 실패 9경로는 읽음으로 세지 않는다.

| 음식 ID / 이름 | 신규 진술 | 판독한 문단의 출처 |
|---|---:|---|
| WP_D018 · Liangpi | 15 | [Preparation; Types (Mianjin, Qinzhen, Hanzhong, Majiang)](https://en.wikipedia.org/wiki/Liangpi) |
| WP_D531 · Taco | 18 | [Lead, lines 186–203](https://en.wikipedia.org/wiki/Taco) |
| WP_D539 · Tlacoyo | 6 | [Lead; Variations, lines 120–132](https://en.wikipedia.org/wiki/Tlacoyo) |
| WP_D560 · Ají de gallina | 19 | [Lead; History, lines 130–142](https://en.wikipedia.org/wiki/Aj%C3%AD_de_gallina) |
| WP_D579 · Sándwich de miga | 11 | [Lead, lines 114–120](https://en.wikipedia.org/wiki/S%C3%A1ndwich_de_miga) |
| WP_D967 · Maasa | 0 | [Breakfast; Sweet foods, lines 213, 222; reference titles](https://en.wikipedia.org/wiki/Ghanaian_cuisine) |
| WP7_EU_017 · Coddle | 9 | [Lead, lines 129–134](https://en.wikipedia.org/wiki/Coddle) |
| WP7_EU_018 · Waterzooi | 14 | [Lead; Varieties, lines 134–153](https://en.wikipedia.org/wiki/Waterzooi) |
| WP7_EU_022 · Cjarsons | 19 | [Description, lines 124–125](https://en.wikipedia.org/wiki/Cjarsons) |
| WP7_EU_053 · Cannelloni | 7 | [Lead, lines 141–148](https://en.wikipedia.org/wiki/Cannelloni) |
| WP7_EU_082 · Weißwurst | 9 | [Lead, lines 140–141](https://en.wikipedia.org/wiki/Weisswurst) |
| WP7_EU_086 · Potjevleesch | 11 | [Lead, lines 123–129](https://en.wikipedia.org/wiki/Potjevleesch) |
| WP7_EU_110 · Caparrones | 2 | [Lead, lines 114–115](https://en.wikipedia.org/wiki/Caparrones) |
| WP7_EU_117 · Karminadle | 7 | [Składniki; lead, lines 124–134](https://pl.wikipedia.org/wiki/Karminadle) |
| WP7_EU_127 · Kebabpizza | 13 | [Lead; Ingredients, lines 126, 143–150](https://en.wikipedia.org/wiki/Kebab_pizza) |
| WP7_EU_132 · Kaalilaatikko | 6 | [Lead, line 105](https://fi.wikipedia.org/wiki/Kaalilaatikko) |
| WP7_EU_147 · Főzelék | 32 | [Lead; Preparation, lines 120–133](https://en.wikipedia.org/wiki/F%C5%91zel%C3%A9k) |
| WP7_EU_160 · Babi pangang speciaal | 3 | [Dutch babi panggang, lines 148–151](https://en.wikipedia.org/wiki/Babi_panggang) |
| WP7_EU_162 · Broodje pom | 5 | [History, lines 122–126](https://en.wikipedia.org/wiki/Pom_(dish)) |
| WP7_EU_163 · Zrazy | 7 | [Ingredients, line 135](https://en.wikipedia.org/wiki/Zrazy) |
| WP7_EU_168 · Chebureki | 12 | [Lead; Preparation, lines 148–158](https://en.wikipedia.org/wiki/Chebureki) |
| WP7_EU_169 · Lancashire hotpot | 4 | [Lead, lines 126–129](https://en.wikipedia.org/wiki/Lancashire_hotpot) |
| WP7_EU_170 · Steak and kidney pudding | 6 | [Lead, line 130](https://en.wikipedia.org/wiki/Steak_and_kidney_pudding) |
| WP7_EU_171 · Cornish pasty | 7 | [Lead; Cornish pasty recipe, lines 151–157, 204–205](https://en.wikipedia.org/wiki/Pasty) |
| WP7_EU_172 · Faggots and peas | 9 | [Lead; Preparation; caption, lines 120, 126–137](https://en.wikipedia.org/wiki/Faggot_(food)) |
| WP7_EU_173 · Jellied eels with mash | 8 | [Lead; Preparation, lines 120–138](https://en.wikipedia.org/wiki/Jellied_eels) |
| WP7_EU_174 · Korma | 13 | [Lead; Preparation; In the United Kingdom, lines 165,181–182,213–214](https://en.wikipedia.org/wiki/Korma) |
| WP7_EU_175 · Jalfrezi | 6 | [Lead, lines 123–124](https://en.wikipedia.org/wiki/Jalfrezi) |
| WP7_EU_176 · Madras curry | 17 | [Lead; Variations, lines 115–117, 133](https://en.wikipedia.org/wiki/Madras_curry) |
| WP7_EU_177 · Balti | 6 | [Lead, line 125](https://en.wikipedia.org/wiki/Balti_(food)) |
| WP7_EU_178 · Bhuna | 19 | [Cooking technique, lines 121–123](https://en.wikipedia.org/wiki/Bhuna) |
| WP7_EU_179 · Dopiaza | 18 | [Lead; Dish, lines 128,133,141–143](https://en.wikipedia.org/wiki/Dopiaza) |
| WP7_EU_180 · British vindaloo | 5 | [Lead; Restaurant curry, lines 154–159,191–192](https://en.wikipedia.org/wiki/Vindaloo) |
| WP7_EU_194 · Iakhni | 0 | [Adjara, line 191](https://en.wikipedia.org/wiki/Georgian_cuisine) |
| WP7_EU_226 · Montreal smoked meat sandwich | 8 | [Lead; Preparation, lines 123–132](https://en.wikipedia.org/wiki/Montreal-style_smoked_meat) |
| WP7_EU_227 · Montreal hot dog | 8 | [Lead; Variations, lines 118,128–129](https://en.wikipedia.org/wiki/Montreal_hot_dog) |
| WP7_EU_244 · Welsh rarebit | 9 | [Lead; Sauce, lines 139–150](https://en.wikipedia.org/wiki/Welsh_rarebit) |
| WP7_EU_245 · Poulet Gaston Gérard | 10 | [Ingrédients et préparation, lines 142–143](https://fr.wikipedia.org/wiki/Poulet_Gaston_G%C3%A9rard) |
| WP7_EU_266 · Paistetut muikut | 3 | [Fish; Examples, lines 207,314](https://en.wikipedia.org/wiki/Finnish_cuisine) |
| WP7_EU_267 · Karelian hot pot | 11 | [Lead; body, lines 124,127](https://en.wikipedia.org/wiki/Karelian_hot_pot) |
| WP7_EU_268 · Kalakukko | 11 | [Lead; Preparing; Fish, lines 144–157](https://en.wikipedia.org/wiki/Kalakukko) |
| WP7_EU_269 · Mustamakkara | 6 | [Lead, lines 125–130](https://en.wikipedia.org/wiki/Mustamakkara) |
| WP7_EU_273 · Zillertaler Krapfen | 10 | [Lead; Herstellung, lines 106,111–112](https://de.wikipedia.org/wiki/Zillertaler_Krapfen) |
| WP7_EU_274 · Spice bag | 8 | [Lead, lines 120–121](https://en.wikipedia.org/wiki/Spice_bag) |
| WP7_EU_283 · Suquet de peix | 6 | [Lead and infobox, lines 142–144](https://ca.wikipedia.org/wiki/Suquet_de_peix) |
| WP7_EU_285 · Carne ó caldeiro | 2 | [Typical dishes, line 131](https://en.wikipedia.org/wiki/Galician_cuisine) |
| WP7_EU_286 · Patsas | 10 | [Soups, line 351](https://en.wikipedia.org/wiki/Greek_cuisine) |
| WP7_EU_288 · Kontosouvli | 0 | [Meat dishes, lines 410–411](https://en.wikipedia.org/wiki/Greek_cuisine) |
| WP7_EU_293 · Poulet vallée d’Auge | 7 | [Lead; description, lines 115–120](https://fr.wikipedia.org/wiki/Poulet_vall%C3%A9e_d'Auge) |
| WP7_EU_294 · Tripes à la mode de Caen | 13 | [Lead; Ingrédients, lines 120,142](https://fr.wikipedia.org/wiki/Tripes_%C3%A0_la_mode_de_Caen) |
| WP7_EU_295 · Ttoro | 29 | [Lead; Composition, lines 133,144–145](https://fr.wikipedia.org/wiki/Ttoro) |
| WP7_EU_299 · Gallina en pepitoria | 4 | [Lead; caption, lines 101–103](https://es.wikipedia.org/wiki/Pepitoria) |
| WP7_EU_300 · Rabo de toro | 1 | [Lead, line 110](https://es.wikipedia.org/wiki/Rabo_de_toro) |
| WP7_EU_301 · Callos a la madrileña | 17 | [Lead; Características, lines 112–125](https://es.wikipedia.org/wiki/Callos_a_la_madrile%C3%B1a) |
| WP9_OT_008 · Costa Rican chop suey | 0 | [Cocina sinocostarricense, lines 904–907](https://es.wikipedia.org/wiki/Gastronom%C3%ADa_de_Costa_Rica) |
| WP9_OT_014 · Khanz u-bnin | 0 | [Snacks and fast food, line 258](https://en.wikipedia.org/wiki/Moroccan_cuisine) |
| WP9_OT_019 · Jamaican pepperpot soup | 33 | [Lead; Preparation, lines 118–120,192](https://en.wikipedia.org/wiki/Jamaican_pepperpot_soup) |
| WP_D004 · Samgye-tang | 2 | [Lead, lines 129–141](https://en.wikipedia.org/wiki/Samgye-tang) |

### Inferences
- 음식명과 문화권만으로 고기·가루·소스의 구체 원료를 채울 수 없다. 일반 음식군, 대표 조리형, 지역 변형을 구분해야 한다. 이는 이번 판독을 앱에 적용할 때의 해석 규칙이다.
- OR 16개 중 11개는 읽은 조리 범위에서 필요한 선택이다. 개별 OR 분기의 core 표시는 분기 안에서의 주요 구성이고 모든 분기가 동시에 필수라는 뜻이 아니다.

### Gaps
- 부분 성분 기록을 완전한 레시피, 미기재 재료 부재, 업소 적합성, 식이 안전성으로 해석할 수 없다. 새 레코드는 식이엔진 효과가 없다.

## 끝까지 확정하지 못한 음식은 무엇인가?

### Takeaway
5개는 원문이 재료를 설명하지 않거나 기존 감사가 지적한 대응 모호성이 남아 빈 배열을 유지한다. 수량을 채우기 위해 이웃 문장·비슷한 음식·검색 결과를 전용하지 않았다.

### Cited Findings
- **Maasa**: 마아사는 breakfast의 koose/akara or maasa 뒤 압축 괄호와 sweet-food 목록에 나타난다. 괄호의 콩·플랜틴·옥수수가 한 마아사 조합인지 대응이 불명확하다. 직접 읽어도 기존 감사에서 지적한 원료 대응 불명확성이 남음. 별도 Maasa 페이지를 열지 못했고 문헌 제목의 millet만으로 재료를 복구하지 않음. — [Wikipedia 해당 문단](https://en.wikipedia.org/wiki/Ghanaian_cuisine)
- **Iakhni**: 이아흐니는 코불레티 주변의 스튜이며 하르초와 비슷하다고만 설명된다. 하르초와 유사하다는 말로 소고기·호두를 전용할 수 없다. 조지아어 별도 문서는 열지 못함. — [Wikipedia 해당 문단](https://en.wikipedia.org/wiki/Georgian_cuisine)
- **Kontosouvli**: Kontosouvli 이름과 출처는 있지만 해당 줄은 구체 재료를 설명하지 않는다. 이웃 항목 Souvla의 고기를 자동 전용하지 않음. 별도 영어 Kontosouvli 페이지는 429로 읽지 못했고 우회하지 않음. — [Wikipedia 해당 문단](https://en.wikipedia.org/wiki/Greek_cuisine)
- **Costa Rican chop suey**: 코스타리카식 찹수이의 이용은 설명되지만 구체 재료는 제시하지 않는다. 이어지는 달걀·돼지·닭·햄·새우 배합은 arroz cantonés의 문장이다. 인접 볶음밥 배합이나 일반 Chop suey 문서를 현지형의 확정 재료로 전용하지 않음. — [Wikipedia 해당 문단](https://es.wikipedia.org/wiki/Gastronom%C3%ADa_de_Costa_Rica)
- **Khanz u-bnin**: 칸즈 우브닌은 흔한 저렴한 길거리 샌드위치라는 설명만 확인했다. 해당 이름의 빵·고기·달걀·소스 조합을 Wikipedia에서 직접 확인하지 못함. sandwich라는 분류에서 세부 재료를 추정하지 않음. — [Wikipedia 해당 문단](https://en.wikipedia.org/wiki/Moroccan_cuisine)

### Inferences
- Wikipedia만으로 이 5개의 재료를 확실히 분리했다고 말할 근거가 없다. 음식 정체성 확인과 재료 확인을 별도로 표시해야 한다.

### Gaps
- Kontosouvli 개별 페이지는 429 응답으로 중단했다. 이름이 실린 Greek cuisine 문단은 읽었지만 그 줄의 재료 설명은 없었다. 다른 접근경로로 차단을 우회하지 않았다.
- Maasa·Iakhni·Khanz u-bnin 및 Carne caldeiro 후보 별도 문서 일부는 cache miss였다. 실패 경로와 대체로 실제 읽은 문서를 출처 대장에 구분했다.

## 이전 감사·재료 분리 방식과 어떤 관계인가?

### Takeaway
과거 원본·보류를 수정하지 않는 새 표시/근거 층이다. 기존 감사의 핵심인 OR와 일반/변형 구분을 유지한다.

### Cited Findings
- 아히 데 가이나는 소프리토를 적양파·마늘·아히 아마리요로 직접 설명하므로 해당 음식의 소스 하위 성분으로 나눴다. 칠면조·참치 변형을 닭 조리형과 섞지 않았다. — [Ají de gallina](https://en.wikipedia.org/wiki/Aj%C3%AD_de_gallina)
- 자메이카 페퍼팟은 현행 Preparation 절이 고기 선택·뿌리채소·향신료·이탈 무육형을 직접 명시한다. 역사적 야생동물과 과거 특수 재료는 현대 기본 구성으로 넣지 않았다. — [Jamaican pepperpot soup](https://en.wikipedia.org/wiki/Jamaican_pepperpot_soup#Preparation)
- Cjarsons·Főzelék처럼 지방과 속이 다양할 때 전부 필수로 묶지 않는다. — [Cjarsons](https://en.wikipedia.org/wiki/Cjarsons#Description), [Főzelék](https://en.wikipedia.org/wiki/F%C5%91zel%C3%A9k#Preparation)

### Inferences
- 원문의 성분명 raw는 성분 단위로 분리한 원어 명칭이며 긴 문장 직접인용이 아니다. 문맥이 명시하는 종류·부위를 붙여 분리한 경우 이름을 풀어 썼다. 한국어명·근거 문장은 요약·번역이다.
- Sauce/stock/pastry/sausage 명칭만으로 달걀·우유·밀 등의 하위 성분을 추정하지 않는다. 음식 문단이 직접 연결한 하위 성분만 음식 재료로 기록하며, 재료 일반 정의는 별도 계층에 두어야 한다.
- 검증: 58개 할당 ID 완전 대응, 신규 assertion ID 중복 없음, 모든 신규 진술의 읽은 출처 연결, OR 구성원 참조 무결성, 원본·식이결정 변경 없음 확인.

### Gaps
- 모든 53개 보강 음식도 레시피 완전성은 not_established다. article에 추가 인용 필요/품질 배너가 있는 경우 food uncertainties에 남겼다.
- cannelloni의 본문 egg-based와 정보상자 가루/물만 표기한 차이, Patsas의 언어별 육종 범위, Zrazy의 classic rolled 범위는 여전히 해석 쟁점이다. 일반화하지 않고 부분/변형으로 표시한다.
