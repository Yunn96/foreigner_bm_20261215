# 83개국 한 끼 표본의 확보 수와 남은 공백

2026-11-03 · 이번 확장 전 → 최종 통합 적용. **83개국 각각 50개라는 목표는 미달**이다. 한 끼는 고유 음식 409→1,244개, 국가–음식 연결 441→1,308건이다. 목표를 충족한 국가는 2개국이며, 나라별 부족분의 합은 **2,842건**이다.

모든 수는 식이 조건을 적용하기 전이다. 한 음식이 여러 나라에서 확인되면 각 나라에 한 번씩 세며, 한 나라의 50개 초과분으로 다른 나라의 부족분을 상쇄하지 않는다. ‘계열’은 현재 기록된 가족 ID를 기준으로 같은 계열을 묶은 수다. 계열 수가 독립된 조리법의 완전한 분류를 뜻하지 않으며, 명명된 지역 변형은 식사 수에는 각각 남을 수 있다.

한 끼 미포함은 해당 음식의 비인기·희귀함 판정이 아니다. 점심·저녁 주요리와 다른 역할, 현지 이용 근거 미확보, 기존 정체성 감사 보류를 구별한다. 국가별 수량 차이는 실제 식문화의 크기보다 현재 조사 범위와 확보한 근거의 차이를 포함한다.

[종합 보고서](<../../reports/나라별 한끼 50개 확장.md>) · [음식별 이름·부분 재료·근거 목록](meal_catalog.md) · [앱 적용 데이터](../../mvp/food-roulette/public/data/meal-scope-country.json)

