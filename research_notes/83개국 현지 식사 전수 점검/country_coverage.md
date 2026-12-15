# 83개국 전후 수량과 같은 다섯 축의 확인 범위

2026-11-03. 대상은 [manifest](country_manifest.json)의 현재 앱 83개국이다. **83/83개국·415/415축을 기록된 원문 범위에서 검토**했다. 국가별 최소 2개 서로 다른 URL을 직접 읽었다. 국가 대상 절차 완료와 모든 음식·모든 지역·현재 전국 소비 빈도 완전 조사는 다르다. 각 국가 행의 확인 범위·공백과 아래 다섯 축 판단을 함께 읽는다.

전후 수량은 [실행 전 앱](runtime_before.json)과 [최종 통합 검증](integration_validation.json) 기준이다. 전체는 문화 국가 및 식사 목적지로 연결된 음식 기록, 한끼는 기본 식사 후보, 가족은 추첨에서 함께 묶이는 음식 계열 수다. 가족 관계는 부분적으로 확인됐으며 재료·식이 결과를 상속하지 않는다. `+새연결`은 **이번 회차만** 세며 이전 확장분은 포함하지 않는다. 목표 부족은 `max(0, 50−현재 한끼)`다. 50은 하한이고 상한이 아니다.

**전체 2,197→2,244개, 한끼 고유 1,249→1,315개, 국가–한끼 1,376→1,529건. 목표 도달 7개국·미달 76개국, 부족분 합 2,639건.** 전체와 한끼의 차이는 비인기·희귀의 의미가 아니라 역할·구성·현지 이용 근거 등 적용 범위의 차이다.

## 나라별 수량·범위

