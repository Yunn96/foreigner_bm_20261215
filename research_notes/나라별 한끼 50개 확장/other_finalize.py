import json
from pathlib import Path
P=Path(__file__).parent
D=json.loads((P/'other_review.json').read_text());A=json.loads((P/'other_additions.json').read_text())
# Country-specific open research questions. These are candidates, never silently accepted foods.
NEXT={
'MA':('영어·프랑스어 국가요리, 마쿠다 샌드위치·탄지아 등 개별 설명, 국가 관광청 음식 안내','Kefta magawara; Djaj mqalli; Bissara; Ferakh Maamer; Loubia','타진의 이름 있는 지역 조리형·가정식 점심을 추가 확인할 여지가 큼. 관광청 대표 목록만으로 빈도를 확정하지 않음.'),
'ET':('국가요리와 Kitfo·Tihlo 개별 문서, 시다마·암하라 식사 맥락','Tibs; Doro wat; Kitfo; Firfir의 점심 이용','단식·축일·아침 역할을 일반 점심저녁과 구분할 현지 자료가 부족. 단순 국가요리 문서 외 지역·가정 이용 조사가 남음.'),
'NG':('국가요리, 여러 이그보·요루바·하우사 수프 및 개별 식사 문서','Ofe nsala; Afang; Adalu; Ewa aganyin의 점심 이용','지역 주식 수프는 보강했으나 접근 실패와 아침 중심 후보의 점심 역할 공백이 있음. 기존 보류 정체성은 복원하지 않음.'),
'GH':('국가요리와 지역별 주식·수프 설명','Ampesi; Akyeke; Fante fante; Tubaani','수프+주식 상차림을 독립 음식과 곁들임으로 어떻게 구분할지 더 확인 필요. 문화기관 원문 추가 탐색 여지가 남음.'),
'EG':('국가요리 및 영어·아랍권 관련 음식 설명, RAWI 점심 식문화 기사','Fatta의 평상시 점심; stuffed vegetables 지역명; Feteer 식사형','카밥할라 감사 보류 유지. 축일 음식과 보통 점심의 중첩을 현지 이용 근거로 더 확인해야 함.'),
'ZA':('국가요리와 Boerewors·Tomato bredie·Potjiekos 등 개별 문서','Waterblommetjiebredie; Potjiekos; 지역 생선·콩 식사','겨울 지역식·가정식과 사교 행사 조리를 구분할 추가 자료가 남음.'),
'MX':('영어 국가요리, 유카탄·푸에블라·할리스코·누에보레온·멕시코시 요리, 개별 메뉴, 유카탄·멕시코시 관광청','Quesadilla; Sope; Gordita; Caldo tlalpeño; Sopa tarasca; Enfrijoladas','일상적 길거리 음식이라는 친숙함과 점심·가벼운 저녁 역할을 따로 검증. 많은 지역 식당·가정 요리가 아직 미확인.'),
'BR':('영어·포르투갈어 국가·지역요리와 Bife à parmegiana·Empadão goiano·Maria-isabel·Sarapatel, 고이아니아·파라나 관광청','Jantinha; Maria-isabel; Sarapatel; Mocotó; Quirera; Paraná 지역 식사','지역 관광청은 이름과 이용 장소를 더 제공하지만 Wikipedia 구성·식사 친숙함 교차확인이 남음.'),
'PE':('스페인어·영어 국가요리, 아레키파·아마존·이탈리아계·치파, 수십 개 개별 음식, PROMPERÚ와 현지 식문화 기사','Sopa criolla; Chochoca; Caldo blanco/Pebre; Frejoles a la trujillana; Kapchi','48은 현재 통과한 국가 연결 수. 요일별 수프의 별명·구성 및 아침과 점심의 차이를 추가 확인해야 하며 남은 두 개를 임의로 채우지 않음.'),
'AR':('스페인어 국가요리, 밀라네사·감자파이와 로티세리·일반식당 메뉴, 국가 관광청','Guiso carrero; regional carbonada; northern humita meal use','지역별 주중·주말 식사 자료가 더 남음. 같은 밀라네사 토핑과 고기 부위를 새 음식으로 늘리지 않음.'),
'AU':('국가요리와 호주·뉴질랜드 음식 목록, 호주 원주민·가정식, Tourism Australia','Pie floater; Carpetbag steak; Battered sausage; coastal regional meals','역사적 식민 요리와 현대 현지 식사 구분이 필요. 일반 수입 음식·토핑 변경을 호주 고유 음식으로 생성하지 않음.'),
'NZ':('국가요리 및 공공 Te Ara의 식사문화, Tourism New Zealand 계절식','Whitebait fritters의 점심저녁; Māori named stews; regional seafood meals','백과와 관광 자료는 계절 간식·재료 중심. 실제 점심저녁과 현지 명명 메뉴 교차확인이 매우 부족; 음식이 없다는 뜻이 아님.'),
'CO':('국가요리 및 Lechona·Cazuela de mariscos·Arroz atollado·Arroz de lisa·Rondón 설명','Arroz atollado; Arroz de lisa; regional daily soups','특별행사 역할과 보통 지역 식사를 가르는 자료가 남음. 카리브 공통 음식의 나라별 구성도 별도 확인.'),
'CL':('국가요리, Cazuela·Curanto·Chorrillana·Porotos con riendas·Bistec a lo pobre·Churrasco marino','Porotos con riendas; regional cazuelas; Chiloé lunch menus','해안·농가 식사 문맥 일부를 보강했지만 전국 음식 전수검증은 아님. 전채·음료를 한 끼로 바꾸지 않음.'),
'EC':('국가요리, Encocado·Fritada·Guatita·Llapingacho·Seco 등 개별 지역 조리','Llapingacho main-meal context; Menestrón ecuatoriano; named seco variants','밥·고기·채소 상차림의 실제 점심 이용을 더 확인할 수 있음. 행사 설명만 있는 후보는 보류.'),
'BO':('영어·스페인어 국가요리와 Saice·Majadito·Sullka·Sajta·Trancapecho·Plato paceño','Fricasé 점심; regional peanut soups; Chairo regular use','고지대·저지대 지역 자료를 확인했으나 아침·축일 문맥과 겹침. 세부 지역의 일상 이용 조사가 남음.'),
'CR':('영어·스페인어 국가요리와 Olla de carne·Run down 관련 자료','Arroz con pollo weekday meal; Chifrijo as meal; regional picadillos','특별모임·아침·간식만 명시된 자료로 한 끼 판정을 확장하지 않음. 일상 식사로 사용되는 별도 근거가 남음.'),
'CU':('국가요리, Ropa vieja·Vaca frita·Picadillo a la habanera·Caldosa·Arroz a la chorrera, 공식 하바나 관광 식당 안내','Arroz con pollo a la chorrera; modern caldosa meals; regional household stews','현지인의 경제적 접근성 반증과 관광 식당 안내를 분리. 과거 빈곤기 보편성을 현재 전국 이용으로 해석하지 않음.'),
'DO':('국가요리 및 망구·스파게티·고기 캐서롤 식사 시간 설명','Chenchén; Chambre; Asopao; regional everyday stews','점심저녁이 명시된 소수 음식은 채택했으나 지역별 가정·식당 일상 메뉴는 추가 탐색 필요.'),
'JM':('국가요리, Stew peas·Run down·Brown stew chicken·Fish tea 등 개별 문서','Ackee and saltfish의 점심저녁; Fish tea meal role; Ital stews','아침·곁들임·가벼운 수프와 주요리의 경계가 미해결. 인기만으로 모든 끼니를 추정하지 않음.'),
'GT':('영어·스페인어 국가요리 및 산후안 지역 수프·고추음식','regional jocón/pepián household use; Kak-ik regular lunches; hilachas','문화유산·의례·부활절 맥락과 평상시 식사를 분리하는 자료가 더 필요.'),
'PA':('영어·스페인어 국가요리, Run down, Pesé 지방정부 문화 페이지','Guacho; Arroz con pollo; Mondongo a la culona; Tamal de olla','국가 목록과 지방정부 소개는 있으나 개별 음식의 익숙한 점심저녁 이용 근거가 매우 부족. 추가 자료 조사 여지가 큼.'),
'TN':('영어·프랑스어 국가요리, 스팍스·수프·파스타 주요리 맥락','Kamounia; Ojja; Mloukhia; regional pasta meals','전채 수프·축일 음식과 일상 주요리 구분이 남음. 일반 쿠스쿠스 보류 정체성은 그대로 유지.'),
'DZ':('영어·프랑스어 국가요리와 지역 스튜·닭고기·납작빵 식사','Rechta; Trida; regional Chakhchoukha; named household stews','전채 수프·빵 단독과 식사의 중심 요리를 구분. 지역별 반복 이용 자료는 더 확보 가능.'),
'KE':('문화·요리 문서, Githeri·Mukimo·Kuku paka, Kenya Tourism Board 몸바사 안내','Mukimo as main; Kenyan pilau regional use; coastal biryani','우갈리와 함께 먹는 식사를 임의로 조합하지 않음. 지역별 음식명이 있는 주요리 자료가 남음.'),
'TZ':('문화 문서, 잔지바르 요리, Kuku paka·Mtori·Ndizi nyama','Zanzibar pilau; urojo meal role; makande; named household stews','본토·해안 식사 범위는 일부 확보. 아침·간식·전분 단독을 제외하니 남은 지역 자료가 큼.'),
'SN':('영어·프랑스어 국가요리와 점심저녁 절, 행사 음식 교차확인','Ndambe의 저녁 이용; regional fish/rice meals; nonceremonial Bassi-salté','큰 행사 중심인 두 신규 후보는 데이터에는 남기되 한 끼에서는 보류. 밥 이름의 사소한 고기 변경으로 증량하지 않음.'),
'FJ':('영어·프랑스어 국가요리, Lūʻau와 피지 루루 스튜, 저녁 식사 맥락','Kokoda의 식사 분량; Fish suruwa; named Indo-Fijian curries','공식 관광 식당 페이지 접근 실패. 일반 커리·밥·달만으로 임의 조합을 만들지 않았으며 실제 현지 식사 종류 추가 조사가 남음.')}
GAPS={
'MA':[{'candidate':'Loubia','url':'https://en.wikipedia.org/wiki/Loubia','result':'404 / 원문 미확보'},{'candidate':'Trid','url':'https://en.wikipedia.org/wiki/Trid','result':'도구 cache miss / 원문 미확보'}],
'NG':[{'candidate':'Ofe nsala','url':'https://en.wikipedia.org/wiki/Ofe_nsala','result':'HTTP 429 / 우회하지 않음'},{'candidate':'Abakatama; Ekpang nkukwo; Afang soup; Adalu','result':'개별 문서 요청 cache miss / 원문 미확보'}],
'MX':[{'candidate':'Jalisco tourism','host':'visitjalisco.mx','result':'403 / 원문 미확보'},{'candidate':'Ricos y tradicionales sopes','url':'https://www.gob.mx/agricultura/articulos/ricos-y-tradicionales-sopes?idiom=es','result':'403 / 검색 스니펫을 원문으로 채택하지 않음'},{'candidate':'Sopa de fideo','url':'https://es.wikipedia.org/wiki/Sopa_de_fideo','result':'cache miss'},{'candidate':'Huaraches dinner article','host':'guacamole.radioformula.com.mx','result':'본문 cache miss / 저녁식사 주장 근거로 미사용'}],
'BR':[{'candidate':'Jantinha','url':'https://pt.wikipedia.org/wiki/Jantinha','result':'cache miss / 관광청 이용 설명은 있어도 Wikipedia 구성 미확보'}],
'PE':[{'candidate':'Sopa criolla','result':'스페인어 개별 Wikipedia 문서 404; 관광청 이용만 확보해 음식 추가 안 함'},{'candidate':'Pollo tipakay; Escabeche de pollo; Pepián; Locro de zapallo 개별 문서','result':'일부 개별 문서 cache miss; Locro 본문으로 기존 호박 로크로만 보강'},{'candidate':'Patachi public school article','url':'https://www.gob.pe/institucion/wasimikuna/noticias/733955-junin-tradicional-patachi-es-consumido-por-los-escolares-gracias-a-los-productos-de-qali-warma','result':'본문이 추출되지 않아 미사용; 다른 현지 시장 기사 원문으로 범위 한정'}],
'FJ':[{'candidate':'Best traditional Fiji restaurants','host':'www.fiji.travel','result':'403 / 검색 요약을 식사 이용 확정으로 사용하지 않음'}]}
for x in D['countryAudit']:
 c=x['country'];scope,nxt,limit=NEXT[c]
 rows=[r for r in D['reviews'] if r['country']==c]
 x['sourceUrls']=list(dict.fromkeys(x['sourceUrls']+[e['url'] for r in rows for e in r['usageEvidence']]))
 x['readSourceCount']=len(x['sourceUrls']);x['reviewedRows']=len(rows)
 x['recordedCandidateNames']=sorted(set([f['nameEn'] for f in A['foods'] if c in f['countries']]+[n for z in x['rejectedCandidates'] for n in z['candidates']]))
 x['candidateCountMeaningKo']='이 목록은 신규·보류 후보 이름의 기록 수이며 국가 음식 전수나 모든 읽은 항목의 총수 아님. 기존 재검토는 reviewedRows에 별도 포함.'
 x['reviewScopeKo']=scope;x['nextCandidates']=nxt.split('; ');x['accessGaps']=GAPS.get(c,[])
 x['accessGapNoteKo']='추가 실패가 기록되지 않았다는 뜻이며 모든 관련 웹페이지 접근에 성공했다는 뜻은 아님.'
 x['limitationKo']=limit+' 50 미달은 이번 조사·검증 공백이며 해당 문화의 음식 종류 상한이 아니다.'
 x['status']='target_met' if x['after']>=50 else 'audited_shortfall'