| 국가 | 전체 전→후 | 한 끼 전→후 | 현재 계열 | 50개까지 부족 | 확인 범위와 남은 공백 |
|---|---:|---:|---:|---:|---|
| [한국 (KR)](meal_catalog.md#kr) | 65→76 | 27→**49** | 48 | 1 | 한국어 개별 음식 문서와 영어 지역 요리·구이·탕·면 문서를 대조. 흔한 식당 메뉴와 지역 전문점 맥락을 사용. 돼지불고기/제육의 구성 범위 중복을 제외. Don-gaseu 영어 경로 미확보. 한국어 한국식 돈가스 본문으로 기존 음식 승격을 검증. [asia 판정](asia_review.json) |
| [일본 (JP)](meal_catalog.md#jp) | 47→78 | 13→**48** | 41 | 2 | 일본 지역 요리·나고야·오키나와·일본 요리 목록 및 개별 식사 문서를 확인. 지역 목록만 있던 하라코메시·지부니·도테나베는 보류. Jibuni, Harako_meshi, Dote_nabe 영어 개별 경로 cache miss. 다른 표기·일본어·관광청 추가 검증 미완료. [asia 판정](asia_review.json) |
| [중국 (CN)](meal_catalog.md#cn) | 49→66 | 10→**31** | 31 | 19 | 후난·광둥·위구르 음식과 명명된 국수·고기 개별 문서를 확인. 식당·노동자 끼니·지역 대중성에 한정. 사천 요리 경로 응답 지연, Guobaorou/Guoqiao Mixian 시도 경로 본문 미확보. 중국어 지역별 자료 전수 대조 미완료. [asia 판정](asia_review.json) |
| [대만 (TW)](meal_catalog.md#tw) | 49→55 | 7→**14** | 14 | 36 | 대만 요리와 Rechao 본문에서 직장인 저녁·밥 동반 인기 메뉴를 확인. 표의 영문·한자 불일치 음식은 보류. 중문 대만 요리 cache miss, 타이베이 관광 사이트 403, ginger duck/mutton hotpot 영어 시도 경로 404. 접근 실패는 음식 부재를 의미하지 않음. [asia 판정](asia_review.json) |
| [베트남 (VN)](meal_catalog.md#vn) | 41→48 | 13→**26** | 26 | 24 | 베트남 요리·개별 생선/국수 문서와 국가관광청의 식사 시각·지역 외식 안내를 대조. 관광청은 이용 근거에만 사용. 확인한 관광청 본문은 일부 도시·음식만 설명. 베트남어 지역별 전수 점검 미완료. [asia 판정](asia_review.json) |
| [태국 (TH)](meal_catalog.md#th) | 48→62 | 10→**33** | 33 | 17 | 태국 요리·음식 목록·거리 음식 및 명명된 북부/남부 커리·국수·전골을 확인. 아침·간식 단락과 점심·저녁을 구별. Hat Yai fried chicken의 시도 경로 본문 미확보. 태국어 지역 음식 전수 대조 미완료. [asia 판정](asia_review.json) |
| [인도네시아 (ID)](meal_catalog.md#id) | 57→89 | 12→**49** | 42 | 1 | 인도네시아 요리와 자바·수마트라·술라웨시·티모르·롬복 명명 식사의 개별 문서를 다수 확인. 소토 변형은 같은 계열로 묶음. Bebek goreng 영어 시도 경로 404, Mie titi cache miss. Mamak sup kambing의 국가 간 구성 동일성 미확정. [asia 판정](asia_review.json) |
| [말레이시아 (MY)](meal_catalog.md#my) | 51→61 | 8→**18** | 18 | 32 | 말레이시아 요리와 닭·소토 문서에서 호커·클랑밸리·페낭·조호르의 흔한 면·밥 식사를 확인. 말레이어·중국어 및 동말레이시아 개별 식사 자료 대조 미완료. 확인한 음식만 승격. [asia 판정](asia_review.json) |
| [인도 (IN)](meal_catalog.md#in) | 48→75 | 9→**49** | 49 | 1 | 지역 요리·펀자브·타밀·마하라슈트라와 개별 커리·곡물 식사를 확인. 고아 돼지고기 빈달루는 영국식과 구성 분리. 주별 현지어 전수 대조 미완료. Aloo gobi 근거의 Dhokla ID 오연결은 최종 제거. [asia 판정](asia_review.json) |
| [스리랑카 (LK)](meal_catalog.md#lk) | 41→41 | 4→**5** | 5 | 45 | 국가관광청 food 안내와 Puttu/Lamprais/Hot butter cuttlefish 개별 문서를 대조. 널리 먹는 HBC의 밥 동반 주메뉴 역할을 추가. Kool_(food) 시도 경로 cache miss. 싱할라·타밀어 이름/사용 전수 대조 미완료. [asia 판정](asia_review.json) |
| [이탈리아 (IT)](meal_catalog.md#it) | 42→76 | 8→**50** | 50 | 0 | 국가 문서의 지역별 음식·현재 상차림, 로마·나폴리·시칠리아 음식 본문, Canederli/Jota 명칭 관계를 대조했다. 단순 파스타 모양을 독립 식사로 늘리지 않았다. 지역 요리 전체나 실제 식당 메뉴를 전수 조사한 것은 아니다. 일부는 명시 popular 대신 현재 지역 요리·상차림 문맥에 근거한다. [europe 판정](europe_review.json) |
| [프랑스 (FR)](meal_catalog.md#fr) | 50→71 | 7→**40** | 40 | 10 | 프랑스어 국가 요리와 개별 요리, 알자스·리옹·코르시카·알프스·노르망디·브르타뉴·바스크를 조사하고 국가·지역 관광기관의 현재 식사 이용을 보강했다. 브르타뉴·북부·중서부와 가정식 후보가 남아 있으며 40개가 가능한 음식의 상한이 아니다. [europe 판정](europe_review.json) |
| [스페인 (ES)](meal_catalog.md#es) | 46→79 | 6→**41** | 41 | 9 | 국가 문서의 17개 자치지역 음식, Valencian cuisine, 스페인어 개별 요리, 국가·마드리드 관광기관의 식사 문맥을 조사했다. Fideuà·Marmitako·Lacón con grelos 등 기존 후보의 현지 식사 이용을 모두 보강하지 못했다. 41개는 조사 범위 내 승인 수다. [europe 판정](europe_review.json) |
| [포르투갈 (PT)](meal_catalog.md#pt) | 45→49 | 8→**13** | 13 | 37 | Portuguese cuisine의 고기·생선·지역별 조리와 식당 식사 문맥을 읽고 명시적 인기·일반적 식사만 채택했다. 개별 요리 및 포르투갈어 지역 자료 보강이 부족하다. 50개 가능 여부를 판정할 정도의 전수 검토는 하지 못했다. [europe 판정](europe_review.json) |
| [독일 (DE)](meal_catalog.md#de) | 47→74 | 7→**30** | 30 | 20 | 국가 요리·지역별 목록에서 출발한 뒤 Swabia·Hamburg·Lower Saxony·Palatinate·Bavaria·Saxony·Franconia 및 개별 음식 본문으로 재검토했다. 최초 51개 잠정 승인 중 목록·구성만으로 친숙성을 인정한 21개를 보류하여 30개. 보류 항목마다 현재 지역 식당·가정 이용 보강 여지가 있으며 음식 자체가 드물다고 결론내리지 않는다. [europe 판정](europe_review.json) |
| [그리스 (GR)](meal_catalog.md#gr) | 48→56 | 8→**20** | 20 | 30 | Greek cuisine와 국가 관광기관의 수프·콩·펠리온·메초보·트라키아·마케도니아·펠로폰네소스 식사 자료를 읽었다. 기존 수프 및 지역 콩·고기 요리의 주요리 제공 범위와 친숙성은 더 보강할 수 있다. [europe 판정](europe_review.json) |
| [폴란드 (PL)](meal_catalog.md#pl) | 42→51 | 11→**22** | 22 | 28 | Polish cuisine 본문의 지역 음식과 인기·식사 문맥을 조사했다. 폴란드어 개별 음식·지역 기관 이용 자료 보강이 충분하지 않으며 일상 수프의 독립 식사 역할도 남았다. [europe 판정](europe_review.json) |
| [우크라이나 (UA)](meal_catalog.md#ua) | 45→52 | 8→**17** | 17 | 33 | Ukrainian cuisine의 지역 요리와 크림타타르 주요리 문맥을 조사했다. 지역별 현재 가정·식당 이용을 별도 조사한 범위가 제한적이다. [europe 판정](europe_review.json) |
| [튀르키예 (TR)](meal_catalog.md#tr) | 46→58 | 11→**28** | 28 | 22 | Turkish cuisine의 지역·점심·여름 식사, 국가 관광기관의 지역 음식과 Piyaz 개별 문서를 조사했다. 터키어 지역 조리·현지 식당 근거가 남았다. 접근 실패 두 후보를 포함하지 않았으며 28개를 상한으로 보지 않는다. [europe 판정](europe_review.json) |
| [조지아 (GE)](meal_catalog.md#ge) | 46→47 | 16→**27** | 27 | 23 | Georgian cuisine의 Guria·Imereti·Kakheti·Adjara 등 지역 주요리와 잘 알려진 조리를 조사했다. 지역별 명명된 식사 문맥 수준이며 빈도 조사·현재 식당 분포를 확인하지 않았다. [europe 판정](europe_review.json) |
| [레바논 (LB)](meal_catalog.md#lb) | 43→44 | 7→**12** | 12 | 38 | 레바논 요리의 인기 스튜·지역 빵 음식과 일상 가정 이용을 확인. 아랍어 개별 메뉴의 지역 친숙성 대조 미완료. 여름 반찬을 한끼로 자동 승격하지 않음. [asia 판정](asia_review.json) |
| [이란 (IR)](meal_catalog.md#ir) | 47→50 | 5→**10** | 10 | 40 | 이란 요리와 Abgoosht·Baghali ghatogh·Kabab barg를 확인. 식당 주메뉴·북부 밥 동반 맥락에 한정. 페르시아어 지역 식사의 이용 맥락 대조 미완료. 이름만 나열된 경우 미승격. [asia 판정](asia_review.json) |
| [모로코 (MA)](meal_catalog.md#ma) | 38→39 | 2→**7** | 7 | 43 | 영어·프랑스어 국가요리, 마쿠다 샌드위치·탄지아 등 개별 설명, 국가 관광청 음식 안내 타진의 이름 있는 지역 조리형·가정식 점심을 추가 확인할 여지가 큼. 관광청 대표 목록만으로 빈도를 확정하지 않음. 50 미달은 이번 조사·검증 공백이며 해당 문화의 음식 종류 상한이 아니다. [other 판정](other_review.json) |
| [에티오피아 (ET)](meal_catalog.md#et) | 36→36 | 3→**5** | 5 | 45 | 국가요리와 Kitfo·Tihlo 개별 문서, 시다마·암하라 식사 맥락 단식·축일·아침 역할을 일반 점심저녁과 구분할 현지 자료가 부족. 단순 국가요리 문서 외 지역·가정 이용 조사가 남음. 50 미달은 이번 조사·검증 공백이며 해당 문화의 음식 종류 상한이 아니다. [other 판정](other_review.json) |
| [나이지리아 (NG)](meal_catalog.md#ng) | 45→53 | 7→**25** | 25 | 25 | 국가요리, 여러 이그보·요루바·하우사 수프 및 개별 식사 문서 지역 주식 수프는 보강했으나 접근 실패와 아침 중심 후보의 점심 역할 공백이 있음. 기존 보류 정체성은 복원하지 않음. 50 미달은 이번 조사·검증 공백이며 해당 문화의 음식 종류 상한이 아니다. [other 판정](other_review.json) |
| [가나 (GH)](meal_catalog.md#gh) | 35→41 | 10→**21** | 21 | 29 | 국가요리와 지역별 주식·수프 설명 수프+주식 상차림을 독립 음식과 곁들임으로 어떻게 구분할지 더 확인 필요. 문화기관 원문 추가 탐색 여지가 남음. 50 미달은 이번 조사·검증 공백이며 해당 문화의 음식 종류 상한이 아니다. [other 판정](other_review.json) |
| [이집트 (EG)](meal_catalog.md#eg) | 39→40 | 4→**6** | 6 | 44 | 국가요리 및 영어·아랍권 관련 음식 설명, RAWI 점심 식문화 기사 카밥할라 감사 보류 유지. 축일 음식과 보통 점심의 중첩을 현지 이용 근거로 더 확인해야 함. 50 미달은 이번 조사·검증 공백이며 해당 문화의 음식 종류 상한이 아니다. [other 판정](other_review.json) |
| [남아프리카공화국 (ZA)](meal_catalog.md#za) | 42→42 | 5→**13** | 13 | 37 | 국가요리와 Boerewors·Tomato bredie·Potjiekos 등 개별 문서 겨울 지역식·가정식과 사교 행사 조리를 구분할 추가 자료가 남음. 50 미달은 이번 조사·검증 공백이며 해당 문화의 음식 종류 상한이 아니다. [other 판정](other_review.json) |
| [멕시코 (MX)](meal_catalog.md#mx) | 42→57 | 7→**30** | 30 | 20 | 영어 국가요리, 유카탄·푸에블라·할리스코·누에보레온·멕시코시 요리, 개별 메뉴, 유카탄·멕시코시 관광청 일상적 길거리 음식이라는 친숙함과 점심·가벼운 저녁 역할을 따로 검증. 많은 지역 식당·가정 요리가 아직 미확인. 50 미달은 이번 조사·검증 공백이며 해당 문화의 음식 종류 상한이 아니다. [other 판정](other_review.json) |
| [브라질 (BR)](meal_catalog.md#br) | 49→59 | 11→**26** | 26 | 24 | 영어·포르투갈어 국가·지역요리와 Bife à parmegiana·Empadão goiano·Maria-isabel·Sarapatel, 고이아니아·파라나 관광청 지역 관광청은 이름과 이용 장소를 더 제공하지만 Wikipedia 구성·식사 친숙함 교차확인이 남음. 50 미달은 이번 조사·검증 공백이며 해당 문화의 음식 종류 상한이 아니다. [other 판정](other_review.json) |
| [페루 (PE)](meal_catalog.md#pe) | 49→69 | 9→**48** | 48 | 2 | 스페인어·영어 국가요리, 아레키파·아마존·이탈리아계·치파, 수십 개 개별 음식, PROMPERÚ와 현지 식문화 기사 48은 현재 통과한 국가 연결 수. 요일별 수프의 별명·구성 및 아침과 점심의 차이를 추가 확인해야 하며 남은 두 개를 임의로 채우지 않음. 50 미달은 이번 조사·검증 공백이며 해당 문화의 음식 종류 상한이 아니다. [other 판정](other_review.json) |
| [아르헨티나 (AR)](meal_catalog.md#ar) | 38→43 | 7→**23** | 22 | 27 | 스페인어 국가요리, 밀라네사·감자파이와 로티세리·일반식당 메뉴, 국가 관광청 지역별 주중·주말 식사 자료가 더 남음. 같은 밀라네사 토핑과 고기 부위를 새 음식으로 늘리지 않음. 50 미달은 이번 조사·검증 공백이며 해당 문화의 음식 종류 상한이 아니다. [other 판정](other_review.json) |
| [미국 (US)](meal_catalog.md#us) | 50→78 | 12→**50** | 50 | 0 | 미국의 북동부·중서부·남부·하와이·서부 지역 요리, 미국 중국계·이탈리아계 식사와 개별 샌드위치 문서를 조사했다. 50개는 국가 전수·모든 지역 대표성이나 전국 빈도 순위가 아니다. 지역·계절 음식 및 현지화된 이민 음식이 포함된다. [europe 판정](europe_review.json) |
| [호주 (AU)](meal_catalog.md#au) | 33→39 | 11→**17** | 17 | 33 | 국가요리와 호주·뉴질랜드 음식 목록, 호주 원주민·가정식, Tourism Australia 역사적 식민 요리와 현대 현지 식사 구분이 필요. 일반 수입 음식·토핑 변경을 호주 고유 음식으로 생성하지 않음. 50 미달은 이번 조사·검증 공백이며 해당 문화의 음식 종류 상한이 아니다. [other 판정](other_review.json) |
| [뉴질랜드 (NZ)](meal_catalog.md#nz) | 28→28 | 2→**3** | 3 | 47 | 국가요리 및 공공 Te Ara의 식사문화, Tourism New Zealand 계절식 백과와 관광 자료는 계절 간식·재료 중심. 실제 점심저녁과 현지 명명 메뉴 교차확인이 매우 부족; 음식이 없다는 뜻이 아님. 50 미달은 이번 조사·검증 공백이며 해당 문화의 음식 종류 상한이 아니다. [other 판정](other_review.json) |
| [싱가포르 (SG)](meal_catalog.md#sg) | 8→20 | 8→**20** | 20 | 30 | 싱가포르 요리의 common dishes와 소토 문서를 확인. 호커식 면·솥밥·죽 및 밥 동반 주메뉴를 구별. 호커 문화의 모든 메뉴를 조사한 것이 아님. 공식 자료로 추가 이용 범위 대조 미완료. [asia 판정](asia_review.json) |
| [필리핀 (PH)](meal_catalog.md#ph) | 5→21 | 4→**20** | 19 | 30 | 필리핀 요리와 개별 볶음·구이·스튜·국수 문서에서 carinderia·지역 식당·점심·일상식 표현을 확인. 본토·비사야 외 민다나오 개별 식문화 대조 미완료. 주메뉴 역할만으로 인기 판정하지 않음. [asia 판정](asia_review.json) |
| [캄보디아 (KH)](meal_catalog.md#kh) | 4→7 | 4→**7** | 7 | 43 | 캄보디아 요리와 Chha kroeung·Kampot crab·Samlar machu를 확인. 인기 쇠고기 커리의 정확한 범위만 승격. 크메르어 개별 식사 본문 교차 확인 미완료. 신맛 수프 전체로 인기 근거 전파하지 않음. [asia 판정](asia_review.json) |
| [라오스 (LA)](meal_catalog.md#la) | 5→14 | 3→**14** | 13 | 36 | 라오스 요리의 전형적 식사와 중북부 인기 면 요리 단락을 확인. Ping gai의 태국 연결은 Kai yang 본문으로 별도 대조. 라오어 개별 요리 전수 대조 미완료. 전채·간식·맥주 안주 음식은 별도 보류. [asia 판정](asia_review.json) |
| [미얀마 (MM)](meal_catalog.md#mm) | 7→10 | 4→**7** | 6 | 43 | 미얀마 요리의 밥·커리 식사와 지역 요리를 확인. 국가 문서가 면류를 간식으로 다루는 범위는 승격하지 않음. 미얀마어 개별 면 요리의 끼니 맥락 대조 미완료. 면요리가 비인기라는 의미 아님. [asia 판정](asia_review.json) |
| [네팔 (NP)](meal_catalog.md#np) | 6→7 | 5→**6** | 6 | 44 | 프랑스어 네팔 요리와 네팔 관광청의 치트완 식사 본문을 대조. Taas 정체성과 염소고기는 Wikipedia, 지역 이용은 관광청. Taas_(food) 영어 시도 경로 cache miss. 프랑스어 본문으로 대체 확인. 네팔어 개별 식사 범위 미완료. [asia 판정](asia_review.json) |
| [방글라데시 (BD)](meal_catalog.md#bd) | 5→5 | 3→**4** | 4 | 46 | Bengali cuisine과 Machher jhol의 벵골 가정식 범위를 확인. 방글라데시 모든 지역 식사를 검토하지 않았음. 벵골어 국가·지역별 개별 음식의 이용 맥락 확보가 크게 부족. 현지 친숙 음식 자체가 적다는 판단 아님. [asia 판정](asia_review.json) |
| [파키스탄 (PK)](meal_catalog.md#pk) | 8→14 | 8→**14** | 14 | 36 | 파키스탄 요리의 일상 가정식·펀자브 주메뉴·밥과 빵 동반을 확인. 우르두·지역어 개별 식사 문서와 공식 관광 근거 대조 미완료. 목록 수를 식사 수로 대체하지 않음. [asia 판정](asia_review.json) |
| [몽골 (MN)](meal_catalog.md#mn) | 4→7 | 4→**7** | 7 | 43 | 몽골 요리와 Bansh 문서를 확인. 일상 고기·국수/쌀 식사와 특별한 날의 가열법을 구별. 몽골어 개별 식사 자료의 교차 확인 미완료. Khorkhog/Boodog는 특별한 때 이용을 확인하여 보류. [asia 판정](asia_review.json) |
| [부탄 (BT)](meal_catalog.md#bt) | 6→8 | 2→**6** | 6 | 44 | 영어·종카어 부탄 요리와 관광청의 범탕 메밀 식사 본문을 확인. Puta는 범탕 이용에 한정. Puta_(food) 영어 시도 경로 cache miss. 부탄 요리 문서로 정체성을 확인. 종카어에는 세부 음식별 이용 근거 부족. [asia 판정](asia_review.json) |
| [영국 (GB)](meal_catalog.md#gb) | 4→22 | 3→**22** | 22 | 28 | British·English·Scottish 지역 요리, British curry와 개별 음식의 현재 식사 이용을 조사했다. 웨일스·북아일랜드·지역 가정식의 이용 자료가 덜 확인되었다. [europe 판정](europe_review.json) |
| [아일랜드 (IE)](meal_catalog.md#ie) | 5→7 | 4→**6** | 6 | 44 | Irish cuisine와 개별 현대 식사 문맥을 조사했다. 기존 후보의 현재 식사 이용을 거의 대부분 추가 확인하지 못한 큰 공백이 남았다. [europe 판정](europe_review.json) |
| [벨기에 (BE)](meal_catalog.md#be) | 4→7 | 4→**7** | 7 | 43 | Belgian cuisine와 Visit Flanders의 현재 지역 식사 자료를 조사했다. 왈롱·브뤼셀 및 개별 메뉴 근거가 부족하다. [europe 판정](europe_review.json) |
| [네덜란드 (NL)](meal_catalog.md#nl) | 3→8 | 3→**8** | 8 | 42 | Dutch cuisine의 현재 가정식·식당·지역 메뉴 문맥을 조사했다. 국가 문서 밖의 현지어 식사 근거와 기존 stamppot 계열 중복 대조가 남았다. [europe 판정](europe_review.json) |
| [스위스 (CH)](meal_catalog.md#ch) | 5→8 | 3→**6** | 6 | 44 | Swiss cuisine와 국가 관광기관의 지역 식사 이용 자료를 조사했다. 독일어·프랑스어·이탈리아어권 지역 가정식과 실제 주요리형을 더 확인해야 한다. [europe 판정](europe_review.json) |
| [오스트리아 (AT)](meal_catalog.md#at) | 3→14 | 2→**12** | 11 | 38 | Austrian cuisine, Käsespätzle 문서와 국가 관광기관의 현재 지역 메뉴를 조사했다. 접근 실패한 개별 음식과 오스트리아 각 주 가정식이 남았다. [europe 판정](europe_review.json) |
| [헝가리 (HU)](meal_catalog.md#hu) | 3→12 | 2→**11** | 11 | 39 | Hungarian cuisine의 인기·지역별 주요리 문맥을 조사했다. 헝가리어 개별 음식과 수프·파스타 가정식의 현재 이용 보강이 부족하다. [europe 판정](europe_review.json) |
| [체코 (CZ)](meal_catalog.md#cz) | 3→11 | 2→**6** | 6 | 44 | Czech cuisine의 수프·가정식과 체코어 개별 요리, 국가 관광기관의 주요리 메뉴를 조사했다. 국가 관광자료를 봤지만 기존 소스·고기·면 요리의 음식별 직접 대응은 덜 확인되었다. [europe 판정](europe_review.json) |
| [루마니아 (RO)](meal_catalog.md#ro) | 3→5 | 2→**4** | 4 | 46 | Romanian cuisine 및 개별 조리 문맥에서 Tochitură·Ostropel의 식사 이용을 조사했다. 28개 담당국 중 개별 후보 확인이 가장 적다. 기존 전체 음식의 현재 이용을 대부분 보강하지 못했다. [europe 판정](europe_review.json) |
| [스웨덴 (SE)](meal_catalog.md#se) | 3→20 | 3→**20** | 20 | 30 | Swedish cuisine의 husmanskost를 전형적 일상 음식으로 설명하는 문맥과 지역 식당 현대화·현재 제공을 조사했다. 지역별 현지어 개별 음식과 조리 변형을 전수 검토하지 않았다. [europe 판정](europe_review.json) |
| [노르웨이 (NO)](meal_catalog.md#no) | 3→8 | 3→**8** | 8 | 42 | Norwegian cuisine와 국가 관광기관의 지역 음식·상차림을 조사했다. 북부·서부 가정식, 생선 가공품의 주요리 접시 구성이 더 필요하다. [europe 판정](europe_review.json) |
| [덴마크 (DK)](meal_catalog.md#dk) | 3→7 | 3→**7** | 7 | 43 | Danish cuisine의 식사·지역 요리를 조사했다. 현지어 개별 문서 접근 공백과 현재 가정식의 직접 이용 근거가 남았다. [europe 판정](europe_review.json) |
| [핀란드 (FI)](meal_catalog.md#fi) | 3→12 | 3→**12** | 12 | 38 | Finnish cuisine와 Visit Finland의 전국·Savo·Tampere·호수 지역 식사 문맥을 조사했다. 현지어 개별 음식 및 계절·지역 범위를 더 세분할 수 있다. [europe 판정](europe_review.json) |
| [크로아티아 (HR)](meal_catalog.md#hr) | 3→7 | 3→**7** | 7 | 43 | Croatian cuisine·Jota 문서 및 편집 책임이 있는 크로아티아 여행 매체의 지역 식사 자료를 조사했다. 달마티아·슬라보니아·자그레브의 개별 현재 식사 근거가 부족하다. [europe 판정](europe_review.json) |
| [세르비아 (RS)](meal_catalog.md#rs) | 3→9 | 2→**8** | 8 | 42 | Serbian cuisine의 흔한 식당·그릴·가정식 문맥을 조사했다. 세르비아어 지역 문서와 기존 스튜·채소 식사 역할 보강이 남았다. [europe 판정](europe_review.json) |
| [보스니아 헤르체고비나 (BA)](meal_catalog.md#ba) | 4→5 | 4→**5** | 5 | 45 | Bosnian cuisine 및 Sarajevo 관광기관의 Sogan-dolma 현재 식사 문맥을 조사했다. 국가 전역·현지어 자료 및 기존 여러 주요리의 이용 증거를 아직 보강하지 못했다. [europe 판정](europe_review.json) |
| [캐나다 (CA)](meal_catalog.md#ca) | 2→13 | 2→**13** | 13 | 37 | Canadian cuisine·Québec cuisine 및 토론토·캘거리 등 지역 음식의 현재 식사 제공을 조사했다. Québec 비중이 높고 대서양·Acadian·Prairie·북부 Indigenous 지역 식사는 덜 확인되었다. [europe 판정](europe_review.json) |
| [콜롬비아 (CO)](meal_catalog.md#co) | 3→7 | 2→**7** | 7 | 43 | 국가요리 및 Lechona·Cazuela de mariscos·Arroz atollado·Arroz de lisa·Rondón 설명 특별행사 역할과 보통 지역 식사를 가르는 자료가 남음. 카리브 공통 음식의 나라별 구성도 별도 확인. 50 미달은 이번 조사·검증 공백이며 해당 문화의 음식 종류 상한이 아니다. [other 판정](other_review.json) |
| [칠레 (CL)](meal_catalog.md#cl) | 2→11 | 2→**11** | 11 | 39 | 국가요리, Cazuela·Curanto·Chorrillana·Porotos con riendas·Bistec a lo pobre·Churrasco marino 해안·농가 식사 문맥 일부를 보강했지만 전국 음식 전수검증은 아님. 전채·음료를 한 끼로 바꾸지 않음. 50 미달은 이번 조사·검증 공백이며 해당 문화의 음식 종류 상한이 아니다. [other 판정](other_review.json) |
| [에콰도르 (EC)](meal_catalog.md#ec) | 2→8 | 2→**8** | 8 | 42 | 국가요리, Encocado·Fritada·Guatita·Llapingacho·Seco 등 개별 지역 조리 밥·고기·채소 상차림의 실제 점심 이용을 더 확인할 수 있음. 행사 설명만 있는 후보는 보류. 50 미달은 이번 조사·검증 공백이며 해당 문화의 음식 종류 상한이 아니다. [other 판정](other_review.json) |
| [볼리비아 (BO)](meal_catalog.md#bo) | 2→7 | 2→**7** | 7 | 43 | 영어·스페인어 국가요리와 Saice·Majadito·Sullka·Sajta·Trancapecho·Plato paceño 고지대·저지대 지역 자료를 확인했으나 아침·축일 문맥과 겹침. 세부 지역의 일상 이용 조사가 남음. 50 미달은 이번 조사·검증 공백이며 해당 문화의 음식 종류 상한이 아니다. [other 판정](other_review.json) |
| [코스타리카 (CR)](meal_catalog.md#cr) | 2→10 | 2→**10** | 10 | 40 | 영어·스페인어 국가요리와 Olla de carne·Run down 관련 자료 특별모임·아침·간식만 명시된 자료로 한 끼 판정을 확장하지 않음. 일상 식사로 사용되는 별도 근거가 남음. 50 미달은 이번 조사·검증 공백이며 해당 문화의 음식 종류 상한이 아니다. [other 판정](other_review.json) |
| [쿠바 (CU)](meal_catalog.md#cu) | 2→3 | 1→**3** | 3 | 47 | 국가요리, Ropa vieja·Vaca frita·Picadillo a la habanera·Caldosa·Arroz a la chorrera, 공식 하바나 관광 식당 안내 현지인의 경제적 접근성 반증과 관광 식당 안내를 분리. 과거 빈곤기 보편성을 현재 전국 이용으로 해석하지 않음. 50 미달은 이번 조사·검증 공백이며 해당 문화의 음식 종류 상한이 아니다. [other 판정](other_review.json) |
| [도미니카공화국 (DO)](meal_catalog.md#do) | 2→6 | 2→**6** | 6 | 44 | 국가요리 및 망구·스파게티·고기 캐서롤 식사 시간 설명 점심저녁이 명시된 소수 음식은 채택했으나 지역별 가정·식당 일상 메뉴는 추가 탐색 필요. 50 미달은 이번 조사·검증 공백이며 해당 문화의 음식 종류 상한이 아니다. [other 판정](other_review.json) |
| [자메이카 (JM)](meal_catalog.md#jm) | 3→6 | 3→**6** | 6 | 44 | 국가요리, Stew peas·Run down·Brown stew chicken·Fish tea 등 개별 문서 아침·곁들임·가벼운 수프와 주요리의 경계가 미해결. 인기만으로 모든 끼니를 추정하지 않음. 50 미달은 이번 조사·검증 공백이며 해당 문화의 음식 종류 상한이 아니다. [other 판정](other_review.json) |
| [과테말라 (GT)](meal_catalog.md#gt) | 2→6 | 2→**6** | 6 | 44 | 영어·스페인어 국가요리 및 산후안 지역 수프·고추음식 문화유산·의례·부활절 맥락과 평상시 식사를 분리하는 자료가 더 필요. 50 미달은 이번 조사·검증 공백이며 해당 문화의 음식 종류 상한이 아니다. [other 판정](other_review.json) |
| [파나마 (PA)](meal_catalog.md#pa) | 2→3 | 1→**2** | 2 | 48 | 영어·스페인어 국가요리, Run down, Pesé 지방정부 문화 페이지 국가 목록과 지방정부 소개는 있으나 개별 음식의 익숙한 점심저녁 이용 근거가 매우 부족. 추가 자료 조사 여지가 큼. 50 미달은 이번 조사·검증 공백이며 해당 문화의 음식 종류 상한이 아니다. [other 판정](other_review.json) |
| [튀니지 (TN)](meal_catalog.md#tn) | 2→7 | 2→**7** | 7 | 43 | 영어·프랑스어 국가요리, 스팍스·수프·파스타 주요리 맥락 전채 수프·축일 음식과 일상 주요리 구분이 남음. 일반 쿠스쿠스 보류 정체성은 그대로 유지. 50 미달은 이번 조사·검증 공백이며 해당 문화의 음식 종류 상한이 아니다. [other 판정](other_review.json) |
| [알제리 (DZ)](meal_catalog.md#dz) | 2→12 | 2→**12** | 12 | 38 | 영어·프랑스어 국가요리와 지역 스튜·닭고기·납작빵 식사 전채 수프·빵 단독과 식사의 중심 요리를 구분. 지역별 반복 이용 자료는 더 확보 가능. 50 미달은 이번 조사·검증 공백이며 해당 문화의 음식 종류 상한이 아니다. [other 판정](other_review.json) |
| [케냐 (KE)](meal_catalog.md#ke) | 2→5 | 2→**5** | 5 | 45 | 문화·요리 문서, Githeri·Mukimo·Kuku paka, Kenya Tourism Board 몸바사 안내 우갈리와 함께 먹는 식사를 임의로 조합하지 않음. 지역별 음식명이 있는 주요리 자료가 남음. 50 미달은 이번 조사·검증 공백이며 해당 문화의 음식 종류 상한이 아니다. [other 판정](other_review.json) |
| [탄자니아 (TZ)](meal_catalog.md#tz) | 2→5 | 1→**5** | 5 | 45 | 문화 문서, 잔지바르 요리, Kuku paka·Mtori·Ndizi nyama 본토·해안 식사 범위는 일부 확보. 아침·간식·전분 단독을 제외하니 남은 지역 자료가 큼. 50 미달은 이번 조사·검증 공백이며 해당 문화의 음식 종류 상한이 아니다. [other 판정](other_review.json) |
| [세네갈 (SN)](meal_catalog.md#sn) | 3→10 | 3→**8** | 8 | 42 | 영어·프랑스어 국가요리와 점심저녁 절, 행사 음식 교차확인 큰 행사 중심인 두 신규 후보는 데이터에는 남기되 한 끼에서는 보류. 밥 이름의 사소한 고기 변경으로 증량하지 않음. 50 미달은 이번 조사·검증 공백이며 해당 문화의 음식 종류 상한이 아니다. [other 판정](other_review.json) |
| [요르단 (JO)](meal_catalog.md#jo) | 3→12 | 3→**8** | 8 | 42 | 요르단 요리의 흔한 속 채운 채소와 개별 Galayet/Mansaf/Mujaddara/Makmoura를 재대조. 주메뉴 목록만 있던 4행 보류. 아랍어 개별 음식과 북부 지역 외식 추가 자료 미확보. 전통·국가대표만으로 인기 확정하지 않음. [asia 판정](asia_review.json) |
| [이스라엘 (IL)](meal_catalog.md#il) | 3→9 | 3→**9** | 9 | 41 | 이스라엘 요리의 평일 가정·시장 식당·일상 샌드위치 맥락을 확인. 칠면조 지역 구성과 원형을 구별. 히브리어·아랍어 개별 식사 대조 미완료. 기존 Couscous 보류 정체성을 재등록하지 않음. [asia 판정](asia_review.json) |
| [아랍에미리트 (AE)](meal_catalog.md#ae) | 3→3 | 3→**3** | 3 | 47 | 에미리트 요리 문서의 흔히 먹는 메뉴 단락을 확인했으나 일부 현지 철자와 기존 음식 정체성 대조 미완료. 아랍어 이름/영문 철자/조리 범위 대조가 부족. 일반 걸프 음식을 UAE에 자동 귀속하지 않음. [asia 판정](asia_review.json) |
| [사우디아라비아 (SA)](meal_catalog.md#sa) | 4→6 | 3→**5** | 5 | 45 | 사우디 요리에서 나지드의 명명된 식사와 밥·밀·고기 구성을 확인. 축하연 중심 Mufattah 보류. 아랍어 개별 요리와 지역별 이용 자료 대조 미완료. 행사 대표음식을 상시 메뉴로 자동 포함하지 않음. [asia 판정](asia_review.json) |
| [오만 (OM)](meal_catalog.md#om) | 4→4 | 2→**4** | 4 | 46 | 오만 요리의 정오 주식·생선구이·쌀/고기 식사를 확인. Shuwa와 라마단 음식은 일상 이용 미확인으로 보류. 아랍어 개별 식사와 현대 상시 외식 근거 미확보. 특별식 여부와 비인기를 동일시하지 않음. [asia 판정](asia_review.json) |
| [피지 (FJ)](meal_catalog.md#fj) | 2→4 | 0→**3** | 3 | 47 | 영어·프랑스어 국가요리, Lūʻau와 피지 루루 스튜, 저녁 식사 맥락 공식 관광 식당 페이지 접근 실패. 일반 커리·밥·달만으로 임의 조합을 만들지 않았으며 실제 현지 식사 종류 추가 조사가 남음. 50 미달은 이번 조사·검증 공백이며 해당 문화의 음식 종류 상한이 아니다. [other 판정](other_review.json) |

합계는 전체 국가–음식 연결 1,734→2,414건, 한 끼 국가–음식 연결 1,308건이다. 고유 전체 음식은 1,541→2,192개다. 동일 음식의 여러 국가 연결 때문에 합계와 고유 음식 수가 다르다.

대장에 적힌 다음 확인 후보는 승인된 한 끼가 아니다. 본문 접근 실패·현지어 교차 확인 미완료·전채와 주요리의 경계·현대 반복 이용 부족은 각 지역 판정 파일의 countryAudit에 보존했다. 외부 관광·식문화 자료는 현지 이용에만 쓰며 음식 이름·국가 연결·재료는 Wikipedia 근거와 분리했다. 지역·계절 근거를 전국·연중 섭취 빈도로 확대하지 않는다.