| 국가 | 전체 전→후 | 한끼 전→후 | 현재 가족 | 새연결 | 50까지 부족 | 축·직접읽음 | 후보 판단 | 읽은 범위 | 남은 공백 | 출처 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [한국 (KR)](#country-KR) | 79→80 | 52→53 | 52 | +1 | 0 | 5/5 · 4URL | 28건 | 국가 요리 문서의 식사·지역·외래 영향 절과 개별 음식/현지 이용 원문을 직접 읽고 동일 다섯 축으로 비교. 검색어는 실제 실행한 탐색이며 각 축의 본문/절 확인에는 같은 검색의 결과를 재사용했다. 기존 모든 재료를 전수 재감사했다는 뜻은 아니다. | 기존 한끼 52개에 새 연결 1개로 이 지역 작업 기준 53개. 50개 하한 목표 충족. 이번 후보 감사 밖의 모든 음식이 검토·비인기 판정되었다는 뜻이 아니다. 개별 지역·시기의 실제 이용과 완결된 음식 정체성/식사 역할을 더 확인해야 하는 보류 후보는 별도 보존했다. | [CENS_AS_S001](<https://en.wikipedia.org/wiki/Korean_cuisine>) · [CENS_AS_S028](<https://en.wikipedia.org/wiki/Malatang>) · [CENS_AS_S029](<https://www.koreajoongangdaily.com/bilingual-news/from-hot-pot-to-malatang-kor/12751425>) · [CENS_AS_S039](<https://en.wikipedia.org/wiki/List_of_Korean_dishes>) |
| [일본 (JP)](#country-JP) | 80→81 | 50→51 | 43 | +1 | 0 | 5/5 · 4URL | 25건 | 국가 요리 문서의 식사·지역·외래 영향 절과 개별 음식/현지 이용 원문을 직접 읽고 동일 다섯 축으로 비교. 검색어는 실제 실행한 탐색이며 각 축의 본문/절 확인에는 같은 검색의 결과를 재사용했다. 기존 모든 재료를 전수 재감사했다는 뜻은 아니다. | 기존 한끼 50개에 새 연결 1개로 이 지역 작업 기준 51개. 50개 하한 목표 충족. 이번 후보 감사 밖의 모든 음식이 검토·비인기 판정되었다는 뜻이 아니다. 개별 지역·시기의 실제 이용과 완결된 음식 정체성/식사 역할을 더 확인해야 하는 보류 후보는 별도 보존했다. | [CENS_AS_S002](<https://en.wikipedia.org/wiki/Japanese_cuisine>) · [CENS_AS_S040](<https://en.wikipedia.org/wiki/List_of_Japanese_dishes>) · [CENS_AS_S043](<https://en.wikipedia.org/wiki/Udon>) · [CENS_AS_S044](<https://en.wikipedia.org/wiki/Tsukemen>) |
| [중국 (CN)](#country-CN) | 68→70 | 33→35 | 35 | +2 | 15 | 5/5 · 4URL | 20건 | 국가 요리 문서의 식사·지역·외래 영향 절과 개별 음식/현지 이용 원문을 직접 읽고 동일 다섯 축으로 비교. 검색어는 실제 실행한 탐색이며 각 축의 본문/절 확인에는 같은 검색의 결과를 재사용했다. 기존 모든 재료를 전수 재감사했다는 뜻은 아니다. | 기존 한끼 33개에 새 연결 2개로 이 지역 작업 기준 35개. 50개 목표까지 15개 미달. 이번 후보 감사 밖의 모든 음식이 검토·비인기 판정되었다는 뜻이 아니다. 개별 지역·시기의 실제 이용과 완결된 음식 정체성/식사 역할을 더 확인해야 하는 보류 후보는 별도 보존했다. | [CENS_AS_S003](<https://en.wikipedia.org/wiki/Chinese_cuisine>) · [CENS_AS_S028](<https://en.wikipedia.org/wiki/Malatang>) · [CENS_AS_S030](<https://apnews.com/article/china-japan-culture-nationalism-consumers-f99fb3ae76f40173e1defc1581e34301>) · [CENS_AS_S045](<https://en.wikipedia.org/wiki/Xiaolongbao>) |
| [대만 (TW)](#country-TW) | 57→58 | 16→17 | 17 | +1 | 33 | 5/5 · 2URL | 20건 | 국가 요리 문서의 식사·지역·외래 영향 절과 개별 음식/현지 이용 원문을 직접 읽고 동일 다섯 축으로 비교. 검색어는 실제 실행한 탐색이며 각 축의 본문/절 확인에는 같은 검색의 결과를 재사용했다. 기존 모든 재료를 전수 재감사했다는 뜻은 아니다. | 기존 한끼 16개에 새 연결 1개로 이 지역 작업 기준 17개. 50개 목표까지 33개 미달. 이번 후보 감사 밖의 모든 음식이 검토·비인기 판정되었다는 뜻이 아니다. 개별 지역·시기의 실제 이용과 완결된 음식 정체성/식사 역할을 더 확인해야 하는 보류 후보는 별도 보존했다. | [CENS_AS_S004](<https://en.wikipedia.org/wiki/Taiwanese_cuisine>) · [CENS_AS_S045](<https://en.wikipedia.org/wiki/Xiaolongbao>) |
| [베트남 (VN)](#country-VN) | 48→49 | 26→27 | 27 | +1 | 23 | 5/5 · 3URL | 26건 | 국가 요리 문서의 식사·지역·외래 영향 절과 개별 음식/현지 이용 원문을 직접 읽고 동일 다섯 축으로 비교. 검색어는 실제 실행한 탐색이며 각 축의 본문/절 확인에는 같은 검색의 결과를 재사용했다. 기존 모든 재료를 전수 재감사했다는 뜻은 아니다. | 기존 한끼 26개에 새 연결 1개로 이 지역 작업 기준 27개. 50개 목표까지 23개 미달. 이번 후보 감사 밖의 모든 음식이 검토·비인기 판정되었다는 뜻이 아니다. 개별 지역·시기의 실제 이용과 완결된 음식 정체성/식사 역할을 더 확인해야 하는 보류 후보는 별도 보존했다. | [CENS_AS_S005](<https://en.wikipedia.org/wiki/Vietnamese_cuisine>) · [CENS_AS_S031](<https://news.tuoitre.vn/when-cheese-meets-fish-sauce-on-top-of-a-pizza-in-saigon-10352745.htm>) · [CENS_AS_S050](<https://en.wikipedia.org/wiki/Banh_xeo>) |
| [태국 (TH)](#country-TH) | 64→65 | 35→35 | 35 | +0 | 15 | 5/5 · 4URL | 30건 | 국가 요리 문서의 식사·지역·외래 영향 절과 개별 음식/현지 이용 원문을 직접 읽고 동일 다섯 축으로 비교. 검색어는 실제 실행한 탐색이며 각 축의 본문/절 확인에는 같은 검색의 결과를 재사용했다. 기존 모든 재료를 전수 재감사했다는 뜻은 아니다. | 기존 한끼 35개에 새 연결 0개로 이 지역 작업 기준 35개. 50개 목표까지 15개 미달. 이번 후보 감사 밖의 모든 음식이 검토·비인기 판정되었다는 뜻이 아니다. 개별 지역·시기의 실제 이용과 완결된 음식 정체성/식사 역할을 더 확인해야 하는 보류 후보는 별도 보존했다. | [CENS_AS_S002](<https://en.wikipedia.org/wiki/Japanese_cuisine>) · [CENS_AS_S006](<https://en.wikipedia.org/wiki/Thai_cuisine>) · [CENS_AS_S046](<https://en.wikipedia.org/wiki/Massaman_curry>) · [CENS_AS_S078](<https://en.wikipedia.org/wiki/Keng_no_mai>) |
| [인도네시아 (ID)](#country-ID) | 89→91 | 49→52 | 45 | +3 | 0 | 5/5 · 5URL | 29건 | 국가 요리 문서의 식사·지역·외래 영향 절과 개별 음식/현지 이용 원문을 직접 읽고 동일 다섯 축으로 비교. 검색어는 실제 실행한 탐색이며 각 축의 본문/절 확인에는 같은 검색의 결과를 재사용했다. 기존 모든 재료를 전수 재감사했다는 뜻은 아니다. | 기존 한끼 49개에 새 연결 3개로 이 지역 작업 기준 52개. 50개 하한 목표 충족. 이번 후보 감사 밖의 모든 음식이 검토·비인기 판정되었다는 뜻이 아니다. 개별 지역·시기의 실제 이용과 완결된 음식 정체성/식사 역할을 더 확인해야 하는 보류 후보는 별도 보존했다. | [CENS_AS_S002](<https://en.wikipedia.org/wiki/Japanese_cuisine>) · [CENS_AS_S007](<https://en.wikipedia.org/wiki/Indonesian_cuisine>) · [CENS_AS_S048](<https://en.wikipedia.org/wiki/Mee_rebus>) · [CENS_AS_S057](<https://en.wikipedia.org/wiki/Murtabak>) · [CENS_AS_S072](<https://en.wikipedia.org/wiki/Mie_goreng>) |
| [말레이시아 (MY)](#country-MY) | 62→63 | 19→22 | 22 | +3 | 28 | 5/5 · 5URL | 27건 | 국가 요리 문서의 식사·지역·외래 영향 절과 개별 음식/현지 이용 원문을 직접 읽고 동일 다섯 축으로 비교. 검색어는 실제 실행한 탐색이며 각 축의 본문/절 확인에는 같은 검색의 결과를 재사용했다. 기존 모든 재료를 전수 재감사했다는 뜻은 아니다. | 기존 한끼 19개에 새 연결 3개로 이 지역 작업 기준 22개. 50개 목표까지 28개 미달. 이번 후보 감사 밖의 모든 음식이 검토·비인기 판정되었다는 뜻이 아니다. 개별 지역·시기의 실제 이용과 완결된 음식 정체성/식사 역할을 더 확인해야 하는 보류 후보는 별도 보존했다. | [CENS_AS_S008](<https://en.wikipedia.org/wiki/Malaysian_cuisine>) · [CENS_AS_S047](<https://en.wikipedia.org/wiki/Roti_canai>) · [CENS_AS_S048](<https://en.wikipedia.org/wiki/Mee_rebus>) · [CENS_AS_S057](<https://en.wikipedia.org/wiki/Murtabak>) · [CENS_AS_S059](<https://en.wikipedia.org/wiki/Chicken_chop>) |
| [인도 (IN)](#country-IN) | 76→80 | 50→54 | 52 | +4 | 0 | 5/5 · 6URL | 31건 | 국가 요리 문서의 식사·지역·외래 영향 절과 개별 음식/현지 이용 원문을 직접 읽고 동일 다섯 축으로 비교. 검색어는 실제 실행한 탐색이며 각 축의 본문/절 확인에는 같은 검색의 결과를 재사용했다. 기존 모든 재료를 전수 재감사했다는 뜻은 아니다. | 기존 한끼 50개에 새 연결 4개로 이 지역 작업 기준 54개. 50개 하한 목표 충족. 이번 후보 감사 밖의 모든 음식이 검토·비인기 판정되었다는 뜻이 아니다. 개별 지역·시기의 실제 이용과 완결된 음식 정체성/식사 역할을 더 확인해야 하는 보류 후보는 별도 보존했다. | [CENS_AS_S009](<https://en.wikipedia.org/wiki/Indian_cuisine>) · [CENS_AS_S032](<https://en.wikipedia.org/wiki/Indian_Chinese_cuisine>) · [CENS_AS_S056](<https://en.wikipedia.org/wiki/Biryani>) · [CENS_AS_S058](<https://en.wikipedia.org/wiki/Manchurian_(dish)>) · [CENS_AS_S073](<https://en.wikipedia.org/wiki/Chilli_chicken>) · [CENS_AS_S074](<https://en.wikipedia.org/wiki/Hyderabadi_biryani>) |
| [스리랑카 (LK)](#country-LK) | 41→41 | 6→8 | 8 | +2 | 42 | 5/5 · 3URL | 17건 | 국가 요리 문서의 식사·지역·외래 영향 절과 개별 음식/현지 이용 원문을 직접 읽고 동일 다섯 축으로 비교. 검색어는 실제 실행한 탐색이며 각 축의 본문/절 확인에는 같은 검색의 결과를 재사용했다. 기존 모든 재료를 전수 재감사했다는 뜻은 아니다. | 기존 한끼 6개에 새 연결 2개로 이 지역 작업 기준 8개. 50개 목표까지 42개 미달. 이번 후보 감사 밖의 모든 음식이 검토·비인기 판정되었다는 뜻이 아니다. 개별 지역·시기의 실제 이용과 완결된 음식 정체성/식사 역할을 더 확인해야 하는 보류 후보는 별도 보존했다. | [CENS_AS_S010](<https://en.wikipedia.org/wiki/Sri_Lankan_cuisine>) · [CENS_AS_S067](<https://en.wikipedia.org/wiki/Satay>) · [CENS_AS_S072](<https://en.wikipedia.org/wiki/Mie_goreng>) |
| [이탈리아 (IT)](#country-IT) | 77→80 | 51→53 | 52 | +2 | 0 | 5/5 · 3URL | 23건 | 개요·가정식 및 Emilia-Romagna 지역 파스타 명명 부분. 전체 지역 목록의 모든 항목을 읽었다고 주장하지 않음. 이번에 읽은 명시 범위의 이름별 처분과 추가 초점 출처를 대조했다. 이 국가의 모든 음식·지역·식당을 전수 수집했다는 뜻이 아니다. | Minestrone의 primo와 Liguria 변형을 추가 읽었으나 단독 친숙한 한끼 역할을 새로 확정하지 못함. 50개는 하한 목표이며 미달을 임의 추가로 채우지 않는다. | [CENS_EU_S001](<https://en.wikipedia.org/wiki/Italian_cuisine>) · [CENS_EU_S029](<https://www.foodaffairs.it/2024/06/13/dopo-pizza-e-hamburger-il-sushi-e-il-cibo-preferito-dagli-italiani-da-ordinare-ecco-identikit-preferenze-e-curiosita-dei-consumatori/>) · [CENS_EU_S057](<https://en.wikipedia.org/wiki/Minestrone>) |
| [프랑스 (FR)](#country-FR) | 73→75 | 42→44 | 44 | +2 | 6 | 5/5 · 3URL | 15건 | 식사 코스와 Alsace·Lorraine·Brittany 및 Bourgogne 지역 요리 부분. 이번에 읽은 명시 범위의 이름별 처분과 추가 초점 출처를 대조했다. 이 국가의 모든 음식·지역·식당을 전수 수집했다는 뜻이 아니다. | Couscous 일반형의 과거 정체성 보류를 유지하며 이탈리아 fish couscous로 잘못 대응하지 않음. 50개는 하한 목표이며 미달을 임의 추가로 채우지 않는다. | [CENS_EU_S002](<https://en.wikipedia.org/wiki/French_cuisine>) · [CENS_EU_S063](<https://en.wikipedia.org/wiki/Moules-frites>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) |
| [스페인 (ES)](#country-ES) | 79→84 | 41→46 | 46 | +5 | 4 | 5/5 · 2URL | 29건 | Meal routines와 전국 메뉴 예시. 아침·타파스와 점심/저녁의 차이. 이번에 읽은 명시 범위의 이름별 처분과 추가 초점 출처를 대조했다. 이 국가의 모든 음식·지역·식당을 전수 수집했다는 뜻이 아니다. | Lentils·macaroni·chicken breast 등 조사 범주를 정확한 Wiki 레시피에 맞추는 공백이 남음. 50개는 하한 목표이며 미달을 임의 추가로 채우지 않는다. | [CENS_EU_S003](<https://en.wikipedia.org/wiki/Spanish_cuisine>) · [CENS_EU_S030](<https://cadenaser.com/nacional/2025/01/30/estos-son-los-15-platos-mas-consumidos-en-los-hogares-espanoles-y-hay-pelea-por-el-cuarto-puesto-cadena-ser/>) |
| [포르투갈 (PT)](#country-PT) | 49→51 | 13→15 | 15 | +2 | 35 | 5/5 · 2URL | 14건 | 점심·저녁, 생선·고기 대표 메뉴 및 지역 예시. 이번에 읽은 명시 범위의 이름별 처분과 추가 초점 출처를 대조했다. 이 국가의 모든 음식·지역·식당을 전수 수집했다는 뜻이 아니다. | 2020 봉쇄기 배달 표본의 시기 제한이 남고 일반 bacalhau 범주의 세부 조리형 검증이 더 필요. 50개는 하한 목표이며 미달을 임의 추가로 채우지 않는다. | [CENS_EU_S004](<https://en.wikipedia.org/wiki/Portuguese_cuisine>) · [CENS_EU_S031](<https://www.nit.pt/comida/restaurantes/testes-de-gravidez-hamburgueres-e-pizzas-top-pedidos-a-glovo>) |
| [독일 (DE)](#country-DE) | 75→78 | 31→34 | 34 | +3 | 16 | 5/5 · 2URL | 13건 | 외래 요리 도입 절 505–517과 지역적 East Germany Soljanka 맥락. 이번에 읽은 명시 범위의 이름별 처분과 추가 초점 출처를 대조했다. 이 국가의 모든 음식·지역·식당을 전수 수집했다는 뜻이 아니다. | Spaghetti는 소스가 정해지지 않은 형태 이름이므로 식사를 발명하지 않음. 식문화 범주 전체 복사도 배제. 50개는 하한 목표이며 미달을 임의 추가로 채우지 않는다. | [CENS_EU_S005](<https://en.wikipedia.org/wiki/German_cuisine>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) |
| [그리스 (GR)](#country-GR) | 56→57 | 20→21 | 21 | +1 | 29 | 5/5 · 2URL | 13건 | Overview 179–200 및 지역 파이·빠른 식사와 아침 식사 부분. 이번에 읽은 명시 범위의 이름별 처분과 추가 초점 출처를 대조했다. 이 국가의 모든 음식·지역·식당을 전수 수집했다는 뜻이 아니다. | Spanakopita 문서의 Bosnia/Turkey 변형과 기존 Greek 범위를 분리 유지. tiropita·bougatsa의 한끼 공백 유지. 50개는 하한 목표이며 미달을 임의 추가로 채우지 않는다. | [CENS_EU_S006](<https://en.wikipedia.org/wiki/Greek_cuisine>) · [CENS_EU_S056](<https://en.wikipedia.org/wiki/Spanakopita>) |
| [폴란드 (PL)](#country-PL) | 52→55 | 23→26 | 26 | +3 | 24 | 5/5 · 3URL | 24건 | 현대 식사 233–250 및 지역 요리 예시; 명절 코스와 구분. 이번에 읽은 명시 범위의 이름별 처분과 추가 초점 출처를 대조했다. 이 국가의 모든 음식·지역·식당을 전수 수집했다는 뜻이 아니다. | Czernina·forszmak·botwinka 등 기존 비한끼 수프의 역할 공백은 유지. 빵이나 반찬으로 50개를 채우지 않음. 50개는 하한 목표이며 미달을 임의 추가로 채우지 않는다. | [CENS_EU_S007](<https://en.wikipedia.org/wiki/Polish_cuisine>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) · [CENS_EU_S061](<https://en.wikipedia.org/wiki/Fishcake>) |
| [우크라이나 (UA)](#country-UA) | 52→55 | 17→21 | 21 | +4 | 29 | 5/5 · 2URL | 21건 | Soups의 borsch·지역 변형 및 주식·고기/만두 명명 부분. 이번에 읽은 명시 범위의 이름별 처분과 추가 초점 출처를 대조했다. 이 국가의 모든 음식·지역·식당을 전수 수집했다는 뜻이 아니다. | 지역 수프의 정확한 구성 ID·한끼 역할 검증과 전시 전국 대표성의 공백을 남김. 50개는 하한 목표이며 미달을 임의 추가로 채우지 않는다. | [CENS_EU_S008](<https://en.wikipedia.org/wiki/Ukrainian_cuisine>) · [CENS_EU_S032](<https://english.nv.ua/business/delivery-app-glovo-reveals-most-popular-categories-and-dishes-for-2023-50378902.html>) |
| [튀르키예 (TR)](#country-TR) | 58→60 | 28→30 | 30 | +2 | 20 | 5/5 · 3URL | 19건 | 가정식·외식·esnaf lokantası, 지역 빠른 식사 및 생선빵 예시. 이번에 읽은 명시 범위의 이름별 처분과 추가 초점 출처를 대조했다. 이 국가의 모든 음식·지역·식당을 전수 수집했다는 뜻이 아니다. | kumpir·börek·gözleme 등 명명 음식은 기존 식사 여부를 대조하고 부족한 한끼 근거는 보류 유지. 50개는 하한 목표이며 미달을 임의 추가로 채우지 않는다. | [CENS_EU_S009](<https://en.wikipedia.org/wiki/Turkish_cuisine>) · [CENS_EU_S044](<https://kurumsal.yemeksepeti.com/en/newsroom/turkeys-most-popular-online-food-ordering-brand-yemeksepeti-mapped-the-flavor-of-2024/>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) |
| [조지아 (GE)](#country-GE) | 47→47 | 27→28 | 28 | +1 | 22 | 5/5 · 2URL | 22건 | 지역 요리 Abkhazia·Adjara·Guria·Imereti의 명명 음식과 인기 표현. 이번에 읽은 명시 범위의 이름별 처분과 추가 초점 출처를 대조했다. 이 국가의 모든 음식·지역·식당을 전수 수집했다는 뜻이 아니다. | Khavitsi·지역 빵/채소요리 및 Christmas Guruli gvezeli의 점심·저녁 역할 공백 유지. 50개는 하한 목표이며 미달을 임의 추가로 채우지 않는다. | [CENS_EU_S010](<https://en.wikipedia.org/wiki/Georgian_cuisine>) · [CENS_EU_S045](<https://georgia.travel/adjarian-foods-borano>) |
| [레바논 (LB)](#country-LB) | 44→45 | 12→13 | 13 | +1 | 37 | 5/5 · 3URL | 25건 | 국가 요리 문서의 식사·지역·외래 영향 절과 개별 음식/현지 이용 원문을 직접 읽고 동일 다섯 축으로 비교. 검색어는 실제 실행한 탐색이며 각 축의 본문/절 확인에는 같은 검색의 결과를 재사용했다. 기존 모든 재료를 전수 재감사했다는 뜻은 아니다. | 기존 한끼 12개에 새 연결 1개로 이 지역 작업 기준 13개. 50개 목표까지 37개 미달. 이번 후보 감사 밖의 모든 음식이 검토·비인기 판정되었다는 뜻이 아니다. 개별 지역·시기의 실제 이용과 완결된 음식 정체성/식사 역할을 더 확인해야 하는 보류 후보는 별도 보존했다. | [CENS_AS_S021](<https://en.wikipedia.org/wiki/Lebanese_cuisine>) · [CENS_AS_S064](<https://en.wikipedia.org/wiki/Shish_taouk>) · [CENS_AS_S069](<https://www.executive-magazine.com/hospitality-tourism/sushi-nation>) |
| [이란 (IR)](#country-IR) | 50→51 | 10→11 | 11 | +1 | 39 | 5/5 · 4URL | 23건 | 국가 요리 문서의 식사·지역·외래 영향 절과 개별 음식/현지 이용 원문을 직접 읽고 동일 다섯 축으로 비교. 검색어는 실제 실행한 탐색이며 각 축의 본문/절 확인에는 같은 검색의 결과를 재사용했다. 기존 모든 재료를 전수 재감사했다는 뜻은 아니다. | 기존 한끼 10개에 새 연결 1개로 이 지역 작업 기준 11개. 50개 목표까지 39개 미달. 이번 후보 감사 밖의 모든 음식이 검토·비인기 판정되었다는 뜻이 아니다. 개별 지역·시기의 실제 이용과 완결된 음식 정체성/식사 역할을 더 확인해야 하는 보류 후보는 별도 보존했다. | [CENS_AS_S022](<https://en.wikipedia.org/wiki/Iranian_cuisine>) · [CENS_AS_S049](<https://en.wikipedia.org/wiki/Iranian_pizza>) · [CENS_AS_S065](<https://en.wikipedia.org/wiki/Gheimeh>) · [CENS_AS_S066](<https://en.wikipedia.org/wiki/Fesenjan>) |
| [모로코 (MA)](#country-MA) | 40→41 | 8→9 | 9 | +1 | 41 | 5/5 · 2URL | 17건 | 식사 구조·주요 요리 175–208행 및 길거리 음식 249–261행: 점심, 타진, 샌드위치와 외국 프랜차이즈 구분. 다섯 축의 동일 절차를 완료했으며 읽은 문단에 등장한 명명 후보와 검색에서 남은 후보를 구분 기록. | Bissara의 계절 인기는 확인했지만 한끼 역할 범위가 약함. couscous/maakouda 보류44를 새 ID로 우회하지 않음. 전체 가능한 음식을 모두 수집했다거나 모든 항목의 현재 전국 빈도를 확정한 것은 아님. | [CENS_OT_S001](<https://en.wikipedia.org/wiki/Moroccan_cuisine>) · [CENS_OT_S029](<https://en.wikipedia.org/wiki/Bissara>) |
| [에티오피아 (ET)](#country-ET) | 36→36 | 5→7 | 7 | +2 | 43 | 5/5 · 4URL | 17건 | 도입·식사/금식 및 wat·tibs·kinche·지역 요리 문단 166–247행; 파스타 외래 수용 177–183행. 다섯 축의 동일 절차를 완료했으며 읽은 문단에 등장한 명명 후보와 검색에서 남은 후보를 구분 기록. | Doro wat와 Kitfo는 특별행사 이용을 구분. 국가 대표라는 이유로 일반 식사 수에 넣지 않음. 전체 가능한 음식을 모두 수집했다거나 모든 항목의 현재 전국 빈도를 확정한 것은 아님. | [CENS_OT_S002](<https://en.wikipedia.org/wiki/Ethiopian_cuisine>) · [CENS_OT_S030](<https://en.wikipedia.org/wiki/Kitfo>) · [CENS_OT_S072](<https://en.wikipedia.org/wiki/Wat_(food)>) · [CENS_OT_S073](<https://www.metrosouth.health.qld.gov.au/__data/assets/pdf_file/0024/470247/cookbook-chapter-5-main-meals.pdf>) |
| [나이지리아 (NG)](#country-NG) | 54→54 | 26→27 | 27 | +1 | 23 | 5/5 · 2URL | 19건 | 쌀 주식·콩 요리 문단 141–189행: jollof, fried rice, pate, tuwo, banga rice, 콩 조리형. 다섯 축의 동일 절차를 완료했으며 읽은 문단에 등장한 명명 후보와 검색에서 남은 후보를 구분 기록. | 이미 한끼인 soups·rice와 전체에만 있는 bean dishes를 구분. 단순 국가 목록을 추가 이용 근거로 간주하지 않음. 전체 가능한 음식을 모두 수집했다거나 모든 항목의 현재 전국 빈도를 확정한 것은 아님. | [CENS_OT_S003](<https://en.wikipedia.org/wiki/Nigerian_cuisine>) · [CENS_OT_S031](<https://en.wikipedia.org/wiki/Jollof_rice>) |
| [가나 (GH)](#country-GH) | 42→42 | 22→23 | 23 | +1 | 27 | 5/5 · 3URL | 29건 | 주식·쌀·카사바·콩·얌·수프 문단 135–197행: 지역 주식과 check check, ampesie 역할. 다섯 축의 동일 절차를 완료했으며 읽은 문단에 등장한 명명 후보와 검색에서 남은 후보를 구분 기록. | Kenkey 이용은 강하나 보류44 유지. Ampesie의 side component는 stew와 먹는 한끼 문맥으로 제한. 전체 가능한 음식을 모두 수집했다거나 모든 항목의 현재 전국 빈도를 확정한 것은 아님. | [CENS_OT_S004](<https://en.wikipedia.org/wiki/Ghanaian_cuisine>) · [CENS_OT_S032](<https://gna.org.gh/2024/03/millet-kenkey-the-new-variant-for-kenkey-lovers/>) · [CENS_OT_S083](<https://ghanaculture.gov.gh/regional-representation-and-diversity/>) |
| [이집트 (EG)](#country-EG) | 40→40 | 6→7 | 7 | +1 | 43 | 5/5 · 3URL | 12건 | 도입 163–199행: 현지 주재료·koshary/ful/molokhiyya와 shawarma 등; 역사 문단은 현대 빈도로 사용하지 않음. 다섯 축의 동일 절차를 완료했으며 읽은 문단에 등장한 명명 후보와 검색에서 남은 후보를 구분 기록. | Bissara는 주로 breakfast이고 다른 목록 항목은 점심/저녁 또는 친숙성 공백이 남음. 전체 가능한 음식을 모두 수집했다거나 모든 항목의 현재 전국 빈도를 확정한 것은 아님. | [CENS_OT_S005](<https://en.wikipedia.org/wiki/Egyptian_cuisine>) · [CENS_OT_S029](<https://en.wikipedia.org/wiki/Bissara>) · [CENS_OT_S033](<https://en.wikipedia.org/wiki/Macarona_bil-bechamel>) |
| [남아프리카공화국 (ZA)](#country-ZA) | 42→42 | 13→13 | 13 | +0 | 37 | 5/5 · 2URL | 40건 | 지역·원주민 식사 및 외래 영향 158–194행, French cookery 230–236행: 주식+스튜, 인도계 수용. 최종 261–343행 명명 고기·meals·sandwich 목록과 373행 melkkos 식사 역할도 읽음. 다섯 축의 동일 절차를 완료했으며 읽은 문단에 등장한 명명 후보와 검색에서 남은 후보를 구분 기록. | Potjiekos는 조리 역사 확인 수준. 현재 한끼 이용 보강 없이 50개 목표용으로 승격하지 않음. 전체 가능한 음식을 모두 수집했다거나 모든 항목의 현재 전국 빈도를 확정한 것은 아님. | [CENS_OT_S006](<https://en.wikipedia.org/wiki/South_African_cuisine>) · [CENS_OT_S034](<https://en.wikipedia.org/wiki/Potjiekos>) |
| [멕시코 (MX)](#country-MX) | 57→57 | 30→30 | 30 | +0 | 20 | 5/5 · 3URL | 12건 | 190–229행: 토르티야 중심 식사, taco/torta/sope/tlacoyo/tlayuda 등 명명 조리형. 다섯 축의 동일 절차를 완료했으며 읽은 문단에 등장한 명명 후보와 검색에서 남은 후보를 구분 기록. | Chilaquiles의 breakfast/brunch 인기는 점심/저녁 조건과 구분. 단순 tortilla 음식군을 새 ID로 증량하지 않음. 전체 가능한 음식을 모두 수집했다거나 모든 항목의 현재 전국 빈도를 확정한 것은 아님. | [CENS_OT_S007](<https://en.wikipedia.org/wiki/Mexican_cuisine>) · [CENS_OT_S035](<https://en.wikipedia.org/wiki/Chilaquiles>) · [CENS_OT_S064](<https://www.elimparcial.com/mxl/mexicali/2026/06/19/la-tradicion-e-innovacion-marcan-el-sabor-de-los-rollos-de-sushi-en-mexicali/>) |
| [브라질 (BR)](#country-BR) | 63→65 | 30→32 | 32 | +2 | 18 | 5/5 · 3URL | 30건 | 지역 식사 163–206행 및 대도시·일반 식사 263–295행: picadinho, galinhada, mortadella, pasta, sushi. 다섯 축의 동일 절차를 완료했으며 읽은 문단에 등장한 명명 후보와 검색에서 남은 후보를 구분 기록. | 이미 포함된 main 30과 전체 항목을 구분. pasta가 축일에 더 흔하다는 문맥을 보존하고 lasagne 미확인·pastel 감사 보류를 유지. 전체 가능한 음식을 모두 수집했다거나 모든 항목의 현재 전국 빈도를 확정한 것은 아님. | [CENS_OT_S008](<https://en.wikipedia.org/wiki/Brazilian_cuisine>) · [CENS_OT_S036](<https://en.wikipedia.org/wiki/Mortadella_sandwich>) · [CENS_OT_S087](<https://en.wikipedia.org/wiki/Mortadella>) |
| [페루 (PE)](#country-PE) | 69→70 | 48→50 | 50 | +2 | 0 | 5/5 · 6URL | 24건 | 250–285행: Lima·연안의 pollo a la brasa, saltado, causa, carapulcra, arroz con pollo, 북부 seco. 다섯 축의 동일 절차를 완료했으며 읽은 문단에 등장한 명명 후보와 검색에서 남은 후보를 구분 기록. | Butifarra는 전체에만 있던 기존 ID 승격. 타국 sausage와 혼동 안 함. Papa huancaína·tiradito의 starter 역할 공백 유지. 전체 가능한 음식을 모두 수집했다거나 모든 항목의 현재 전국 빈도를 확정한 것은 아님. | [CENS_OT_S009](<https://en.wikipedia.org/wiki/Peruvian_cuisine>) · [CENS_OT_S040](<https://en.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S041](<https://es.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S045](<https://es.wikipedia.org/wiki/Sopa_want%C3%A1n>) · [CENS_OT_S065](<https://en.wikipedia.org/wiki/Butifarra_(sandwich)>) · [CENS_OT_S086](<https://es.wikipedia.org/wiki/Salchicha>) |
| [아르헨티나 (AR)](#country-AR) | 44→45 | 24→25 | 24 | +1 | 25 | 5/5 · 3URL | 23건 | 214–248행: 일상 메뉴, pasta·pizza 수용, puchero/locro/carbonada와 지역 조리형. 다섯 축의 동일 절차를 완료했으며 읽은 문단에 등장한 명명 후보와 검색에서 남은 후보를 구분 기록. | Polenta/farinata·행사 음식·보류 empanada의 한끼 승격은 증명된 범위 밖. 전체 가능한 음식을 모두 수집했다거나 모든 항목의 현재 전국 빈도를 확정한 것은 아님. | [CENS_OT_S010](<https://en.wikipedia.org/wiki/Argentine_cuisine>) · [CENS_OT_S037](<https://en.wikipedia.org/wiki/Gnocchi>) · [CENS_OT_S041](<https://es.wikipedia.org/wiki/Salchipapa>) |
| [미국 (US)](#country-US) | 82→83 | 54→55 | 54 | +1 | 0 | 5/5 · 3URL | 24건 | Southwest/Southern California 713–748; tortillas 기반 식사·지역 바비큐·샐러드. 이번에 읽은 명시 범위의 이름별 처분과 추가 초점 출처를 대조했다. 이 국가의 모든 음식·지역·식당을 전수 수집했다는 뜻이 아니다. | Burrito 등 정확한 정체성/과거 감사 보류 확인이 남음. breakfast·전채·반찬을 한끼로 가산하지 않음. 50개는 하한 목표이며 미달을 임의 추가로 채우지 않는다. | [CENS_EU_S027](<https://en.wikipedia.org/wiki/American_cuisine>) · [CENS_EU_S059](<https://en.wikipedia.org/wiki/Quesadilla>) · [CENS_EU_S061](<https://en.wikipedia.org/wiki/Fishcake>) |
| [호주 (AU)](#country-AU) | 42→42 | 20→20 | 20 | +0 | 30 | 5/5 · 3URL | 14건 | 334–365행: 일상 테이크아웃, pies, rolls, sandwiches, pizza, dim sim, HSP. 다섯 축의 동일 절차를 완료했으며 읽은 문단에 등장한 명명 후보와 검색에서 남은 후보를 구분 기록. | 001 예약은 보류: Wikipedia의 개별 국가 문화 연결이 불명확. 이용만으로 food record를 고정하지 않음. 전체 가능한 음식을 모두 수집했다거나 모든 항목의 현재 전국 빈도를 확정한 것은 아님. | [CENS_OT_S011](<https://en.wikipedia.org/wiki/Australian_cuisine>) · [CENS_OT_S038](<https://www.sbs.com.au/language/italian/en/article/spag-bol-how-australians-adopted-a-classic-italian-recipe-and-made-it-their-own/9ogvr96ea>) · [CENS_OT_S039](<https://en.wikipedia.org/wiki/Bolognese_sauce>) |
| [뉴질랜드 (NZ)](#country-NZ) | 34→34 | 9→9 | 9 | +0 | 41 | 5/5 · 3URL | 15건 | 201–276행: 이민 음식 주류화, beef bourguignon, sushi/butter chicken/pad thai, 지역 전통과 테이크아웃. 다섯 축의 동일 절차를 완료했으며 읽은 문단에 등장한 명명 후보와 검색에서 남은 후보를 구분 기록. | Pork and pūhā 전용 페이지 접근 실패는 read로 표시 안 함. 기존 포함을 새 추가로 세지 않음. 전체 가능한 음식을 모두 수집했다거나 모든 항목의 현재 전국 빈도를 확정한 것은 아님. | [CENS_OT_S012](<https://en.wikipedia.org/wiki/New_Zealand_cuisine>) · [CENS_OT_S060](<https://teara.govt.nz/en/food>) · [CENS_OT_S061](<https://en.wikipedia.org/wiki/Beef_bourguignon>) |
| [싱가포르 (SG)](#country-SG) | 23→27 | 23→27 | 27 | +4 | 23 | 5/5 · 5URL | 31건 | 국가 요리 문서의 식사·지역·외래 영향 절과 개별 음식/현지 이용 원문을 직접 읽고 동일 다섯 축으로 비교. 검색어는 실제 실행한 탐색이며 각 축의 본문/절 확인에는 같은 검색의 결과를 재사용했다. 기존 모든 재료를 전수 재감사했다는 뜻은 아니다. | 기존 한끼 23개에 새 연결 4개로 이 지역 작업 기준 27개. 50개 목표까지 23개 미달. 이번 후보 감사 밖의 모든 음식이 검토·비인기 판정되었다는 뜻이 아니다. 개별 지역·시기의 실제 이용과 완결된 음식 정체성/식사 역할을 더 확인해야 하는 보류 후보는 별도 보존했다. | [CENS_AS_S011](<https://en.wikipedia.org/wiki/Singaporean_cuisine>) · [CENS_AS_S038](<https://eatbook.sg/old-school-western-food/>) · [CENS_AS_S047](<https://en.wikipedia.org/wiki/Roti_canai>) · [CENS_AS_S048](<https://en.wikipedia.org/wiki/Mee_rebus>) · [CENS_AS_S057](<https://en.wikipedia.org/wiki/Murtabak>) |
| [필리핀 (PH)](#country-PH) | 21→22 | 20→21 | 20 | +1 | 29 | 5/5 · 3URL | 27건 | 국가 요리 문서의 식사·지역·외래 영향 절과 개별 음식/현지 이용 원문을 직접 읽고 동일 다섯 축으로 비교. 검색어는 실제 실행한 탐색이며 각 축의 본문/절 확인에는 같은 검색의 결과를 재사용했다. 기존 모든 재료를 전수 재감사했다는 뜻은 아니다. | 기존 한끼 20개에 새 연결 1개로 이 지역 작업 기준 21개. 50개 목표까지 29개 미달. 이번 후보 감사 밖의 모든 음식이 검토·비인기 판정되었다는 뜻이 아니다. 개별 지역·시기의 실제 이용과 완결된 음식 정체성/식사 역할을 더 확인해야 하는 보류 후보는 별도 보존했다. | [CENS_AS_S012](<https://en.wikipedia.org/wiki/Filipino_cuisine>) · [CENS_AS_S060](<https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0286077>) · [CENS_AS_S068](<https://en.wikipedia.org/wiki/Filipino_spaghetti>) |
| [캄보디아 (KH)](#country-KH) | 7→8 | 7→8 | 8 | +1 | 42 | 5/5 · 4URL | 14건 | 국가 요리 문서의 식사·지역·외래 영향 절과 개별 음식/현지 이용 원문을 직접 읽고 동일 다섯 축으로 비교. 검색어는 실제 실행한 탐색이며 각 축의 본문/절 확인에는 같은 검색의 결과를 재사용했다. 기존 모든 재료를 전수 재감사했다는 뜻은 아니다. | 기존 한끼 7개에 새 연결 1개로 이 지역 작업 기준 8개. 50개 목표까지 42개 미달. 이번 후보 감사 밖의 모든 음식이 검토·비인기 판정되었다는 뜻이 아니다. 개별 지역·시기의 실제 이용과 완결된 음식 정체성/식사 역할을 더 확인해야 하는 보류 후보는 별도 보존했다. | [CENS_AS_S013](<https://en.wikipedia.org/wiki/Cambodian_cuisine>) · [CENS_AS_S050](<https://en.wikipedia.org/wiki/Banh_xeo>) · [CENS_AS_S055](<https://www.cambodianess.com/article/tpc-opens-11-locations-in-phnom-penh-bringing-cambodias-own-pizza-brand-to-the-table>) · [CENS_AS_S076](<https://en.wikipedia.org/wiki/Shaking_beef>) |
| [라오스 (LA)](#country-LA) | 14→16 | 14→16 | 15 | +2 | 34 | 5/5 · 5URL | 34건 | 국가 요리 문서의 식사·지역·외래 영향 절과 개별 음식/현지 이용 원문을 직접 읽고 동일 다섯 축으로 비교. 검색어는 실제 실행한 탐색이며 각 축의 본문/절 확인에는 같은 검색의 결과를 재사용했다. 기존 모든 재료를 전수 재감사했다는 뜻은 아니다. | 기존 한끼 14개에 새 연결 2개로 이 지역 작업 기준 16개. 50개 목표까지 34개 미달. 이번 후보 감사 밖의 모든 음식이 검토·비인기 판정되었다는 뜻이 아니다. 개별 지역·시기의 실제 이용과 완결된 음식 정체성/식사 역할을 더 확인해야 하는 보류 후보는 별도 보존했다. | [CENS_AS_S014](<https://en.wikipedia.org/wiki/Lao_cuisine>) · [CENS_AS_S053](<https://www.tourismlaos.org/welcome/food-flavours/>) · [CENS_AS_S077](<https://en.wikipedia.org/wiki/Khao_jee_p%C3%A2t%C3%A9>) · [CENS_AS_S078](<https://en.wikipedia.org/wiki/Keng_no_mai>) · [CENS_AS_S079](<https://en.wikipedia.org/wiki/Padaek>) |
| [미얀마 (MM)](#country-MM) | 10→10 | 7→8 | 7 | +1 | 42 | 5/5 · 3URL | 17건 | 국가 요리 문서의 식사·지역·외래 영향 절과 개별 음식/현지 이용 원문을 직접 읽고 동일 다섯 축으로 비교. 검색어는 실제 실행한 탐색이며 각 축의 본문/절 확인에는 같은 검색의 결과를 재사용했다. 기존 모든 재료를 전수 재감사했다는 뜻은 아니다. | 기존 한끼 7개에 새 연결 1개로 이 지역 작업 기준 8개. 50개 목표까지 42개 미달. 이번 후보 감사 밖의 모든 음식이 검토·비인기 판정되었다는 뜻이 아니다. 개별 지역·시기의 실제 이용과 완결된 음식 정체성/식사 역할을 더 확인해야 하는 보류 후보는 별도 보존했다. | [CENS_AS_S015](<https://en.wikipedia.org/wiki/Burmese_cuisine>) · [CENS_AS_S042](<https://en.wikipedia.org/wiki/List_of_Burmese_dishes>) · [CENS_AS_S062](<https://en.wikipedia.org/wiki/Mohinga>) |
| [네팔 (NP)](#country-NP) | 7→7 | 6→7 | 7 | +1 | 43 | 5/5 · 2URL | 10건 | 국가 요리 문서의 식사·지역·외래 영향 절과 개별 음식/현지 이용 원문을 직접 읽고 동일 다섯 축으로 비교. 검색어는 실제 실행한 탐색이며 각 축의 본문/절 확인에는 같은 검색의 결과를 재사용했다. 기존 모든 재료를 전수 재감사했다는 뜻은 아니다. | 기존 한끼 6개에 새 연결 1개로 이 지역 작업 기준 7개. 50개 목표까지 43개 미달. 이번 후보 감사 밖의 모든 음식이 검토·비인기 판정되었다는 뜻이 아니다. 개별 지역·시기의 실제 이용과 완결된 음식 정체성/식사 역할을 더 확인해야 하는 보류 후보는 별도 보존했다. | [CENS_AS_S016](<https://en.wikipedia.org/wiki/Nepalese_cuisine>) · [CENS_AS_S041](<https://en.wikipedia.org/wiki/Thukpa>) |
| [방글라데시 (BD)](#country-BD) | 6→8 | 5→7 | 7 | +2 | 43 | 5/5 · 4URL | 26건 | 국가 요리 문서의 식사·지역·외래 영향 절과 개별 음식/현지 이용 원문을 직접 읽고 동일 다섯 축으로 비교. 검색어는 실제 실행한 탐색이며 각 축의 본문/절 확인에는 같은 검색의 결과를 재사용했다. 기존 모든 재료를 전수 재감사했다는 뜻은 아니다. | 기존 한끼 5개에 새 연결 2개로 이 지역 작업 기준 7개. 50개 목표까지 43개 미달. 이번 후보 감사 밖의 모든 음식이 검토·비인기 판정되었다는 뜻이 아니다. 개별 지역·시기의 실제 이용과 완결된 음식 정체성/식사 역할을 더 확인해야 하는 보류 후보는 별도 보존했다. | [CENS_AS_S017](<https://en.wikipedia.org/wiki/Bangladeshi_cuisine>) · [CENS_AS_S034](<https://www.dhakatribune.com/amp/business/338983/how-did-bangla-chinese-food-become-so-popular>) · [CENS_AS_S083](<https://en.wikipedia.org/wiki/Kala_bhuna>) · [CENS_AS_S087](<https://www.tbsnews.net/features/panorama/how-five-dhakas-top-eateries-have-stood-test-time-1200681>) |
| [파키스탄 (PK)](#country-PK) | 14→19 | 14→19 | 19 | +5 | 31 | 5/5 · 4URL | 29건 | 국가 요리 문서의 식사·지역·외래 영향 절과 개별 음식/현지 이용 원문을 직접 읽고 동일 다섯 축으로 비교. 검색어는 실제 실행한 탐색이며 각 축의 본문/절 확인에는 같은 검색의 결과를 재사용했다. 기존 모든 재료를 전수 재감사했다는 뜻은 아니다. | 기존 한끼 14개에 새 연결 5개로 이 지역 작업 기준 19개. 50개 목표까지 31개 미달. 이번 후보 감사 밖의 모든 음식이 검토·비인기 판정되었다는 뜻이 아니다. 개별 지역·시기의 실제 이용과 완결된 음식 정체성/식사 역할을 더 확인해야 하는 보류 후보는 별도 보존했다. | [CENS_AS_S018](<https://en.wikipedia.org/wiki/Pakistani_cuisine>) · [CENS_AS_S033](<https://en.wikipedia.org/wiki/Pakistani_Chinese_cuisine>) · [CENS_AS_S056](<https://en.wikipedia.org/wiki/Biryani>) · [CENS_AS_S058](<https://en.wikipedia.org/wiki/Manchurian_(dish)>) |
| [몽골 (MN)](#country-MN) | 7→7 | 7→7 | 7 | +0 | 43 | 5/5 · 2URL | 13건 | 국가 요리 문서의 식사·지역·외래 영향 절과 개별 음식/현지 이용 원문을 직접 읽고 동일 다섯 축으로 비교. 검색어는 실제 실행한 탐색이며 각 축의 본문/절 확인에는 같은 검색의 결과를 재사용했다. 기존 모든 재료를 전수 재감사했다는 뜻은 아니다. | 기존 한끼 7개에 새 연결 0개로 이 지역 작업 기준 7개. 50개 목표까지 43개 미달. 이번 후보 감사 밖의 모든 음식이 검토·비인기 판정되었다는 뜻이 아니다. 개별 지역·시기의 실제 이용과 완결된 음식 정체성/식사 역할을 더 확인해야 하는 보류 후보는 별도 보존했다. | [CENS_AS_S019](<https://en.wikipedia.org/wiki/Mongolian_cuisine>) · [CENS_AS_S036](<https://www.asiae.co.kr/en/article/2024011414470275491>) |
| [부탄 (BT)](#country-BT) | 8→9 | 6→8 | 7 | +2 | 42 | 5/5 · 2URL | 14건 | 국가 요리 문서의 식사·지역·외래 영향 절과 개별 음식/현지 이용 원문을 직접 읽고 동일 다섯 축으로 비교. 검색어는 실제 실행한 탐색이며 각 축의 본문/절 확인에는 같은 검색의 결과를 재사용했다. 기존 모든 재료를 전수 재감사했다는 뜻은 아니다. | 기존 한끼 6개에 새 연결 2개로 이 지역 작업 기준 8개. 50개 목표까지 42개 미달. 이번 후보 감사 밖의 모든 음식이 검토·비인기 판정되었다는 뜻이 아니다. 개별 지역·시기의 실제 이용과 완결된 음식 정체성/식사 역할을 더 확인해야 하는 보류 후보는 별도 보존했다. | [CENS_AS_S020](<https://en.wikipedia.org/wiki/Bhutanese_cuisine>) · [CENS_AS_S035](<https://www.transbhutantrail.bt/about-bhutan/food-and-drink-in-bhutan>) |
| [영국 (GB)](#country-GB) | 23→26 | 23→26 | 26 | +3 | 24 | 5/5 · 4URL | 24건 | Ploughman, Anglo-Indian 294–304, Foreign influence 315–324; 지역 음식 기존 항목 대조. 이번에 읽은 명시 범위의 이름별 처분과 추가 초점 출처를 대조했다. 이 국가의 모든 음식·지역·식당을 전수 수집했다는 뜻이 아니다. | 전후 minestrone 공급 역사만으로 오늘의 한끼를 확정하지 않음. lasagne verdi를 일반 lasagne형에 임의 대응하지 않음. 50개는 하한 목표이며 미달을 임의 추가로 채우지 않는다. | [CENS_EU_S011](<https://en.wikipedia.org/wiki/British_cuisine>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) · [CENS_EU_S062](<https://en.wikipedia.org/wiki/Chicken_tikka_masala>) · [CENS_EU_S057](<https://en.wikipedia.org/wiki/Minestrone>) |
| [아일랜드 (IE)](#country-IE) | 8→9 | 7→8 | 8 | +1 | 42 | 5/5 · 2URL | 13건 | Modern era 377–388의 외래 common meals·전통 음식 재유행·chipper. 이번에 읽은 명시 범위의 이름별 처분과 추가 초점 출처를 대조했다. 이 국가의 모든 음식·지역·식당을 전수 수집했다는 뜻이 아니다. | Boxty 기존 비한끼는 유지. breakfast·potato bread를 식사 수 채우기에 쓰지 않음. 50개는 하한 목표이며 미달을 임의 추가로 채우지 않는다. | [CENS_EU_S012](<https://en.wikipedia.org/wiki/Irish_cuisine>) · [CENS_EU_S058](<https://en.wikipedia.org/wiki/Boxty>) |
| [벨기에 (BE)](#country-BE) | 7→9 | 7→9 | 9 | +2 | 41 | 5/5 · 3URL | 13건 | 주요 음식과 외래 인기 음식; moules-frites·filet américain·stoemp 부분. 이번에 읽은 명시 범위의 이름별 처분과 추가 초점 출처를 대조했다. 이 국가의 모든 음식·지역·식당을 전수 수집했다는 뜻이 아니다. | 초기 앱 선호 클릭의 Pad Thai를 실제 식사 이용으로 간주하지 않음. bolognese의 불확실한 문화 국가를 채우지 않음. 50개는 하한 목표이며 미달을 임의 추가로 채우지 않는다. | [CENS_EU_S013](<https://en.wikipedia.org/wiki/Belgian_cuisine>) · [CENS_EU_S041](<https://www.brusselstimes.com/710949/flanders-favourite-recipe-is-spaghetti-bolognese>) · [CENS_EU_S063](<https://en.wikipedia.org/wiki/Moules-frites>) |
| [네덜란드 (NL)](#country-NL) | 10→11 | 10→11 | 11 | +1 | 39 | 5/5 · 3URL | 19건 | Dinner 448–492 및 Surinamese and Caribbean/International 311–321. 이번에 읽은 명시 범위의 이름별 처분과 추가 초점 출처를 대조했다. 이 국가의 모든 음식·지역·식당을 전수 수집했다는 뜻이 아니다. | slavink·draadjesvlees 등 새 현지 식사는 구성과 친숙한 한끼 증거를 함께 맞추지 못해 보류. 50개는 하한 목표이며 미달을 임의 추가로 채우지 않는다. | [CENS_EU_S014](<https://en.wikipedia.org/wiki/Dutch_cuisine>) · [CENS_EU_S038](<https://www.iamsterdam.com/en/see-and-do/restaurant-and-bars/love-letter-to-the-roti-shops-of-amsterdam>) · [CENS_EU_S060](<https://en.wikipedia.org/wiki/Roti>) |
| [스위스 (CH)](#country-CH) | 8→18 | 6→16 | 16 | +10 | 34 | 5/5 · 4URL | 52건 | 개요·국가 음식·Ticino grotti; fondue/raclette의 특별한 날 맥락. 이번에 읽은 명시 범위의 이름별 처분과 추가 초점 출처를 대조했다. 이 국가의 모든 음식·지역·식당을 전수 수집했다는 뜻이 아니다. | 일반 카테고리 인기와 특정 음식의 국가 전체 빈도를 구분. 전채·사이드·신규 메뉴 이름은 일괄 식사 편입하지 않음. 50개는 하한 목표이며 미달을 임의 추가로 채우지 않는다. | [CENS_EU_S015](<https://en.wikipedia.org/wiki/Swiss_cuisine>) · [CENS_EU_S043](<https://d21buns5ku92am.cloudfront.net/69601/documents/59888-1765873840-Just%20Eat%20Report%20Englisch-komprimiert-ef8465.pdf>) · [CENS_EU_S047](<https://www.myswitzerland.com/en-gb/experiences/food-wine/capuns-wrapped-and-filled/>) · [CENS_EU_S053](<https://en.wikipedia.org/wiki/Capuns>) |
| [오스트리아 (AT)](#country-AT) | 14→17 | 12→16 | 15 | +4 | 34 | 5/5 · 4URL | 20건 | Vienna 요리와 지역 요리 Salzburg·Carinthia·Tyrol 예시. 이번에 읽은 명시 범위의 이름별 처분과 추가 초점 출처를 대조했다. 이 국가의 모든 음식·지역·식당을 전수 수집했다는 뜻이 아니다. | Rindsuppe 등 수프의 독립 식사 역할은 미확인. Liptauer·디저트를 한끼로 채우지 않음. 50개는 하한 목표이며 미달을 임의 추가로 채우지 않는다. | [CENS_EU_S016](<https://en.wikipedia.org/wiki/Austrian_cuisine>) · [CENS_EU_S033](<https://press.wolt.com/de-AT-AT/262712-so-bestellt-osterreich-die-wolt-insights-aus-2025/>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) · [CENS_EU_S048](<https://www.austria.info/en-gb/inspiration/culinary-vienna/>) |
| [헝가리 (HU)](#country-HU) | 13→13 | 12→13 | 13 | +1 | 37 | 5/5 · 4URL | 19건 | 일상 főzelék와 Typical Hungarian dishes 중 수프; 명절과 일상 구분. 이번에 읽은 명시 범위의 이름별 처분과 추가 초점 출처를 대조했다. 이 국가의 모든 음식·지역·식당을 전수 수집했다는 뜻이 아니다. | Jókai 독립 문서의 품질 경고를 기록하고 관광청의 지역 이용을 별도 확보. 기타 수프·해변 snack 역할 공백은 유지. 50개는 하한 목표이며 미달을 임의 추가로 채우지 않는다. | [CENS_EU_S017](<https://en.wikipedia.org/wiki/Hungarian_cuisine>) · [CENS_EU_S051](<https://visithungary.com/articles/tasty-experiences-at-lake-balaton>) · [CENS_EU_S052](<https://en.wikipedia.org/wiki/J%C3%B3kai_bean_soup>) · [CENS_EU_S034](<https://www.foodora.com/newsroom/foodora-pizza-index-2026/>) |
| [체코 (CZ)](#country-CZ) | 11→12 | 6→7 | 7 | +1 | 43 | 5/5 · 3URL | 27건 | Diet와 Soup 163–180, side dishes 181–194; 지역 수프와 가정·식당 이용. 이번에 읽은 명시 범위의 이름별 처분과 추가 초점 출처를 대조했다. 이 국가의 모든 음식·지역·식당을 전수 수집했다는 뜻이 아니다. | 기존 비한끼 5개 수프의 독립 점심·저녁 역할 공백이 남음. 접근 차단 Radio Prague URL은 읽음으로 세지 않음. 50개는 하한 목표이며 미달을 임의 추가로 채우지 않는다. | [CENS_EU_S018](<https://en.wikipedia.org/wiki/Czech_cuisine>) · [CENS_EU_S050](<https://english.radio.cz/being-czech-vietnamese-looking-dual-identity-8774327>) · [CENS_EU_S034](<https://www.foodora.com/newsroom/foodora-pizza-index-2026/>) |
| [루마니아 (RO)](#country-RO) | 5→7 | 4→6 | 6 | +2 | 44 | 5/5 · 4URL | 46건 | Soup/Meat 및 Fish/Vegetables 262–302; shaorma 인기. 전통 목록만으로 자동 포함하지 않음. 이번에 읽은 명시 범위의 이름별 처분과 추가 초점 출처를 대조했다. 이 국가의 모든 음식·지역·식당을 전수 수집했다는 뜻이 아니다. | Sarmale은 이번 보조 자료도 holiday main을 강조해 기존 비한끼를 유지. 나머지 현지 수프·생선·속채운 채소는 역할/구성/친숙성 공백을 후보별 기록. 50개는 하한 목표이며 미달을 임의 추가로 채우지 않는다. | [CENS_EU_S019](<https://en.wikipedia.org/wiki/Romanian_cuisine>) · [CENS_EU_S035](<https://agerpres.ro/english/2026/02/09/romanians-top-pizza-orders-in-south-east-europe-in-2025-analysis--1526319>) · [CENS_EU_S066](<https://romaniatourism.com/romanian-food-wine.html>) · [CENS_EU_S064](<https://en.wikipedia.org/wiki/Ghivetch>) |
| [스웨덴 (SE)](#country-SE) | 22→23 | 22→23 | 23 | +1 | 27 | 5/5 · 3URL | 11건 | 지역 차이·식사 일과·목요일 완두수프 및 대표 husmanskost 목록. 이번에 읽은 명시 범위의 이름별 처분과 추가 초점 출처를 대조했다. 이 국가의 모든 음식·지역·식당을 전수 수집했다는 뜻이 아니다. | Blood pudding/blodpalt 등 목록 음식의 단독 식사/구성 검증 공백과 전국 sushi 이용 원문 미확보를 남김. 50개는 하한 목표이며 미달을 임의 추가로 채우지 않는다. | [CENS_EU_S020](<https://en.wikipedia.org/wiki/Swedish_cuisine>) · [CENS_EU_S046](<https://visitsweden.com/where-to-go/southern-sweden/malmo/food-and-drink-malmo/?what_to_do=4245>) · [CENS_EU_S034](<https://www.foodora.com/newsroom/foodora-pizza-index-2026/>) |
| [노르웨이 (NO)](#country-NO) | 11→15 | 11→15 | 15 | +4 | 35 | 5/5 · 3URL | 34건 | 현대 저녁·식사 일과, Meat 194–219, seafood와 명절 음식. 이번에 읽은 명시 범위의 이름별 처분과 추가 초점 출처를 대조했다. 이 국가의 모든 음식·지역·식당을 전수 수집했다는 뜻이 아니다. | lasagne/carbonara/tikka masala 등의 정확한 부분 구성 일치, fish gratin의 음식 정체성 검증이 남음. 50개는 하한 목표이며 미달을 임의 추가로 채우지 않는다. | [CENS_EU_S021](<https://en.wikipedia.org/wiki/Norwegian_cuisine>) · [CENS_EU_S039](<https://norges-sjoematraad-as.mynewsdesk.com/news/denne-sjoematen-spiser-vi-oftest-til-middag-500206?site=no>) · [CENS_EU_S061](<https://en.wikipedia.org/wiki/Fishcake>) |
| [덴마크 (DK)](#country-DK) | 10→11 | 10→11 | 11 | +1 | 39 | 5/5 · 2URL | 21건 | Dinner/Soups/Main dishes 294–371; 전통 음식 감소 경고와 명절 구분. 이번에 읽은 명시 범위의 이름별 처분과 추가 초점 출처를 대조했다. 이 국가의 모든 음식·지역·식당을 전수 수집했다는 뜻이 아니다. | Gule ærter·Hønsekødssuppe는 한그릇 역할은 있으나 전통 음식 감소 경고와 현대 친숙성 추가 검증이 남아 보류. 50개는 하한 목표이며 미달을 임의 추가로 채우지 않는다. | [CENS_EU_S022](<https://en.wikipedia.org/wiki/Danish_cuisine>) · [CENS_EU_S049](<https://www.food.dtu.dk/english/-/media/institutter/foedevareinstituttet/publikationer/pub-2024/sammensaetningen-af-takeaway-maaltider-i-danmark-final.pdf>) |
| [핀란드 (FI)](#country-FI) | 14→17 | 14→17 | 17 | +3 | 33 | 5/5 · 3URL | 22건 | 국제화 179–183, fish 203–210, kotiruoka/perinneruoka 구분과 지역 요리. 이번에 읽은 명시 범위의 이름별 처분과 추가 초점 출처를 대조했다. 이 국가의 모든 음식·지역·식당을 전수 수집했다는 뜻이 아니다. | Smoked herring·Karelian pie·Kainuu soup의 단독 한끼 역할 또는 구성 공백은 유지. 50개는 하한 목표이며 미달을 임의 추가로 채우지 않는다. | [CENS_EU_S023](<https://en.wikipedia.org/wiki/Finnish_cuisine>) · [CENS_EU_S037](<https://yhteiskuntaorientaatio.fi/en/learning-materials/people-and-culture/food-culture-and-eating-habits>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) |
| [크로아티아 (HR)](#country-HR) | 7→8 | 7→8 | 8 | +1 | 42 | 5/5 · 2URL | 44건 | 지역 스튜 및 Pasta 249–264, Soups 265–279; 수프는 주 요리 전 코스로 구분. 이번에 읽은 명시 범위의 이름별 처분과 추가 초점 출처를 대조했다. 이 국가의 모든 음식·지역·식당을 전수 수집했다는 뜻이 아니다. | 크로아티아 soup의 lighter first-course 문맥 때문에 독립 식사로 일괄 승격하지 않음. stew별 현대 친숙성 확인 공백. 50개는 하한 목표이며 미달을 임의 추가로 채우지 않는다. | [CENS_EU_S024](<https://en.wikipedia.org/wiki/Croatian_cuisine>) · [CENS_EU_S036](<https://gastro.24sata.hr/najave/otkrivamo-koju-pizzu-hrvati-najcesce-narucuju-31850>) |
| [세르비아 (RS)](#country-RS) | 9→12 | 8→11 | 11 | +3 | 39 | 5/5 · 2URL | 33건 | Breakfast·Soups·grill 및 Stews/casseroles 282–338; 일상 메인과 전채 구분. 이번에 읽은 명시 범위의 이름별 처분과 추가 초점 출처를 대조했다. 이 국가의 모든 음식·지역·식당을 전수 수집했다는 뜻이 아니다. | Domaća supa는 보통 점심 전 entrée라는 문맥이므로 기존 비한끼 유지. 기타 스튜·속채운 채소의 친숙성 보강은 남음. 50개는 하한 목표이며 미달을 임의 추가로 채우지 않는다. | [CENS_EU_S025](<https://en.wikipedia.org/wiki/Serbian_cuisine>) · [CENS_EU_S042](<https://publicpolicy.rs/publikacije/797f63715a2ad5e3ec301c51fe09ad027c46b5c7.pdf>) |
| [보스니아 헤르체고비나 (BA)](#country-BA) | 5→9 | 5→9 | 9 | +4 | 41 | 5/5 · 4URL | 29건 | 개요·Ingredients 및 Meat dishes 146–174, pita 변형 이름과 현지 식사 목록. 이번에 읽은 명시 범위의 이름별 처분과 추가 초점 출처를 대조했다. 이 국가의 모든 음식·지역·식당을 전수 수집했다는 뜻이 아니다. | 보스니아 현지 채소·pita·stuffed food 후보의 Wikipedia 정체성 및 한끼 친숙성을 함께 충족하는 검증이 여전히 부족. 50개는 하한 목표이며 미달을 임의 추가로 채우지 않는다. | [CENS_EU_S026](<https://en.wikipedia.org/wiki/Bosnian_cuisine>) · [CENS_EU_S040](<https://www.klix.ba/lifestyle/gastro/znate-li-da-je-capricciosa-najprodavanija-pizza-u-bih-u-jednoj-minuti-stigla-cak-41-narudzba/230209047>) · [CENS_EU_S065](<https://en.wikipedia.org/wiki/Bosnian_pot>) · [CENS_EU_S067](<https://www.sarajevonavigator.ba/ba/text/183>) |
| [캐나다 (CA)](#country-CA) | 16→17 | 16→17 | 17 | +1 | 33 | 5/5 · 3URL | 25건 | 일본계 음식 영향·지역별 메뉴 표, Toronto/Quebec·대서양 연안 음식 연결. 이번에 읽은 명시 범위의 이름별 처분과 추가 초점 출처를 대조했다. 이 국가의 모든 음식·지역·식당을 전수 수집했다는 뜻이 아니다. | BC roll·California roll·sushi pizza 등의 개별 식사/구성/계열 확인은 미완료. Halifax 의회 문서 403도 별도 기록. 50개는 하한 목표이며 미달을 임의 추가로 채우지 않는다. | [CENS_EU_S028](<https://en.wikipedia.org/wiki/Canadian_cuisine>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) · [CENS_EU_S054](<https://en.wikipedia.org/wiki/Donair>) |
| [콜롬비아 (CO)](#country-CO) | 7→8 | 7→8 | 8 | +1 | 42 | 5/5 · 5URL | 16건 | 154–175행 및 220–235행: 대표 주식, 지역 main dishes와 Caribbean kibbeh, arepa 명명형. 다섯 축의 동일 절차를 완료했으며 읽은 문단에 등장한 명명 후보와 검색에서 남은 후보를 구분 기록. | 기존 7개 main을 제외한 tamal/lechona/mute 등은 식사 역할 외 현재 친숙성·동일 recipe 연결 보강 필요. 전체 가능한 음식을 모두 수집했다거나 모든 항목의 현재 전국 빈도를 확정한 것은 아님. | [CENS_OT_S013](<https://en.wikipedia.org/wiki/Colombian_cuisine>) · [CENS_OT_S040](<https://en.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S041](<https://es.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S085](<https://es.wikipedia.org/wiki/Arroz_con_pollo>) · [CENS_OT_S086](<https://es.wikipedia.org/wiki/Salchicha>) |
| [칠레 (CL)](#country-CL) | 12→13 | 12→13 | 13 | +1 | 37 | 5/5 · 2URL | 31건 | 188–245행, 296–378행: 중부/남부 지역 요리; cazuela 관련 552–570행 추가 확인. 다섯 축의 동일 절차를 완료했으며 읽은 문단에 등장한 명명 후보와 검색에서 남은 후보를 구분 기록. | Cazuela poultry/meat를 동시 core로 합산하지 않음. 기타 지역 목록의 전통성만으로 빈도 확정 안 함. 전체 가능한 음식을 모두 수집했다거나 모든 항목의 현재 전국 빈도를 확정한 것은 아님. | [CENS_OT_S014](<https://en.wikipedia.org/wiki/Chilean_cuisine>) · [CENS_OT_S042](<https://en.wikipedia.org/wiki/Cazuela>) |
| [에콰도르 (EC)](#country-EC) | 8→10 | 8→10 | 10 | +2 | 40 | 5/5 · 5URL | 11건 | 126–158행: 점심 구조, 지역 Loja/해안 음식, encebollado·ceviche·hornado 이용 연구 언급. 다섯 축의 동일 절차를 완료했으며 읽은 문단에 등장한 명명 후보와 검색에서 남은 후보를 구분 기록. | Peru ceviche ID의 구성을 Ecuador ceviche에 자동 이식하지 않음. viche/corviche 역할·빈도 공백. 전체 가능한 음식을 모두 수집했다거나 모든 항목의 현재 전국 빈도를 확정한 것은 아님. | [CENS_OT_S015](<https://en.wikipedia.org/wiki/Ecuadorian_cuisine>) · [CENS_OT_S040](<https://en.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S041](<https://es.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S043](<https://es.wikipedia.org/wiki/Chaulaf%C3%A1n>) · [CENS_OT_S086](<https://es.wikipedia.org/wiki/Salchicha>) |
| [볼리비아 (BO)](#country-BO) | 7→8 | 7→8 | 8 | +1 | 42 | 5/5 · 4URL | 17건 | 129–203행: 점심 식사 구조와 arroz con queso/charque/ají/frituras/fricasé/sopa de maní. 다섯 축의 동일 절차를 완료했으며 읽은 문단에 등장한 명명 후보와 검색에서 남은 후보를 구분 기록. | Fricasé·salteña·charque 등은 단순 대표 목록을 넘어 일상 main 이용 근거 보강이 필요. 전체 가능한 음식을 모두 수집했다거나 모든 항목의 현재 전국 빈도를 확정한 것은 아님. | [CENS_OT_S016](<https://en.wikipedia.org/wiki/Bolivian_cuisine>) · [CENS_OT_S040](<https://en.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S041](<https://es.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S086](<https://es.wikipedia.org/wiki/Salchicha>) |
| [코스타리카 (CR)](#country-CR) | 10→14 | 10→14 | 14 | +4 | 36 | 5/5 · 5URL | 26건 | 130–159행: casado·gallo pinto·arroz con pollo와 boca/ceviche의 역할. 다섯 축의 동일 절차를 완료했으며 읽은 문단에 등장한 명명 후보와 검색에서 남은 후보를 구분 기록. | chifrijo rice optional을 보존. burger/shawarma 등 단백질 고정 recipe와의 일치가 약한 후보는 보류. 전체 가능한 음식을 모두 수집했다거나 모든 항목의 현재 전국 빈도를 확정한 것은 아님. | [CENS_OT_S017](<https://en.wikipedia.org/wiki/Costa_Rican_cuisine>) · [CENS_OT_S044](<https://es.wikipedia.org/wiki/Gastronom%C3%ADa_de_Costa_Rica>) · [CENS_OT_S063](<https://es.wikipedia.org/wiki/Chifrijo>) · [CENS_OT_S074](<https://en.wikipedia.org/wiki/Pizza>) · [CENS_OT_S075](<https://en.wikipedia.org/wiki/Sushi>) |
| [쿠바 (CU)](#country-CU) | 4→5 | 4→5 | 5 | +1 | 45 | 5/5 · 5URL | 20건 | 142–213행: Cuban sandwich 범위와 이름 목록. 국가 대표성·지역 외 이민형을 일상 빈도와 구분. 다섯 축의 동일 절차를 완료했으며 읽은 문단에 등장한 명명 후보와 검색에서 남은 후보를 구분 기록. | Ropa vieja 대표성만으로 한끼 등록하지 않음. 보충 자료의 meat-free·안전성 단정은 수집 사실/규칙에 전용 안 함. 전체 가능한 음식을 모두 수집했다거나 모든 항목의 현재 전국 빈도를 확정한 것은 아님. | [CENS_OT_S018](<https://en.wikipedia.org/wiki/Cuban_cuisine>) · [CENS_OT_S046](<https://en.wikipedia.org/wiki/Ropa_vieja>) · [CENS_OT_S070](<https://www.roughguides.com/cuba/eating-drinking/>) · [CENS_OT_S074](<https://en.wikipedia.org/wiki/Pizza>) · [CENS_OT_S084](<https://cubaniatravel.com/stories/eating-cuba-cubas-culinary-culture/>) |
| [도미니카공화국 (DO)](#country-DO) | 6→7 | 6→7 | 7 | +1 | 43 | 5/5 · 2URL | 22건 | 130–217행 및 247–258행: mangú, Middle Eastern/Cocolo/Cuban 수용, spaghetti·pico y pala·guisado·locrio. 다섯 축의 동일 절차를 완료했으며 읽은 문단에 등장한 명명 후보와 검색에서 남은 후보를 구분 기록. | Christmas pilaf/moro는 평범한 meal로 추가하지 않음. 식사 대표성만 있는 pastelón 변형은 보류. 전체 가능한 음식을 모두 수집했다거나 모든 항목의 현재 전국 빈도를 확정한 것은 아님. | [CENS_OT_S019](<https://en.wikipedia.org/wiki/Dominican_Republic_cuisine>) · [CENS_OT_S047](<https://en.wikipedia.org/wiki/Locrio>) |
| [자메이카 (JM)](#country-JM) | 6→11 | 6→11 | 11 | +5 | 39 | 5/5 · 7URL | 61건 | 139–183행, 273–330행: 인기 음식·유입 역사·main dishes·soups; 단순 목록과 명시적 이용 근거를 구별. 다섯 축의 동일 절차를 완료했으며 읽은 문단에 등장한 명명 후보와 검색에서 남은 후보를 구분 기록. | Ackee breakfast·rice and peas side를 한끼 숫자에 무조건 넣지 않음. soup 전체의 weekly 문맥을 각 named soup의 인기 증명으로 복제하지 않음. 전체 가능한 음식을 모두 수집했다거나 모든 항목의 현재 전국 빈도를 확정한 것은 아님. | [CENS_OT_S020](<https://en.wikipedia.org/wiki/Jamaican_cuisine>) · [CENS_OT_S048](<https://www.visitjamaica.com/best-of-jamaica/food/>) · [CENS_OT_S049](<https://www.roughguides.com/jamaica/eating-drinking/>) · [CENS_OT_S050](<https://en.wikipedia.org/wiki/Ackee_and_saltfish>) · [CENS_OT_S051](<https://en.wikipedia.org/wiki/Jamaican_patty>) · [CENS_OT_S076](<https://en.wikipedia.org/wiki/List_of_Jamaican_dishes_and_foods>) · [CENS_OT_S077](<https://en.wikipedia.org/wiki/Escabeche>) |
| [과테말라 (GT)](#country-GT) | 6→7 | 6→7 | 7 | +1 | 43 | 5/5 · 2URL | 16건 | 141–187행: chuchito의 흔한 점심/저녁 이용, tamales 변형 및 명명 main dishes. 다섯 축의 동일 절차를 완료했으며 읽은 문단에 등장한 명명 후보와 검색에서 남은 후보를 구분 기록. | 국가 dish 목록의 gallo/tapado/caldu는 이름만으로 main 빈도를 확정 안 함. 전체 가능한 음식을 모두 수집했다거나 모든 항목의 현재 전국 빈도를 확정한 것은 아님. | [CENS_OT_S021](<https://en.wikipedia.org/wiki/Guatemalan_cuisine>) · [CENS_OT_S052](<https://es.wikipedia.org/wiki/Chuchito>) |
| [파나마 (PA)](#country-PA) | 3→3 | 2→2 | 2 | +0 | 48 | 5/5 · 4URL | 48건 | 124–166행: 쌀·스튜·수프·tamales 목록. 이름 열거만으로 일상 이용을 확정하지 않음. 다섯 축의 동일 절차를 완료했으며 읽은 문단에 등장한 명명 후보와 검색에서 남은 후보를 구분 기록. | 기존 rice-shrimp-coconut 전체 항목과 main 두 개를 구분. emparedado/derretido의 Wikipedia 정체성 확인과 개별 rice/soup 이용 근거가 큰 공백. 전체 가능한 음식을 모두 수집했다거나 모든 항목의 현재 전국 빈도를 확정한 것은 아님. | [CENS_OT_S022](<https://en.wikipedia.org/wiki/Panamanian_cuisine>) · [CENS_OT_S053](<https://es.wikipedia.org/wiki/Gastronom%C3%ADa_de_Panam%C3%A1>) · [CENS_OT_S071](<https://www.roughguides.com/panama/eating-drinking/>) · [CENS_OT_S085](<https://es.wikipedia.org/wiki/Arroz_con_pollo>) |
| [튀니지 (TN)](#country-TN) | 7→8 | 7→8 | 8 | +1 | 42 | 5/5 · 3URL | 13건 | 165–201행: ojja, Sfax marka, Djerba rice 및 지역 특성. 다섯 축의 동일 절차를 완료했으며 읽은 문단에 등장한 명명 후보와 검색에서 남은 후보를 구분 기록. | Couscous 감사 보류 유지. kefteji가 full meal일 수 있어도 recipe/친숙성 추가 확인 필요. 전체 가능한 음식을 모두 수집했다거나 모든 항목의 현재 전국 빈도를 확정한 것은 아님. | [CENS_OT_S023](<https://en.wikipedia.org/wiki/Tunisian_cuisine>) · [CENS_OT_S058](<https://fr.wikipedia.org/wiki/Chapati_tunisien>) · [CENS_OT_S059](<https://fr.wikipedia.org/wiki/Cuisine_tunisienne>) |
| [알제리 (DZ)](#country-DZ) | 12→13 | 12→13 | 13 | +1 | 37 | 5/5 · 3URL | 8건 | 142–194행: 주식, 스튜·수프, 지역 구성; couscous 감사 보류와 분리. 다섯 축의 동일 절차를 완료했으며 읽은 문단에 등장한 명명 후보와 검색에서 남은 후보를 구분 기록. | Couscous 보류44 유지. 기사 한 사람의 brik 시식은 전체 인기 근거로 쓰지 않음. 전체 가능한 음식을 모두 수집했다거나 모든 항목의 현재 전국 빈도를 확정한 것은 아님. | [CENS_OT_S024](<https://en.wikipedia.org/wiki/Algerian_cuisine>) · [CENS_OT_S054](<https://fr.wikipedia.org/wiki/Pizza_carr%C3%A9e>) · [CENS_OT_S068](<https://www.lexpressquotidien.dz/wp-content/uploads/2024/07/pdf-site.849.pdf>) |
| [케냐 (KE)](#country-KE) | 5→6 | 5→6 | 6 | +1 | 44 | 5/5 · 3URL | 14건 | Kenyan cuisine → Culture of Kenya의 cuisine 141–152행: ugali·sukuma·nyama, Luhya ingokho, Luo kuon/rech. 다섯 축의 동일 절차를 완료했으며 읽은 문단에 등장한 명명 후보와 검색에서 남은 후보를 구분 기록. | Ugali/side·pastry를 단독 meal로 증량하지 않음. 일반 biryani에 특정 고기·dairy 고정 없음. 전체 가능한 음식을 모두 수집했다거나 모든 항목의 현재 전국 빈도를 확정한 것은 아님. | [CENS_OT_S025](<https://en.wikipedia.org/wiki/Culture_of_Kenya>) · [CENS_OT_S055](<https://www.theelephant.info/analysis/2022/09/20/food-culture-at-the-kenyan-coast/>) · [CENS_OT_S066](<https://en.wikipedia.org/wiki/Pilaf>) |
| [탄자니아 (TZ)](#country-TZ) | 5→6 | 5→6 | 6 | +1 | 44 | 5/5 · 3URL | 14건 | Tanzanian cuisine → Culture of Tanzania의 cuisine 266–279행: mainland 식사·coastal coconut·Indian influence. 다섯 축의 동일 절차를 완료했으며 읽은 문단에 등장한 명명 후보와 검색에서 남은 후보를 구분 기록. | broad wali/ugali/samaki는 명명 조리형이 부족. 외국 영향만으로 50개를 채우지 않음. 전체 가능한 음식을 모두 수집했다거나 모든 항목의 현재 전국 빈도를 확정한 것은 아님. | [CENS_OT_S026](<https://en.wikipedia.org/wiki/Culture_of_Tanzania>) · [CENS_OT_S056](<https://en.wikipedia.org/wiki/Zanzibari_cuisine>) · [CENS_OT_S066](<https://en.wikipedia.org/wiki/Pilaf>) |
| [세네갈 (SN)](#country-SN) | 10→11 | 8→9 | 9 | +1 | 41 | 5/5 · 3URL | 18건 | 129–160행: rice/stew 구조, thiébou yapp, yassa, maafe, bassi-salté, caldou, dibi 및 특별식 구분. 다섯 축의 동일 절차를 완료했으며 읽은 문단에 등장한 명명 후보와 검색에서 남은 후보를 구분 기록. | Thiébou guerté의 rare/special 서술은 반례. bassi-salté/capitaine도 traditional이라는 이유만으로 승격하지 않음. 전체 가능한 음식을 모두 수집했다거나 모든 항목의 현재 전국 빈도를 확정한 것은 아님. | [CENS_OT_S027](<https://en.wikipedia.org/wiki/Senegalese_cuisine>) · [CENS_OT_S057](<https://fr.wikipedia.org/wiki/Maf%C3%A9>) · [CENS_OT_S067](<https://en.wikipedia.org/wiki/Peanut_stew>) |
| [요르단 (JO)](#country-JO) | 15→16 | 11→12 | 12 | +1 | 38 | 5/5 · 3URL | 21건 | 국가 요리 문서의 식사·지역·외래 영향 절과 개별 음식/현지 이용 원문을 직접 읽고 동일 다섯 축으로 비교. 검색어는 실제 실행한 탐색이며 각 축의 본문/절 확인에는 같은 검색의 결과를 재사용했다. 기존 모든 재료를 전수 재감사했다는 뜻은 아니다. | 기존 한끼 11개에 새 연결 1개로 이 지역 작업 기준 12개. 50개 목표까지 38개 미달. 이번 후보 감사 밖의 모든 음식이 검토·비인기 판정되었다는 뜻이 아니다. 개별 지역·시기의 실제 이용과 완결된 음식 정체성/식사 역할을 더 확인해야 하는 보류 후보는 별도 보존했다. | [CENS_AS_S023](<https://en.wikipedia.org/wiki/Jordanian_cuisine>) · [CENS_AS_S051](<https://edutravel.visitjordan.com/en/page/79/Food-and-Drinks>) · [CENS_AS_S075](<https://en.wikipedia.org/wiki/Musakhan>) |
| [이스라엘 (IL)](#country-IL) | 9→12 | 9→12 | 12 | +3 | 38 | 5/5 · 2URL | 15건 | 국가 요리 문서의 식사·지역·외래 영향 절과 개별 음식/현지 이용 원문을 직접 읽고 동일 다섯 축으로 비교. 검색어는 실제 실행한 탐색이며 각 축의 본문/절 확인에는 같은 검색의 결과를 재사용했다. 기존 모든 재료를 전수 재감사했다는 뜻은 아니다. | 기존 한끼 9개에 새 연결 3개로 이 지역 작업 기준 12개. 50개 목표까지 38개 미달. 이번 후보 감사 밖의 모든 음식이 검토·비인기 판정되었다는 뜻이 아니다. 개별 지역·시기의 실제 이용과 완결된 음식 정체성/식사 역할을 더 확인해야 하는 보류 후보는 별도 보존했다. | [CENS_AS_S024](<https://en.wikipedia.org/wiki/Israeli_cuisine>) · [CENS_AS_S037](<https://www.ynetnews.com/culture/article/bylhbldryg>) |
| [아랍에미리트 (AE)](#country-AE) | 4→9 | 4→9 | 9 | +5 | 41 | 5/5 · 5URL | 18건 | 국가 요리 문서의 식사·지역·외래 영향 절과 개별 음식/현지 이용 원문을 직접 읽고 동일 다섯 축으로 비교. 검색어는 실제 실행한 탐색이며 각 축의 본문/절 확인에는 같은 검색의 결과를 재사용했다. 기존 모든 재료를 전수 재감사했다는 뜻은 아니다. | 기존 한끼 4개에 새 연결 5개로 이 지역 작업 기준 9개. 50개 목표까지 41개 미달. 이번 후보 감사 밖의 모든 음식이 검토·비인기 판정되었다는 뜻이 아니다. 개별 지역·시기의 실제 이용과 완결된 음식 정체성/식사 역할을 더 확인해야 하는 보류 후보는 별도 보존했다. | [CENS_AS_S025](<https://en.wikipedia.org/wiki/Emirati_cuisine>) · [CENS_AS_S054](<https://www.dubai.ae/web/dubai.ae/living/sports-culture/food-in-dubai>) · [CENS_AS_S084](<https://en.wikipedia.org/wiki/Harees>) · [CENS_AS_S085](<https://en.wikipedia.org/wiki/Tharid>) · [CENS_AS_S086](<https://gulfnews.com/food/biryani-pizza-and-south-indian-dosa-uaes-top-comfort-foods-that-are-here-to-stay-1.1613572570090>) |
| [사우디아라비아 (SA)](#country-SA) | 6→8 | 5→6 | 6 | +1 | 44 | 5/5 · 6URL | 14건 | 국가 요리 문서의 식사·지역·외래 영향 절과 개별 음식/현지 이용 원문을 직접 읽고 동일 다섯 축으로 비교. 검색어는 실제 실행한 탐색이며 각 축의 본문/절 확인에는 같은 검색의 결과를 재사용했다. 기존 모든 재료를 전수 재감사했다는 뜻은 아니다. | 기존 한끼 5개에 새 연결 1개로 이 지역 작업 기준 6개. 50개 목표까지 44개 미달. 이번 후보 감사 밖의 모든 음식이 검토·비인기 판정되었다는 뜻이 아니다. 개별 지역·시기의 실제 이용과 완결된 음식 정체성/식사 역할을 더 확인해야 하는 보류 후보는 별도 보존했다. | [CENS_AS_S026](<https://en.wikipedia.org/wiki/Saudi_Arabian_cuisine>) · [CENS_AS_S057](<https://en.wikipedia.org/wiki/Murtabak>) · [CENS_AS_S061](<https://www.arabnews.com/saudi-arabia/pilgrims-relishing-saudi-cuisine-in-makkah-2288461>) · [CENS_AS_S063](<https://en.wikipedia.org/wiki/Saleeg>) · [CENS_AS_S084](<https://en.wikipedia.org/wiki/Harees>) · [CENS_AS_S085](<https://en.wikipedia.org/wiki/Tharid>) |
| [오만 (OM)](#country-OM) | 4→7 | 4→6 | 6 | +2 | 44 | 5/5 · 5URL | 13건 | 국가 요리 문서의 식사·지역·외래 영향 절과 개별 음식/현지 이용 원문을 직접 읽고 동일 다섯 축으로 비교. 검색어는 실제 실행한 탐색이며 각 축의 본문/절 확인에는 같은 검색의 결과를 재사용했다. 기존 모든 재료를 전수 재감사했다는 뜻은 아니다. | 기존 한끼 4개에 새 연결 2개로 이 지역 작업 기준 6개. 50개 목표까지 44개 미달. 이번 후보 감사 밖의 모든 음식이 검토·비인기 판정되었다는 뜻이 아니다. 개별 지역·시기의 실제 이용과 완결된 음식 정체성/식사 역할을 더 확인해야 하는 보류 후보는 별도 보존했다. | [CENS_AS_S027](<https://en.wikipedia.org/wiki/Omani_cuisine>) · [CENS_AS_S052](<https://experienceoman.om/things-to-do-categories/heritage-and-culture-activities>) · [CENS_AS_S070](<https://timesofoman.com/article/122170-eating-out-be-prepared-to-shell-out-more-at-restaurants>) · [CENS_AS_S071](<https://www.omanobserver.om/article/75475/Main/amerat-food-scene-is-coming-alive>) · [CENS_AS_S084](<https://en.wikipedia.org/wiki/Harees>) |
| [피지 (FJ)](#country-FJ) | 4→4 | 3→3 | 3 | +0 | 47 | 5/5 · 3URL | 14건 | 135–147행 및 dishes 196–198행: 식사 시간별 curry/lolo/roti, 도시 외래 영향, fish suruwa·kokoda·lovo. 다섯 축의 동일 절차를 완료했으며 읽은 문단에 등장한 명명 후보와 검색에서 남은 후보를 구분 기록. | SPC PDF 403과 관광청 일부 403을 기록. curry 일반 보급을 모든 특정 fish recipe에 적용하거나 lovo 조리법을 음식 하나로 증량하지 않음. 전체 가능한 음식을 모두 수집했다거나 모든 항목의 현재 전국 빈도를 확정한 것은 아님. | [CENS_OT_S028](<https://en.wikipedia.org/wiki/Fijian_cuisine>) · [CENS_OT_S062](<https://dailynexus.com/2025-05-22/back-to-our-roots-fijian-fish-suruwa/>) · [CENS_OT_S069](<https://specialist.fiji.travel/lessons/introduction-to-fiji-culture-traditions>) |

## 국가별 다섯 축의 판단 추적

아래의 `검토 완료`는 해당 축의 질문을 문서 범위에서 검토했다는 뜻이다. 신규 포함이 0개여도 검토는 완료일 수 있다. 실제 실행 검색어가 빈 배열이면 국가 문서·다른 축의 원문을 사용했으며 별도 검색을 했다고 보완하지 않았다.

<a id="country-KR"></a>

### 한국 (KR)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 비빔밥·국수·찌개·불고기·삼겹살·갈비 등 이름을 기존 한끼와 대조. 마라탕은 별도 현지 이용 근거로 추가했다. | Korea popular foreign foods malatang pasta | [CENS_AS_S001](<https://en.wikipedia.org/wiki/Korean_cuisine>) · [CENS_AS_S039](<https://en.wikipedia.org/wiki/List_of_Korean_dishes>) |
| 지역 식사 | 검토 완료 | 향토 비빔밥·갈비·면·국 계열을 살폈다. 지명만 바뀐 같은 음식은 새 기록으로 증량하지 않았다. | Korea popular foreign foods malatang pasta | [CENS_AS_S001](<https://en.wikipedia.org/wiki/Korean_cuisine>) · [CENS_AS_S039](<https://en.wikipedia.org/wiki/List_of_Korean_dishes>) |
| 정착한 외국 음식 | 검토 완료 | 중국 음식인 마라탕이 한국에서 완결된 식사로 확산했다는 최근 칼럼을 확인해 중국 문화 연결과 한국 식사 이용을 분리했다. | Korea popular foreign foods malatang pasta | [CENS_AS_S028](<https://en.wikipedia.org/wiki/Malatang>) · [CENS_AS_S029](<https://www.koreajoongangdaily.com/bilingual-news/from-hot-pot-to-malatang-kor/12751425>) |
| 현지화 메뉴 | 검토 완료 | 짜장면·짬뽕·돈가스 등 기존 현지화 음식은 유지. 한국 마라탕의 토핑·우유·육수 원료는 기사만으로 고정하지 않았다. | Korea popular foreign foods malatang pasta | [CENS_AS_S001](<https://en.wikipedia.org/wiki/Korean_cuisine>) · [CENS_AS_S039](<https://en.wikipedia.org/wiki/List_of_Korean_dishes>) · [CENS_AS_S029](<https://www.koreajoongangdaily.com/bilingual-news/from-hot-pot-to-malatang-kor/12751425>) |
| 기존 공백 | 검토 완료 | 대추곰·은어죽 같은 기존 명명형에 이번 문서만으로 일상 이용을 부여하지 않았다. 죽·미역국·잡채의 역할도 따로 보류했다. | Korea popular foreign foods malatang pasta | [CENS_AS_S001](<https://en.wikipedia.org/wiki/Korean_cuisine>) · [CENS_AS_S039](<https://en.wikipedia.org/wiki/List_of_Korean_dishes>) |

<a id="country-JP"></a>

### 일본 (JP)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 면·덮밥·냄비·양식 주요 이름을 기존 한끼와 대조하고 인기 분리 찍어 먹는 면인 츠케멘을 추가했다. | Japan popular regional meals tsukemen yoshoku | [CENS_AS_S002](<https://en.wikipedia.org/wiki/Japanese_cuisine>) · [CENS_AS_S040](<https://en.wikipedia.org/wiki/List_of_Japanese_dishes>) · [CENS_AS_S044](<https://en.wikipedia.org/wiki/Tsukemen>) |
| 지역 식사 | 검토 완료 | 호토·지역 면·오코노미야키 등 지역 분류를 점검. 목록에 있다는 사실만으로 모든 지역 변형을 새로 만들지 않았다. | Japan popular regional meals tsukemen yoshoku | [CENS_AS_S002](<https://en.wikipedia.org/wiki/Japanese_cuisine>) · [CENS_AS_S040](<https://en.wikipedia.org/wiki/List_of_Japanese_dishes>) |
| 정착한 외국 음식 | 검토 완료 | 중국 유래 면과 서양식 식사 소개를 살폈다. 개별 파스타를 양식 범주만으로 추가하지 않았다. | Japan popular regional meals tsukemen yoshoku | [CENS_AS_S002](<https://en.wikipedia.org/wiki/Japanese_cuisine>) · [CENS_AS_S040](<https://en.wikipedia.org/wiki/List_of_Japanese_dishes>) |
| 현지화 메뉴 | 검토 완료 | 커리라이스·오므라이스·하야시라이스·함바그는 기존. 츠케멘과 라멘은 별개 구성으로 보존하되 명시된 가족관계만 연결했다. | Japan popular regional meals tsukemen yoshoku | [CENS_AS_S002](<https://en.wikipedia.org/wiki/Japanese_cuisine>) · [CENS_AS_S040](<https://en.wikipedia.org/wiki/List_of_Japanese_dishes>) · [CENS_AS_S044](<https://en.wikipedia.org/wiki/Tsukemen>) |
| 기존 공백 | 검토 완료 | 야키우동의 술집·야식 설명, 타코야키·오니기리 소량 역할을 한끼 빈도로 확대하지 않았다. | Japan popular regional meals tsukemen yoshoku | [CENS_AS_S040](<https://en.wikipedia.org/wiki/List_of_Japanese_dishes>) · [CENS_AS_S043](<https://en.wikipedia.org/wiki/Udon>) · [CENS_AS_S044](<https://en.wikipedia.org/wiki/Tsukemen>) |

<a id="country-CN"></a>

### 중국 (CN)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 두부·고기 볶음·만두·면·훠궈를 대조하고 널리 먹는 마라탕을 추가했다. 일반 볶음밥·면 범주는 독립 조리형으로 세지 않았다. | China popular foreign food sushi Korean barbecue | [CENS_AS_S003](<https://en.wikipedia.org/wiki/Chinese_cuisine>) · [CENS_AS_S028](<https://en.wikipedia.org/wiki/Malatang>) |
| 지역 식사 | 검토 완료 | 쓰촨·충칭 음식과 상하이 딤섬의 역할을 살폈다. 샤오룽바오의 유명함과 충분한 한끼를 구분했다. | China popular foreign food sushi Korean barbecue | [CENS_AS_S003](<https://en.wikipedia.org/wiki/Chinese_cuisine>) · [CENS_AS_S028](<https://en.wikipedia.org/wiki/Malatang>) · [CENS_AS_S045](<https://en.wikipedia.org/wiki/Xiaolongbao>) |
| 정착한 외국 음식 | 검토 완료 | AP의 베이징·상하이 소비자 현장 취재에서 초밥 체인의 현지 인기를 확인했다. 중국 전체 소비율로 환산하지 않았다. | China popular foreign food sushi Korean barbecue | [CENS_AS_S030](<https://apnews.com/article/china-japan-culture-nationalism-consumers-f99fb3ae76f40173e1defc1581e34301>) |
| 현지화 메뉴 | 검토 완료 | 마라탕은 중국 일반형을 그대로 쓰고 일본 초밥 이용은 문화 원산지와 분리했다. 선택형 토핑을 고정 중국 레시피로 바꾸지 않았다. | China popular foreign food sushi Korean barbecue | [CENS_AS_S003](<https://en.wikipedia.org/wiki/Chinese_cuisine>) · [CENS_AS_S028](<https://en.wikipedia.org/wiki/Malatang>) · [CENS_AS_S030](<https://apnews.com/article/china-japan-culture-nationalism-consumers-f99fb3ae76f40173e1defc1581e34301>) |
| 기존 공백 | 검토 완료 | 북경오리·완탕·딤섬의 대표성/명명과 일상 한끼 근거를 구분. 기존 중국식 볶음밥을 모든 볶음밥의 대용 ID로 쓰지 않았다. | China popular foreign food sushi Korean barbecue | [CENS_AS_S003](<https://en.wikipedia.org/wiki/Chinese_cuisine>) · [CENS_AS_S045](<https://en.wikipedia.org/wiki/Xiaolongbao>) |

<a id="country-TW"></a>

### 대만 (TW)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 루로우판·지러우판·우육면·삼배계·철도 도시락 및 볶음요리 이름을 기존 식사와 대조했다. | Taiwan popular pizza sushi local meals | [CENS_AS_S004](<https://en.wikipedia.org/wiki/Taiwanese_cuisine>) · [CENS_AS_S045](<https://en.wikipedia.org/wiki/Xiaolongbao>) |
| 지역 식사 | 검토 완료 | 타이난·신주·완롼 등 지역 이름을 점검했다. 작은 xiaochi나 지역 명물이라는 이유만으로 독립 한끼를 증량하지 않았다. | Taiwan popular pizza sushi local meals | [CENS_AS_S004](<https://en.wikipedia.org/wiki/Taiwanese_cuisine>) · [CENS_AS_S045](<https://en.wikipedia.org/wiki/Xiaolongbao>) |
| 정착한 외국 음식 | 검토 완료 | 대만의 외국 음식 절에서 피자의 현지 대중화를 확인해 추가했다. 일본 음식 연결과 외국 요리 범주를 구분했다. | Taiwan popular pizza sushi local meals | [CENS_AS_S004](<https://en.wikipedia.org/wiki/Taiwanese_cuisine>) |
| 현지화 메뉴 | 검토 완료 | 대만의 현지화 피자 토핑 사례는 가변으로 남기고 별도 고정 조리형을 만들지 않았다. 일본 영향 도시락·면은 기존 기록과 대조했다. | Taiwan popular pizza sushi local meals | [CENS_AS_S004](<https://en.wikipedia.org/wiki/Taiwanese_cuisine>) |
| 기존 공백 | 검토 완료 | 밀크피시 죽의 아침 역할·단자이의 소량·관재판 간식과 한끼를 구분. 기존 16개 식사와 전체 목록의 차이를 유지했다. | Taiwan popular pizza sushi local meals | [CENS_AS_S004](<https://en.wikipedia.org/wiki/Taiwanese_cuisine>) · [CENS_AS_S045](<https://en.wikipedia.org/wiki/Xiaolongbao>) |

<a id="country-VN"></a>

### 베트남 (VN)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 퍼·분류 국수·껌땀·반미·생선/고기 밥 반찬 등 명명형을 기존 식사와 대조했다. | Vietnam popular foreign food pizza sushi local | [CENS_AS_S005](<https://en.wikipedia.org/wiki/Vietnamese_cuisine>) · [CENS_AS_S050](<https://en.wikipedia.org/wiki/Banh_xeo>) |
| 지역 식사 | 검토 완료 | 후에·호이안·중부 국수 및 반쎄오의 지역 변형을 살폈다. 변형 이름과 지역명만으로 중복 기록을 만들지 않았다. | Vietnam popular foreign food pizza sushi local | [CENS_AS_S005](<https://en.wikipedia.org/wiki/Vietnamese_cuisine>) · [CENS_AS_S050](<https://en.wikipedia.org/wiki/Banh_xeo>) |
| 정착한 외국 음식 | 검토 완료 | 2019년 현지 매체의 호찌민·하노이 피자 이용을 확인해 도시·연도 범위를 명시했다. | Vietnam popular foreign food pizza sushi local | [CENS_AS_S031](<https://news.tuoitre.vn/when-cheese-meets-fish-sauce-on-top-of-a-pizza-in-saigon-10352745.htm>) |
| 현지화 메뉴 | 검토 완료 | 피시소스 등 피자 토핑 현지화는 선택 가능 변형으로 기록하고 일반 피자의 필수 재료로 강제하지 않았다. | Vietnam popular foreign food pizza sushi local | [CENS_AS_S005](<https://en.wikipedia.org/wiki/Vietnamese_cuisine>) · [CENS_AS_S031](<https://news.tuoitre.vn/when-cheese-meets-fish-sauce-on-top-of-a-pizza-in-saigon-10352745.htm>) |
| 기존 공백 | 검토 완료 | 반꾸온·반베오·춘권 및 반쎄오의 식사/간식 분량 공백을 보류. 지역 목록을 일상 빈도 표로 해석하지 않았다. | Vietnam popular foreign food pizza sushi local | [CENS_AS_S005](<https://en.wikipedia.org/wiki/Vietnamese_cuisine>) · [CENS_AS_S050](<https://en.wikipedia.org/wiki/Banh_xeo>) |

<a id="country-TH"></a>

### 태국 (TH)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 팟타이·볶음밥·면·국/커리·닭밥 등 이미 확인한 일상 식사 이름을 재대조했다. | Thailand popular foreign food pizza Korean | [CENS_AS_S006](<https://en.wikipedia.org/wiki/Thai_cuisine>) · [CENS_AS_S046](<https://en.wikipedia.org/wiki/Massaman_curry>) |
| 지역 식사 | 검토 완료 | 북부·남부·이산 계열을 검토했다. 마사만의 세계 명성과 켕노마이의 이산 존재를 태국 일상 이용으로 확대하지 않았다. | Thailand popular foreign food pizza Korean | [CENS_AS_S006](<https://en.wikipedia.org/wiki/Thai_cuisine>) · [CENS_AS_S046](<https://en.wikipedia.org/wiki/Massaman_curry>) · [CENS_AS_S078](<https://en.wikipedia.org/wiki/Keng_no_mai>) |
| 정착한 외국 음식 | 검토 완료·채택할 새 후보 없음 | 일본 음식의 태국 확산 및 기존 초밥·라멘을 점검했다. 피자·버거를 외국 음식 전반의 인기로 복사할 새 근거는 확보하지 못했다. | Thailand popular foreign food pizza Korean | [CENS_AS_S002](<https://en.wikipedia.org/wiki/Japanese_cuisine>) · [CENS_AS_S006](<https://en.wikipedia.org/wiki/Thai_cuisine>) |
| 현지화 메뉴 | 검토 완료 | 타이 수키·중국 영향 볶음면 등 기존 현지형을 점검. 외국의 원형에 태국 재료를 덮어쓰지 않았다. | Thailand popular foreign food pizza Korean | [CENS_AS_S006](<https://en.wikipedia.org/wiki/Thai_cuisine>) |
| 기존 공백 | 검토 완료 | 마사만·카오목·카오얌·채소 반찬·꼬치의 이용/분량 공백을 기록했다. 추가 0개는 미조사나 비인기 판정이 아니다. | Thailand popular foreign food pizza Korean | [CENS_AS_S006](<https://en.wikipedia.org/wiki/Thai_cuisine>) · [CENS_AS_S046](<https://en.wikipedia.org/wiki/Massaman_curry>) · [CENS_AS_S078](<https://en.wikipedia.org/wiki/Keng_no_mai>) |

<a id="country-ID"></a>

### 인도네시아 (ID)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 나시고렝·렌당·소토·박소·구덱·미고렝 등과 mee rebus의 인도네시아 이용을 대조했다. | Indonesia popular foreign food pizza Japanese katsu | [CENS_AS_S007](<https://en.wikipedia.org/wiki/Indonesian_cuisine>) · [CENS_AS_S048](<https://en.wikipedia.org/wiki/Mee_rebus>) · [CENS_AS_S072](<https://en.wikipedia.org/wiki/Mie_goreng>) |
| 지역 식사 | 검토 완료 | 자바·수마트라·동부의 쌀/수프/채소/육류 계열을 살폈다. 티모르 katemak 등 이름만 확인된 후보는 보류했다. | Indonesia popular foreign food pizza Japanese katsu | [CENS_AS_S007](<https://en.wikipedia.org/wiki/Indonesian_cuisine>) · [CENS_AS_S048](<https://en.wikipedia.org/wiki/Mee_rebus>) · [CENS_AS_S072](<https://en.wikipedia.org/wiki/Mie_goreng>) |
| 정착한 외국 음식 | 검토 완료 | 일본 요리의 자카르타 라멘 확산과 오코노미야키 street fare 인기를 확인했다. 일본 음식 전체의 인기를 초밥·치킨카츠로 확장하지 않았다. | Indonesia popular foreign food pizza Japanese katsu | [CENS_AS_S002](<https://en.wikipedia.org/wiki/Japanese_cuisine>) |
| 현지화 메뉴 | 검토 완료 | 중국 영향 cap cai·인도네시아 mie goreng을 기존형과 대조. 새 차용 음식의 토핑을 현지 국가에서 추정하지 않았다. | Indonesia popular foreign food pizza Japanese katsu | [CENS_AS_S007](<https://en.wikipedia.org/wiki/Indonesian_cuisine>) · [CENS_AS_S072](<https://en.wikipedia.org/wiki/Mie_goreng>) |
| 기존 공백 | 검토 완료 | savory murtabak의 starter와 martabak manis의 단맛 간식을 구분. 일본 단품의 한끼 분량 공백을 기록했다. | Indonesia popular foreign food pizza Japanese katsu | [CENS_AS_S007](<https://en.wikipedia.org/wiki/Indonesian_cuisine>) · [CENS_AS_S057](<https://en.wikipedia.org/wiki/Murtabak>) · [CENS_AS_S072](<https://en.wikipedia.org/wiki/Mie_goreng>) |

<a id="country-MY"></a>

### 말레이시아 (MY)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 나시르막·락사·밥·면·닭고기·돼지갈비탕 계열을 대조하고 mee rebus·chicken chop을 추가했다. | Malaysia popular Japanese Korean western meals locals | [CENS_AS_S008](<https://en.wikipedia.org/wiki/Malaysian_cuisine>) · [CENS_AS_S048](<https://en.wikipedia.org/wiki/Mee_rebus>) · [CENS_AS_S059](<https://en.wikipedia.org/wiki/Chicken_chop>) |
| 지역 식사 | 검토 완료 | 반도 남부 nasi ambeng과 지역 쌀·면을 검토. 남부 공동 식사 문맥을 유지하고 전국 섭취 빈도로 확대하지 않았다. | Malaysia popular Japanese Korean western meals locals | [CENS_AS_S008](<https://en.wikipedia.org/wiki/Malaysian_cuisine>) |
| 정착한 외국 음식 | 검토 완료 | 서양식 chicken chop이 말레이시아에서 흔한 점심·저녁 메뉴임을 확인했다. | Malaysia popular Japanese Korean western meals locals | [CENS_AS_S008](<https://en.wikipedia.org/wiki/Malaysian_cuisine>) · [CENS_AS_S059](<https://en.wikipedia.org/wiki/Chicken_chop>) |
| 현지화 메뉴 | 검토 완료 | 현지 chicken chop은 닭고기 핵심과 소스 선택을 분리했다. fried/grilled·소스 종류가 다른 것을 하나의 필수 배합으로 합치지 않았다. | Malaysia popular Japanese Korean western meals locals | [CENS_AS_S059](<https://en.wikipedia.org/wiki/Chicken_chop>) |
| 기존 공백 | 검토 완료 | 로티차나이의 말레이시아 아침 이용과 싱가포르 supper를 구분. murtabak·nasi dagang·간식의 역할을 보류했다. | Malaysia popular Japanese Korean western meals locals | [CENS_AS_S008](<https://en.wikipedia.org/wiki/Malaysian_cuisine>) · [CENS_AS_S047](<https://en.wikipedia.org/wiki/Roti_canai>) · [CENS_AS_S057](<https://en.wikipedia.org/wiki/Murtabak>) |

<a id="country-IN"></a>

### 인도 (IN)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 쌀·달·채소·고기·도사와 지역 밥을 대조. 일반 biryani를 추가하되 Hyderabadi 기존형은 가족관계로 묶었다. | India Chinese cuisine manchurian fried rice popular | [CENS_AS_S009](<https://en.wikipedia.org/wiki/Indian_cuisine>) · [CENS_AS_S056](<https://en.wikipedia.org/wiki/Biryani>) · [CENS_AS_S074](<https://en.wikipedia.org/wiki/Hyderabadi_biryani>) |
| 지역 식사 | 검토 완료 | 북부·남부·벵골·하이데라바드 등의 지역 목록을 살폈다. 같은 음식의 지역명만으로 수를 증량하지 않았다. | India Chinese cuisine manchurian fried rice popular | [CENS_AS_S009](<https://en.wikipedia.org/wiki/Indian_cuisine>) · [CENS_AS_S074](<https://en.wikipedia.org/wiki/Hyderabadi_biryani>) |
| 정착한 외국 음식 | 검토 완료 | 인도 중국 요리의 정착과 인기 명명형을 확인했다. 중국의 전통 음식이라고 문화 출처를 잘못 붙이지 않았다. | India Chinese cuisine manchurian fried rice popular | [CENS_AS_S032](<https://en.wikipedia.org/wiki/Indian_Chinese_cuisine>) · [CENS_AS_S058](<https://en.wikipedia.org/wiki/Manchurian_(dish)>) · [CENS_AS_S073](<https://en.wikipedia.org/wiki/Chilli_chicken>) |
| 현지화 메뉴 | 검토 완료 | 치킨·콜리플라워 Manchurian은 각각 그레이비 주식형, chilli chicken은 소스 식사형으로 구분. 드라이 안주형은 별도로 제외했다. | India Chinese cuisine manchurian fried rice popular | [CENS_AS_S032](<https://en.wikipedia.org/wiki/Indian_Chinese_cuisine>) · [CENS_AS_S058](<https://en.wikipedia.org/wiki/Manchurian_(dish)>) · [CENS_AS_S073](<https://en.wikipedia.org/wiki/Chilli_chicken>) |
| 기존 공백 | 검토 완료 | chilli paneer·마늘/생강 치킨·Hakka noodles 등 목록만 확인된 조리형과 전채·수프의 역할 공백을 기록했다. | India Chinese cuisine manchurian fried rice popular | [CENS_AS_S032](<https://en.wikipedia.org/wiki/Indian_Chinese_cuisine>) · [CENS_AS_S058](<https://en.wikipedia.org/wiki/Manchurian_(dish)>) |

<a id="country-LK"></a>

### 스리랑카 (LK)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | rice and curry·kottu·hoppers를 재대조하고 Babath와 Sri Lankan Malay satay의 식사 이용을 추가했다. | Sri Lanka popular Chinese food fried rice kottu · "Sri Lanka" "satay" "staple" | [CENS_AS_S010](<https://en.wikipedia.org/wiki/Sri_Lankan_cuisine>) · [CENS_AS_S067](<https://en.wikipedia.org/wiki/Satay>) |
| 지역 식사 | 검토 완료 | Moor·Malay·북부 음식 맥락을 분리. Malay 공동 식사/행사 범위를 전국 일일 빈도로 확대하지 않았다. | Sri Lanka popular Chinese food fried rice kottu · "Sri Lanka" "satay" "staple" | [CENS_AS_S010](<https://en.wikipedia.org/wiki/Sri_Lankan_cuisine>) · [CENS_AS_S067](<https://en.wikipedia.org/wiki/Satay>) |
| 정착한 외국 음식 | 검토 완료 | 중국식 볶음밥과 Malay 영향 음식을 검토. 기존 Indonesian mie goreng을 Sri Lankan mee goreng과 자동 동일시하지 않았다. | Sri Lanka popular Chinese food fried rice kottu · "Sri Lanka" "satay" "staple" | [CENS_AS_S010](<https://en.wikipedia.org/wiki/Sri_Lankan_cuisine>) · [CENS_AS_S072](<https://en.wikipedia.org/wiki/Mie_goreng>) |
| 현지화 메뉴 | 검토 완료 | 스리랑카 satay의 문화적 정착과 기존 일반 satay 기록의 범위를 점검. 지역 다른 면 조리형은 보류했다. | Sri Lanka popular Chinese food fried rice kottu · "Sri Lanka" "satay" "staple" | [CENS_AS_S010](<https://en.wikipedia.org/wiki/Sri_Lankan_cuisine>) · [CENS_AS_S067](<https://en.wikipedia.org/wiki/Satay>) · [CENS_AS_S072](<https://en.wikipedia.org/wiki/Mie_goreng>) |
| 기존 공백 | 검토 완료 | kiribath·lamprais의 의례/특별 준비, pittu·roti의 단품, 수프·커리 소스의 역할을 구분해 낮은 수를 임의 채우지 않았다. | Sri Lanka popular Chinese food fried rice kottu · "Sri Lanka" "satay" "staple" | [CENS_AS_S010](<https://en.wikipedia.org/wiki/Sri_Lankan_cuisine>) |

<a id="country-IT"></a>

### 이탈리아 (IT)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 가정식·평범한 재료 중심의 기존 pasta/risotto 식사를 재검토. 이름만 다른 파스타 형태는 새 식사 수로 삼지 않음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S001](<https://en.wikipedia.org/wiki/Italian_cuisine>) · [CENS_EU_S029](<https://www.foodaffairs.it/2024/06/13/dopo-pizza-e-hamburger-il-sushi-e-il-cibo-preferito-dagli-italiani-da-ordinare-ecco-identikit-preferenze-e-curiosita-dei-consumatori/>) · [CENS_EU_S057](<https://en.wikipedia.org/wiki/Minestrone>) |
| 지역 식사 | 검토 완료 | Emilia-Romagna의 filled pasta·piadina·ragù 메뉴를 후보화. 구체 속·소스 검증을 마친 항목만 기존 식사 유지. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S001](<https://en.wikipedia.org/wiki/Italian_cuisine>) · [CENS_EU_S029](<https://www.foodaffairs.it/2024/06/13/dopo-pizza-e-hamburger-il-sushi-e-il-cibo-preferito-dagli-italiani-da-ordinare-ecco-identikit-preferenze-e-curiosita-dei-consumatori/>) · [CENS_EU_S057](<https://en.wikipedia.org/wiki/Minestrone>) |
| 정착한 외국 음식 | 검토 완료 | 주문·설문에서 sushi와 hamburger 이용을 확인해 기존 공용 ID를 연결. | Italy sushi kebab popular meals local · Italy sushi kebab popular Italians meals | [CENS_EU_S001](<https://en.wikipedia.org/wiki/Italian_cuisine>) · [CENS_EU_S029](<https://www.foodaffairs.it/2024/06/13/dopo-pizza-e-hamburger-il-sushi-e-il-cibo-preferito-dagli-italiani-da-ordinare-ecco-identikit-preferenze-e-curiosita-dei-consumatori/>) · [CENS_EU_S057](<https://en.wikipedia.org/wiki/Minestrone>) |
| 현지화 메뉴 | 검토 완료 | Nigiri·uramaki 주문명을 이탈리아 고유 레시피로 만들지 않음. 일반 sushi와 계열 검증 전 별도 증량 보류. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S001](<https://en.wikipedia.org/wiki/Italian_cuisine>) · [CENS_EU_S029](<https://www.foodaffairs.it/2024/06/13/dopo-pizza-e-hamburger-il-sushi-e-il-cibo-preferito-dagli-italiani-da-ordinare-ecco-identikit-preferenze-e-curiosita-dei-consumatori/>) · [CENS_EU_S057](<https://en.wikipedia.org/wiki/Minestrone>) |
| 기존 공백 | 검토 완료 | Minestrone의 primo와 Liguria 변형을 추가 읽었으나 단독 친숙한 한끼 역할을 새로 확정하지 못함. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S001](<https://en.wikipedia.org/wiki/Italian_cuisine>) · [CENS_EU_S029](<https://www.foodaffairs.it/2024/06/13/dopo-pizza-e-hamburger-il-sushi-e-il-cibo-preferito-dagli-italiani-da-ordinare-ecco-identikit-preferenze-e-curiosita-dei-consumatori/>) · [CENS_EU_S057](<https://en.wikipedia.org/wiki/Minestrone>) |

<a id="country-FR"></a>

### 프랑스 (FR)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | Pot-au-feu·blanquette 등 메인과 기존 지역 메뉴를 대조. 소스·치즈는 한끼에서 분리. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S002](<https://en.wikipedia.org/wiki/French_cuisine>) · [CENS_EU_S063](<https://en.wikipedia.org/wiki/Moules-frites>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) |
| 지역 식사 | 검토 완료 | Alsace/Lorraine·Brittany·Bourgogne 후보와 북부 moules-frites를 점검. 후자는 식당 메인 근거로 새 연결. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S002](<https://en.wikipedia.org/wiki/French_cuisine>) · [CENS_EU_S063](<https://en.wikipedia.org/wiki/Moules-frites>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) |
| 정착한 외국 음식 | 검토 완료 | 기존 pizza·hamburger 외에 명시적으로 인기 있는 döner 이용을 연결. | France couscous favourite dish | [CENS_EU_S002](<https://en.wikipedia.org/wiki/French_cuisine>) · [CENS_EU_S063](<https://en.wikipedia.org/wiki/Moules-frites>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) |
| 현지화 메뉴 | 검토 완료 | Sandwich grec의 현지화는 확인하되 별도 구성 기록을 만들지 않고 일반 döner 명칭 범위에만 연결. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S002](<https://en.wikipedia.org/wiki/French_cuisine>) · [CENS_EU_S063](<https://en.wikipedia.org/wiki/Moules-frites>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) |
| 기존 공백 | 검토 완료 | Couscous 일반형의 과거 정체성 보류를 유지하며 이탈리아 fish couscous로 잘못 대응하지 않음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S002](<https://en.wikipedia.org/wiki/French_cuisine>) · [CENS_EU_S063](<https://en.wikipedia.org/wiki/Moules-frites>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) |

<a id="country-ES"></a>

### 스페인 (ES)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 국가 meal routines와 가정 소비 범주를 분리. 이미 확인된 tortilla/paella 등은 기존 근거와 대조. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S003](<https://en.wikipedia.org/wiki/Spanish_cuisine>) · [CENS_EU_S030](<https://cadenaser.com/nacional/2025/01/30/estos-son-los-15-platos-mas-consumidos-en-los-hogares-espanoles-y-hay-pelea-por-el-cuarto-puesto-cadena-ser/>) |
| 지역 식사 | 검토 완료 | 전국 일률 메뉴가 아닌 여러 코스·타파스 역할을 확인. regional 요리 이름을 가정 조사 범주로 치환하지 않음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S003](<https://en.wikipedia.org/wiki/Spanish_cuisine>) · [CENS_EU_S030](<https://cadenaser.com/nacional/2025/01/30/estos-son-los-15-platos-mas-consumidos-en-los-hogares-espanoles-y-hay-pelea-por-el-cuarto-puesto-cadena-ser/>) |
| 정착한 외국 음식 | 검토 완료 | 가정/배달 기사에서 pizza·hamburger·sushi·ramen·pad Thai의 현지 식사 이용을 확인. | Spain foreign food sushi pizza popular | [CENS_EU_S003](<https://en.wikipedia.org/wiki/Spanish_cuisine>) · [CENS_EU_S030](<https://cadenaser.com/nacional/2025/01/30/estos-son-los-15-platos-mas-consumidos-en-los-hogares-espanoles-y-hay-pelea-por-el-cuarto-puesto-cadena-ser/>) |
| 현지화 메뉴 | 검토 완료 | Gyoza·poke 등 추가 이름은 현재 특정 구성 또는 독립 한끼 역할 불명확. 배달 범주만으로 현지형 생성하지 않음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S003](<https://en.wikipedia.org/wiki/Spanish_cuisine>) · [CENS_EU_S030](<https://cadenaser.com/nacional/2025/01/30/estos-son-los-15-platos-mas-consumidos-en-los-hogares-espanoles-y-hay-pelea-por-el-cuarto-puesto-cadena-ser/>) |
| 기존 공백 | 검토 완료 | Lentils·macaroni·chicken breast 등 조사 범주를 정확한 Wiki 레시피에 맞추는 공백이 남음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S003](<https://en.wikipedia.org/wiki/Spanish_cuisine>) · [CENS_EU_S030](<https://cadenaser.com/nacional/2025/01/30/estos-son-los-15-platos-mas-consumidos-en-los-hogares-espanoles-y-hay-pelea-por-el-cuarto-puesto-cadena-ser/>) |

<a id="country-PT"></a>

### 포르투갈 (PT)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 점심·저녁의 caldo verde·bacalhau·고기 식사 후보를 검토. 원료 범주와 음식명을 구분. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S004](<https://en.wikipedia.org/wiki/Portuguese_cuisine>) · [CENS_EU_S031](<https://www.nit.pt/comida/restaurantes/testes-de-gravidez-hamburgueres-e-pizzas-top-pedidos-a-glovo>) |
| 지역 식사 | 검토 완료 | Bairrada leitão·chanfana·francesinha 등 지역 메뉴를 기존 구성과 대조. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S004](<https://en.wikipedia.org/wiki/Portuguese_cuisine>) · [CENS_EU_S031](<https://www.nit.pt/comida/restaurantes/testes-de-gravidez-hamburgueres-e-pizzas-top-pedidos-a-glovo>) |
| 정착한 외국 음식 | 검토 완료 | 30개 도시의 플랫폼 기록에서 pizza와 hamburger 식사 이용을 확인. | Portugal sushi pizza popular meals · Portugal sushi hamburgers pizza most ordered | [CENS_EU_S004](<https://en.wikipedia.org/wiki/Portuguese_cuisine>) · [CENS_EU_S031](<https://www.nit.pt/comida/restaurantes/testes-de-gravidez-hamburgueres-e-pizzas-top-pedidos-a-glovo>) |
| 현지화 메뉴 | 검토 완료 | Sushi 제공 언급은 있으나 인기 식사로 볼 별도 근거가 부족. 구체 fried chicken/nuggets형도 생성 보류. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S004](<https://en.wikipedia.org/wiki/Portuguese_cuisine>) · [CENS_EU_S031](<https://www.nit.pt/comida/restaurantes/testes-de-gravidez-hamburgueres-e-pizzas-top-pedidos-a-glovo>) |
| 기존 공백 | 검토 완료 | 2020 봉쇄기 배달 표본의 시기 제한이 남고 일반 bacalhau 범주의 세부 조리형 검증이 더 필요. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S004](<https://en.wikipedia.org/wiki/Portuguese_cuisine>) · [CENS_EU_S031](<https://www.nit.pt/comida/restaurantes/testes-de-gravidez-hamburgueres-e-pizzas-top-pedidos-a-glovo>) |

<a id="country-DE"></a>

### 독일 (DE)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 기존 schnitzel·Berlin döner와 hamburger 식사 연결을 대조. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S005](<https://en.wikipedia.org/wiki/German_cuisine>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) |
| 지역 식사 | 검토 완료 | 동독의 Soljanka 도입을 별도 지역 후보로 기록. 일반 수프 구성 일치가 미확인. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S005](<https://en.wikipedia.org/wiki/German_cuisine>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) |
| 정착한 외국 음식 | 검토 완료 | 명시된 정착 pizza와 널리 제공되는 sushi·gyros를 공용 ID로 연결. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S005](<https://en.wikipedia.org/wiki/German_cuisine>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) |
| 현지화 메뉴 | 검토 완료 | Berlin식 döner의 풍부한 샐러드·소스 형태는 이미 별도 ID. 일반 döner와 중복 신규 생성하지 않음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S005](<https://en.wikipedia.org/wiki/German_cuisine>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) |
| 기존 공백 | 검토 완료 | Spaghetti는 소스가 정해지지 않은 형태 이름이므로 식사를 발명하지 않음. 식문화 범주 전체 복사도 배제. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S005](<https://en.wikipedia.org/wiki/German_cuisine>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) |

<a id="country-GR"></a>

### 그리스 (GR)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | Taverna·souvlaki·gyros 및 흔한 빠른 식사를 재검토. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S006](<https://en.wikipedia.org/wiki/Greek_cuisine>) · [CENS_EU_S056](<https://en.wikipedia.org/wiki/Spanakopita>) |
| 지역 식사 | 검토 완료 | 그리스 파이와 지역 pastitsada 등을 검토했으나 breakfast·pastry를 점심·저녁으로 자동 전환하지 않음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S006](<https://en.wikipedia.org/wiki/Greek_cuisine>) · [CENS_EU_S056](<https://en.wikipedia.org/wiki/Spanakopita>) |
| 정착한 외국 음식 | 검토 완료 | 인기 fast-food 문맥의 hamburger를 기존 공용 ID로 연결. | Greece international food pizza sushi popular locals | [CENS_EU_S006](<https://en.wikipedia.org/wiki/Greek_cuisine>) · [CENS_EU_S056](<https://en.wikipedia.org/wiki/Spanakopita>) |
| 현지화 메뉴 | 검토 완료 | 수입 영향이 있는 pastitsio/pastitsada/stifado를 별도 신규 외래형으로 중복 생성하지 않음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S006](<https://en.wikipedia.org/wiki/Greek_cuisine>) · [CENS_EU_S056](<https://en.wikipedia.org/wiki/Spanakopita>) |
| 기존 공백 | 검토 완료 | Spanakopita 문서의 Bosnia/Turkey 변형과 기존 Greek 범위를 분리 유지. tiropita·bougatsa의 한끼 공백 유지. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S006](<https://en.wikipedia.org/wiki/Greek_cuisine>) · [CENS_EU_S056](<https://en.wikipedia.org/wiki/Spanakopita>) |

<a id="country-PL"></a>

### 폴란드 (PL)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | Kotlet·zapiekanka·pierogi와 현대 빠른 식사 맥락을 점검. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S007](<https://en.wikipedia.org/wiki/Polish_cuisine>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) · [CENS_EU_S061](<https://en.wikipedia.org/wiki/Fishcake>) |
| 지역 식사 | 검토 완료 | Greater Poland·Lublin·Podlasie·Silesia 명명 후보를 기록. soup/spread를 독립 한끼로 추정하지 않음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S007](<https://en.wikipedia.org/wiki/Polish_cuisine>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) · [CENS_EU_S061](<https://en.wikipedia.org/wiki/Fishcake>) |
| 정착한 외국 음식 | 검토 완료 | hamburger와 인기가 증가한 döner의 현지 이용을 공용 ID에 연결. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S007](<https://en.wikipedia.org/wiki/Polish_cuisine>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) · [CENS_EU_S061](<https://en.wikipedia.org/wiki/Fishcake>) |
| 현지화 메뉴 | 검토 완료 | 폴란드 kotlety rybne는 노르웨이·덴마크 fishcake와 구분한 명명형으로 새 구성 기록. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S007](<https://en.wikipedia.org/wiki/Polish_cuisine>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) · [CENS_EU_S061](<https://en.wikipedia.org/wiki/Fishcake>) |
| 기존 공백 | 검토 완료 | Czernina·forszmak·botwinka 등 기존 비한끼 수프의 역할 공백은 유지. 빵이나 반찬으로 50개를 채우지 않음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S007](<https://en.wikipedia.org/wiki/Polish_cuisine>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) · [CENS_EU_S061](<https://en.wikipedia.org/wiki/Fishcake>) |

<a id="country-UA"></a>

### 우크라이나 (UA)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | borsch·만두·chicken Kyiv 및 현재 현지 주문을 교차 점검. syrup/디저트 이름만으로 배제하지 않고 syrniki는 명시적 점심 이용으로 승격. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S008](<https://en.wikipedia.org/wiki/Ukrainian_cuisine>) · [CENS_EU_S032](<https://english.nv.ua/business/delivery-app-glovo-reveals-most-popular-categories-and-dishes-for-2023-50378902.html>) |
| 지역 식사 | 검토 완료 | 지역 borsch 변형과 Kyiv·Ivano-Frankivsk·Dnipro의 점심 주문 범위를 기록. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S008](<https://en.wikipedia.org/wiki/Ukrainian_cuisine>) · [CENS_EU_S032](<https://english.nv.ua/business/delivery-app-glovo-reveals-most-popular-categories-and-dishes-for-2023-50378902.html>) |
| 정착한 외국 음식 | 검토 완료 | 2023 인기 주문의 pizza·hamburger·sushi를 연결. | Ukraine pizza sushi most popular orders | [CENS_EU_S008](<https://en.wikipedia.org/wiki/Ukrainian_cuisine>) · [CENS_EU_S032](<https://english.nv.ua/business/delivery-app-glovo-reveals-most-popular-categories-and-dishes-for-2023-50378902.html>) |
| 현지화 메뉴 | 검토 완료 | kebab·해산물 spaghetti·risotto를 특정 다른 나라 조리형에 임의 매칭하지 않음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S008](<https://en.wikipedia.org/wiki/Ukrainian_cuisine>) · [CENS_EU_S032](<https://english.nv.ua/business/delivery-app-glovo-reveals-most-popular-categories-and-dishes-for-2023-50378902.html>) |
| 기존 공백 | 검토 완료 | 지역 수프의 정확한 구성 ID·한끼 역할 검증과 전시 전국 대표성의 공백을 남김. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S008](<https://en.wikipedia.org/wiki/Ukrainian_cuisine>) · [CENS_EU_S032](<https://english.nv.ua/business/delivery-app-glovo-reveals-most-popular-categories-and-dishes-for-2023-50378902.html>) |

<a id="country-TR"></a>

### 튀르키예 (TR)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 가정식·esnaf lokantası와 döner·lahmacun·menemen 등을 재검토. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S009](<https://en.wikipedia.org/wiki/Turkish_cuisine>) · [CENS_EU_S044](<https://kurumsal.yemeksepeti.com/en/newsroom/turkeys-most-popular-online-food-ordering-brand-yemeksepeti-mapped-the-flavor-of-2024/>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) |
| 지역 식사 | 검토 완료 | Istanbul 생선빵 등 지역 외식 후보를 기록했으나 새 구성 검증 전 보류. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S009](<https://en.wikipedia.org/wiki/Turkish_cuisine>) · [CENS_EU_S044](<https://kurumsal.yemeksepeti.com/en/newsroom/turkeys-most-popular-online-food-ordering-brand-yemeksepeti-mapped-the-flavor-of-2024/>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) |
| 정착한 외국 음식 | 검토 완료 | 2024 Yemeksepeti의 burger·pizza 인기 식사 이용을 연결. | Turkey hamburger pizza most ordered meals · site:yemeksepeti.com 2025 hamburger pizza siparis · site:yemeksepeti.com/blog 2024 siparis hamburger · site:dailysabah.com 2025 food orders doner pizza hamburger | [CENS_EU_S009](<https://en.wikipedia.org/wiki/Turkish_cuisine>) · [CENS_EU_S044](<https://kurumsal.yemeksepeti.com/en/newsroom/turkeys-most-popular-online-food-ordering-brand-yemeksepeti-mapped-the-flavor-of-2024/>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) |
| 현지화 메뉴 | 검토 완료 | 배달 çiğ köfte를 기존 생고기 조리형에 연결하지 않음. 일반 kebab과 각 지역형을 구분. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S009](<https://en.wikipedia.org/wiki/Turkish_cuisine>) · [CENS_EU_S044](<https://kurumsal.yemeksepeti.com/en/newsroom/turkeys-most-popular-online-food-ordering-brand-yemeksepeti-mapped-the-flavor-of-2024/>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) |
| 기존 공백 | 검토 완료 | kumpir·börek·gözleme 등 명명 음식은 기존 식사 여부를 대조하고 부족한 한끼 근거는 보류 유지. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S009](<https://en.wikipedia.org/wiki/Turkish_cuisine>) · [CENS_EU_S044](<https://kurumsal.yemeksepeti.com/en/newsroom/turkeys-most-popular-online-food-ordering-brand-yemeksepeti-mapped-the-flavor-of-2024/>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) |

<a id="country-GE"></a>

### 조지아 (GE)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 지역별 인기 명명 음식과 기존 메뉴를 대조. Borano는 staple 근거를 얻어 한끼로 승격. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S010](<https://en.wikipedia.org/wiki/Georgian_cuisine>) · [CENS_EU_S045](<https://georgia.travel/adjarian-foods-borano>) |
| 지역 식사 | 검토 완료 | Abkhazia·Adjara·Guria·Imereti 후보를 기록. 아자리 보라노 식사 범위를 지역으로 한정. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S010](<https://en.wikipedia.org/wiki/Georgian_cuisine>) · [CENS_EU_S045](<https://georgia.travel/adjarian-foods-borano>) |
| 정착한 외국 음식 | 검토 완료 | shawarma 검색을 진행했으나 음식 범위와 현지인 식사 이용을 함께 입증할 원문을 확보하지 못함. | Georgia Tbilisi shawarma popular food locals · site:georgia.travel shawarma · site:georgia.travel borano | [CENS_EU_S010](<https://en.wikipedia.org/wiki/Georgian_cuisine>) · [CENS_EU_S045](<https://georgia.travel/adjarian-foods-borano>) |
| 현지화 메뉴 | 검토 완료 | 보라노의 flour/egg 현대 변형은 관광청 이용 자료의 재료 설명이므로 기존 Wiki cheese/ghee 구성에 섞지 않음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S010](<https://en.wikipedia.org/wiki/Georgian_cuisine>) · [CENS_EU_S045](<https://georgia.travel/adjarian-foods-borano>) |
| 기존 공백 | 검토 완료 | Khavitsi·지역 빵/채소요리 및 Christmas Guruli gvezeli의 점심·저녁 역할 공백 유지. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S010](<https://en.wikipedia.org/wiki/Georgian_cuisine>) · [CENS_EU_S045](<https://georgia.travel/adjarian-foods-borano>) |

<a id="country-LB"></a>

### 레바논 (LB)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 콩·쌀·kibbeh·빵·고기·수프·샌드위치 계열을 기존 식사와 대조했다. | Lebanon sushi burger pizza popular locals · Lebanon sushi popular food Reuters · site.thenationalnews.com Lebanon sushi · site.executive-magazine.com sushi Lebanon 2016 · "Sushi nation" "Executive" Lebanon | [CENS_AS_S021](<https://en.wikipedia.org/wiki/Lebanese_cuisine>) · [CENS_AS_S064](<https://en.wikipedia.org/wiki/Shish_taouk>) |
| 지역 식사 | 검토 완료 | 해안 생선 kibbeh와 산지/마을 변형을 살폈다. 재료가 다른 변형을 기존 고기형에 흡수하지 않았다. | Lebanon sushi burger pizza popular locals · Lebanon sushi popular food Reuters · site.thenationalnews.com Lebanon sushi · site.executive-magazine.com sushi Lebanon 2016 · "Sushi nation" "Executive" Lebanon | [CENS_AS_S021](<https://en.wikipedia.org/wiki/Lebanese_cuisine>) |
| 정착한 외국 음식 | 검토 완료 | 2016년 Executive의 복수 운영자·시장 취재에서 Greater Beirut/Mount Lebanon의 sushi 이용을 확인해 시기·지역을 명시했다. | Lebanon sushi burger pizza popular locals · Lebanon sushi popular food Reuters · site.thenationalnews.com Lebanon sushi · site.executive-magazine.com sushi Lebanon 2016 · "Sushi nation" "Executive" Lebanon | [CENS_AS_S069](<https://www.executive-magazine.com/hospitality-tourism/sushi-nation>) |
| 현지화 메뉴 | 검토 완료 | 현지 샌드위치·platter 및 sushi 시장을 구분. 초밥 가게의 현지 소스를 일반 초밥 필수 성분으로 적용하지 않았다. | Lebanon sushi burger pizza popular locals · Lebanon sushi popular food Reuters · site.thenationalnews.com Lebanon sushi · site.executive-magazine.com sushi Lebanon 2016 · "Sushi nation" "Executive" Lebanon | [CENS_AS_S021](<https://en.wikipedia.org/wiki/Lebanese_cuisine>) · [CENS_AS_S064](<https://en.wikipedia.org/wiki/Shish_taouk>) · [CENS_AS_S069](<https://www.executive-magazine.com/hospitality-tourism/sushi-nation>) |
| 기존 공백 | 검토 완료 | shish taouk의 중동 일반 진술과 레바논 개별 이용을 구분. 다양한 스튜·속채운 채소의 명명과 빈도 근거 공백을 남겼다. | Lebanon sushi burger pizza popular locals · Lebanon sushi popular food Reuters · site.thenationalnews.com Lebanon sushi · site.executive-magazine.com sushi Lebanon 2016 · "Sushi nation" "Executive" Lebanon | [CENS_AS_S021](<https://en.wikipedia.org/wiki/Lebanese_cuisine>) · [CENS_AS_S064](<https://en.wikipedia.org/wiki/Shish_taouk>) |

<a id="country-IR"></a>

### 이란 (IR)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 허브 스튜·콩·국·고기·닭구이를 대조. 밥과 먹는다는 역할과 실제 자주 먹는다는 근거는 구분했다. | Iran fast food pizza falafel popular · "Iran" "pizza" "popular" Reuters | [CENS_AS_S022](<https://en.wikipedia.org/wiki/Iranian_cuisine>) · [CENS_AS_S065](<https://en.wikipedia.org/wiki/Gheimeh>) · [CENS_AS_S066](<https://en.wikipedia.org/wiki/Fesenjan>) |
| 지역 식사 | 검토 완료 | Gilan·Kurdish·지역 kebab·쌀요리를 살펴 이름·문화 연결과 개별 일상 이용을 구분했다. | Iran fast food pizza falafel popular · "Iran" "pizza" "popular" Reuters | [CENS_AS_S022](<https://en.wikipedia.org/wiki/Iranian_cuisine>) |
| 정착한 외국 음식 | 검토 완료 | 이란의 피자·fast-food 문화와 널리 먹는 현지 pizza 형을 확인. 일반 피자를 동시에 중복 추가하지 않았다. | Iran fast food pizza falafel popular · "Iran" "pizza" "popular" Reuters | [CENS_AS_S022](<https://en.wikipedia.org/wiki/Iranian_cuisine>) · [CENS_AS_S049](<https://en.wikipedia.org/wiki/Iranian_pizza>) |
| 현지화 메뉴 | 검토 완료 | Iranian pizza의 반죽·치즈와 가변 고기/소스를 분리해 새 조리형으로 기록했다. 문서의 인용 보강 경고는 불확실성으로 보존했다. | Iran fast food pizza falafel popular · "Iran" "pizza" "popular" Reuters | [CENS_AS_S049](<https://en.wikipedia.org/wiki/Iranian_pizza>) |
| 기존 공백 | 검토 완료 | gheimeh의 밥 동반과 fesenjan의 특별 행사 맥락을 평일 빈도로 확대하지 않았다. 지역 kebab·스튜의 추가 근거 공백을 보류했다. | Iran fast food pizza falafel popular · "Iran" "pizza" "popular" Reuters | [CENS_AS_S065](<https://en.wikipedia.org/wiki/Gheimeh>) · [CENS_AS_S066](<https://en.wikipedia.org/wiki/Fesenjan>) |

<a id="country-MA"></a>

### 모로코 (MA)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 점심 tagine·harira 등 기존 식사를 재점검하고 자주 보이는 khanz u-bnin을 명명된 새 후보로 채택. | Morocco tourism bissara couscous everyday pizza popular | [CENS_OT_S001](<https://en.wikipedia.org/wiki/Moroccan_cuisine>) · [CENS_OT_S029](<https://en.wikipedia.org/wiki/Bissara>) |
| 지역 식사 | 검토 완료 | Marrakesh tangia·Fes의 감자튀김 문맥, 계절 bissara를 구별. 기존 maakouda 감사 보류는 그대로. | Morocco tourism bissara couscous everyday pizza popular | [CENS_OT_S001](<https://en.wikipedia.org/wiki/Moroccan_cuisine>) · [CENS_OT_S029](<https://en.wikipedia.org/wiki/Bissara>) |
| 정착한 외국 음식 | 검토 완료 | 북부 bocadillo와 외국 프랜차이즈 유입은 확인했지만 특정 pizza의 현지인 한끼 빈도는 미확인. | Morocco tourism bissara couscous everyday pizza popular | [CENS_OT_S001](<https://en.wikipedia.org/wiki/Moroccan_cuisine>) · [CENS_OT_S029](<https://en.wikipedia.org/wiki/Bissara>) |
| 현지화 메뉴 | 검토 완료 | 모로코 khanz u-bnin 명명형은 확인되나 재료는 not_documented. bocadillo는 개별 조리형 범위를 보류. | Morocco tourism bissara couscous everyday pizza popular | [CENS_OT_S001](<https://en.wikipedia.org/wiki/Moroccan_cuisine>) · [CENS_OT_S029](<https://en.wikipedia.org/wiki/Bissara>) |
| 기존 공백 | 검토 완료 | Bissara의 계절 인기는 확인했지만 한끼 역할 범위가 약함. couscous/maakouda 보류44를 새 ID로 우회하지 않음. | Morocco tourism bissara couscous everyday pizza popular | [CENS_OT_S001](<https://en.wikipedia.org/wiki/Moroccan_cuisine>) · [CENS_OT_S029](<https://en.wikipedia.org/wiki/Bissara>) |

<a id="country-ET"></a>

### 에티오피아 (ET)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | Misir wat의 반복 금식기 식사·Siga wat의 인기와 injera 결합을 확인하여 승격. | Ethiopia pasta spaghetti popular tibs everyday · Ethiopia misir wat everyday popular vegetarian | [CENS_OT_S002](<https://en.wikipedia.org/wiki/Ethiopian_cuisine>) · [CENS_OT_S030](<https://en.wikipedia.org/wiki/Kitfo>) · [CENS_OT_S072](<https://en.wikipedia.org/wiki/Wat_(food)>) · [CENS_OT_S073](<https://www.metrosouth.health.qld.gov.au/__data/assets/pdf_file/0024/470247/cookbook-chapter-5-main-meals.pdf>) |
| 지역 식사 | 검토 완료 | Amhara wat·Tigray tihlo·Sidama borasaame 등의 명명 문맥과 기존 포함 여부를 대조. | Ethiopia pasta spaghetti popular tibs everyday · Ethiopia misir wat everyday popular vegetarian | [CENS_OT_S002](<https://en.wikipedia.org/wiki/Ethiopian_cuisine>) · [CENS_OT_S030](<https://en.wikipedia.org/wiki/Kitfo>) · [CENS_OT_S072](<https://en.wikipedia.org/wiki/Wat_(food)>) · [CENS_OT_S073](<https://www.metrosouth.health.qld.gov.au/__data/assets/pdf_file/0024/470247/cookbook-chapter-5-main-meals.pdf>) |
| 정착한 외국 음식 | 검토 완료 | Pasta가 농촌까지 인기라는 문장은 확인했지만 음식군만으로 spaghetti 메뉴를 생성하지 않음. | Ethiopia pasta spaghetti popular tibs everyday · Ethiopia misir wat everyday popular vegetarian | [CENS_OT_S002](<https://en.wikipedia.org/wiki/Ethiopian_cuisine>) · [CENS_OT_S030](<https://en.wikipedia.org/wiki/Kitfo>) · [CENS_OT_S072](<https://en.wikipedia.org/wiki/Wat_(food)>) · [CENS_OT_S073](<https://www.metrosouth.health.qld.gov.au/__data/assets/pdf_file/0024/470247/cookbook-chapter-5-main-meals.pdf>) |
| 현지화 메뉴 | 검토 완료 | 외래 pasta의 현지 소스·구성 조합은 읽은 문단에 없음. 독립 식사 이름 확인이 필요. | Ethiopia pasta spaghetti popular tibs everyday · Ethiopia misir wat everyday popular vegetarian | [CENS_OT_S002](<https://en.wikipedia.org/wiki/Ethiopian_cuisine>) · [CENS_OT_S030](<https://en.wikipedia.org/wiki/Kitfo>) · [CENS_OT_S072](<https://en.wikipedia.org/wiki/Wat_(food)>) · [CENS_OT_S073](<https://www.metrosouth.health.qld.gov.au/__data/assets/pdf_file/0024/470247/cookbook-chapter-5-main-meals.pdf>) |
| 기존 공백 | 검토 완료 | Doro wat와 Kitfo는 특별행사 이용을 구분. 국가 대표라는 이유로 일반 식사 수에 넣지 않음. | Ethiopia pasta spaghetti popular tibs everyday · Ethiopia misir wat everyday popular vegetarian | [CENS_OT_S002](<https://en.wikipedia.org/wiki/Ethiopian_cuisine>) · [CENS_OT_S030](<https://en.wikipedia.org/wiki/Kitfo>) · [CENS_OT_S072](<https://en.wikipedia.org/wiki/Wat_(food)>) · [CENS_OT_S073](<https://www.metrosouth.health.qld.gov.au/__data/assets/pdf_file/0024/470247/cookbook-chapter-5-main-meals.pdf>) |

<a id="country-NG"></a>

### 나이지리아 (NG)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | rice/bean main meals를 검토하고 Nigeria jollof를 기존 일반형으로 승격. | Nigeria instant noodles indomie popular meals | [CENS_OT_S003](<https://en.wikipedia.org/wiki/Nigerian_cuisine>) · [CENS_OT_S031](<https://en.wikipedia.org/wiki/Jollof_rice>) |
| 지역 식사 | 검토 완료 | 북서부 pate·Delta banga rice·Yoruba bean meals의 명명 범위를 기존 항목과 대조. | Nigeria instant noodles indomie popular meals | [CENS_OT_S003](<https://en.wikipedia.org/wiki/Nigerian_cuisine>) · [CENS_OT_S031](<https://en.wikipedia.org/wiki/Jollof_rice>) |
| 정착한 외국 음식 | 검토 완료 | fried rice·기존 chicken shawarma를 확인 범위로 분리. Indomie 브랜드 검색만으로 특정 식사 레코드를 만들지 않음. | Nigeria instant noodles indomie popular meals | [CENS_OT_S003](<https://en.wikipedia.org/wiki/Nigerian_cuisine>) · [CENS_OT_S031](<https://en.wikipedia.org/wiki/Jollof_rice>) |
| 현지화 메뉴 | 검토 완료 | Nigerian fried rice는 단백질 가변; Ghana형이나 양저우형을 복사하지 않고 별도 구성 검증이 필요. | Nigeria instant noodles indomie popular meals | [CENS_OT_S003](<https://en.wikipedia.org/wiki/Nigerian_cuisine>) · [CENS_OT_S031](<https://en.wikipedia.org/wiki/Jollof_rice>) |
| 기존 공백 | 검토 완료 | 이미 한끼인 soups·rice와 전체에만 있는 bean dishes를 구분. 단순 국가 목록을 추가 이용 근거로 간주하지 않음. | Nigeria instant noodles indomie popular meals | [CENS_OT_S003](<https://en.wikipedia.org/wiki/Nigerian_cuisine>) · [CENS_OT_S031](<https://en.wikipedia.org/wiki/Jollof_rice>) |

<a id="country-GH"></a>

### 가나 (GH)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 주식+수프/스튜 식사 구조와 기존 22개 연결을 대조. Ampesie는 지역 주식 식사로 승격. | Ghana kenkey ampesie popular meals shawarma · site.wikipedia.org Ghana "Ampesie" popular · Ghana ampesie common meal Ghana tourism | [CENS_OT_S004](<https://en.wikipedia.org/wiki/Ghanaian_cuisine>) · [CENS_OT_S032](<https://gna.org.gh/2024/03/millet-kenkey-the-new-variant-for-kenkey-lovers/>) · [CENS_OT_S083](<https://ghanaculture.gov.gh/regional-representation-and-diversity/>) |
| 지역 식사 | 검토 완료 | 공공 문화기관이 Brong Ahafo/Bono East ampesi, 북부/Volta/Accra 주식을 구체 명시. | Ghana kenkey ampesie popular meals shawarma · site.wikipedia.org Ghana "Ampesie" popular · Ghana ampesie common meal Ghana tourism | [CENS_OT_S004](<https://en.wikipedia.org/wiki/Ghanaian_cuisine>) · [CENS_OT_S032](<https://gna.org.gh/2024/03/millet-kenkey-the-new-variant-for-kenkey-lovers/>) · [CENS_OT_S083](<https://ghanaculture.gov.gh/regional-representation-and-diversity/>) |
| 정착한 외국 음식 | 검토 완료 | Ghanaian fried rice/check check는 기존 수용형. shawarma 검색만으로 새 일반 외래 음식 연결을 확정하지 않음. | Ghana kenkey ampesie popular meals shawarma · site.wikipedia.org Ghana "Ampesie" popular · Ghana ampesie common meal Ghana tourism | [CENS_OT_S004](<https://en.wikipedia.org/wiki/Ghanaian_cuisine>) · [CENS_OT_S032](<https://gna.org.gh/2024/03/millet-kenkey-the-new-variant-for-kenkey-lovers/>) · [CENS_OT_S083](<https://ghanaculture.gov.gh/regional-representation-and-diversity/>) |
| 현지화 메뉴 | 검토 완료 | fried rice 기존 지역형의 가변 단백질을 보존. 국가별 동일 이름을 새 ID로 복제하지 않음. | Ghana kenkey ampesie popular meals shawarma · site.wikipedia.org Ghana "Ampesie" popular · Ghana ampesie common meal Ghana tourism | [CENS_OT_S004](<https://en.wikipedia.org/wiki/Ghanaian_cuisine>) · [CENS_OT_S032](<https://gna.org.gh/2024/03/millet-kenkey-the-new-variant-for-kenkey-lovers/>) · [CENS_OT_S083](<https://ghanaculture.gov.gh/regional-representation-and-diversity/>) |
| 기존 공백 | 검토 완료 | Kenkey 이용은 강하나 보류44 유지. Ampesie의 side component는 stew와 먹는 한끼 문맥으로 제한. | Ghana kenkey ampesie popular meals shawarma · site.wikipedia.org Ghana "Ampesie" popular · Ghana ampesie common meal Ghana tourism | [CENS_OT_S004](<https://en.wikipedia.org/wiki/Ghanaian_cuisine>) · [CENS_OT_S032](<https://gna.org.gh/2024/03/millet-kenkey-the-new-variant-for-kenkey-lovers/>) · [CENS_OT_S083](<https://ghanaculture.gov.gh/regional-representation-and-diversity/>) |

<a id="country-EG"></a>

### 이집트 (EG)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | Koshary/ful/molokhiyya 기존 한끼와 Macarona 가정 staple를 구분하여 후자를 승격. | Egypt popular macarona bechamel shawarma cuisine | [CENS_OT_S005](<https://en.wikipedia.org/wiki/Egyptian_cuisine>) · [CENS_OT_S029](<https://en.wikipedia.org/wiki/Bissara>) · [CENS_OT_S033](<https://en.wikipedia.org/wiki/Macarona_bil-bechamel>) |
| 지역 식사 | 검토 완료 | Alexandrian liver 기존형 외 새 지역별 빈도 근거는 부족. | Egypt popular macarona bechamel shawarma cuisine | [CENS_OT_S005](<https://en.wikipedia.org/wiki/Egyptian_cuisine>) · [CENS_OT_S029](<https://en.wikipedia.org/wiki/Bissara>) · [CENS_OT_S033](<https://en.wikipedia.org/wiki/Macarona_bil-bechamel>) |
| 정착한 외국 음식 | 검토 완료 | Shawarma/kebab/kofta가 국가 요리 예로 나오지만 특정 범위의 일상 이용은 별도로 미확인. | Egypt popular macarona bechamel shawarma cuisine | [CENS_OT_S005](<https://en.wikipedia.org/wiki/Egyptian_cuisine>) · [CENS_OT_S029](<https://en.wikipedia.org/wiki/Bissara>) · [CENS_OT_S033](<https://en.wikipedia.org/wiki/Macarona_bil-bechamel>) |
| 현지화 메뉴 | 검토 완료 | Macarona는 명명된 Egyptian pasta bake, 원본의 typical 고기와 egg를 core로 바꾸지 않음. | Egypt popular macarona bechamel shawarma cuisine | [CENS_OT_S005](<https://en.wikipedia.org/wiki/Egyptian_cuisine>) · [CENS_OT_S029](<https://en.wikipedia.org/wiki/Bissara>) · [CENS_OT_S033](<https://en.wikipedia.org/wiki/Macarona_bil-bechamel>) |
| 기존 공백 | 검토 완료 | Bissara는 주로 breakfast이고 다른 목록 항목은 점심/저녁 또는 친숙성 공백이 남음. | Egypt popular macarona bechamel shawarma cuisine | [CENS_OT_S005](<https://en.wikipedia.org/wiki/Egyptian_cuisine>) · [CENS_OT_S029](<https://en.wikipedia.org/wiki/Bissara>) · [CENS_OT_S033](<https://en.wikipedia.org/wiki/Macarona_bil-bechamel>) |

<a id="country-ZA"></a>

### 남아프리카공화국 (ZA)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 일상 pap+stew 및 기존 bunny chow/bobotie/curry를 재점검. 새 항목 자동 승격 없음. | South Africa sushi popular meals potjiekos | [CENS_OT_S006](<https://en.wikipedia.org/wiki/South_African_cuisine>) · [CENS_OT_S034](<https://en.wikipedia.org/wiki/Potjiekos>) |
| 지역 식사 | 검토 완료 | Cape/Durban·원주민 공동체 구분을 읽고 potjiekos의 역사와 현대 이용을 분리. | South Africa sushi popular meals potjiekos | [CENS_OT_S006](<https://en.wikipedia.org/wiki/South_African_cuisine>) · [CENS_OT_S034](<https://en.wikipedia.org/wiki/Potjiekos>) |
| 정착한 외국 음식 | 검토 완료 | 인도계 음식의 폭넓은 수용은 명시되나 sushi 일반 이용은 이번 읽은 근거로 확정 안 됨. | South Africa sushi popular meals potjiekos | [CENS_OT_S006](<https://en.wikipedia.org/wiki/South_African_cuisine>) · [CENS_OT_S034](<https://en.wikipedia.org/wiki/Potjiekos>) |
| 현지화 메뉴 | 검토 완료 | Durban/Cape curry와 bunny chow 기존 지역형을 유지. 넓은 외래 cuisine를 명명식으로 바꾸지 않음. | South Africa sushi popular meals potjiekos | [CENS_OT_S006](<https://en.wikipedia.org/wiki/South_African_cuisine>) · [CENS_OT_S034](<https://en.wikipedia.org/wiki/Potjiekos>) |
| 기존 공백 | 검토 완료 | Potjiekos는 조리 역사 확인 수준. 현재 한끼 이용 보강 없이 50개 목표용으로 승격하지 않음. | South Africa sushi popular meals potjiekos | [CENS_OT_S006](<https://en.wikipedia.org/wiki/South_African_cuisine>) · [CENS_OT_S034](<https://en.wikipedia.org/wiki/Potjiekos>) |

<a id="country-MX"></a>

### 멕시코 (MX)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 토르티야 기반 taco/torta/tlayuda 및 chilaquiles의 시간대 역할을 대조. | Mexico sushi Chinese food Mexicali popular | [CENS_OT_S007](<https://en.wikipedia.org/wiki/Mexican_cuisine>) · [CENS_OT_S035](<https://en.wikipedia.org/wiki/Chilaquiles>) · [CENS_OT_S064](<https://www.elimparcial.com/mxl/mexicali/2026/06/19/la-tradicion-e-innovacion-marcan-el-sabor-de-los-rollos-de-sushi-en-mexicali/>) |
| 지역 식사 | 검토 완료 | Mexicali sushi 취향을 취재한 기사는 단일 업소 사례여서 지역 전체 빈도로 확대하지 않음. | Mexico sushi Chinese food Mexicali popular | [CENS_OT_S007](<https://en.wikipedia.org/wiki/Mexican_cuisine>) · [CENS_OT_S035](<https://en.wikipedia.org/wiki/Chilaquiles>) · [CENS_OT_S064](<https://www.elimparcial.com/mxl/mexicali/2026/06/19/la-tradicion-e-innovacion-marcan-el-sabor-de-los-rollos-de-sushi-en-mexicali/>) |
| 정착한 외국 음식 | 검토 완료 | sushi·Chinese food를 집중 검색했으나 충분한 직접 범위의 새로운 이용 근거는 미확보. | Mexico sushi Chinese food Mexicali popular | [CENS_OT_S007](<https://en.wikipedia.org/wiki/Mexican_cuisine>) · [CENS_OT_S035](<https://en.wikipedia.org/wiki/Chilaquiles>) · [CENS_OT_S064](<https://www.elimparcial.com/mxl/mexicali/2026/06/19/la-tradicion-e-innovacion-marcan-el-sabor-de-los-rollos-de-sushi-en-mexicali/>) |
| 현지화 메뉴 | 검토 완료 | 현지 sushi의 meat/cheese 토핑 언급은 읽었지만 요리 정체성·일반 구성은 Wikipedia로 별도 확인 필요. | Mexico sushi Chinese food Mexicali popular | [CENS_OT_S007](<https://en.wikipedia.org/wiki/Mexican_cuisine>) · [CENS_OT_S035](<https://en.wikipedia.org/wiki/Chilaquiles>) · [CENS_OT_S064](<https://www.elimparcial.com/mxl/mexicali/2026/06/19/la-tradicion-e-innovacion-marcan-el-sabor-de-los-rollos-de-sushi-en-mexicali/>) |
| 기존 공백 | 검토 완료 | Chilaquiles의 breakfast/brunch 인기는 점심/저녁 조건과 구분. 단순 tortilla 음식군을 새 ID로 증량하지 않음. | Mexico sushi Chinese food Mexicali popular | [CENS_OT_S007](<https://en.wikipedia.org/wiki/Mexican_cuisine>) · [CENS_OT_S035](<https://en.wikipedia.org/wiki/Chilaquiles>) · [CENS_OT_S064](<https://www.elimparcial.com/mxl/mexicali/2026/06/19/la-tradicion-e-innovacion-marcan-el-sabor-de-los-rollos-de-sushi-en-mexicali/>) |

<a id="country-BR"></a>

### 브라질 (BR)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 일상 rice/beans·picadinho와 São Paulo의 common mortadella sandwich를 확인. | Brazil esfiha kibe yakisoba popular meals | [CENS_OT_S008](<https://en.wikipedia.org/wiki/Brazilian_cuisine>) · [CENS_OT_S036](<https://en.wikipedia.org/wiki/Mortadella_sandwich>) · [CENS_OT_S087](<https://en.wikipedia.org/wiki/Mortadella>) |
| 지역 식사 | 검토 완료 | Goiás·Minas·São Paulo 지역 식사를 기존 ID와 대조; mortadella는 São Paulo 범위. | Brazil esfiha kibe yakisoba popular meals | [CENS_OT_S008](<https://en.wikipedia.org/wiki/Brazilian_cuisine>) · [CENS_OT_S036](<https://en.wikipedia.org/wiki/Mortadella_sandwich>) · [CENS_OT_S087](<https://en.wikipedia.org/wiki/Mortadella>) |
| 정착한 외국 음식 | 검토 완료 | sushi/pizza/risotto 기존 연결과 일반 식사 대체 메뉴로 명명된 gnocchi를 확인. 새 gnocchi 연결은 일상 섭취율 주장이 아님. | Brazil esfiha kibe yakisoba popular meals | [CENS_OT_S008](<https://en.wikipedia.org/wiki/Brazilian_cuisine>) · [CENS_OT_S036](<https://en.wikipedia.org/wiki/Mortadella_sandwich>) · [CENS_OT_S087](<https://en.wikipedia.org/wiki/Mortadella>) |
| 현지화 메뉴 | 검토 완료 | 새 mortadella sandwich는 Brazil 전용 명명형. Levant sfiha의 pinenut recipe를 Brazil esfiha에 이식하지 않음. | Brazil esfiha kibe yakisoba popular meals | [CENS_OT_S008](<https://en.wikipedia.org/wiki/Brazilian_cuisine>) · [CENS_OT_S036](<https://en.wikipedia.org/wiki/Mortadella_sandwich>) · [CENS_OT_S087](<https://en.wikipedia.org/wiki/Mortadella>) |
| 기존 공백 | 검토 완료 | 이미 포함된 main 30과 전체 항목을 구분. pasta가 축일에 더 흔하다는 문맥을 보존하고 lasagne 미확인·pastel 감사 보류를 유지. | Brazil esfiha kibe yakisoba popular meals | [CENS_OT_S008](<https://en.wikipedia.org/wiki/Brazilian_cuisine>) · [CENS_OT_S036](<https://en.wikipedia.org/wiki/Mortadella_sandwich>) · [CENS_OT_S087](<https://en.wikipedia.org/wiki/Mortadella>) |

<a id="country-PE"></a>

### 페루 (PE)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 기존 pollo a la brasa/saltado 등과 common Lima butifarra를 확인; salchipapa 추가. | Peru tallarin sopa wantan chifa popular food | [CENS_OT_S009](<https://en.wikipedia.org/wiki/Peruvian_cuisine>) · [CENS_OT_S040](<https://en.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S041](<https://es.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S045](<https://es.wikipedia.org/wiki/Sopa_want%C3%A1n>) · [CENS_OT_S065](<https://en.wikipedia.org/wiki/Butifarra_(sandwich)>) · [CENS_OT_S086](<https://es.wikipedia.org/wiki/Salchicha>) |
| 지역 식사 | 검토 완료 | Lima·연안·북부 seco 지역을 구분하고 같은 명칭의 외국형을 합치지 않음. | Peru tallarin sopa wantan chifa popular food | [CENS_OT_S009](<https://en.wikipedia.org/wiki/Peruvian_cuisine>) · [CENS_OT_S040](<https://en.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S041](<https://es.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S045](<https://es.wikipedia.org/wiki/Sopa_want%C3%A1n>) · [CENS_OT_S065](<https://en.wikipedia.org/wiki/Butifarra_(sandwich)>) · [CENS_OT_S086](<https://es.wikipedia.org/wiki/Salchicha>) |
| 정착한 외국 음식 | 검토 완료 | Chifa 계열은 기존 chaufa/saltado/chijaukai/aeropuerto와 새 wantán 후보를 비교. | Peru tallarin sopa wantan chifa popular food | [CENS_OT_S009](<https://en.wikipedia.org/wiki/Peruvian_cuisine>) · [CENS_OT_S040](<https://en.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S041](<https://es.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S045](<https://es.wikipedia.org/wiki/Sopa_want%C3%A1n>) · [CENS_OT_S065](<https://en.wikipedia.org/wiki/Butifarra_(sandwich)>) · [CENS_OT_S086](<https://es.wikipedia.org/wiki/Salchicha>) |
| 현지화 메뉴 | 검토 완료 | Sopa wantán 구성·인기는 확인됐지만 단독 main 역할 공백으로 보류. Salchipapa의 현지 변형은 공통형 토핑에 합산 안 함. | Peru tallarin sopa wantan chifa popular food | [CENS_OT_S009](<https://en.wikipedia.org/wiki/Peruvian_cuisine>) · [CENS_OT_S040](<https://en.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S041](<https://es.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S045](<https://es.wikipedia.org/wiki/Sopa_want%C3%A1n>) · [CENS_OT_S065](<https://en.wikipedia.org/wiki/Butifarra_(sandwich)>) · [CENS_OT_S086](<https://es.wikipedia.org/wiki/Salchicha>) |
| 기존 공백 | 검토 완료 | Butifarra는 전체에만 있던 기존 ID 승격. 타국 sausage와 혼동 안 함. Papa huancaína·tiradito의 starter 역할 공백 유지. | Peru tallarin sopa wantan chifa popular food | [CENS_OT_S009](<https://en.wikipedia.org/wiki/Peruvian_cuisine>) · [CENS_OT_S040](<https://en.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S041](<https://es.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S045](<https://es.wikipedia.org/wiki/Sopa_want%C3%A1n>) · [CENS_OT_S065](<https://en.wikipedia.org/wiki/Butifarra_(sandwich)>) · [CENS_OT_S086](<https://es.wikipedia.org/wiki/Salchicha>) |

<a id="country-AR"></a>

### 아르헨티나 (AR)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 일상 메뉴의 puchero/locro/pasta를 읽고 gnocchi의 explicit popularity로 새 일반형 연결. | Argentina ñoquis ravioles pasta domingo | [CENS_OT_S010](<https://en.wikipedia.org/wiki/Argentine_cuisine>) · [CENS_OT_S037](<https://en.wikipedia.org/wiki/Gnocchi>) · [CENS_OT_S041](<https://es.wikipedia.org/wiki/Salchipapa>) |
| 지역 식사 | 검토 완료 | 이탈리아 이민자가 적은 곳의 gnocchi 인기와 Liniers salchipapa 판매를 구분; 후자는 좁은 판매 근거로 보류. | Argentina ñoquis ravioles pasta domingo | [CENS_OT_S010](<https://en.wikipedia.org/wiki/Argentine_cuisine>) · [CENS_OT_S037](<https://en.wikipedia.org/wiki/Gnocchi>) · [CENS_OT_S041](<https://es.wikipedia.org/wiki/Salchipapa>) |
| 정착한 외국 음식 | 검토 완료 | pizza 기존 포함, gnocchi 채택. ravioli/cannelloni/lasagne는 특정 재료 범위 결합이 아직 부족. | Argentina ñoquis ravioles pasta domingo | [CENS_OT_S010](<https://en.wikipedia.org/wiki/Argentine_cuisine>) · [CENS_OT_S037](<https://en.wikipedia.org/wiki/Gnocchi>) · [CENS_OT_S041](<https://es.wikipedia.org/wiki/Salchipapa>) |
| 현지화 메뉴 | 검토 완료 | Sorrentinos·fugazza·milanesa napolitana 기존 현지형을 보존. 이름만 비슷한 타국 recipe를 이식 안 함. | Argentina ñoquis ravioles pasta domingo | [CENS_OT_S010](<https://en.wikipedia.org/wiki/Argentine_cuisine>) · [CENS_OT_S037](<https://en.wikipedia.org/wiki/Gnocchi>) · [CENS_OT_S041](<https://es.wikipedia.org/wiki/Salchipapa>) |
| 기존 공백 | 검토 완료 | Polenta/farinata·행사 음식·보류 empanada의 한끼 승격은 증명된 범위 밖. | Argentina ñoquis ravioles pasta domingo | [CENS_OT_S010](<https://en.wikipedia.org/wiki/Argentine_cuisine>) · [CENS_OT_S037](<https://en.wikipedia.org/wiki/Gnocchi>) · [CENS_OT_S041](<https://es.wikipedia.org/wiki/Salchipapa>) |

<a id="country-US"></a>

### 미국 (US)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 기존 burger·pizza·sushi·pho·taco 연결과 이번 남서부 식사 후보를 대조. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S027](<https://en.wikipedia.org/wiki/American_cuisine>) · [CENS_EU_S059](<https://en.wikipedia.org/wiki/Quesadilla>) · [CENS_EU_S061](<https://en.wikipedia.org/wiki/Fishcake>) |
| 지역 식사 | 검토 완료 | Southwest의 regional favourite quesadilla를 기존 일반 ID에 신규 연결. 지역 바비큐·샐러드도 후보로 기록. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S027](<https://en.wikipedia.org/wiki/American_cuisine>) · [CENS_EU_S059](<https://en.wikipedia.org/wiki/Quesadilla>) · [CENS_EU_S061](<https://en.wikipedia.org/wiki/Fishcake>) |
| 정착한 외국 음식 | 검토 완료 | 멕시코계 quesadilla의 미국 일상 지역 식사 이용을 명시적으로 확인. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S027](<https://en.wikipedia.org/wiki/American_cuisine>) · [CENS_EU_S059](<https://en.wikipedia.org/wiki/Quesadilla>) · [CENS_EU_S061](<https://en.wikipedia.org/wiki/Fishcake>) |
| 현지화 메뉴 | 검토 완료 | 미국식 cheese/tortilla 변형을 원래 quesadilla의 모든 형태에 필수로 합산하지 않음. California pizza·smothered burrito는 별도 검증 전 보류. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S027](<https://en.wikipedia.org/wiki/American_cuisine>) · [CENS_EU_S059](<https://en.wikipedia.org/wiki/Quesadilla>) · [CENS_EU_S061](<https://en.wikipedia.org/wiki/Fishcake>) |
| 기존 공백 | 검토 완료 | Burrito 등 정확한 정체성/과거 감사 보류 확인이 남음. breakfast·전채·반찬을 한끼로 가산하지 않음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S027](<https://en.wikipedia.org/wiki/American_cuisine>) · [CENS_EU_S059](<https://en.wikipedia.org/wiki/Quesadilla>) · [CENS_EU_S061](<https://en.wikipedia.org/wiki/Fishcake>) |

<a id="country-AU"></a>

### 호주 (AU)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 테이크아웃 pies/rolls/버거/HSP 등 기존 meal들을 대조. | Australia spaghetti bolognese popular dinner | [CENS_OT_S011](<https://en.wikipedia.org/wiki/Australian_cuisine>) · [CENS_OT_S038](<https://www.sbs.com.au/language/italian/en/article/spag-bol-how-australians-adopted-a-classic-italian-recipe-and-made-it-their-own/9ogvr96ea>) · [CENS_OT_S039](<https://en.wikipedia.org/wiki/Bolognese_sauce>) |
| 지역 식사 | 검토 완료 | Pub/도시 takeaway와 남호주 pie floater의 친숙성 공백을 구분. | Australia spaghetti bolognese popular dinner | [CENS_OT_S011](<https://en.wikipedia.org/wiki/Australian_cuisine>) · [CENS_OT_S038](<https://www.sbs.com.au/language/italian/en/article/spag-bol-how-australians-adopted-a-classic-italian-recipe-and-made-it-their-own/9ogvr96ea>) · [CENS_OT_S039](<https://en.wikipedia.org/wiki/Bolognese_sauce>) |
| 정착한 외국 음식 | 검토 완료 | Pho·banh mi·pizza 기존 연결을 확인. SBS가 spag bol 이용을 보강. | Australia spaghetti bolognese popular dinner | [CENS_OT_S011](<https://en.wikipedia.org/wiki/Australian_cuisine>) · [CENS_OT_S038](<https://www.sbs.com.au/language/italian/en/article/spag-bol-how-australians-adopted-a-classic-italian-recipe-and-made-it-their-own/9ogvr96ea>) · [CENS_OT_S039](<https://en.wikipedia.org/wiki/Bolognese_sauce>) |
| 현지화 메뉴 | 검토 완료 | Spaghetti bolognese는 traditional Italian ragù와 별개이며 IT 문화 연결을 추정하지 않음. | Australia spaghetti bolognese popular dinner | [CENS_OT_S011](<https://en.wikipedia.org/wiki/Australian_cuisine>) · [CENS_OT_S038](<https://www.sbs.com.au/language/italian/en/article/spag-bol-how-australians-adopted-a-classic-italian-recipe-and-made-it-their-own/9ogvr96ea>) · [CENS_OT_S039](<https://en.wikipedia.org/wiki/Bolognese_sauce>) |
| 기존 공백 | 검토 완료 | 001 예약은 보류: Wikipedia의 개별 국가 문화 연결이 불명확. 이용만으로 food record를 고정하지 않음. | Australia spaghetti bolognese popular dinner | [CENS_OT_S011](<https://en.wikipedia.org/wiki/Australian_cuisine>) · [CENS_OT_S038](<https://www.sbs.com.au/language/italian/en/article/spag-bol-how-australians-adopted-a-classic-italian-recipe-and-made-it-their-own/9ogvr96ea>) · [CENS_OT_S039](<https://en.wikipedia.org/wiki/Bolognese_sauce>) |

<a id="country-NZ"></a>

### 뉴질랜드 (NZ)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | fish and chips·meat pie·기존 pork and pūhā 등 meal 적용을 대조. | New Zealand chop suey sweet sour pork popular takeaway · site.teara.govt.nz Chinese takeaway New Zealand · New Zealand beef bourguignon popular cuisine | [CENS_OT_S012](<https://en.wikipedia.org/wiki/New_Zealand_cuisine>) · [CENS_OT_S060](<https://teara.govt.nz/en/food>) · [CENS_OT_S061](<https://en.wikipedia.org/wiki/Beef_bourguignon>) |
| 지역 식사 | 검토 완료 | Te Ara의 British/migrant 맥락과 원주민 음식 서술을 읽었으나 새 지역별 named meal 빈도는 미확인. | New Zealand chop suey sweet sour pork popular takeaway · site.teara.govt.nz Chinese takeaway New Zealand · New Zealand beef bourguignon popular cuisine | [CENS_OT_S012](<https://en.wikipedia.org/wiki/New_Zealand_cuisine>) · [CENS_OT_S060](<https://teara.govt.nz/en/food>) · [CENS_OT_S061](<https://en.wikipedia.org/wiki/Beef_bourguignon>) |
| 정착한 외국 음식 | 검토 완료 | Sushi/pizza/butter chicken/pad thai/beef bourguignon은 이미 포함. Chinese takeaway 검색만으로 추가 안 함. | New Zealand chop suey sweet sour pork popular takeaway · site.teara.govt.nz Chinese takeaway New Zealand · New Zealand beef bourguignon popular cuisine | [CENS_OT_S012](<https://en.wikipedia.org/wiki/New_Zealand_cuisine>) · [CENS_OT_S060](<https://teara.govt.nz/en/food>) · [CENS_OT_S061](<https://en.wikipedia.org/wiki/Beef_bourguignon>) |
| 현지화 메뉴 | 검토 완료 | broad kebab/pasta와 specific recipe를 구분; 기존 hamburger 구성도 그대로 유지. | New Zealand chop suey sweet sour pork popular takeaway · site.teara.govt.nz Chinese takeaway New Zealand · New Zealand beef bourguignon popular cuisine | [CENS_OT_S012](<https://en.wikipedia.org/wiki/New_Zealand_cuisine>) · [CENS_OT_S060](<https://teara.govt.nz/en/food>) · [CENS_OT_S061](<https://en.wikipedia.org/wiki/Beef_bourguignon>) |
| 기존 공백 | 검토 완료 | Pork and pūhā 전용 페이지 접근 실패는 read로 표시 안 함. 기존 포함을 새 추가로 세지 않음. | New Zealand chop suey sweet sour pork popular takeaway · site.teara.govt.nz Chinese takeaway New Zealand · New Zealand beef bourguignon popular cuisine | [CENS_OT_S012](<https://en.wikipedia.org/wiki/New_Zealand_cuisine>) · [CENS_OT_S060](<https://teara.govt.nz/en/food>) · [CENS_OT_S061](<https://en.wikipedia.org/wiki/Beef_bourguignon>) |

<a id="country-SG"></a>

### 싱가포르 (SG)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 호커 면·밥·생선국·갈비탕과 supper roti prata를 대조. mee rebus·biryani·로티 식사 이용을 추가했다. | Singapore western food hawker popular chicken chop | [CENS_AS_S011](<https://en.wikipedia.org/wiki/Singaporean_cuisine>) · [CENS_AS_S048](<https://en.wikipedia.org/wiki/Mee_rebus>) · [CENS_AS_S047](<https://en.wikipedia.org/wiki/Roti_canai>) |
| 지역 식사 | 검토 완료 | 중국계 방언·Malay·Indian·Peranakan 등 공동체 조리형을 점검하고 지명/방언형을 단순 중복하지 않았다. | Singapore western food hawker popular chicken chop | [CENS_AS_S011](<https://en.wikipedia.org/wiki/Singaporean_cuisine>) |
| 정착한 외국 음식 | 검토 완료 | 복수 호커의 서양식 chicken chop 사례와 친숙한 메뉴 맥락을 확인해 추가했다. | Singapore western food hawker popular chicken chop | [CENS_AS_S038](<https://eatbook.sg/old-school-western-food/>) |
| 현지화 메뉴 | 검토 완료 | 현지 hawker western과 prata 명명 대응을 검토. cutlet와 chop, 싱가포르 해외 명칭의 면을 구분했다. | Singapore western food hawker popular chicken chop | [CENS_AS_S011](<https://en.wikipedia.org/wiki/Singaporean_cuisine>) · [CENS_AS_S038](<https://eatbook.sg/old-school-western-food/>) · [CENS_AS_S047](<https://en.wikipedia.org/wiki/Roti_canai>) |
| 기존 공백 | 검토 완료 | Murtabak starter·satay 분량·기존 타국 fish and chips 구성 불일치를 보류. Singapore-style noodles 명칭이 현지 음식이라는 추론을 배제했다. | Singapore western food hawker popular chicken chop | [CENS_AS_S011](<https://en.wikipedia.org/wiki/Singaporean_cuisine>) · [CENS_AS_S038](<https://eatbook.sg/old-school-western-food/>) · [CENS_AS_S057](<https://en.wikipedia.org/wiki/Murtabak>) |

<a id="country-PH"></a>

### 필리핀 (PH)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 아도보·국·고기·채소·면 계열을 재대조하고 일상적 fast-food 메뉴이자 comfort food인 Filipino spaghetti를 추가했다. | Philippines popular foreign foods shawarma samgyupsal · Philippines samgyupsal popular Korean food Philippine news | [CENS_AS_S012](<https://en.wikipedia.org/wiki/Filipino_cuisine>) · [CENS_AS_S068](<https://en.wikipedia.org/wiki/Filipino_spaghetti>) |
| 지역 식사 | 검토 완료 | 비콜·일로일로·지역 채소/면 요리를 기존 기록과 대조. 지역 이름만 추가한 동형 조리법을 세지 않았다. | Philippines popular foreign foods shawarma samgyupsal · Philippines samgyupsal popular Korean food Philippine news | [CENS_AS_S012](<https://en.wikipedia.org/wiki/Filipino_cuisine>) |
| 정착한 외국 음식 | 검토 완료·채택할 새 후보 없음 | 필리핀 samgyupsal 식당 연구를 읽었지만 여러 고기의 뷔페 범주를 돼지 삼겹살 고정형으로 매핑할 수 없어 보류했다. | Philippines popular foreign foods shawarma samgyupsal · Philippines samgyupsal popular Korean food Philippine news | [CENS_AS_S060](<https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0286077>) |
| 현지화 메뉴 | 검토 완료 | 달콤한 Filipino spaghetti를 일반 이탈리아 파스타와 분리. 바나나 케첩·hot dog·치즈는 원문의 typical/variant 강도를 보존했다. | Philippines popular foreign foods shawarma samgyupsal · Philippines samgyupsal popular Korean food Philippine news | [CENS_AS_S068](<https://en.wikipedia.org/wiki/Filipino_spaghetti>) |
| 기존 공백 | 검토 완료 | tinola의 추가 이용 근거와 죽·빵의 아침/간식 역할, samgyupsal의 음식-업소 범주 불일치를 기록했다. | Philippines popular foreign foods shawarma samgyupsal · Philippines samgyupsal popular Korean food Philippine news | [CENS_AS_S012](<https://en.wikipedia.org/wiki/Filipino_cuisine>) · [CENS_AS_S060](<https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0286077>) · [CENS_AS_S068](<https://en.wikipedia.org/wiki/Filipino_spaghetti>) |

<a id="country-KH"></a>

### 캄보디아 (KH)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | amok·쌀국수·커리·볶음·게·수프 계열을 재대조하고 널리 즐기는 Cambodian beef lok lak을 추가했다. | Cambodia popular food pizza burger locals · site.phnompenhpost.com pizza Cambodians popular | [CENS_AS_S013](<https://en.wikipedia.org/wiki/Cambodian_cuisine>) · [CENS_AS_S076](<https://en.wikipedia.org/wiki/Shaking_beef>) |
| 지역 식사 | 검토 완료 | Kampot 등 지역형과 lok lak의 캄보디아 소고기 조각 형태를 살폈다. 베트남 bo luc lac과 동일 재료를 상속하지 않았다. | Cambodia popular food pizza burger locals · site.phnompenhpost.com pizza Cambodians popular | [CENS_AS_S013](<https://en.wikipedia.org/wiki/Cambodian_cuisine>) · [CENS_AS_S076](<https://en.wikipedia.org/wiki/Shaking_beef>) |
| 정착한 외국 음식 | 검토 완료·채택할 새 후보 없음 | 피자와 베트남 차용 음식 맥락을 살폈다. 피자 원문이 유료 홍보이므로 브랜드 점포 수를 현지 일반 선호 근거로 채택하지 않았다. | Cambodia popular food pizza burger locals · site.phnompenhpost.com pizza Cambodians popular | [CENS_AS_S013](<https://en.wikipedia.org/wiki/Cambodian_cuisine>) · [CENS_AS_S055](<https://www.cambodianess.com/article/tpc-opens-11-locations-in-phnom-penh-bringing-cambodias-own-pizza-brand-to-the-table>) |
| 현지화 메뉴 | 검토 완료 | lok lak·banh chao·num pang의 현지형을 구분. 베트남 원형의 재료/식사 역할을 캄보디아로 자동 복제하지 않았다. | Cambodia popular food pizza burger locals · site.phnompenhpost.com pizza Cambodians popular | [CENS_AS_S013](<https://en.wikipedia.org/wiki/Cambodian_cuisine>) · [CENS_AS_S050](<https://en.wikipedia.org/wiki/Banh_xeo>) · [CENS_AS_S076](<https://en.wikipedia.org/wiki/Shaking_beef>) |
| 기존 공백 | 검토 완료 | 바게트의 아침 역할·춘권/샐러드 분량과 독립적인 현지 이용 근거 공백을 남겼다. | Cambodia popular food pizza burger locals · site.phnompenhpost.com pizza Cambodians popular | [CENS_AS_S013](<https://en.wikipedia.org/wiki/Cambodian_cuisine>) · [CENS_AS_S055](<https://www.cambodianess.com/article/tpc-opens-11-locations-in-phnom-penh-bringing-cambodias-own-pizza-brand-to-the-table>) |

<a id="country-LA"></a>

### 라오스 (LA)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 찹쌀과 함께 먹는 larb·닭/생선·수프·면을 대조하고 bamboo soup인 keng no mai를 추가했다. | Laos popular Vietnamese Chinese food pho · site.tourismlaos.org food cuisine | [CENS_AS_S014](<https://en.wikipedia.org/wiki/Lao_cuisine>) · [CENS_AS_S053](<https://www.tourismlaos.org/welcome/food-flavours/>) · [CENS_AS_S078](<https://en.wikipedia.org/wiki/Keng_no_mai>) |
| 지역 식사 | 검토 완료 | 루앙프라방 등 지역 음식과 공유 식사 맥락을 읽었다. 라오스 사용을 이산 태국의 동일 빈도로 확대하지 않았다. | Laos popular Vietnamese Chinese food pho · site.tourismlaos.org food cuisine | [CENS_AS_S014](<https://en.wikipedia.org/wiki/Lao_cuisine>) · [CENS_AS_S053](<https://www.tourismlaos.org/welcome/food-flavours/>) |
| 정착한 외국 음식 | 검토 완료 | Vietnamese pho·spring rolls의 인기를 확인. pho는 이미 Feu로 포함되어 중복 추가하지 않았고 롤은 분량 공백으로 보류했다. | Laos popular Vietnamese Chinese food pho · site.tourismlaos.org food cuisine | [CENS_AS_S053](<https://www.tourismlaos.org/welcome/food-flavours/>) · [CENS_AS_S077](<https://en.wikipedia.org/wiki/Khao_jee_p%C3%A2t%C3%A9>) |
| 현지화 메뉴 | 검토 완료 | 프랑스식 바게트가 현지 샌드위치 khao jee pate로 정착한 사실과 전국 street food 이용을 확인했다. | Laos popular Vietnamese Chinese food pho · site.tourismlaos.org food cuisine | [CENS_AS_S014](<https://en.wikipedia.org/wiki/Lao_cuisine>) · [CENS_AS_S077](<https://en.wikipedia.org/wiki/Khao_jee_p%C3%A2t%C3%A9>) |
| 기존 공백 | 검토 완료 | 구이·면 목록의 개별 이용 공백을 기록. padaek의 실제 fermented fish 설명을 읽어 bamboo soup의 식이 충돌 근거를 분리했다. | Laos popular Vietnamese Chinese food pho · site.tourismlaos.org food cuisine | [CENS_AS_S014](<https://en.wikipedia.org/wiki/Lao_cuisine>) · [CENS_AS_S053](<https://www.tourismlaos.org/welcome/food-flavours/>) · [CENS_AS_S079](<https://en.wikipedia.org/wiki/Padaek>) |

<a id="country-MM"></a>

### 미얀마 (MM)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 커리·면·쌀 음식을 재대조하고 mohinga가 현재 온종일 제공되는 보편적 음식이라는 직접 설명으로 승격했다. | Myanmar popular Chinese Indian food biryani | [CENS_AS_S015](<https://en.wikipedia.org/wiki/Burmese_cuisine>) · [CENS_AS_S042](<https://en.wikipedia.org/wiki/List_of_Burmese_dishes>) · [CENS_AS_S062](<https://en.wikipedia.org/wiki/Mohinga>) |
| 지역 식사 | 검토 완료 | Rakhine·Shan·Panthay 등의 면/쌀 지역형을 살폈다. 지역 음식 명명과 한끼 친숙함을 구분했다. | Myanmar popular Chinese Indian food biryani | [CENS_AS_S015](<https://en.wikipedia.org/wiki/Burmese_cuisine>) · [CENS_AS_S042](<https://en.wikipedia.org/wiki/List_of_Burmese_dishes>) |
| 정착한 외국 음식 | 검토 완료 | 중국·인도 영향 국수와 danbauk을 검토. 문화 영향이나 biryani 계열이라는 이유만으로 일반 외국 음식 ID를 연결하지 않았다. | Myanmar popular Chinese Indian food biryani | [CENS_AS_S015](<https://en.wikipedia.org/wiki/Burmese_cuisine>) · [CENS_AS_S042](<https://en.wikipedia.org/wiki/List_of_Burmese_dishes>) |
| 현지화 메뉴 | 검토 완료 | sigyet·Panthay·Shan 계열의 현지 명칭을 확인했으나 각 조리형의 독립적인 일상 식사 증거가 부족한 부분은 보류했다. | Myanmar popular Chinese Indian food biryani | [CENS_AS_S015](<https://en.wikipedia.org/wiki/Burmese_cuisine>) · [CENS_AS_S042](<https://en.wikipedia.org/wiki/List_of_Burmese_dishes>) |
| 기존 공백 | 검토 완료 | 아침·간식 중심 면 문맥에서 mohinga의 명시적 all-day 예외만 반영. 그 진술을 모든 면에 복사하지 않았다. | Myanmar popular Chinese Indian food biryani | [CENS_AS_S015](<https://en.wikipedia.org/wiki/Burmese_cuisine>) · [CENS_AS_S042](<https://en.wikipedia.org/wiki/List_of_Burmese_dishes>) · [CENS_AS_S062](<https://en.wikipedia.org/wiki/Mohinga>) |

<a id="country-NP"></a>

### 네팔 (NP)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | dal bhat·dhindo·momo·chow mein 등을 대조하고 Nepalese thukpa의 현지 식사 사용을 추가했다. | Nepal popular food thukpa pizza locals | [CENS_AS_S016](<https://en.wikipedia.org/wiki/Nepalese_cuisine>) · [CENS_AS_S041](<https://en.wikipedia.org/wiki/Thukpa>) |
| 지역 식사 | 검토 완료 | 고산·티베트 영향 면과 Terai의 식사 맥락을 읽고 기존 네팔 조리형을 유지했다. | Nepal popular food thukpa pizza locals | [CENS_AS_S016](<https://en.wikipedia.org/wiki/Nepalese_cuisine>) · [CENS_AS_S041](<https://en.wikipedia.org/wiki/Thukpa>) |
| 정착한 외국 음식 | 검토 완료 | 중국·인도·티베트 영향 음식을 검토했지만 요리권 전반의 인기를 모든 개별 메뉴에 적용하지 않았다. | Nepal popular food thukpa pizza locals | [CENS_AS_S016](<https://en.wikipedia.org/wiki/Nepalese_cuisine>) · [CENS_AS_S041](<https://en.wikipedia.org/wiki/Thukpa>) |
| 현지화 메뉴 | 검토 완료 | 네팔 thukpa와 chow mein을 타국 일반형에 합치지 않았다. 문화권 차용은 원산지 독점의 의미가 아니다. | Nepal popular food thukpa pizza locals | [CENS_AS_S016](<https://en.wikipedia.org/wiki/Nepalese_cuisine>) · [CENS_AS_S041](<https://en.wikipedia.org/wiki/Thukpa>) |
| 기존 공백 | 검토 완료 | 기존 6개 한끼와 새 thukpa를 구분했다. 요리권 이름을 구체 음식 수로 계산하지 않으며 새 점심·저녁 개별 근거가 여전히 부족하다. | Nepal popular food thukpa pizza locals | [CENS_AS_S016](<https://en.wikipedia.org/wiki/Nepalese_cuisine>) · [CENS_AS_S041](<https://en.wikipedia.org/wiki/Thukpa>) |

<a id="country-BD"></a>

### 방글라데시 (BD)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 쌀·생선·달 계열과 다카의 오래된 식당 점심/저녁 문맥을 읽고 biryani 이용을 보강했다. | Bangladesh popular Chinese food fried rice chicken · site.thedailystar.net biryani Dhaka popular daily meal | [CENS_AS_S017](<https://en.wikipedia.org/wiki/Bangladeshi_cuisine>) · [CENS_AS_S083](<https://en.wikipedia.org/wiki/Kala_bhuna>) · [CENS_AS_S087](<https://www.tbsnews.net/features/panorama/how-five-dhakas-top-eateries-have-stood-test-time-1200681>) |
| 지역 식사 | 검토 완료 | 다카·치타공·실렛의 요리를 구분. Kala bhuna·mejbani·akhni의 행사 맥락과 지역 존재만으로 평일 빈도를 확정하지 않았다. | Bangladesh popular Chinese food fried rice chicken · site.thedailystar.net biryani Dhaka popular daily meal | [CENS_AS_S017](<https://en.wikipedia.org/wiki/Bangladeshi_cuisine>) · [CENS_AS_S083](<https://en.wikipedia.org/wiki/Kala_bhuna>) · [CENS_AS_S087](<https://www.tbsnews.net/features/panorama/how-five-dhakas-top-eateries-have-stood-test-time-1200681>) |
| 정착한 외국 음식 | 검토 완료 | Bangla-Chinese의 현지 정착과 chilli chicken·볶음밥 조합 이용을 확인했다. 새 외국 음식 전체를 일괄 복사하지 않았다. | Bangladesh popular Chinese food fried rice chicken · site.thedailystar.net biryani Dhaka popular daily meal | [CENS_AS_S034](<https://www.dhakatribune.com/amp/business/338983/how-did-bangla-chinese-food-become-so-popular>) · [CENS_AS_S087](<https://www.tbsnews.net/features/panorama/how-five-dhakas-top-eateries-have-stood-test-time-1200681>) |
| 현지화 메뉴 | 검토 완료 | 현지 중국식 chilli chicken을 소스 식사형으로 연결. 다카 기사에 나온 여러 고기 메뉴는 Wikipedia 정체성 검증 없이는 신규 생성하지 않았다. | Bangladesh popular Chinese food fried rice chicken · site.thedailystar.net biryani Dhaka popular daily meal | [CENS_AS_S034](<https://www.dhakatribune.com/amp/business/338983/how-did-bangla-chinese-food-become-so-popular>) · [CENS_AS_S087](<https://www.tbsnews.net/features/panorama/how-five-dhakas-top-eateries-have-stood-test-time-1200681>) |
| 기존 공백 | 검토 완료 | Morog pulao·chaap·tehari·jhal fry·glassi·kabab의 실제 이용 단서와 음식 사실 확인의 남은 공백을 각각 후보로 기록했다. | Bangladesh popular Chinese food fried rice chicken · site.thedailystar.net biryani Dhaka popular daily meal | [CENS_AS_S017](<https://en.wikipedia.org/wiki/Bangladeshi_cuisine>) · [CENS_AS_S083](<https://en.wikipedia.org/wiki/Kala_bhuna>) · [CENS_AS_S087](<https://www.tbsnews.net/features/panorama/how-five-dhakas-top-eateries-have-stood-test-time-1200681>) |

<a id="country-PK"></a>

### 파키스탄 (PK)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 콩·달·쌀·고기 커리·케밥을 기존 식사와 대조하고 biryani 일반형을 추가했다. | Pakistan Chinese cuisine popular chow mein | [CENS_AS_S018](<https://en.wikipedia.org/wiki/Pakistani_cuisine>) · [CENS_AS_S056](<https://en.wikipedia.org/wiki/Biryani>) |
| 지역 식사 | 검토 완료 | 지역 pulao·biryani와 고기 요리 이름을 살폈다. Bannu 명칭만으로 별도 일상식 연결을 만들지 않았다. | Pakistan Chinese cuisine popular chow mein | [CENS_AS_S018](<https://en.wikipedia.org/wiki/Pakistani_cuisine>) · [CENS_AS_S056](<https://en.wikipedia.org/wiki/Biryani>) |
| 정착한 외국 음식 | 검토 완료 | 중국 요리가 현지 가족 외식으로 정착했고 명시된 인기 메뉴들이 있다는 본문을 직접 읽었다. | Pakistan Chinese cuisine popular chow mein | [CENS_AS_S033](<https://en.wikipedia.org/wiki/Pakistani_Chinese_cuisine>) |
| 현지화 메뉴 | 검토 완료 | Manchurian·chow mein·lime chicken·sweet-and-sour chicken or prawns를 현지 범위대로 구분. 닭고기 and/or keema는 필수 닭고기로 바꾸지 않았다. | Pakistan Chinese cuisine popular chow mein | [CENS_AS_S033](<https://en.wikipedia.org/wiki/Pakistani_Chinese_cuisine>) · [CENS_AS_S058](<https://en.wikipedia.org/wiki/Manchurian_(dish)>) |
| 기존 공백 | 검토 완료 | Chinese pulao·broast·볶음밥·chop suey의 조리형 일치 공백, 날개/수프/사모사의 역할을 보류. 개인 정치인의 북경오리 선호를 일반화하지 않았다. | Pakistan Chinese cuisine popular chow mein | [CENS_AS_S033](<https://en.wikipedia.org/wiki/Pakistani_Chinese_cuisine>) |

<a id="country-MN"></a>

### 몽골 (MN)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 양고기·만두·볶음면·고기밥·국물 면 등 기존 7개 한끼를 음식 계열별로 대조했다. | Mongolia Korean food popular locals | [CENS_AS_S019](<https://en.wikipedia.org/wiki/Mongolian_cuisine>) |
| 지역 식사 | 검토 완료 | 유목식 고기·밀가루 식사와 khorkhog·boodog의 특별 조리 맥락을 구분했다. | Mongolia Korean food popular locals | [CENS_AS_S019](<https://en.wikipedia.org/wiki/Mongolian_cuisine>) |
| 정착한 외국 음식 | 검토 완료·채택할 새 후보 없음 | 2024년 울란바토르의 한국 삼각김밥·인스턴트 라면 이용을 읽었다. 도시 편의점 범위를 전국의 일반 한식 이용으로 확대하지 않았다. | Mongolia Korean food popular locals | [CENS_AS_S036](<https://www.asiae.co.kr/en/article/2024011414470275491>) |
| 현지화 메뉴 | 검토 완료·채택할 새 후보 없음 | 삼각김밥은 기존 롤 김밥과, 한국 인스턴트 라면은 일본 라멘과 구성·분량이 달라 해당 ID로 연결하지 않았다. | Mongolia Korean food popular locals | [CENS_AS_S019](<https://en.wikipedia.org/wiki/Mongolian_cuisine>) · [CENS_AS_S036](<https://www.asiae.co.kr/en/article/2024011414470275491>) |
| 기존 공백 | 검토 완료 | 빵 단품·특별식 및 외래 음식의 정확한 명명형 공백을 기록했다. 새 추가 0개지만 다섯 축의 원문 검토는 완료했다. | Mongolia Korean food popular locals | [CENS_AS_S019](<https://en.wikipedia.org/wiki/Mongolian_cuisine>) · [CENS_AS_S036](<https://www.asiae.co.kr/en/article/2024011414470275491>) |

<a id="country-BT"></a>

### 부탄 (BT)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 치즈·고기·쌀 식사를 대조하고 즐겨 먹는 kewa datshi와 널리 접하는 momo를 추가했다. | Bhutan popular foreign food momo thukpa | [CENS_AS_S020](<https://en.wikipedia.org/wiki/Bhutanese_cuisine>) · [CENS_AS_S035](<https://www.transbhutantrail.bt/about-bhutan/food-and-drink-in-bhutan>) |
| 지역 식사 | 검토 완료 | Bumthang puta·남부 dal bhat·Haa/Paro hoentay를 분리. Lomba 행사 음식의 일상성을 추정하지 않았다. | Bhutan popular foreign food momo thukpa | [CENS_AS_S020](<https://en.wikipedia.org/wiki/Bhutanese_cuisine>) · [CENS_AS_S035](<https://www.transbhutantrail.bt/about-bhutan/food-and-drink-in-bhutan>) |
| 정착한 외국 음식 | 검토 완료 | 티베트·네팔·인도·중국 음식 영향을 검토했다. momo는 현지 친숙함이 직접 확인되지만 thukpa의 네팔 기록을 복사하지 않았다. | Bhutan popular foreign food momo thukpa | [CENS_AS_S020](<https://en.wikipedia.org/wiki/Bhutanese_cuisine>) · [CENS_AS_S035](<https://www.transbhutantrail.bt/about-bhutan/food-and-drink-in-bhutan>) |
| 현지화 메뉴 | 검토 완료 | 감자 datshi와 버섯 datshi를 성분별로 구분. Mo-thuk의 새로운 유행 설명을 정착된 빈도로 확정하지 않았다. | Bhutan popular foreign food momo thukpa | [CENS_AS_S020](<https://en.wikipedia.org/wiki/Bhutanese_cuisine>) · [CENS_AS_S035](<https://www.transbhutantrail.bt/about-bhutan/food-and-drink-in-bhutan>) |
| 기존 공백 | 검토 완료 | shamu datshi·bathup·thukpa·hoentay의 개별 이용/정체성 공백을 기록. 기존 숫자를 채우기 위한 동일 치즈요리 이름 증량을 피했다. | Bhutan popular foreign food momo thukpa | [CENS_AS_S020](<https://en.wikipedia.org/wiki/Bhutanese_cuisine>) · [CENS_AS_S035](<https://www.transbhutantrail.bt/about-bhutan/food-and-drink-in-bhutan>) |

<a id="country-GB"></a>

### 영국 (GB)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 기존 bangers mash·shepherd pie·Ploughman과 British curry 식사를 재검토. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S011](<https://en.wikipedia.org/wiki/British_cuisine>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) · [CENS_EU_S062](<https://en.wikipedia.org/wiki/Chicken_tikka_masala>) · [CENS_EU_S057](<https://en.wikipedia.org/wiki/Minestrone>) |
| 지역 식사 | 검토 완료 | Birmingham balti 등 기존 지역 현지화와 일반 curry 이름을 대조. Wellington의 고급식 문맥을 일상으로 바꾸지 않음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S011](<https://en.wikipedia.org/wiki/British_cuisine>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) · [CENS_EU_S062](<https://en.wikipedia.org/wiki/Chicken_tikka_masala>) · [CENS_EU_S057](<https://en.wikipedia.org/wiki/Minestrone>) |
| 정착한 외국 음식 | 검토 완료 | 정착 pizza와 매우 인기 있는 döner 식사를 연결. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S011](<https://en.wikipedia.org/wiki/British_cuisine>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) · [CENS_EU_S062](<https://en.wikipedia.org/wiki/Chicken_tikka_masala>) · [CENS_EU_S057](<https://en.wikipedia.org/wiki/Minestrone>) |
| 현지화 메뉴 | 검토 완료 | Anglo-Indian Chicken tikka masala의 UK 문화·메인·인기 근거를 읽어 신규 기록. 조리법이 달라 chicken만 core. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S011](<https://en.wikipedia.org/wiki/British_cuisine>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) · [CENS_EU_S062](<https://en.wikipedia.org/wiki/Chicken_tikka_masala>) · [CENS_EU_S057](<https://en.wikipedia.org/wiki/Minestrone>) |
| 기존 공백 | 검토 완료 | 전후 minestrone 공급 역사만으로 오늘의 한끼를 확정하지 않음. lasagne verdi를 일반 lasagne형에 임의 대응하지 않음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S011](<https://en.wikipedia.org/wiki/British_cuisine>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) · [CENS_EU_S062](<https://en.wikipedia.org/wiki/Chicken_tikka_masala>) · [CENS_EU_S057](<https://en.wikipedia.org/wiki/Minestrone>) |

<a id="country-IE"></a>

### 아일랜드 (IE)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | Irish stew·coddle·chipper의 인기 맥락과 기존 식사 연결을 확인. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S012](<https://en.wikipedia.org/wiki/Irish_cuisine>) · [CENS_EU_S058](<https://en.wikipedia.org/wiki/Boxty>) |
| 지역 식사 | 검토 완료 | Boxty의 Connacht/Ulster·북중부 지역과 인기도 증가를 읽었으나 점심·저녁 역할 보강은 미완료. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S012](<https://en.wikipedia.org/wiki/Irish_cuisine>) · [CENS_EU_S058](<https://en.wikipedia.org/wiki/Boxty>) |
| 정착한 외국 음식 | 검토 완료 | common meals로 직접 명명한 pizza만 새 연결. curry/중국/태국/폴란드 cuisine 범주는 개별 음식으로 복사하지 않음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S012](<https://en.wikipedia.org/wiki/Irish_cuisine>) · [CENS_EU_S058](<https://en.wikipedia.org/wiki/Boxty>) |
| 현지화 메뉴 | 검토 완료 | 아일랜드 lasagne와 coleslaw 문맥은 구체 lasagne 구성 차이를 해소하지 못해 보류. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S012](<https://en.wikipedia.org/wiki/Irish_cuisine>) · [CENS_EU_S058](<https://en.wikipedia.org/wiki/Boxty>) |
| 기존 공백 | 검토 완료 | Boxty 기존 비한끼는 유지. breakfast·potato bread를 식사 수 채우기에 쓰지 않음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S012](<https://en.wikipedia.org/wiki/Irish_cuisine>) · [CENS_EU_S058](<https://en.wikipedia.org/wiki/Boxty>) |

<a id="country-BE"></a>

### 벨기에 (BE)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | moules-frites·steak frites·waterzooi·carbonade 등 기존 메뉴를 재검토. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S013](<https://en.wikipedia.org/wiki/Belgian_cuisine>) · [CENS_EU_S041](<https://www.brusselstimes.com/710949/flanders-favourite-recipe-is-spaghetti-bolognese>) · [CENS_EU_S063](<https://en.wikipedia.org/wiki/Moules-frites>) |
| 지역 식사 | 검토 완료 | Brussels chicken-fries-compote 및 Nord-France moules의 지역 연결을 구분. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S013](<https://en.wikipedia.org/wiki/Belgian_cuisine>) · [CENS_EU_S041](<https://www.brusselstimes.com/710949/flanders-favourite-recipe-is-spaghetti-bolognese>) · [CENS_EU_S063](<https://en.wikipedia.org/wiki/Moules-frites>) |
| 정착한 외국 음식 | 검토 완료 | 넓게 즐기는 hamburger·pizza는 추가. spaghetti bolognese는 이용 근거와 별개로 정체성 보류. | Belgium international food spaghetti bolognese popular | [CENS_EU_S013](<https://en.wikipedia.org/wiki/Belgian_cuisine>) · [CENS_EU_S041](<https://www.brusselstimes.com/710949/flanders-favourite-recipe-is-spaghetti-bolognese>) · [CENS_EU_S063](<https://en.wikipedia.org/wiki/Moules-frites>) |
| 현지화 메뉴 | 검토 완료 | filet américain·stoemp 명명 후보를 점검하였으나 단독 식사·현재 친숙성의 조합이 부족. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S013](<https://en.wikipedia.org/wiki/Belgian_cuisine>) · [CENS_EU_S041](<https://www.brusselstimes.com/710949/flanders-favourite-recipe-is-spaghetti-bolognese>) · [CENS_EU_S063](<https://en.wikipedia.org/wiki/Moules-frites>) |
| 기존 공백 | 검토 완료 | 초기 앱 선호 클릭의 Pad Thai를 실제 식사 이용으로 간주하지 않음. bolognese의 불확실한 문화 국가를 채우지 않음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S013](<https://en.wikipedia.org/wiki/Belgian_cuisine>) · [CENS_EU_S041](<https://www.brusselstimes.com/710949/flanders-favourite-recipe-is-spaghetti-bolognese>) · [CENS_EU_S063](<https://en.wikipedia.org/wiki/Moules-frites>) |

<a id="country-NL"></a>

### 네덜란드 (NL)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | AVG·stamppot와 dinner 절 고기·생선 후보를 대조. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S014](<https://en.wikipedia.org/wiki/Dutch_cuisine>) · [CENS_EU_S038](<https://www.iamsterdam.com/en/see-and-do/restaurant-and-bars/love-letter-to-the-roti-shops-of-amsterdam>) · [CENS_EU_S060](<https://en.wikipedia.org/wiki/Roti>) |
| 지역 식사 | 검토 완료 | Zeeuwse mosselen·kibbeling과 도시별 Surinamese 식당의 지역 맥락을 검토. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S014](<https://en.wikipedia.org/wiki/Dutch_cuisine>) · [CENS_EU_S038](<https://www.iamsterdam.com/en/see-and-do/restaurant-and-bars/love-letter-to-the-roti-shops-of-amsterdam>) · [CENS_EU_S060](<https://en.wikipedia.org/wiki/Roti>) |
| 정착한 외국 음식 | 검토 완료 | 기존 nasi goreng·satay와 Surinamese sandwiches 연결을 유지하고 roti 식사를 보강. | Netherlands foreign food roti bami popular | [CENS_EU_S014](<https://en.wikipedia.org/wiki/Dutch_cuisine>) · [CENS_EU_S038](<https://www.iamsterdam.com/en/see-and-do/restaurant-and-bars/love-letter-to-the-roti-shops-of-amsterdam>) · [CENS_EU_S060](<https://en.wikipedia.org/wiki/Roti>) |
| 현지화 메뉴 | 검토 완료 | 네덜란드의 Surinamese roti meal을 단독 인도 빵·Toronto roti와 구별해 신규 기록. Kapsalon은 기존 ID 유지. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S014](<https://en.wikipedia.org/wiki/Dutch_cuisine>) · [CENS_EU_S038](<https://www.iamsterdam.com/en/see-and-do/restaurant-and-bars/love-letter-to-the-roti-shops-of-amsterdam>) · [CENS_EU_S060](<https://en.wikipedia.org/wiki/Roti>) |
| 기존 공백 | 검토 완료 | slavink·draadjesvlees 등 새 현지 식사는 구성과 친숙한 한끼 증거를 함께 맞추지 못해 보류. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S014](<https://en.wikipedia.org/wiki/Dutch_cuisine>) · [CENS_EU_S038](<https://www.iamsterdam.com/en/see-and-do/restaurant-and-bars/love-letter-to-the-roti-shops-of-amsterdam>) · [CENS_EU_S060](<https://en.wikipedia.org/wiki/Roti>) |

<a id="country-CH"></a>

### 스위스 (CH)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | rösti·polenta·risotto 및 기존 지역 메인을 검토. fondue/raclette의 특별한 날 문맥을 유지. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S015](<https://en.wikipedia.org/wiki/Swiss_cuisine>) · [CENS_EU_S043](<https://d21buns5ku92am.cloudfront.net/69601/documents/59888-1765873840-Just%20Eat%20Report%20Englisch-komprimiert-ef8465.pdf>) · [CENS_EU_S047](<https://www.myswitzerland.com/en-gb/experiences/food-wine/capuns-wrapped-and-filled/>) · [CENS_EU_S053](<https://en.wikipedia.org/wiki/Capuns>) |
| 지역 식사 | 검토 완료 | Graubünden 가정·마을의 Capuns를 지역 친숙한 식사로 추가. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S015](<https://en.wikipedia.org/wiki/Swiss_cuisine>) · [CENS_EU_S043](<https://d21buns5ku92am.cloudfront.net/69601/documents/59888-1765873840-Just%20Eat%20Report%20Englisch-komprimiert-ef8465.pdf>) · [CENS_EU_S047](<https://www.myswitzerland.com/en-gb/experiences/food-wine/capuns-wrapped-and-filled/>) · [CENS_EU_S053](<https://en.wikipedia.org/wiki/Capuns>) |
| 정착한 외국 음식 | 검토 완료 | 2025 주문 보고서가 명명한 pizza·burger·butter chicken·gyros·pad Thai·massaman·bibimbap·sushi·chicken tikka masala를 연결. | Switzerland pizza kebab sushi popular food · site:myswitzerland.com popular dishes capuns | [CENS_EU_S015](<https://en.wikipedia.org/wiki/Swiss_cuisine>) · [CENS_EU_S043](<https://d21buns5ku92am.cloudfront.net/69601/documents/59888-1765873840-Just%20Eat%20Report%20Englisch-komprimiert-ef8465.pdf>) · [CENS_EU_S047](<https://www.myswitzerland.com/en-gb/experiences/food-wine/capuns-wrapped-and-filled/>) · [CENS_EU_S053](<https://en.wikipedia.org/wiki/Capuns>) |
| 현지화 메뉴 | 검토 완료 | Doner box·kebab pizza·California roll 등 현지화/세트 명칭은 별도 부분 구성 확인 전 분리 생성하지 않음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S015](<https://en.wikipedia.org/wiki/Swiss_cuisine>) · [CENS_EU_S043](<https://d21buns5ku92am.cloudfront.net/69601/documents/59888-1765873840-Just%20Eat%20Report%20Englisch-komprimiert-ef8465.pdf>) · [CENS_EU_S047](<https://www.myswitzerland.com/en-gb/experiences/food-wine/capuns-wrapped-and-filled/>) · [CENS_EU_S053](<https://en.wikipedia.org/wiki/Capuns>) |
| 기존 공백 | 검토 완료 | 일반 카테고리 인기와 특정 음식의 국가 전체 빈도를 구분. 전채·사이드·신규 메뉴 이름은 일괄 식사 편입하지 않음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S015](<https://en.wikipedia.org/wiki/Swiss_cuisine>) · [CENS_EU_S043](<https://d21buns5ku92am.cloudfront.net/69601/documents/59888-1765873840-Just%20Eat%20Report%20Englisch-komprimiert-ef8465.pdf>) · [CENS_EU_S047](<https://www.myswitzerland.com/en-gb/experiences/food-wine/capuns-wrapped-and-filled/>) · [CENS_EU_S053](<https://en.wikipedia.org/wiki/Capuns>) |

<a id="country-AT"></a>

### 오스트리아 (AT)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | Vienna Beisl의 favourite Wiener schnitzel로 기존 veal형의 한끼 공백을 보강. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S016](<https://en.wikipedia.org/wiki/Austrian_cuisine>) · [CENS_EU_S033](<https://press.wolt.com/de-AT-AT/262712-so-bestellt-osterreich-die-wolt-insights-aus-2025/>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) · [CENS_EU_S048](<https://www.austria.info/en-gb/inspiration/culinary-vienna/>) |
| 지역 식사 | 검토 완료 | Carinthia·Tyrol·Salzburg 명명 메뉴를 점검하고 regional dumpling/soup의 한끼 역할 공백은 남김. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S016](<https://en.wikipedia.org/wiki/Austrian_cuisine>) · [CENS_EU_S033](<https://press.wolt.com/de-AT-AT/262712-so-bestellt-osterreich-die-wolt-insights-aus-2025/>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) · [CENS_EU_S048](<https://www.austria.info/en-gb/inspiration/culinary-vienna/>) |
| 정착한 외국 음식 | 검토 완료 | 2025 주문 pizza·burger와 Wikipedia의 널리 판매되는 döner 이용을 연결. | Austria pizza kebab popular delivery meals · Austria most ordered food pizza kebab 2025 · site:austria.info Wiener schnitzel popular | [CENS_EU_S016](<https://en.wikipedia.org/wiki/Austrian_cuisine>) · [CENS_EU_S033](<https://press.wolt.com/de-AT-AT/262712-so-bestellt-osterreich-die-wolt-insights-aus-2025/>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) · [CENS_EU_S048](<https://www.austria.info/en-gb/inspiration/culinary-vienna/>) |
| 현지화 메뉴 | 검토 완료 | 오스트리아 döner를 Berlin sandwich와 동일한 세부 배합으로 복제하지 않음. 일반 döner 명칭만 연결. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S016](<https://en.wikipedia.org/wiki/Austrian_cuisine>) · [CENS_EU_S033](<https://press.wolt.com/de-AT-AT/262712-so-bestellt-osterreich-die-wolt-insights-aus-2025/>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) · [CENS_EU_S048](<https://www.austria.info/en-gb/inspiration/culinary-vienna/>) |
| 기존 공백 | 검토 완료 | Rindsuppe 등 수프의 독립 식사 역할은 미확인. Liptauer·디저트를 한끼로 채우지 않음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S016](<https://en.wikipedia.org/wiki/Austrian_cuisine>) · [CENS_EU_S033](<https://press.wolt.com/de-AT-AT/262712-so-bestellt-osterreich-die-wolt-insights-aus-2025/>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) · [CENS_EU_S048](<https://www.austria.info/en-gb/inspiration/culinary-vienna/>) |

<a id="country-HU"></a>

### 헝가리 (HU)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | főzelék·paprikás krumpli·paprikash·pörkölt 기존 식사를 재대조. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S017](<https://en.wikipedia.org/wiki/Hungarian_cuisine>) · [CENS_EU_S051](<https://visithungary.com/articles/tasty-experiences-at-lake-balaton>) · [CENS_EU_S052](<https://en.wikipedia.org/wiki/J%C3%B3kai_bean_soup>) · [CENS_EU_S034](<https://www.foodora.com/newsroom/foodora-pizza-index-2026/>) |
| 지역 식사 | 검토 완료 | Balatonfüred 식당·가정의 Jókai soup와 한 그릇 점심·저녁을 교차 확인해 승격. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S017](<https://en.wikipedia.org/wiki/Hungarian_cuisine>) · [CENS_EU_S051](<https://visithungary.com/articles/tasty-experiences-at-lake-balaton>) · [CENS_EU_S052](<https://en.wikipedia.org/wiki/J%C3%B3kai_bean_soup>) · [CENS_EU_S034](<https://www.foodora.com/newsroom/foodora-pizza-index-2026/>) |
| 정착한 외국 음식 | 검토 완료 | 플랫폼 피자 분석으로 기존 pizza 연결을 재확인. 검색한 gyros/hamburger의 더 강한 원문은 미확보. | Hungary gyros hamburger most ordered · site.visithungary.com Jókai bean soup popular · site:visithungary.com Jókai soup | [CENS_EU_S017](<https://en.wikipedia.org/wiki/Hungarian_cuisine>) · [CENS_EU_S051](<https://visithungary.com/articles/tasty-experiences-at-lake-balaton>) · [CENS_EU_S052](<https://en.wikipedia.org/wiki/J%C3%B3kai_bean_soup>) · [CENS_EU_S034](<https://www.foodora.com/newsroom/foodora-pizza-index-2026/>) |
| 현지화 메뉴 | 검토 완료 | Halászlé의 Szeged/Baja·Balaton 변형은 새 음식으로 중복 가산하지 않음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S017](<https://en.wikipedia.org/wiki/Hungarian_cuisine>) · [CENS_EU_S051](<https://visithungary.com/articles/tasty-experiences-at-lake-balaton>) · [CENS_EU_S052](<https://en.wikipedia.org/wiki/J%C3%B3kai_bean_soup>) · [CENS_EU_S034](<https://www.foodora.com/newsroom/foodora-pizza-index-2026/>) |
| 기존 공백 | 검토 완료 | Jókai 독립 문서의 품질 경고를 기록하고 관광청의 지역 이용을 별도 확보. 기타 수프·해변 snack 역할 공백은 유지. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S017](<https://en.wikipedia.org/wiki/Hungarian_cuisine>) · [CENS_EU_S051](<https://visithungary.com/articles/tasty-experiences-at-lake-balaton>) · [CENS_EU_S052](<https://en.wikipedia.org/wiki/J%C3%B3kai_bean_soup>) · [CENS_EU_S034](<https://www.foodora.com/newsroom/foodora-pizza-index-2026/>) |

<a id="country-CZ"></a>

### 체코 (CZ)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 식당·가정의 대표 soups와 기존 mains를 대조. 흔한 soup라는 이유만으로 한끼 승격하지 않음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S018](<https://en.wikipedia.org/wiki/Czech_cuisine>) · [CENS_EU_S050](<https://english.radio.cz/being-czech-vietnamese-looking-dual-identity-8774327>) · [CENS_EU_S034](<https://www.foodora.com/newsroom/foodora-pizza-index-2026/>) |
| 지역 식사 | 검토 완료 | Wallachian kyselica·South Bohemian kulajda·kyselo를 명명 후보로 기록. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S018](<https://en.wikipedia.org/wiki/Czech_cuisine>) · [CENS_EU_S050](<https://english.radio.cz/being-czech-vietnamese-looking-dual-identity-8774327>) · [CENS_EU_S034](<https://www.foodora.com/newsroom/foodora-pizza-index-2026/>) |
| 정착한 외국 음식 | 검토 완료 | 체코 pizza 주문 이용은 확인. Prague pho는 거리 공급 관찰과 단일 가족 인터뷰여서 친숙성 추가 확정 보류. | Czech Republic pizza kebab Vietnamese pho popular · Czech Republic Vietnamese pho common lunch radio · site:radio.cz pho Vietnamese Czechs soup | [CENS_EU_S018](<https://en.wikipedia.org/wiki/Czech_cuisine>) · [CENS_EU_S050](<https://english.radio.cz/being-czech-vietnamese-looking-dual-identity-8774327>) · [CENS_EU_S034](<https://www.foodora.com/newsroom/foodora-pizza-index-2026/>) |
| 현지화 메뉴 | 검토 완료 | 베트남 음식 영향은 인정하되 체코식 조리형을 임의 생성하지 않음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S018](<https://en.wikipedia.org/wiki/Czech_cuisine>) · [CENS_EU_S050](<https://english.radio.cz/being-czech-vietnamese-looking-dual-identity-8774327>) · [CENS_EU_S034](<https://www.foodora.com/newsroom/foodora-pizza-index-2026/>) |
| 기존 공백 | 검토 완료 | 기존 비한끼 5개 수프의 독립 점심·저녁 역할 공백이 남음. 접근 차단 Radio Prague URL은 읽음으로 세지 않음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S018](<https://en.wikipedia.org/wiki/Czech_cuisine>) · [CENS_EU_S050](<https://english.radio.cz/being-czech-vietnamese-looking-dual-identity-8774327>) · [CENS_EU_S034](<https://www.foodora.com/newsroom/foodora-pizza-index-2026/>) |

<a id="country-RO"></a>

### 루마니아 (RO)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 기존 5개만 보지 않고 soup/meat/fish/vegetables의 명명 현지 메뉴를 후보화. 선호 entrée인 Ghiveci 추가. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S019](<https://en.wikipedia.org/wiki/Romanian_cuisine>) · [CENS_EU_S035](<https://agerpres.ro/english/2026/02/09/romanians-top-pizza-orders-in-south-east-europe-in-2025-analysis--1526319>) · [CENS_EU_S066](<https://romaniatourism.com/romanian-food-wine.html>) · [CENS_EU_S064](<https://en.wikipedia.org/wiki/Ghivetch>) |
| 지역 식사 | 검토 완료 | 관광 안내의 8개 지역·Danube fish와 Walachia 탐색을 진행. Walachia 원문은 406으로 unavailable. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S019](<https://en.wikipedia.org/wiki/Romanian_cuisine>) · [CENS_EU_S035](<https://agerpres.ro/english/2026/02/09/romanians-top-pizza-orders-in-south-east-europe-in-2025-analysis--1526319>) · [CENS_EU_S066](<https://romaniatourism.com/romanian-food-wine.html>) · [CENS_EU_S064](<https://en.wikipedia.org/wiki/Ghivetch>) |
| 정착한 외국 음식 | 검토 완료 | 2025 pizza 주문 근거를 연결. shaorma는 기존 한끼 유지. | Romania pizza burgers most ordered food · site:romania.travel sarmale ciorba food · site:romaniatourism.com traditional food popular ciorba · site:en.wikipedia.org Ghiveci | [CENS_EU_S019](<https://en.wikipedia.org/wiki/Romanian_cuisine>) · [CENS_EU_S035](<https://agerpres.ro/english/2026/02/09/romanians-top-pizza-orders-in-south-east-europe-in-2025-analysis--1526319>) · [CENS_EU_S066](<https://romaniatourism.com/romanian-food-wine.html>) · [CENS_EU_S064](<https://en.wikipedia.org/wiki/Ghivetch>) |
| 현지화 메뉴 | 검토 완료 | Ghiveci를 일반 Balkan ghivetch 전체 배합으로 확대하지 않음. Romanian Wiki의 채소 스튜 부분 구성만 채택. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S019](<https://en.wikipedia.org/wiki/Romanian_cuisine>) · [CENS_EU_S035](<https://agerpres.ro/english/2026/02/09/romanians-top-pizza-orders-in-south-east-europe-in-2025-analysis--1526319>) · [CENS_EU_S066](<https://romaniatourism.com/romanian-food-wine.html>) · [CENS_EU_S064](<https://en.wikipedia.org/wiki/Ghivetch>) |
| 기존 공백 | 검토 완료 | Sarmale은 이번 보조 자료도 holiday main을 강조해 기존 비한끼를 유지. 나머지 현지 수프·생선·속채운 채소는 역할/구성/친숙성 공백을 후보별 기록. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S019](<https://en.wikipedia.org/wiki/Romanian_cuisine>) · [CENS_EU_S035](<https://agerpres.ro/english/2026/02/09/romanians-top-pizza-orders-in-south-east-europe-in-2025-analysis--1526319>) · [CENS_EU_S066](<https://romaniatourism.com/romanian-food-wine.html>) · [CENS_EU_S064](<https://en.wikipedia.org/wiki/Ghivetch>) |

<a id="country-SE"></a>

### 스웨덴 (SE)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | husmanskost·목요일 pea soup·기존 meatball/stroganoff 등의 식사 연결을 대조. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S020](<https://en.wikipedia.org/wiki/Swedish_cuisine>) · [CENS_EU_S046](<https://visitsweden.com/where-to-go/southern-sweden/malmo/food-and-drink-malmo/?what_to_do=4245>) · [CENS_EU_S034](<https://www.foodora.com/newsroom/foodora-pizza-index-2026/>) |
| 지역 식사 | 검토 완료 | Malmö의 거리 전반 falafel을 지역 친숙한 식사로 추가. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S020](<https://en.wikipedia.org/wiki/Swedish_cuisine>) · [CENS_EU_S046](<https://visitsweden.com/where-to-go/southern-sweden/malmo/food-and-drink-malmo/?what_to_do=4245>) · [CENS_EU_S034](<https://www.foodora.com/newsroom/foodora-pizza-index-2026/>) |
| 정착한 외국 음식 | 검토 완료 | 기존 pizza/taco와 Malmö 국제 음식 식당 맥락을 검토. 일반 falafel만 검증 범위에 추가. | Sweden sushi falafel popular · site:visitsweden.com malmo falafel | [CENS_EU_S020](<https://en.wikipedia.org/wiki/Swedish_cuisine>) · [CENS_EU_S046](<https://visitsweden.com/where-to-go/southern-sweden/malmo/food-and-drink-malmo/?what_to_do=4245>) · [CENS_EU_S034](<https://www.foodora.com/newsroom/foodora-pizza-index-2026/>) |
| 현지화 메뉴 | 검토 완료 | 기존 kebab pizza는 유지. 한 식당의 vegan kebab을 일반 국가형으로 만들지 않음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S020](<https://en.wikipedia.org/wiki/Swedish_cuisine>) · [CENS_EU_S046](<https://visitsweden.com/where-to-go/southern-sweden/malmo/food-and-drink-malmo/?what_to_do=4245>) · [CENS_EU_S034](<https://www.foodora.com/newsroom/foodora-pizza-index-2026/>) |
| 기존 공백 | 검토 완료 | Blood pudding/blodpalt 등 목록 음식의 단독 식사/구성 검증 공백과 전국 sushi 이용 원문 미확보를 남김. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S020](<https://en.wikipedia.org/wiki/Swedish_cuisine>) · [CENS_EU_S046](<https://visitsweden.com/where-to-go/southern-sweden/malmo/food-and-drink-malmo/?what_to_do=4245>) · [CENS_EU_S034](<https://www.foodora.com/newsroom/foodora-pizza-index-2026/>) |

<a id="country-NO"></a>

### 노르웨이 (NO)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 실제 저녁 자기보고에서 빠졌던 Kjøttkaker·Fiskekaker를 Wiki 명명 구성과 맞추어 추가. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S021](<https://en.wikipedia.org/wiki/Norwegian_cuisine>) · [CENS_EU_S039](<https://norges-sjoematraad-as.mynewsdesk.com/news/denne-sjoematen-spiser-vi-oftest-til-middag-500206?site=no>) · [CENS_EU_S061](<https://en.wikipedia.org/wiki/Fishcake>) |
| 지역 식사 | 검토 완료 | 기존 Fårikål·서부 Christmas 음식·지역 고기/생선 메뉴를 구분. 명절식을 평일로 바꾸지 않음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S021](<https://en.wikipedia.org/wiki/Norwegian_cuisine>) · [CENS_EU_S039](<https://norges-sjoematraad-as.mynewsdesk.com/news/denne-sjoematen-spiser-vi-oftest-til-middag-500206?site=no>) · [CENS_EU_S061](<https://en.wikipedia.org/wiki/Fishcake>) |
| 정착한 외국 음식 | 검토 완료 | 정착 국제 저녁의 sushi와 fish & chips를 추가. 기존 pizza·taco·burger는 유지. | Norway sushi kebab popular meal | [CENS_EU_S021](<https://en.wikipedia.org/wiki/Norwegian_cuisine>) · [CENS_EU_S039](<https://norges-sjoematraad-as.mynewsdesk.com/news/denne-sjoematen-spiser-vi-oftest-til-middag-500206?site=no>) · [CENS_EU_S061](<https://en.wikipedia.org/wiki/Fishcake>) |
| 현지화 메뉴 | 검토 완료 | Norwegian meat patties를 Swedish Köttbullar와 합치지 않음. fishcake의 생선종 대안은 전부 core가 아님. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S021](<https://en.wikipedia.org/wiki/Norwegian_cuisine>) · [CENS_EU_S039](<https://norges-sjoematraad-as.mynewsdesk.com/news/denne-sjoematen-spiser-vi-oftest-til-middag-500206?site=no>) · [CENS_EU_S061](<https://en.wikipedia.org/wiki/Fishcake>) |
| 기존 공백 | 검토 완료 | lasagne/carbonara/tikka masala 등의 정확한 부분 구성 일치, fish gratin의 음식 정체성 검증이 남음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S021](<https://en.wikipedia.org/wiki/Norwegian_cuisine>) · [CENS_EU_S039](<https://norges-sjoematraad-as.mynewsdesk.com/news/denne-sjoematen-spiser-vi-oftest-til-middag-500206?site=no>) · [CENS_EU_S061](<https://en.wikipedia.org/wiki/Fishcake>) |

<a id="country-DK"></a>

### 덴마크 (DK)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 저녁 main과 soup를 검토하며 기존 frikadeller/hakkebøf 식사 연결 대조. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S022](<https://en.wikipedia.org/wiki/Danish_cuisine>) · [CENS_EU_S049](<https://www.food.dtu.dk/english/-/media/institutter/foedevareinstituttet/publikationer/pub-2024/sammensaetningen-af-takeaway-maaltider-i-danmark-final.pdf>) |
| 지역 식사 | 검토 완료 | Bornholm smoked fish·지역 Gule ærter 행사 맥락을 검토. 지역 특산물만으로 독립 한끼 확정하지 않음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S022](<https://en.wikipedia.org/wiki/Danish_cuisine>) · [CENS_EU_S049](<https://www.food.dtu.dk/english/-/media/institutter/foedevareinstituttet/publikationer/pub-2024/sammensaetningen-af-takeaway-maaltider-i-danmark-final.pdf>) |
| 정착한 외국 음식 | 검토 완료 | 시장 판매에 근거해 선정한 전국 인기 takeaway 표본의 sushi 식사를 추가. | Denmark sushi common food · site:visitdenmark.com yellow pea soup · site:visitdenmark.com chicken soup | [CENS_EU_S022](<https://en.wikipedia.org/wiki/Danish_cuisine>) · [CENS_EU_S049](<https://www.food.dtu.dk/english/-/media/institutter/foedevareinstituttet/publikationer/pub-2024/sammensaetningen-af-takeaway-maaltider-i-danmark-final.pdf>) |
| 현지화 메뉴 | 검토 완료 | döner pita/dürüm 등 DTU 분류를 특정 기존 Lebanese shawarma 또는 새 덴마크형으로 복제하지 않음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S022](<https://en.wikipedia.org/wiki/Danish_cuisine>) · [CENS_EU_S049](<https://www.food.dtu.dk/english/-/media/institutter/foedevareinstituttet/publikationer/pub-2024/sammensaetningen-af-takeaway-maaltider-i-danmark-final.pdf>) |
| 기존 공백 | 검토 완료 | Gule ærter·Hønsekødssuppe는 한그릇 역할은 있으나 전통 음식 감소 경고와 현대 친숙성 추가 검증이 남아 보류. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S022](<https://en.wikipedia.org/wiki/Danish_cuisine>) · [CENS_EU_S049](<https://www.food.dtu.dk/english/-/media/institutter/foedevareinstituttet/publikationer/pub-2024/sammensaetningen-af-takeaway-maaltider-i-danmark-final.pdf>) |

<a id="country-FI"></a>

### 핀란드 (FI)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | kotiruoka와 perinneruoka의 차이를 확인. 명시적으로 인기 있는 fried Baltic herring 추가. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S023](<https://en.wikipedia.org/wiki/Finnish_cuisine>) · [CENS_EU_S037](<https://yhteiskuntaorientaatio.fi/en/learning-materials/people-and-culture/food-culture-and-eating-habits>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) |
| 지역 식사 | 검토 완료 | Lapland·Kainuu·Karelia·스웨덴어권 생선 후보를 기록. 기존 reindeer/lohikeitto 등을 유지. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S023](<https://en.wikipedia.org/wiki/Finnish_cuisine>) · [CENS_EU_S037](<https://yhteiskuntaorientaatio.fi/en/learning-materials/people-and-culture/food-culture-and-eating-habits>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) |
| 정착한 외국 음식 | 검토 완료 | civic 교육자료의 weekday sushi 및 정착 인기 döner를 연결. | Finland sushi kebab popular food | [CENS_EU_S023](<https://en.wikipedia.org/wiki/Finnish_cuisine>) · [CENS_EU_S037](<https://yhteiskuntaorientaatio.fi/en/learning-materials/people-and-culture/food-culture-and-eating-habits>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) |
| 현지화 메뉴 | 검토 완료 | 핀란드식 fry/herring을 임의로 Silakkapihvit라는 더 좁은 형태로 명명하지 않음. Swedish/Finnish 식사 ID를 중복 생성하지 않음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S023](<https://en.wikipedia.org/wiki/Finnish_cuisine>) · [CENS_EU_S037](<https://yhteiskuntaorientaatio.fi/en/learning-materials/people-and-culture/food-culture-and-eating-habits>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) |
| 기존 공백 | 검토 완료 | Smoked herring·Karelian pie·Kainuu soup의 단독 한끼 역할 또는 구성 공백은 유지. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S023](<https://en.wikipedia.org/wiki/Finnish_cuisine>) · [CENS_EU_S037](<https://yhteiskuntaorientaatio.fi/en/learning-materials/people-and-culture/food-culture-and-eating-habits>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) |

<a id="country-HR"></a>

### 크로아티아 (HR)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | Manistra na pome의 staple과 기존 poultry/mlinci·stew 식사 연결을 검토. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S024](<https://en.wikipedia.org/wiki/Croatian_cuisine>) · [CENS_EU_S036](<https://gastro.24sata.hr/najave/otkrivamo-koju-pizzu-hrvati-najcesce-narucuju-31850>) |
| 지역 식사 | 검토 완료 | Dalmatia·Istria·Krk·Slavonia·Dubrovnik 파스타/스튜 후보를 명명별 기록. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S024](<https://en.wikipedia.org/wiki/Croatian_cuisine>) · [CENS_EU_S036](<https://gastro.24sata.hr/najave/otkrivamo-koju-pizzu-hrvati-najcesce-narucuju-31850>) |
| 정착한 외국 음식 | 검토 완료 | 35개 이상 도시의 pizza 주문을 근거로 공용 피자 ID 연결. | Croatia pizza popular locals | [CENS_EU_S024](<https://en.wikipedia.org/wiki/Croatian_cuisine>) · [CENS_EU_S036](<https://gastro.24sata.hr/najave/otkrivamo-koju-pizzu-hrvati-najcesce-narucuju-31850>) |
| 현지화 메뉴 | 검토 완료 | Slavonska/Kajmak pizza는 Wiki 정체성 미확인. pasta 모양 이름만으로 새 조리형을 생성하지 않음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S024](<https://en.wikipedia.org/wiki/Croatian_cuisine>) · [CENS_EU_S036](<https://gastro.24sata.hr/najave/otkrivamo-koju-pizzu-hrvati-najcesce-narucuju-31850>) |
| 기존 공백 | 검토 완료 | 크로아티아 soup의 lighter first-course 문맥 때문에 독립 식사로 일괄 승격하지 않음. stew별 현대 친숙성 확인 공백. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S024](<https://en.wikipedia.org/wiki/Croatian_cuisine>) · [CENS_EU_S036](<https://gastro.24sata.hr/najave/otkrivamo-koju-pizzu-hrvati-najcesce-narucuju-31850>) |

<a id="country-RS"></a>

### 세르비아 (RS)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | grill 식사가 일반 restaurant main/fast food인 맥락과 기존 육류 메뉴를 대조. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S025](<https://en.wikipedia.org/wiki/Serbian_cuisine>) · [CENS_EU_S042](<https://publicpolicy.rs/publikacije/797f63715a2ad5e3ec301c51fe09ad027c46b5c7.pdf>) |
| 지역 식사 | 검토 완료 | Southern Serbia mućkalica·Vojvodina flekice/rinflajš 후보를 검토. Tafelspitz와 유사하다는 이유로 같은 ID를 부여하지 않음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S025](<https://en.wikipedia.org/wiki/Serbian_cuisine>) · [CENS_EU_S042](<https://publicpolicy.rs/publikacije/797f63715a2ad5e3ec301c51fe09ad027c46b5c7.pdf>) |
| 정착한 외국 음식 | 검토 완료 | 앱 이용자 조사에서 pizza·burger를 연결하고 Balkan의 common moussaka를 기존 일반 ID에 연결. | Serbia pizza fast food popular · Serbia pizza most ordered Glovo | [CENS_EU_S025](<https://en.wikipedia.org/wiki/Serbian_cuisine>) · [CENS_EU_S042](<https://publicpolicy.rs/publikacije/797f63715a2ad5e3ec301c51fe09ad027c46b5c7.pdf>) |
| 현지화 메뉴 | 검토 완료 | 세르비아 musaka와 Greek béchamel형을 동일한 고정 배합으로 보지 않음. 원래 일반형 ID의 부분 구성만 유지. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S025](<https://en.wikipedia.org/wiki/Serbian_cuisine>) · [CENS_EU_S042](<https://publicpolicy.rs/publikacije/797f63715a2ad5e3ec301c51fe09ad027c46b5c7.pdf>) |
| 기존 공백 | 검토 완료 | Domaća supa는 보통 점심 전 entrée라는 문맥이므로 기존 비한끼 유지. 기타 스튜·속채운 채소의 친숙성 보강은 남음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S025](<https://en.wikipedia.org/wiki/Serbian_cuisine>) · [CENS_EU_S042](<https://publicpolicy.rs/publikacije/797f63715a2ad5e3ec301c51fe09ad027c46b5c7.pdf>) |

<a id="country-BA"></a>

### 보스니아 헤르체고비나 (BA)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 기존 5개 외에 meat dishes·pita·stew 후보를 모두 처분 기록. Bosanski lonac의 현대 가정 스튜 맥락을 추가. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S026](<https://en.wikipedia.org/wiki/Bosnian_cuisine>) · [CENS_EU_S040](<https://www.klix.ba/lifestyle/gastro/znate-li-da-je-capricciosa-najprodavanija-pizza-u-bih-u-jednoj-minuti-stigla-cak-41-narudzba/230209047>) · [CENS_EU_S065](<https://en.wikipedia.org/wiki/Bosnian_pot>) · [CENS_EU_S067](<https://www.sarajevonavigator.ba/ba/text/183>) |
| 지역 식사 | 검토 완료 | Sarajevo의 sahan을 별도로 조사. 현지 인기 근거와 Wiki 정체성 검증 공백을 분리. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S026](<https://en.wikipedia.org/wiki/Bosnian_cuisine>) · [CENS_EU_S040](<https://www.klix.ba/lifestyle/gastro/znate-li-da-je-capricciosa-najprodavanija-pizza-u-bih-u-jednoj-minuti-stigla-cak-41-narudzba/230209047>) · [CENS_EU_S065](<https://en.wikipedia.org/wiki/Bosnian_pot>) · [CENS_EU_S067](<https://www.sarajevonavigator.ba/ba/text/183>) |
| 정착한 외국 음식 | 검토 완료 | 실제 주문에서 pizza·burger·gyros를 연결. | Bosnia pizza fast food popular · Bosnia popular pizza orders Klix · site:klix.ba korpa najvise narucivali pizza burgeri 2025 · site:visitsarajevo.ba pita burek zeljanica · site:visitsarajevo.ba food burek sarma · site:sarajevo.travel traditional food dolma ascinica · site:en.wikipedia.org "Bosanski lonac" · site:sarajevo.travel "pita" "popular" · site:sarajevo.travel "aščinica" dishes · site:sarajevo.travel "pita" "Bosnians" · site:visitsarajevo.ba "burek" · site:en.wikipedia.org "Sarajevski sahan" | [CENS_EU_S026](<https://en.wikipedia.org/wiki/Bosnian_cuisine>) · [CENS_EU_S040](<https://www.klix.ba/lifestyle/gastro/znate-li-da-je-capricciosa-najprodavanija-pizza-u-bih-u-jednoj-minuti-stigla-cak-41-narudzba/230209047>) · [CENS_EU_S065](<https://en.wikipedia.org/wiki/Bosnian_pot>) · [CENS_EU_S067](<https://www.sarajevonavigator.ba/ba/text/183>) |
| 현지화 메뉴 | 검토 완료 | Bosnian zeljanica·sirnica·krompiruša를 Greek spanakopita와 혼합하지 않음. Sahan 구성원의 인기도를 접시 전체에서 자동 상속하지 않음. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S026](<https://en.wikipedia.org/wiki/Bosnian_cuisine>) · [CENS_EU_S040](<https://www.klix.ba/lifestyle/gastro/znate-li-da-je-capricciosa-najprodavanija-pizza-u-bih-u-jednoj-minuti-stigla-cak-41-narudzba/230209047>) · [CENS_EU_S065](<https://en.wikipedia.org/wiki/Bosnian_pot>) · [CENS_EU_S067](<https://www.sarajevonavigator.ba/ba/text/183>) |
| 기존 공백 | 검토 완료 | 보스니아 현지 채소·pita·stuffed food 후보의 Wikipedia 정체성 및 한끼 친숙성을 함께 충족하는 검증이 여전히 부족. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S026](<https://en.wikipedia.org/wiki/Bosnian_cuisine>) · [CENS_EU_S040](<https://www.klix.ba/lifestyle/gastro/znate-li-da-je-capricciosa-najprodavanija-pizza-u-bih-u-jednoj-minuti-stigla-cak-41-narudzba/230209047>) · [CENS_EU_S065](<https://en.wikipedia.org/wiki/Bosnian_pot>) · [CENS_EU_S067](<https://www.sarajevonavigator.ba/ba/text/183>) |

<a id="country-CA"></a>

### 캐나다 (CA)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 기존 Quebec·Toronto·대서양 연안 식사 항목을 이번 국가 맥락과 대조. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S028](<https://en.wikipedia.org/wiki/Canadian_cuisine>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) · [CENS_EU_S054](<https://en.wikipedia.org/wiki/Donair>) |
| 지역 식사 | 검토 완료 | Halifax/Atlantic Canada donair의 인기가 다른 캐나다 지역으로 확산된 맥락을 추가. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S028](<https://en.wikipedia.org/wiki/Canadian_cuisine>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) · [CENS_EU_S054](<https://en.wikipedia.org/wiki/Donair>) |
| 정착한 외국 음식 | 검토 완료 | 기존 sushi·pizza·burger와 일본계·인도계 영향의 문화/이용 차이를 점검. | site:halifax.ca donair official food | [CENS_EU_S028](<https://en.wikipedia.org/wiki/Canadian_cuisine>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) · [CENS_EU_S054](<https://en.wikipedia.org/wiki/Donair>) |
| 현지화 메뉴 | 검토 완료 | Halifax donair를 일반 döner 또는 Edmonton 변형과 구분해 신규 구성. 독립 문서 AI 경고 때문에 Doner kebab의 Canada 절만 사실 근거로 사용. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S028](<https://en.wikipedia.org/wiki/Canadian_cuisine>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) · [CENS_EU_S054](<https://en.wikipedia.org/wiki/Donair>) |
| 기존 공백 | 검토 완료 | BC roll·California roll·sushi pizza 등의 개별 식사/구성/계열 확인은 미완료. Halifax 의회 문서 403도 별도 기록. | 별도 검색어 기록 없음; 읽은 자료 재사용 | [CENS_EU_S028](<https://en.wikipedia.org/wiki/Canadian_cuisine>) · [CENS_EU_S055](<https://en.wikipedia.org/wiki/Doner_kebab>) · [CENS_EU_S054](<https://en.wikipedia.org/wiki/Donair>) |

<a id="country-CO"></a>

### 콜롬비아 (CO)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 지역 대표 main들 및 Caribbean salchipapa의 인기 확인. | Colombia comida hamburguesa pizza popular regional | [CENS_OT_S013](<https://en.wikipedia.org/wiki/Colombian_cuisine>) · [CENS_OT_S040](<https://en.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S041](<https://es.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S085](<https://es.wikipedia.org/wiki/Arroz_con_pollo>) · [CENS_OT_S086](<https://es.wikipedia.org/wiki/Salchicha>) |
| 지역 식사 | 검토 완료 | Bogotá/Antioquia/Caribbean/llanos 등 문서 지역 범위를 보존. Salchipapa는 Caribbean에 한정. | Colombia comida hamburguesa pizza popular regional | [CENS_OT_S013](<https://en.wikipedia.org/wiki/Colombian_cuisine>) · [CENS_OT_S040](<https://en.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S041](<https://es.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S085](<https://es.wikipedia.org/wiki/Arroz_con_pollo>) · [CENS_OT_S086](<https://es.wikipedia.org/wiki/Salchicha>) |
| 정착한 외국 음식 | 검토 완료 | Kibbeh의 이민 영향과 pizza/hamburger 검색 결과는 전체 지역 한끼 빈도로 확대 안 함. | Colombia comida hamburguesa pizza popular regional | [CENS_OT_S013](<https://en.wikipedia.org/wiki/Colombian_cuisine>) · [CENS_OT_S040](<https://en.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S041](<https://es.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S085](<https://es.wikipedia.org/wiki/Arroz_con_pollo>) · [CENS_OT_S086](<https://es.wikipedia.org/wiki/Salchicha>) |
| 현지화 메뉴 | 검토 완료 | Salchipapa의 salvajada/choripapa는 조리형별 구성이 달라 같은 고정 recipe로 합산하지 않음. | Colombia comida hamburguesa pizza popular regional | [CENS_OT_S013](<https://en.wikipedia.org/wiki/Colombian_cuisine>) · [CENS_OT_S040](<https://en.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S041](<https://es.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S085](<https://es.wikipedia.org/wiki/Arroz_con_pollo>) · [CENS_OT_S086](<https://es.wikipedia.org/wiki/Salchicha>) |
| 기존 공백 | 검토 완료 | 기존 7개 main을 제외한 tamal/lechona/mute 등은 식사 역할 외 현재 친숙성·동일 recipe 연결 보강 필요. | Colombia comida hamburguesa pizza popular regional | [CENS_OT_S013](<https://en.wikipedia.org/wiki/Colombian_cuisine>) · [CENS_OT_S040](<https://en.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S041](<https://es.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S085](<https://es.wikipedia.org/wiki/Arroz_con_pollo>) · [CENS_OT_S086](<https://es.wikipedia.org/wiki/Salchicha>) |

<a id="country-CL"></a>

### 칠레 (CL)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | Cazuela의 typical meal·common chicken/beef형과 기존 main들을 대조. | Chile cazuela churrasco popular comida | [CENS_OT_S014](<https://en.wikipedia.org/wiki/Chilean_cuisine>) · [CENS_OT_S042](<https://en.wikipedia.org/wiki/Cazuela>) |
| 지역 식사 | 검토 완료 | 중부·Chiloé·남부의 curanto/pulmay/cancato 등 명명 후보 전부 보류 사유 기록. | Chile cazuela churrasco popular comida | [CENS_OT_S014](<https://en.wikipedia.org/wiki/Chilean_cuisine>) · [CENS_OT_S042](<https://en.wikipedia.org/wiki/Cazuela>) |
| 정착한 외국 음식 | 검토 완료 | Sushi는 이미 포함. 새로운 외래 일반 음식은 이번 범위에서 근거 부족. | Chile cazuela churrasco popular comida | [CENS_OT_S014](<https://en.wikipedia.org/wiki/Chilean_cuisine>) · [CENS_OT_S042](<https://en.wikipedia.org/wiki/Cazuela>) |
| 현지화 메뉴 | 검토 완료 | Cazuela chilota의 seafood형은 새 일반 Chilean stock 모델과 합치지 않음. | Chile cazuela churrasco popular comida | [CENS_OT_S014](<https://en.wikipedia.org/wiki/Chilean_cuisine>) · [CENS_OT_S042](<https://en.wikipedia.org/wiki/Cazuela>) |
| 기존 공백 | 검토 완료 | Cazuela poultry/meat를 동시 core로 합산하지 않음. 기타 지역 목록의 전통성만으로 빈도 확정 안 함. | Chile cazuela churrasco popular comida | [CENS_OT_S014](<https://en.wikipedia.org/wiki/Chilean_cuisine>) · [CENS_OT_S042](<https://en.wikipedia.org/wiki/Cazuela>) |

<a id="country-EC"></a>

### 에콰도르 (EC)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | Encebollado/hornado 기존 식사, 차울라판 및 salchipapa 현지 메뉴 추가. | Ecuador chaulafan popular chifa | [CENS_OT_S015](<https://en.wikipedia.org/wiki/Ecuadorian_cuisine>) · [CENS_OT_S040](<https://en.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S041](<https://es.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S043](<https://es.wikipedia.org/wiki/Chaulaf%C3%A1n>) · [CENS_OT_S086](<https://es.wikipedia.org/wiki/Salchicha>) |
| 지역 식사 | 검토 완료 | Quevedo chifa·Loja와 coastal/highland street-food 차이를 제한하여 기록. | Ecuador chaulafan popular chifa | [CENS_OT_S015](<https://en.wikipedia.org/wiki/Ecuadorian_cuisine>) · [CENS_OT_S040](<https://en.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S041](<https://es.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S043](<https://es.wikipedia.org/wiki/Chaulaf%C3%A1n>) · [CENS_OT_S086](<https://es.wikipedia.org/wiki/Salchicha>) |
| 정착한 외국 음식 | 검토 완료 | 중국계 fried rice 수용을 named chaulafán으로 확인. 일반 foreign cuisine 항목을 추가하지 않음. | Ecuador chaulafan popular chifa | [CENS_OT_S015](<https://en.wikipedia.org/wiki/Ecuadorian_cuisine>) · [CENS_OT_S040](<https://en.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S041](<https://es.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S043](<https://es.wikipedia.org/wiki/Chaulaf%C3%A1n>) · [CENS_OT_S086](<https://es.wikipedia.org/wiki/Salchicha>) |
| 현지화 메뉴 | 검토 완료 | 차울라판 infobox 혼합형과 역사 문단의 쇠고기를 분리. papipollo 변형은 별도 검증 전 보류. | Ecuador chaulafan popular chifa | [CENS_OT_S015](<https://en.wikipedia.org/wiki/Ecuadorian_cuisine>) · [CENS_OT_S040](<https://en.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S041](<https://es.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S043](<https://es.wikipedia.org/wiki/Chaulaf%C3%A1n>) · [CENS_OT_S086](<https://es.wikipedia.org/wiki/Salchicha>) |
| 기존 공백 | 검토 완료 | Peru ceviche ID의 구성을 Ecuador ceviche에 자동 이식하지 않음. viche/corviche 역할·빈도 공백. | Ecuador chaulafan popular chifa | [CENS_OT_S015](<https://en.wikipedia.org/wiki/Ecuadorian_cuisine>) · [CENS_OT_S040](<https://en.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S041](<https://es.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S043](<https://es.wikipedia.org/wiki/Chaulaf%C3%A1n>) · [CENS_OT_S086](<https://es.wikipedia.org/wiki/Salchicha>) |

<a id="country-BO"></a>

### 볼리비아 (BO)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | Silpancho/pique/saice/sopa de maní 기존 meal과 전국 popular salchipapa를 확인. | Bolivia pollo broaster salchipapa popular | [CENS_OT_S016](<https://en.wikipedia.org/wiki/Bolivian_cuisine>) · [CENS_OT_S040](<https://en.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S041](<https://es.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S086](<https://es.wikipedia.org/wiki/Salchicha>) |
| 지역 식사 | 검토 완료 | 지역 lunch 목록과 fried-sausage 변형 이름을 구분. | Bolivia pollo broaster salchipapa popular | [CENS_OT_S016](<https://en.wikipedia.org/wiki/Bolivian_cuisine>) · [CENS_OT_S040](<https://en.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S041](<https://es.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S086](<https://es.wikipedia.org/wiki/Salchicha>) |
| 정착한 외국 음식 | 검토 완료 | 페루 기원 salchipapa를 공통 ID로 재사용하고 broad foreign brands는 추가 안 함. | Bolivia pollo broaster salchipapa popular | [CENS_OT_S016](<https://en.wikipedia.org/wiki/Bolivian_cuisine>) · [CENS_OT_S040](<https://en.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S041](<https://es.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S086](<https://es.wikipedia.org/wiki/Salchicha>) |
| 현지화 메뉴 | 검토 완료 | albondipapa/pollopapa/bifepapa/salchichuño는 별개의 성분 변화라 원형에 합산하지 않음. | Bolivia pollo broaster salchipapa popular | [CENS_OT_S016](<https://en.wikipedia.org/wiki/Bolivian_cuisine>) · [CENS_OT_S040](<https://en.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S041](<https://es.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S086](<https://es.wikipedia.org/wiki/Salchicha>) |
| 기존 공백 | 검토 완료 | Fricasé·salteña·charque 등은 단순 대표 목록을 넘어 일상 main 이용 근거 보강이 필요. | Bolivia pollo broaster salchipapa popular | [CENS_OT_S016](<https://en.wikipedia.org/wiki/Bolivian_cuisine>) · [CENS_OT_S040](<https://en.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S041](<https://es.wikipedia.org/wiki/Salchipapa>) · [CENS_OT_S086](<https://es.wikipedia.org/wiki/Salchicha>) |

<a id="country-CR"></a>

### 코스타리카 (CR)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | Casado/gallo pinto 기존 meal, chifrijo의 main portion과 common 이용을 확인. | Costa Rica chop suey popular comida | [CENS_OT_S017](<https://en.wikipedia.org/wiki/Costa_Rican_cuisine>) · [CENS_OT_S044](<https://es.wikipedia.org/wiki/Gastronom%C3%ADa_de_Costa_Rica>) · [CENS_OT_S063](<https://es.wikipedia.org/wiki/Chifrijo>) · [CENS_OT_S074](<https://en.wikipedia.org/wiki/Pizza>) · [CENS_OT_S075](<https://en.wikipedia.org/wiki/Sushi>) |
| 지역 식사 | 검토 완료 | Caribbean rice/beans/rondón과 중국계 주거 식사 문맥을 별도로 읽음. | Costa Rica chop suey popular comida | [CENS_OT_S017](<https://en.wikipedia.org/wiki/Costa_Rican_cuisine>) · [CENS_OT_S044](<https://es.wikipedia.org/wiki/Gastronom%C3%ADa_de_Costa_Rica>) · [CENS_OT_S063](<https://es.wikipedia.org/wiki/Chifrijo>) · [CENS_OT_S074](<https://en.wikipedia.org/wiki/Pizza>) · [CENS_OT_S075](<https://en.wikipedia.org/wiki/Sushi>) |
| 정착한 외국 음식 | 검토 완료 | Sushi·pizza의 명시적인 폭넓은 수용을 새 destination links로 적용. | Costa Rica chop suey popular comida | [CENS_OT_S017](<https://en.wikipedia.org/wiki/Costa_Rican_cuisine>) · [CENS_OT_S044](<https://es.wikipedia.org/wiki/Gastronom%C3%ADa_de_Costa_Rica>) · [CENS_OT_S063](<https://es.wikipedia.org/wiki/Chifrijo>) · [CENS_OT_S074](<https://en.wikipedia.org/wiki/Pizza>) · [CENS_OT_S075](<https://en.wikipedia.org/wiki/Sushi>) |
| 현지화 메뉴 | 검토 완료 | 비중국계 가정에도 popular한 chop suey는 지역형 별도 저장, 기존 arroz cantonés는 중복 안 함. | Costa Rica chop suey popular comida | [CENS_OT_S017](<https://en.wikipedia.org/wiki/Costa_Rican_cuisine>) · [CENS_OT_S044](<https://es.wikipedia.org/wiki/Gastronom%C3%ADa_de_Costa_Rica>) · [CENS_OT_S063](<https://es.wikipedia.org/wiki/Chifrijo>) · [CENS_OT_S074](<https://en.wikipedia.org/wiki/Pizza>) · [CENS_OT_S075](<https://en.wikipedia.org/wiki/Sushi>) |
| 기존 공백 | 검토 완료 | chifrijo rice optional을 보존. burger/shawarma 등 단백질 고정 recipe와의 일치가 약한 후보는 보류. | Costa Rica chop suey popular comida | [CENS_OT_S017](<https://en.wikipedia.org/wiki/Costa_Rican_cuisine>) · [CENS_OT_S044](<https://es.wikipedia.org/wiki/Gastronom%C3%ADa_de_Costa_Rica>) · [CENS_OT_S063](<https://es.wikipedia.org/wiki/Chifrijo>) · [CENS_OT_S074](<https://en.wikipedia.org/wiki/Pizza>) · [CENS_OT_S075](<https://en.wikipedia.org/wiki/Sushi>) |

<a id="country-CU"></a>

### 쿠바 (CU)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 기존 picadillo/ajiaco/arroz frito와 street pizza를 확인. Ropa vieja의 관광객 편향 반례 반영. | Cuba pizza comida popular ropa vieja · Cuba 2025 pizza cubanos comida callejera Reuters | [CENS_OT_S018](<https://en.wikipedia.org/wiki/Cuban_cuisine>) · [CENS_OT_S046](<https://en.wikipedia.org/wiki/Ropa_vieja>) · [CENS_OT_S070](<https://www.roughguides.com/cuba/eating-drinking/>) · [CENS_OT_S074](<https://en.wikipedia.org/wiki/Pizza>) · [CENS_OT_S084](<https://cubaniatravel.com/stories/eating-cuba-cubas-culinary-culture/>) |
| 지역 식사 | 검토 완료 | 큰 도시/마을/관광지 문맥을 구분하고 가이드의 공급·통화 설명이 오래된 한계를 기록. | Cuba pizza comida popular ropa vieja · Cuba 2025 pizza cubanos comida callejera Reuters | [CENS_OT_S018](<https://en.wikipedia.org/wiki/Cuban_cuisine>) · [CENS_OT_S046](<https://en.wikipedia.org/wiki/Ropa_vieja>) · [CENS_OT_S070](<https://www.roughguides.com/cuba/eating-drinking/>) · [CENS_OT_S074](<https://en.wikipedia.org/wiki/Pizza>) · [CENS_OT_S084](<https://cubaniatravel.com/stories/eating-cuba-cubas-culinary-culture/>) |
| 정착한 외국 음식 | 검토 완료 | Pizza는 두 이용 출처 교차 확인; hamburger는 기존 meat recipe와 Cuban형의 성분 일치 공백. | Cuba pizza comida popular ropa vieja · Cuba 2025 pizza cubanos comida callejera Reuters | [CENS_OT_S018](<https://en.wikipedia.org/wiki/Cuban_cuisine>) · [CENS_OT_S046](<https://en.wikipedia.org/wiki/Ropa_vieja>) · [CENS_OT_S070](<https://www.roughguides.com/cuba/eating-drinking/>) · [CENS_OT_S074](<https://en.wikipedia.org/wiki/Pizza>) · [CENS_OT_S084](<https://cubaniatravel.com/stories/eating-cuba-cubas-culinary-culture/>) |
| 현지화 메뉴 | 검토 완료 | Cuban sandwich/medianoche는 미국 이민형과 Cuba 이용을 구분. 외래 음식의 구체 Cuban recipe는 미확인. | Cuba pizza comida popular ropa vieja · Cuba 2025 pizza cubanos comida callejera Reuters | [CENS_OT_S018](<https://en.wikipedia.org/wiki/Cuban_cuisine>) · [CENS_OT_S046](<https://en.wikipedia.org/wiki/Ropa_vieja>) · [CENS_OT_S070](<https://www.roughguides.com/cuba/eating-drinking/>) · [CENS_OT_S074](<https://en.wikipedia.org/wiki/Pizza>) · [CENS_OT_S084](<https://cubaniatravel.com/stories/eating-cuba-cubas-culinary-culture/>) |
| 기존 공백 | 검토 완료 | Ropa vieja 대표성만으로 한끼 등록하지 않음. 보충 자료의 meat-free·안전성 단정은 수집 사실/규칙에 전용 안 함. | Cuba pizza comida popular ropa vieja · Cuba 2025 pizza cubanos comida callejera Reuters | [CENS_OT_S018](<https://en.wikipedia.org/wiki/Cuban_cuisine>) · [CENS_OT_S046](<https://en.wikipedia.org/wiki/Ropa_vieja>) · [CENS_OT_S070](<https://www.roughguides.com/cuba/eating-drinking/>) · [CENS_OT_S074](<https://en.wikipedia.org/wiki/Pizza>) · [CENS_OT_S084](<https://cubaniatravel.com/stories/eating-cuba-cubas-culinary-culture/>) |

<a id="country-DO"></a>

### 도미니카공화국 (DO)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | guisado·mangú·spaghetti·pico y pala 기존 meal을 확인하고 classic locrio 추가. | Dominican Republic la bandera locrio daily lunch | [CENS_OT_S019](<https://en.wikipedia.org/wiki/Dominican_Republic_cuisine>) · [CENS_OT_S047](<https://en.wikipedia.org/wiki/Locrio>) |
| 지역 식사 | 검토 완료 | 저소득 지역 pico y pala·Cocolo와 eastern region 식사 범위를 기록. | Dominican Republic la bandera locrio daily lunch | [CENS_OT_S019](<https://en.wikipedia.org/wiki/Dominican_Republic_cuisine>) · [CENS_OT_S047](<https://en.wikipedia.org/wiki/Locrio>) |
| 정착한 외국 음식 | 검토 완료 | Lebanese/Cuban/Puerto Rican 유입은 읽었으나 각 named recipe의 현지 빈도는 별도 미확인. | Dominican Republic la bandera locrio daily lunch | [CENS_OT_S019](<https://en.wikipedia.org/wiki/Dominican_Republic_cuisine>) · [CENS_OT_S047](<https://en.wikipedia.org/wiki/Locrio>) |
| 현지화 메뉴 | 검토 완료 | locrio의 poultry/fish/salami 대안과 Dominican spaghetti 기존형을 구분. | Dominican Republic la bandera locrio daily lunch | [CENS_OT_S019](<https://en.wikipedia.org/wiki/Dominican_Republic_cuisine>) · [CENS_OT_S047](<https://en.wikipedia.org/wiki/Locrio>) |
| 기존 공백 | 검토 완료 | Christmas pilaf/moro는 평범한 meal로 추가하지 않음. 식사 대표성만 있는 pastelón 변형은 보류. | Dominican Republic la bandera locrio daily lunch | [CENS_OT_S019](<https://en.wikipedia.org/wiki/Dominican_Republic_cuisine>) · [CENS_OT_S047](<https://en.wikipedia.org/wiki/Locrio>) |

<a id="country-JM"></a>

### 자메이카 (JM)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 관광청·guide·Wikipedia로 patty 및 fish/soup 점심·저녁을 추가. | Jamaica escovitch patty popular lunch food | [CENS_OT_S020](<https://en.wikipedia.org/wiki/Jamaican_cuisine>) · [CENS_OT_S048](<https://www.visitjamaica.com/best-of-jamaica/food/>) · [CENS_OT_S049](<https://www.roughguides.com/jamaica/eating-drinking/>) · [CENS_OT_S050](<https://en.wikipedia.org/wiki/Ackee_and_saltfish>) · [CENS_OT_S051](<https://en.wikipedia.org/wiki/Jamaican_patty>) · [CENS_OT_S076](<https://en.wikipedia.org/wiki/List_of_Jamaican_dishes_and_foods>) · [CENS_OT_S077](<https://en.wikipedia.org/wiki/Escabeche>) |
| 지역 식사 | 검토 완료 | 지역 restaurants와 관광식당의 메뉴 차이를 구분. 전국 개별 요리 섭취율 주장은 없음. | Jamaica escovitch patty popular lunch food | [CENS_OT_S020](<https://en.wikipedia.org/wiki/Jamaican_cuisine>) · [CENS_OT_S048](<https://www.visitjamaica.com/best-of-jamaica/food/>) · [CENS_OT_S049](<https://www.roughguides.com/jamaica/eating-drinking/>) · [CENS_OT_S050](<https://en.wikipedia.org/wiki/Ackee_and_saltfish>) · [CENS_OT_S051](<https://en.wikipedia.org/wiki/Jamaican_patty>) · [CENS_OT_S076](<https://en.wikipedia.org/wiki/List_of_Jamaican_dishes_and_foods>) · [CENS_OT_S077](<https://en.wikipedia.org/wiki/Escabeche>) |
| 정착한 외국 음식 | 검토 완료 | Chop suey/sweet-and-sour 등의 named foreign influence 후보를 읽었지만 개별 일상 빈도는 미확인. | Jamaica escovitch patty popular lunch food | [CENS_OT_S020](<https://en.wikipedia.org/wiki/Jamaican_cuisine>) · [CENS_OT_S048](<https://www.visitjamaica.com/best-of-jamaica/food/>) · [CENS_OT_S049](<https://www.roughguides.com/jamaica/eating-drinking/>) · [CENS_OT_S050](<https://en.wikipedia.org/wiki/Ackee_and_saltfish>) · [CENS_OT_S051](<https://en.wikipedia.org/wiki/Jamaican_patty>) · [CENS_OT_S076](<https://en.wikipedia.org/wiki/List_of_Jamaican_dishes_and_foods>) · [CENS_OT_S077](<https://en.wikipedia.org/wiki/Escabeche>) |
| 현지화 메뉴 | 검토 완료 | Jamaican escovitch fish를 세계 escabeche와 분리; filling 가변 patty와 steamed fish 부분 구성 저장. | Jamaica escovitch patty popular lunch food | [CENS_OT_S020](<https://en.wikipedia.org/wiki/Jamaican_cuisine>) · [CENS_OT_S048](<https://www.visitjamaica.com/best-of-jamaica/food/>) · [CENS_OT_S049](<https://www.roughguides.com/jamaica/eating-drinking/>) · [CENS_OT_S050](<https://en.wikipedia.org/wiki/Ackee_and_saltfish>) · [CENS_OT_S051](<https://en.wikipedia.org/wiki/Jamaican_patty>) · [CENS_OT_S076](<https://en.wikipedia.org/wiki/List_of_Jamaican_dishes_and_foods>) · [CENS_OT_S077](<https://en.wikipedia.org/wiki/Escabeche>) |
| 기존 공백 | 검토 완료 | Ackee breakfast·rice and peas side를 한끼 숫자에 무조건 넣지 않음. soup 전체의 weekly 문맥을 각 named soup의 인기 증명으로 복제하지 않음. | Jamaica escovitch patty popular lunch food | [CENS_OT_S020](<https://en.wikipedia.org/wiki/Jamaican_cuisine>) · [CENS_OT_S048](<https://www.visitjamaica.com/best-of-jamaica/food/>) · [CENS_OT_S049](<https://www.roughguides.com/jamaica/eating-drinking/>) · [CENS_OT_S050](<https://en.wikipedia.org/wiki/Ackee_and_saltfish>) · [CENS_OT_S051](<https://en.wikipedia.org/wiki/Jamaican_patty>) · [CENS_OT_S076](<https://en.wikipedia.org/wiki/List_of_Jamaican_dishes_and_foods>) · [CENS_OT_S077](<https://en.wikipedia.org/wiki/Escabeche>) |

<a id="country-GT"></a>

### 과테말라 (GT)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | Chuchito의 common lunches/dinners를 확인하여 추가; 기존 pepián/kak ik와 대조. | Guatemala chow mein shucos comida popular | [CENS_OT_S021](<https://en.wikipedia.org/wiki/Guatemalan_cuisine>) · [CENS_OT_S052](<https://es.wikipedia.org/wiki/Chuchito>) |
| 지역 식사 | 검토 완료 | tamale 변형·regional soup 이름을 검토하되 일상 이용의 별도 공백을 기록. | Guatemala chow mein shucos comida popular | [CENS_OT_S021](<https://en.wikipedia.org/wiki/Guatemalan_cuisine>) · [CENS_OT_S052](<https://es.wikipedia.org/wiki/Chuchito>) |
| 정착한 외국 음식 | 검토 완료 | Chow mein/shuco 집중 검색은 수행했으나 충분한 Wikipedia+이용 결합 원문을 미확보. | Guatemala chow mein shucos comida popular | [CENS_OT_S021](<https://en.wikipedia.org/wiki/Guatemalan_cuisine>) · [CENS_OT_S052](<https://es.wikipedia.org/wiki/Chuchito>) |
| 현지화 메뉴 | 검토 완료 | Chuchito savory형은 maize base와 가변 meat/cheese로 모델링; 달콤한 cambray 제외. | Guatemala chow mein shucos comida popular | [CENS_OT_S021](<https://en.wikipedia.org/wiki/Guatemalan_cuisine>) · [CENS_OT_S052](<https://es.wikipedia.org/wiki/Chuchito>) |
| 기존 공백 | 검토 완료 | 국가 dish 목록의 gallo/tapado/caldu는 이름만으로 main 빈도를 확정 안 함. | Guatemala chow mein shucos comida popular | [CENS_OT_S021](<https://en.wikipedia.org/wiki/Guatemalan_cuisine>) · [CENS_OT_S052](<https://es.wikipedia.org/wiki/Chuchito>) |

<a id="country-PA"></a>

### 파나마 (PA)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 국가 문서·Spanish 목록·현지 음식 guide의 cafetería 주식과 sancocho 재확인. | Panama desayuno chino dim sum arroz comida popular · site.tourismpanama.com arroz con pollo everyday sancocho · Panama arroz con pollo plato popular almuerzo | [CENS_OT_S022](<https://en.wikipedia.org/wiki/Panamanian_cuisine>) · [CENS_OT_S053](<https://es.wikipedia.org/wiki/Gastronom%C3%ADa_de_Panam%C3%A1>) · [CENS_OT_S071](<https://www.roughguides.com/panama/eating-drinking/>) · [CENS_OT_S085](<https://es.wikipedia.org/wiki/Arroz_con_pollo>) |
| 지역 식사 | 검토 완료 | Caribbean rice/seafood·Bocas/Colón 영향 및 농촌 food의 현대 이용 감소를 구별. | Panama desayuno chino dim sum arroz comida popular · site.tourismpanama.com arroz con pollo everyday sancocho · Panama arroz con pollo plato popular almuerzo | [CENS_OT_S022](<https://en.wikipedia.org/wiki/Panamanian_cuisine>) · [CENS_OT_S053](<https://es.wikipedia.org/wiki/Gastronom%C3%ADa_de_Panam%C3%A1>) · [CENS_OT_S071](<https://www.roughguides.com/panama/eating-drinking/>) · [CENS_OT_S085](<https://es.wikipedia.org/wiki/Arroz_con_pollo>) |
| 정착한 외국 음식 | 검토 완료 | Chinese 식당이 여러 town에 있다는 사실과 특정 dim sum 메뉴의 반복 식사 이용을 분리. | Panama desayuno chino dim sum arroz comida popular · site.tourismpanama.com arroz con pollo everyday sancocho · Panama arroz con pollo plato popular almuerzo | [CENS_OT_S022](<https://en.wikipedia.org/wiki/Panamanian_cuisine>) · [CENS_OT_S053](<https://es.wikipedia.org/wiki/Gastronom%C3%ADa_de_Panam%C3%A1>) · [CENS_OT_S071](<https://www.roughguides.com/panama/eating-drinking/>) · [CENS_OT_S085](<https://es.wikipedia.org/wiki/Arroz_con_pollo>) |
| 현지화 메뉴 | 검토 완료 | Arroz con pollo의 Panama 조리형은 확인했지만 fiesta/일상 구분 보충 근거가 부족해 보류. | Panama desayuno chino dim sum arroz comida popular · site.tourismpanama.com arroz con pollo everyday sancocho · Panama arroz con pollo plato popular almuerzo | [CENS_OT_S022](<https://en.wikipedia.org/wiki/Panamanian_cuisine>) · [CENS_OT_S053](<https://es.wikipedia.org/wiki/Gastronom%C3%ADa_de_Panam%C3%A1>) · [CENS_OT_S071](<https://www.roughguides.com/panama/eating-drinking/>) · [CENS_OT_S085](<https://es.wikipedia.org/wiki/Arroz_con_pollo>) |
| 기존 공백 | 검토 완료 | 기존 rice-shrimp-coconut 전체 항목과 main 두 개를 구분. emparedado/derretido의 Wikipedia 정체성 확인과 개별 rice/soup 이용 근거가 큰 공백. | Panama desayuno chino dim sum arroz comida popular · site.tourismpanama.com arroz con pollo everyday sancocho · Panama arroz con pollo plato popular almuerzo | [CENS_OT_S022](<https://en.wikipedia.org/wiki/Panamanian_cuisine>) · [CENS_OT_S053](<https://es.wikipedia.org/wiki/Gastronom%C3%ADa_de_Panam%C3%A1>) · [CENS_OT_S071](<https://www.roughguides.com/panama/eating-drinking/>) · [CENS_OT_S085](<https://es.wikipedia.org/wiki/Arroz_con_pollo>) |

<a id="country-TN"></a>

### 튀니지 (TN)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | Lablabi·Sfax marka 기존 main을 확인하고 popular chapati main 추가. | Tunisie makrouna chapati plat populaire · site.wikipedia.org Tunisian chapati sandwich popular | [CENS_OT_S023](<https://en.wikipedia.org/wiki/Tunisian_cuisine>) · [CENS_OT_S058](<https://fr.wikipedia.org/wiki/Chapati_tunisien>) · [CENS_OT_S059](<https://fr.wikipedia.org/wiki/Cuisine_tunisienne>) |
| 지역 식사 | 검토 완료 | 북부/classic chapati와 Mahdia형·Djerba rice의 범위를 분리. | Tunisie makrouna chapati plat populaire · site.wikipedia.org Tunisian chapati sandwich popular | [CENS_OT_S023](<https://en.wikipedia.org/wiki/Tunisian_cuisine>) · [CENS_OT_S058](<https://fr.wikipedia.org/wiki/Chapati_tunisien>) · [CENS_OT_S059](<https://fr.wikipedia.org/wiki/Cuisine_tunisienne>) |
| 정착한 외국 음식 | 검토 완료 | Indian chapati와 동명의 Tunisian sandwich를 같은 음식으로 처리하지 않음. 외국 일반 메뉴 새 연결은 없음. | Tunisie makrouna chapati plat populaire · site.wikipedia.org Tunisian chapati sandwich popular | [CENS_OT_S023](<https://en.wikipedia.org/wiki/Tunisian_cuisine>) · [CENS_OT_S058](<https://fr.wikipedia.org/wiki/Chapati_tunisien>) · [CENS_OT_S059](<https://fr.wikipedia.org/wiki/Cuisine_tunisienne>) |
| 현지화 메뉴 | 검토 완료 | Tunisian chapati 명명 main형을 생성하되 generally tuna/egg/cheese를 모든 recipe core로 고정하지 않음. | Tunisie makrouna chapati plat populaire · site.wikipedia.org Tunisian chapati sandwich popular | [CENS_OT_S023](<https://en.wikipedia.org/wiki/Tunisian_cuisine>) · [CENS_OT_S058](<https://fr.wikipedia.org/wiki/Chapati_tunisien>) · [CENS_OT_S059](<https://fr.wikipedia.org/wiki/Cuisine_tunisienne>) |
| 기존 공백 | 검토 완료 | Couscous 감사 보류 유지. kefteji가 full meal일 수 있어도 recipe/친숙성 추가 확인 필요. | Tunisie makrouna chapati plat populaire · site.wikipedia.org Tunisian chapati sandwich popular | [CENS_OT_S023](<https://en.wikipedia.org/wiki/Tunisian_cuisine>) · [CENS_OT_S058](<https://fr.wikipedia.org/wiki/Chapati_tunisien>) · [CENS_OT_S059](<https://fr.wikipedia.org/wiki/Cuisine_tunisienne>) |

<a id="country-DZ"></a>

### 알제리 (DZ)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 기존 chakhchoukha/mahdjouba 등을 대조하고 신문에서 인기 street meal인 pizza carrée 확인. | Algerie pizza carree populaire chakhchoukha repas · site.dz pizza carrée déjeuner populaire | [CENS_OT_S024](<https://en.wikipedia.org/wiki/Algerian_cuisine>) · [CENS_OT_S054](<https://fr.wikipedia.org/wiki/Pizza_carr%C3%A9e>) · [CENS_OT_S068](<https://www.lexpressquotidien.dz/wp-content/uploads/2024/07/pdf-site.849.pdf>) |
| 지역 식사 | 검토 완료 | 일반 pizza와 Algerian square형을 분리; 지역 stew 목록은 별도 친숙성 공백. | Algerie pizza carree populaire chakhchoukha repas · site.dz pizza carrée déjeuner populaire | [CENS_OT_S024](<https://en.wikipedia.org/wiki/Algerian_cuisine>) · [CENS_OT_S054](<https://fr.wikipedia.org/wiki/Pizza_carr%C3%A9e>) · [CENS_OT_S068](<https://www.lexpressquotidien.dz/wp-content/uploads/2024/07/pdf-site.849.pdf>) |
| 정착한 외국 음식 | 검토 완료 | 외국 pizza 일반형을 추가 복사하지 않고 명명된 local variant만 적용. | Algerie pizza carree populaire chakhchoukha repas · site.dz pizza carrée déjeuner populaire | [CENS_OT_S024](<https://en.wikipedia.org/wiki/Algerian_cuisine>) · [CENS_OT_S054](<https://fr.wikipedia.org/wiki/Pizza_carr%C3%A9e>) · [CENS_OT_S068](<https://www.lexpressquotidien.dz/wp-content/uploads/2024/07/pdf-site.849.pdf>) |
| 현지화 메뉴 | 검토 완료 | Pizza carrée를 Wikipedia 명명 구성으로 저장. 치즈 부재를 모든 업소에 일반화하지 않음. | Algerie pizza carree populaire chakhchoukha repas · site.dz pizza carrée déjeuner populaire | [CENS_OT_S024](<https://en.wikipedia.org/wiki/Algerian_cuisine>) · [CENS_OT_S054](<https://fr.wikipedia.org/wiki/Pizza_carr%C3%A9e>) · [CENS_OT_S068](<https://www.lexpressquotidien.dz/wp-content/uploads/2024/07/pdf-site.849.pdf>) |
| 기존 공백 | 검토 완료 | Couscous 보류44 유지. 기사 한 사람의 brik 시식은 전체 인기 근거로 쓰지 않음. | Algerie pizza carree populaire chakhchoukha repas · site.dz pizza carrée déjeuner populaire | [CENS_OT_S024](<https://en.wikipedia.org/wiki/Algerian_cuisine>) · [CENS_OT_S054](<https://fr.wikipedia.org/wiki/Pizza_carr%C3%A9e>) · [CENS_OT_S068](<https://www.lexpressquotidien.dz/wp-content/uploads/2024/07/pdf-site.849.pdf>) |

<a id="country-KE"></a>

### 케냐 (KE)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | nyama·ugali 중심과 기존 ingokho/kuon/rech를 확인. coast biryani 점심 추가. | Kenya pilau chapati popular meal coastal | [CENS_OT_S025](<https://en.wikipedia.org/wiki/Culture_of_Kenya>) · [CENS_OT_S055](<https://www.theelephant.info/analysis/2022/09/20/food-culture-at-the-kenyan-coast/>) · [CENS_OT_S066](<https://en.wikipedia.org/wiki/Pilaf>) |
| 지역 식사 | 검토 완료 | Luhya/Luo와 Swahili coastal meal을 분리, 신규 biryani는 coastal 범위. | Kenya pilau chapati popular meal coastal | [CENS_OT_S025](<https://en.wikipedia.org/wiki/Culture_of_Kenya>) · [CENS_OT_S055](<https://www.theelephant.info/analysis/2022/09/20/food-culture-at-the-kenyan-coast/>) · [CENS_OT_S066](<https://en.wikipedia.org/wiki/Pilaf>) |
| 정착한 외국 음식 | 검토 완료 | 인도계 biryani의 popular 수용은 직접 취재 문단에서 확인, Asia 일반 ID 재사용. | Kenya pilau chapati popular meal coastal | [CENS_OT_S025](<https://en.wikipedia.org/wiki/Culture_of_Kenya>) · [CENS_OT_S055](<https://www.theelephant.info/analysis/2022/09/20/food-culture-at-the-kenyan-coast/>) · [CENS_OT_S066](<https://en.wikipedia.org/wiki/Pilaf>) |
| 현지화 메뉴 | 검토 완료 | Pilau/chapati/urojo는 해안 이용이 있지만 다른 지역 recipe와 단일 ID로 합치지 않고 보류. | Kenya pilau chapati popular meal coastal | [CENS_OT_S025](<https://en.wikipedia.org/wiki/Culture_of_Kenya>) · [CENS_OT_S055](<https://www.theelephant.info/analysis/2022/09/20/food-culture-at-the-kenyan-coast/>) · [CENS_OT_S066](<https://en.wikipedia.org/wiki/Pilaf>) |
| 기존 공백 | 검토 완료 | Ugali/side·pastry를 단독 meal로 증량하지 않음. 일반 biryani에 특정 고기·dairy 고정 없음. | Kenya pilau chapati popular meal coastal | [CENS_OT_S025](<https://en.wikipedia.org/wiki/Culture_of_Kenya>) · [CENS_OT_S055](<https://www.theelephant.info/analysis/2022/09/20/food-culture-at-the-kenyan-coast/>) · [CENS_OT_S066](<https://en.wikipedia.org/wiki/Pilaf>) |

<a id="country-TZ"></a>

### 탄자니아 (TZ)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | mainland meal 목록과 기존 chipsi/ndizi/mishkaki를 대조; Zanzibar common pilau 추가. | Tanzania pilau biryani popular food zanzibar | [CENS_OT_S026](<https://en.wikipedia.org/wiki/Culture_of_Tanzania>) · [CENS_OT_S056](<https://en.wikipedia.org/wiki/Zanzibari_cuisine>) · [CENS_OT_S066](<https://en.wikipedia.org/wiki/Pilaf>) |
| 지역 식사 | 검토 완료 | Mainland와 Zanzibar coastal spicing을 구분. 신규 pilau는 Zanzibar만. | Tanzania pilau biryani popular food zanzibar | [CENS_OT_S026](<https://en.wikipedia.org/wiki/Culture_of_Tanzania>) · [CENS_OT_S056](<https://en.wikipedia.org/wiki/Zanzibari_cuisine>) · [CENS_OT_S066](<https://en.wikipedia.org/wiki/Pilaf>) |
| 정착한 외국 음식 | 검토 완료 | Biryani·curry·samosa의 Indian 유입을 확인했으나 개별 현재 이용 빈도 확정에는 부족. | Tanzania pilau biryani popular food zanzibar | [CENS_OT_S026](<https://en.wikipedia.org/wiki/Culture_of_Tanzania>) · [CENS_OT_S056](<https://en.wikipedia.org/wiki/Zanzibari_cuisine>) · [CENS_OT_S066](<https://en.wikipedia.org/wiki/Pilaf>) |
| 현지화 메뉴 | 검토 완료 | Zanzibar pilau의 rice/coconut/nuts/spices만 기록; Kenya meat pilau와 혼합하지 않음. | Tanzania pilau biryani popular food zanzibar | [CENS_OT_S026](<https://en.wikipedia.org/wiki/Culture_of_Tanzania>) · [CENS_OT_S056](<https://en.wikipedia.org/wiki/Zanzibari_cuisine>) · [CENS_OT_S066](<https://en.wikipedia.org/wiki/Pilaf>) |
| 기존 공백 | 검토 완료 | broad wali/ugali/samaki는 명명 조리형이 부족. 외국 영향만으로 50개를 채우지 않음. | Tanzania pilau biryani popular food zanzibar | [CENS_OT_S026](<https://en.wikipedia.org/wiki/Culture_of_Tanzania>) · [CENS_OT_S056](<https://en.wikipedia.org/wiki/Zanzibari_cuisine>) · [CENS_OT_S066](<https://en.wikipedia.org/wiki/Pilaf>) |

<a id="country-SN"></a>

### 세네갈 (SN)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | Thiébou yapp/yassa 등 기존 식사와 Senegalese favorite maafe를 확인. | Senegal mafe shawarma fataya populaire repas | [CENS_OT_S027](<https://en.wikipedia.org/wiki/Senegalese_cuisine>) · [CENS_OT_S057](<https://fr.wikipedia.org/wiki/Maf%C3%A9>) · [CENS_OT_S067](<https://en.wikipedia.org/wiki/Peanut_stew>) |
| 지역 식사 | 검토 완료 | 복수 Senegalese 집단의 maafe 및 Saint-Louis 전통 후보를 구분. | Senegal mafe shawarma fataya populaire repas | [CENS_OT_S027](<https://en.wikipedia.org/wiki/Senegalese_cuisine>) · [CENS_OT_S057](<https://fr.wikipedia.org/wiki/Maf%C3%A9>) · [CENS_OT_S067](<https://en.wikipedia.org/wiki/Peanut_stew>) |
| 정착한 외국 음식 | 검토 완료 | Shawarma 검색은 수행했지만 이번 읽은 source가 구체 이용을 증명하지 않아 미등록. | Senegal mafe shawarma fataya populaire repas | [CENS_OT_S027](<https://en.wikipedia.org/wiki/Senegalese_cuisine>) · [CENS_OT_S057](<https://fr.wikipedia.org/wiki/Maf%C3%A9>) · [CENS_OT_S067](<https://en.wikipedia.org/wiki/Peanut_stew>) |
| 현지화 메뉴 | 검토 완료 | Mali tigadèguèna와 Senegal maafe의 지역 조리 차이·기원 출처 충돌을 보존. | Senegal mafe shawarma fataya populaire repas | [CENS_OT_S027](<https://en.wikipedia.org/wiki/Senegalese_cuisine>) · [CENS_OT_S057](<https://fr.wikipedia.org/wiki/Maf%C3%A9>) · [CENS_OT_S067](<https://en.wikipedia.org/wiki/Peanut_stew>) |
| 기존 공백 | 검토 완료 | Thiébou guerté의 rare/special 서술은 반례. bassi-salté/capitaine도 traditional이라는 이유만으로 승격하지 않음. | Senegal mafe shawarma fataya populaire repas | [CENS_OT_S027](<https://en.wikipedia.org/wiki/Senegalese_cuisine>) · [CENS_OT_S057](<https://fr.wikipedia.org/wiki/Maf%C3%A9>) · [CENS_OT_S067](<https://en.wikipedia.org/wiki/Peanut_stew>) |

<a id="country-JO"></a>

### 요르단 (JO)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | mansaf·쌀·콩·고기·채소·샌드위치 계열을 대조하고 인기 musakhan을 추가했다. | Jordan local popular shawarma pizza falafel · site.visitjordan.com food cuisine Amman locals | [CENS_AS_S023](<https://en.wikipedia.org/wiki/Jordanian_cuisine>) · [CENS_AS_S051](<https://edutravel.visitjordan.com/en/page/79/Food-and-Drinks>) · [CENS_AS_S075](<https://en.wikipedia.org/wiki/Musakhan>) |
| 지역 식사 | 검토 완료 | 북부 makmoura·남부 mujallalah·Wadi Rum zarb를 구분. 관광 체험·지역 존재를 평일 빈도로 확대하지 않았다. | Jordan local popular shawarma pizza falafel · site.visitjordan.com food cuisine Amman locals | [CENS_AS_S023](<https://en.wikipedia.org/wiki/Jordanian_cuisine>) · [CENS_AS_S051](<https://edutravel.visitjordan.com/en/page/79/Food-and-Drinks>) |
| 정착한 외국 음식 | 검토 완료 | Palestinian musakhan이 Jordan에서도 인기라는 명시 근거를 사용했다. 문화 연결은 요르단 발상·독점 원산지를 뜻하지 않는다. | Jordan local popular shawarma pizza falafel · site.visitjordan.com food cuisine Amman locals | [CENS_AS_S051](<https://edutravel.visitjordan.com/en/page/79/Food-and-Drinks>) · [CENS_AS_S075](<https://en.wikipedia.org/wiki/Musakhan>) |
| 현지화 메뉴 | 검토 완료 | 공유 Levant 음식의 현지 사용을 기존 레바논/팔레스타인 정체성과 분리했다. 요르단 고유 레시피를 추정해 만들지 않았다. | Jordan local popular shawarma pizza falafel · site.visitjordan.com food cuisine Amman locals | [CENS_AS_S023](<https://en.wikipedia.org/wiki/Jordanian_cuisine>) · [CENS_AS_S075](<https://en.wikipedia.org/wiki/Musakhan>) |
| 기존 공백 | 검토 완료 | kofta 소스 변형·sajiyeh·mujallalah·freekeh의 개별 근거 공백을 기록. 이미 한끼인 falafel은 아침 근거만으로 새 추가로 세지 않았다. | Jordan local popular shawarma pizza falafel · site.visitjordan.com food cuisine Amman locals | [CENS_AS_S023](<https://en.wikipedia.org/wiki/Jordanian_cuisine>) · [CENS_AS_S051](<https://edutravel.visitjordan.com/en/page/79/Food-and-Drinks>) |

<a id="country-IL"></a>

### 이스라엘 (IL)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | falafel·sabich·콩밥·생선·칠면조 요리 및 저녁의 빵/치즈/달걀 관습을 대조했다. | Israel popular sushi pizza hamburger | [CENS_AS_S024](<https://en.wikipedia.org/wiki/Israeli_cuisine>) · [CENS_AS_S037](<https://www.ynetnews.com/culture/article/bylhbldryg>) |
| 지역 식사 | 검토 완료 | 이주 공동체·Jerusalem grill 등 문맥을 읽었다. 이주 요리권 자체를 개별 음식 수로 증량하지 않았다. | Israel popular sushi pizza hamburger | [CENS_AS_S024](<https://en.wikipedia.org/wiki/Israeli_cuisine>) |
| 정착한 외국 음식 | 검토 완료 | 2024년 Wolt 주문 보도에서 햄버거·피자·sushi의 높은 주문 순위를 확인. 해당 플랫폼 이용 자료로 범위를 제한했다. | Israel popular sushi pizza hamburger | [CENS_AS_S037](<https://www.ynetnews.com/culture/article/bylhbldryg>) |
| 현지화 메뉴 | 검토 완료 | 칠면조 shawarma/schnitzel은 기존 현지형. 주문 기사만으로 햄버거·sushi의 속 재료를 고정하지 않았다. | Israel popular sushi pizza hamburger | [CENS_AS_S024](<https://en.wikipedia.org/wiki/Israeli_cuisine>) · [CENS_AS_S037](<https://www.ynetnews.com/culture/article/bylhbldryg>) |
| 기존 공백 | 검토 완료 | 일반 저녁 구성과 러시아/이탈리아 요리 범주의 공백을 기록. 세 추가 음식은 개별 주문 근거가 있는 경우만 연결했다. | Israel popular sushi pizza hamburger | [CENS_AS_S024](<https://en.wikipedia.org/wiki/Israeli_cuisine>) · [CENS_AS_S037](<https://www.ynetnews.com/culture/article/bylhbldryg>) |

<a id="country-AE"></a>

### 아랍에미리트 (AE)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 기존 네 한끼와 정부 페이지의 인기 현지 식사 harees·tharid를 대조해 추가했다. | UAE popular biryani dosas meals residents · site.visitdubai.com popular food biryani · site.visitdubai.com "biryani" "locals" · site.visitdubai.com biryani popular residents food | [CENS_AS_S025](<https://en.wikipedia.org/wiki/Emirati_cuisine>) · [CENS_AS_S054](<https://www.dubai.ae/web/dubai.ae/living/sports-culture/food-in-dubai>) · [CENS_AS_S084](<https://en.wikipedia.org/wiki/Harees>) · [CENS_AS_S085](<https://en.wikipedia.org/wiki/Tharid>) |
| 지역 식사 | 검토 완료 | Emirati 식문화와 이주민 도시 식사를 구분. 도시·가정·명절 맥락을 하나의 전국 빈도 통계로 합치지 않았다. | UAE popular biryani dosas meals residents · site.visitdubai.com popular food biryani · site.visitdubai.com "biryani" "locals" · site.visitdubai.com biryani popular residents food | [CENS_AS_S025](<https://en.wikipedia.org/wiki/Emirati_cuisine>) · [CENS_AS_S054](<https://www.dubai.ae/web/dubai.ae/living/sports-culture/food-in-dubai>) |
| 정착한 외국 음식 | 검토 완료 | 2021년 보도된 2020년 배달앱 순위·거주자 식사 인터뷰에서 biryani·pizza·dosa의 인기를 확인해 추가했다. | UAE popular biryani dosas meals residents · site.visitdubai.com popular food biryani · site.visitdubai.com "biryani" "locals" · site.visitdubai.com biryani popular residents food | [CENS_AS_S086](<https://gulfnews.com/food/biryani-pizza-and-south-indian-dosa-uaes-top-comfort-foods-that-are-here-to-stay-1.1613572570090>) |
| 현지화 메뉴 | 검토 완료 | fareed/tharid 명칭 대응을 확인하고 일반 harees와 Omani harees의 중복을 피했다. 외래 음식의 UAE 현지 사용만 연결했다. | UAE popular biryani dosas meals residents · site.visitdubai.com popular food biryani · site.visitdubai.com "biryani" "locals" · site.visitdubai.com biryani popular residents food | [CENS_AS_S025](<https://en.wikipedia.org/wiki/Emirati_cuisine>) · [CENS_AS_S084](<https://en.wikipedia.org/wiki/Harees>) · [CENS_AS_S085](<https://en.wikipedia.org/wiki/Tharid>) · [CENS_AS_S086](<https://gulfnews.com/food/biryani-pizza-and-south-indian-dosa-uaes-top-comfort-foods-that-are-here-to-stay-1.1613572570090>) |
| 기존 공백 | 검토 완료 | Frsee’ah·Jisheid·Mashwi 등 명칭의 정체성 공백, Balaleet 아침·Luqaimat 후식 역할을 기록했다. | UAE popular biryani dosas meals residents · site.visitdubai.com popular food biryani · site.visitdubai.com "biryani" "locals" · site.visitdubai.com biryani popular residents food | [CENS_AS_S025](<https://en.wikipedia.org/wiki/Emirati_cuisine>) · [CENS_AS_S054](<https://www.dubai.ae/web/dubai.ae/living/sports-culture/food-in-dubai>) |

<a id="country-SA"></a>

### 사우디아라비아 (SA)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 쌀·밀·고기 계열을 재대조하고 Taif에서 매우 인기 있는 주 요리 saleeg를 추가했다. | Saudi Arabia popular foreign food bukhari mutabbaq | [CENS_AS_S026](<https://en.wikipedia.org/wiki/Saudi_Arabian_cuisine>) · [CENS_AS_S063](<https://en.wikipedia.org/wiki/Saleeg>) |
| 지역 식사 | 검토 완료 | Taif/Hejaz의 saleeg를 지역 범위로 수록. Qursan·Margoog·Mufattah의 전통·행사 소개를 구분했다. | Saudi Arabia popular foreign food bukhari mutabbaq | [CENS_AS_S026](<https://en.wikipedia.org/wiki/Saudi_Arabian_cuisine>) · [CENS_AS_S063](<https://en.wikipedia.org/wiki/Saleeg>) |
| 정착한 외국 음식 | 검토 완료·채택할 새 후보 없음 | Bukhari·mutabbaq 등 이주 영향과 Makkah의 음식 다양성을 살폈다. 순례객의 식사는 현지인 평일 이용을 대체하지 못했다. | Saudi Arabia popular foreign food bukhari mutabbaq | [CENS_AS_S026](<https://en.wikipedia.org/wiki/Saudi_Arabian_cuisine>) · [CENS_AS_S061](<https://www.arabnews.com/saudi-arabia/pilgrims-relishing-saudi-cuisine-in-makkah-2288461>) |
| 현지화 메뉴 | 검토 완료·채택할 새 후보 없음 | Bukhari 기존형은 유지하고 mutabbaq의 starter 역할을 구분. 차용 유래만으로 원형 ID를 추가 연결하지 않았다. | Saudi Arabia popular foreign food bukhari mutabbaq | [CENS_AS_S026](<https://en.wikipedia.org/wiki/Saudi_Arabian_cuisine>) · [CENS_AS_S057](<https://en.wikipedia.org/wiki/Murtabak>) |
| 기존 공백 | 검토 완료 | Harees·tharid의 Ramadan/순례객 근거를 UAE의 평상 인기와 섞지 않았다. saleeg만 별도 주 요리·지역 인기 근거로 채택했다. | Saudi Arabia popular foreign food bukhari mutabbaq | [CENS_AS_S061](<https://www.arabnews.com/saudi-arabia/pilgrims-relishing-saudi-cuisine-in-makkah-2288461>) · [CENS_AS_S063](<https://en.wikipedia.org/wiki/Saleeg>) · [CENS_AS_S084](<https://en.wikipedia.org/wiki/Harees>) · [CENS_AS_S085](<https://en.wikipedia.org/wiki/Tharid>) |

<a id="country-OM"></a>

### 오만 (OM)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | machboos·mashuai·Omani harees·qabuli를 대조. shuwa·sakhana의 축제/특정 시기 역할은 별도 보류했다. | Oman popular lunch biryani mishkak shawarma · site.experienceoman.om food cuisine mishkak · site.omanobserver.om shawarma popular · site.omanobserver.om "shawarma" "popular" · "Oman" "shawarma" "popular" Oman Observer | [CENS_AS_S027](<https://en.wikipedia.org/wiki/Omani_cuisine>) · [CENS_AS_S052](<https://experienceoman.om/things-to-do-categories/heritage-and-culture-activities>) |
| 지역 식사 | 검토 완료 | Muscat shawarma와 Al Amerat biryani를 취재 시기·지역에 한정해 추가했다. | Oman popular lunch biryani mishkak shawarma · site.experienceoman.om food cuisine mishkak · site.omanobserver.om shawarma popular · site.omanobserver.om "shawarma" "popular" · "Oman" "shawarma" "popular" Oman Observer | [CENS_AS_S052](<https://experienceoman.om/things-to-do-categories/heritage-and-culture-activities>) · [CENS_AS_S070](<https://timesofoman.com/article/122170-eating-out-be-prepared-to-shell-out-more-at-restaurants>) · [CENS_AS_S071](<https://www.omanobserver.om/article/75475/Main/amerat-food-scene-is-coming-alive>) |
| 정착한 외국 음식 | 검토 완료 | 여러 식당 이용과 가격/외식 보도에서 shawarma·biryani의 친숙함을 확인. 단일 식당 존재만을 근거로 쓰지 않았다. | Oman popular lunch biryani mishkak shawarma · site.experienceoman.om food cuisine mishkak · site.omanobserver.om shawarma popular · site.omanobserver.om "shawarma" "popular" · "Oman" "shawarma" "popular" Oman Observer | [CENS_AS_S070](<https://timesofoman.com/article/122170-eating-out-be-prepared-to-shell-out-more-at-restaurants>) · [CENS_AS_S071](<https://www.omanobserver.om/article/75475/Main/amerat-food-scene-is-coming-alive>) |
| 현지화 메뉴 | 검토 완료 | 이미 Omani harees가 한끼여서 일반 Harees를 중복 연결하지 않았다. 이주 음식의 현지 이용이 Omani 발상을 뜻하지 않는다. | Oman popular lunch biryani mishkak shawarma · site.experienceoman.om food cuisine mishkak · site.omanobserver.om shawarma popular · site.omanobserver.om "shawarma" "popular" · "Oman" "shawarma" "popular" Oman Observer | [CENS_AS_S027](<https://en.wikipedia.org/wiki/Omani_cuisine>) · [CENS_AS_S084](<https://en.wikipedia.org/wiki/Harees>) |
| 기존 공백 | 검토 완료 | mishkak·muqalab·mushaltat·arsiya의 명명, 관광·행사 소개와 일상 한끼의 역할 공백을 기록했다. | Oman popular lunch biryani mishkak shawarma · site.experienceoman.om food cuisine mishkak · site.omanobserver.om shawarma popular · site.omanobserver.om "shawarma" "popular" · "Oman" "shawarma" "popular" Oman Observer | [CENS_AS_S027](<https://en.wikipedia.org/wiki/Omani_cuisine>) · [CENS_AS_S052](<https://experienceoman.om/things-to-do-categories/heritage-and-culture-activities>) |

<a id="country-FJ"></a>

### 피지 (FJ)

| 축 | 상태 | 판단 | 기록된 검색어 | 읽은 근거 |
| --- | --- | --- | --- | --- |
| 일상 현지식 | 검토 완료 | 기존 palusami/lolo/rourou와 식사시간별 curry·rice를 확인. 새 meal 적용은 신중히 보류. | Fiji chop suey fish curry popular food · Fiji fish curry staple suruwa · site.fiji.travel "curry" | [CENS_OT_S028](<https://en.wikipedia.org/wiki/Fijian_cuisine>) · [CENS_OT_S062](<https://dailynexus.com/2025-05-22/back-to-our-roots-fijian-fish-suruwa/>) · [CENS_OT_S069](<https://specialist.fiji.travel/lessons/introduction-to-fiji-culture-traditions>) |
| 지역 식사 | 검토 완료 | Indo-Fijian households와 iTaukei 식사를 구분. diaspora memoir를 Fiji 전국 빈도 표본으로 쓰지 않음. | Fiji chop suey fish curry popular food · Fiji fish curry staple suruwa · site.fiji.travel "curry" | [CENS_OT_S028](<https://en.wikipedia.org/wiki/Fijian_cuisine>) · [CENS_OT_S062](<https://dailynexus.com/2025-05-22/back-to-our-roots-fijian-fish-suruwa/>) · [CENS_OT_S069](<https://specialist.fiji.travel/lessons/introduction-to-fiji-culture-traditions>) |
| 정착한 외국 음식 | 검토 완료 | 도시 youth의 Western fast-food와 Chinese influence는 광범위 문맥일 뿐 개별 pizza/burger/chop suey 이용 확정이 아님. | Fiji chop suey fish curry popular food · Fiji fish curry staple suruwa · site.fiji.travel "curry" | [CENS_OT_S028](<https://en.wikipedia.org/wiki/Fijian_cuisine>) · [CENS_OT_S062](<https://dailynexus.com/2025-05-22/back-to-our-roots-fijian-fish-suruwa/>) · [CENS_OT_S069](<https://specialist.fiji.travel/lessons/introduction-to-fiji-culture-traditions>) |
| 현지화 메뉴 | 검토 완료 | Fijian fish suruwa 명명형은 존재하지만 source별 household/현지 범위를 맞춰 추가 이용 확인 필요. | Fiji chop suey fish curry popular food · Fiji fish curry staple suruwa · site.fiji.travel "curry" | [CENS_OT_S028](<https://en.wikipedia.org/wiki/Fijian_cuisine>) · [CENS_OT_S062](<https://dailynexus.com/2025-05-22/back-to-our-roots-fijian-fish-suruwa/>) · [CENS_OT_S069](<https://specialist.fiji.travel/lessons/introduction-to-fiji-culture-traditions>) |
| 기존 공백 | 검토 완료 | SPC PDF 403과 관광청 일부 403을 기록. curry 일반 보급을 모든 특정 fish recipe에 적용하거나 lovo 조리법을 음식 하나로 증량하지 않음. | Fiji chop suey fish curry popular food · Fiji fish curry staple suruwa · site.fiji.travel "curry" | [CENS_OT_S028](<https://en.wikipedia.org/wiki/Fijian_cuisine>) · [CENS_OT_S062](<https://dailynexus.com/2025-05-22/back-to-our-roots-fijian-fish-suruwa/>) · [CENS_OT_S069](<https://specialist.fiji.travel/lessons/introduction-to-fiji-culture-traditions>) |