# Evidence classified as contextual when its conclusion is inferential, even with a regional scope.
for r in D['reviews']:
 if r.get('confidence')=='contextual':
  for e in r['usageEvidence']:
   if 'wikipedia.org' in e['url'] and e['evidenceType']=='regional_familiar':e['evidenceType']='contextual_common'
D['policy']['targetAchieved']=all(x['after']>=50 for x in D['countryAudit'])
D['policy']['remainingWorkKo']='각국 50개 목표는 미완료. 보강 가능한 후보·출처 공백을 countryAudit에 보존. 연구 결과를 50개 전수 확보로 표현하지 않는다.'
(P/'other_review.json').write_text(json.dumps(D,ensure_ascii=False,indent=2))
progress={'newFoods':len(A['foods']),'changedReviews':len(D['reviews']),'sources':len(D['sources']),'countries':D['countryAudit'],'researchStatus':'final_bounded_batch_target_unmet'}
(P/'other_progress.json').write_text(json.dumps(progress,ensure_ascii=False,indent=2))
notes=['# 아프리카·중남미·오세아니아 28국 한 끼 확장 검토','', '2026-11-03. 국가당 약 50개가 목표였으나 이번 검증에서 전 국가 목표를 달성하지 못했다. 부족수는 음식 부재가 아니라 **조사·검증 공백**이다. 기존 앱 데이터는 수정하지 않고 별도 검토·추가 파일만 제공한다.','',f'신규 음식 기록 {len(A["foods"])}개, 변경·신규 국가 판정 {len(D["reviews"])}행, 근거 {len(D["sources"])}개. 신규 중 2개는 보류 상태라 기본 한 끼 수에 포함하지 않는다. 기존 감사 보류와 같은 정체성인 새 ID 3개는 산출 음식·판정에서 제외했다.','', '## 판정 범위','', '- 음식 정체성·국가 연결·재료는 Wikipedia 본문에 한정했다. 사용자가 허용한 관광청·공공기관·현지 식문화 매체는 식사 이용과 친숙함만 보강한다. 외부 자료마다 발행 주체, 용도, 읽음 상태, 한계를 분리했다.','- 점심 또는 저녁, 상당한 한 접시·주요리와 주식의 식사 맥락을 사용한다. 가벼운 식사도 가능하되 밤에 판매하거나 인기 간식이라는 사실만으로 저녁식사로 바꾸지 않는다.','- explicit_common은 직접적인 인기·보편성 설명, regional_familiar은 한정된 지역 이용, contextual_common은 가정·식당·상차림 문맥을 결합한 판단이다. 전국 섭취 빈도나 현재 판매율 수치는 별도로 확인한 것이 아니다.','- 전통·국가 음식 목록에 있다는 사실만으로 채택하지 않았다. 미채택은 그 문화에서 식사가 아니거나 희귀하다는 의미가 아니다. 기존 채택과 신규 근거의 엄격함 차이는 원본을 덮지 않고 남긴다.','- 재료는 일부 구성 기록이다. 선택 재료를 필수로 만들지 않으며 미기재를 부재로 바꾸지 않는다. 실제 식당 조리·제품·교차접촉·인증은 미확인이고 식이 적합 TRUE는 생성하지 않았다.','- 이름이 있는 실제 주문 조합 Aeropuerto는 채택했다. 임의의 고기·반찬 조합, 토핑이나 부위의 사소한 변경을 새 음식으로 늘리지 않았다.','', '## 국가별 확보 범위','', '| 국가 | 이전 한 끼 | 이번 검토 후 | 50까지 부족 | 이번 판정행 | 본문 자료 수 |','|---|---:|---:|---:|---:|---:|']
for x in D['countryAudit']:notes.append(f'| {x["country"]} | {x["before"]} | {x["after"]} | {x["gapTo50"]} | {x["reviewedRows"]} | {x["readSourceCount"]} |')
notes+=['','숫자는 기존 확정 판정에 이번 통과 판정을 더한 국가–음식 연결 수다. 동일 가족의 변형이 공유되는 경우 실제 추첨의 가족 중복 제거 후 선택지 수는 다를 수 있다. 문서 수는 필요한 부분을 읽은 URL 수이며 전체 문서·참고문헌 검증 수가 아니다.','', '## 중복·보류와 남은 위험','', '- WP7_OT_001 Miyan kuka → 보류 WP_D488, WP7_OT_005 Ofe owerri → 보류 WP_D957, WP7_OT_013 Kabab halla → 보류 WP_D977과 같은 정체성이므로 새 ID를 통한 복원을 막았다.','- WP7_OT_078은 빵에 채운 Maakouda sandwich 범위다. 감사 보류 WP_D920 감자튀김 자체를 복원하지 않는다.','- 세네갈 Bassi-salté와 Capitaine à la Saint-Louisienne는 행사 중심 교차근거로 신규 기록을 보존하되 한 끼에서는 보류했다. Ropa vieja의 현지 접근성 반증도 보존했다.','- Menestrón peruano는 Wikipedia에 명시된 현지 변형 관계로 기존 Minestrone WP_D283의 가족 ID를 새 기록에만 연결했다. 원본 구성·국가는 수정하지 않았다.','- 페루 지역별 요일 수프 자료에는 요일 배열 차이가 있다. 반복 식사라는 점과 음식별 구성만 사용하며 전국 고정 요일로 해석하지 않았다.','- 자료 시기가 다른 2014·2016년 지역 취재는 그 지역 이용 근거로만 표시했다. 최신 전국 빈도를 확인한 것으로 쓰지 않는다.','']
for x in D['countryAudit']:
 notes += [f'## {x["country"]}', '', '확인 범위: '+x['reviewScopeKo']+'.', '', x['limitationKo'], '', '다음 확인 후보: '+', '.join(x['nextCandidates'])+'.', '', '보류·기각 기록:']
 for r in x['rejectedCandidates']:notes.append('- '+', '.join(r['candidates'])+': '+r['reasonKo'])
 if not x['rejectedCandidates']:notes.append('- 별도 후보 보류 기록 없음. 전수 통과를 의미하지 않음.')
 notes+=['','접근 공백:']
 if x['accessGaps']:
  for g in x['accessGaps']:notes.append('- '+g['candidate']+': '+g['result']+(' — '+g.get('url',g.get('host','')) if g.get('url') or g.get('host') else ''))
 else:notes.append('- 이번 기록에 별도 접근 실패 없음. 자료 탐색 자체의 공백은 위 다음 후보에 남아 있다.')
 notes+=['','읽은 본문 URL:']
 for u in x['sourceUrls']:notes.append('- '+u)
 notes+=['']
notes+=['## 파일','', '- other_review.json: 출처, 변경·신규 판정, 가족관계, 국가별 감사. previousInclude/previousTier는 기존 원본값 보존.','- other_additions.json: 신규 음식과 분리된 재료 용어. 식이 충돌만 부분적으로 기록.','- other_progress.json: 최종 저장 수와 부족수.','', '앱 반영·전체 통합 검수는 상위 작업에서 수행한다. 이 파일 묶음 자체는 국가당 50개 목표 완료 선언이 아니다.']
(P/'other_notes.md').write_text('\n'.join(notes)+'\n')
print('finalized',len(A['foods']),len(D['reviews']),len(D['sources']))
