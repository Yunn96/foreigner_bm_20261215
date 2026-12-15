"""Final audit metadata; called with facts builder globals, no source or app mutation."""
CONTEXT={
'KR':('한국어 개별 음식 문서와 영어 지역 요리·구이·탕·면 문서를 대조. 흔한 식당 메뉴와 지역 전문점 맥락을 사용. 돼지불고기/제육의 구성 범위 중복을 제외.','Janchi-guksu; Mandu-guk; 국내 일상 외식 근거와 음식 정체성 별도 대조','Don-gaseu 영어 경로 미확보. 한국어 한국식 돈가스 본문으로 기존 음식 승격을 검증.'),
'JP':('일본 지역 요리·나고야·오키나와·일본 요리 목록 및 개별 식사 문서를 확인. 지역 목록만 있던 하라코메시·지부니·도테나베는 보류.','Harako meshi; Jibuni; Dote nabe의 현지 식사 이용 근거','Jibuni, Harako_meshi, Dote_nabe 영어 개별 경로 cache miss. 다른 표기·일본어·관광청 추가 검증 미완료.'),
'CN':('후난·광둥·위구르 음식과 명명된 국수·고기 개별 문서를 확인. 식당·노동자 끼니·지역 대중성에 한정.','사천 지역 주요리; Hui mian과 hot dry noodles의 점심·저녁 이용','사천 요리 경로 응답 지연, Guobaorou/Guoqiao Mixian 시도 경로 본문 미확보. 중국어 지역별 자료 전수 대조 미완료.'),
'TW':('대만 요리와 Rechao 본문에서 직장인 저녁·밥 동반 인기 메뉴를 확인. 표의 영문·한자 불일치 음식은 보류.','Ginger duck; Mutton hotpot; Nabeyaki egg noodles의 개별 명칭 대조','중문 대만 요리 cache miss, 타이베이 관광 사이트 403, ginger duck/mutton hotpot 영어 시도 경로 404. 접근 실패는 음식 부재를 의미하지 않음.'),
'VN':('베트남 요리·개별 생선/국수 문서와 국가관광청의 식사 시각·지역 외식 안내를 대조. 관광청은 이용 근거에만 사용.','Bánh canh 지역형; Miến xào lươn의 정착된 지역 식사 근거','확인한 관광청 본문은 일부 도시·음식만 설명. 베트남어 지역별 전수 점검 미완료.'),
'TH':('태국 요리·음식 목록·거리 음식 및 명명된 북부/남부 커리·국수·전골을 확인. 아침·간식 단락과 점심·저녁을 구별.','Hat Yai fried chicken; Khao khai chiao의 점심·저녁 근거','Hat Yai fried chicken의 시도 경로 본문 미확보. 태국어 지역 음식 전수 대조 미완료.'),
'ID':('인도네시아 요리와 자바·수마트라·술라웨시·티모르·롬복 명명 식사의 개별 문서를 다수 확인. 소토 변형은 같은 계열로 묶음.','Mie kocok; Konro; Coto Makassar의 점심·저녁 이용','Bebek goreng 영어 시도 경로 404, Mie titi cache miss. Mamak sup kambing의 국가 간 구성 동일성 미확정.'),
'MY':('말레이시아 요리와 닭·소토 문서에서 호커·클랑밸리·페낭·조호르의 흔한 면·밥 식사를 확인.','동말레이시아 사바·사라왁의 명명 식사; 지역별 락사 구성 대조','말레이어·중국어 및 동말레이시아 개별 식사 자료 대조 미완료. 확인한 음식만 승격.'),
'IN':('지역 요리·펀자브·타밀·마하라슈트라와 개별 커리·곡물 식사를 확인. 고아 돼지고기 빈달루는 영국식과 구성 분리.','Gujarati/Kashmiri 지역 주요리; Chicken Chettinad 등 추가 가정·식당 범위 확인','주별 현지어 전수 대조 미완료. Aloo gobi 근거의 Dhokla ID 오연결은 최종 제거.'),
'LK':('국가관광청 food 안내와 Puttu/Lamprais/Hot butter cuttlefish 개별 문서를 대조. 널리 먹는 HBC의 밥 동반 주메뉴 역할을 추가.','Lamprais의 상시 외식; Kool의 지역 점심·저녁','Kool_(food) 시도 경로 cache miss. 싱할라·타밀어 이름/사용 전수 대조 미완료.'),
'SG':('싱가포르 요리의 common dishes와 소토 문서를 확인. 호커식 면·솥밥·죽 및 밥 동반 주메뉴를 구별.','지역 호커 면·쌀밥 메뉴의 개별 정체성; 덮밥 토핑과 별도 음식 구분','호커 문화의 모든 메뉴를 조사한 것이 아님. 공식 자료로 추가 이용 범위 대조 미완료.'),
'PH':('필리핀 요리와 개별 볶음·구이·스튜·국수 문서에서 carinderia·지역 식당·점심·일상식 표현을 확인.','Mechado; Bulalo; Ginisang munggo; Tinola의 친숙성 추가 근거','본토·비사야 외 민다나오 개별 식문화 대조 미완료. 주메뉴 역할만으로 인기 판정하지 않음.'),
'KH':('캄보디아 요리와 Chha kroeung·Kampot crab·Samlar machu를 확인. 인기 쇠고기 커리의 정확한 범위만 승격.','지역 쌀국수·밥 요리의 점심·저녁; Samlar machu의 명명 변형','크메르어 개별 식사 본문 교차 확인 미완료. 신맛 수프 전체로 인기 근거 전파하지 않음.'),
'LA':('라오스 요리의 전형적 식사와 중북부 인기 면 요리 단락을 확인. Ping gai의 태국 연결은 Kai yang 본문으로 별도 대조.','지역별 Khao poon; 아침 중심 국수의 점심·저녁 역할','라오어 개별 요리 전수 대조 미완료. 전채·간식·맥주 안주 음식은 별도 보류.'),
'MM':('미얀마 요리의 밥·커리 식사와 지역 요리를 확인. 국가 문서가 면류를 간식으로 다루는 범위는 승격하지 않음.','Meeshay; Nan gyi thoke; Ohn no khauk swe의 점심·저녁','미얀마어 개별 면 요리의 끼니 맥락 대조 미완료. 면요리가 비인기라는 의미 아님.'),
'NP':('프랑스어 네팔 요리와 네팔 관광청의 치트완 식사 본문을 대조. Taas 정체성과 염소고기는 Wikipedia, 지역 이용은 관광청.','Sekuwa; 지역 Thakali 식사와 명명 조리 구성','Taas_(food) 영어 시도 경로 cache miss. 프랑스어 본문으로 대체 확인. 네팔어 개별 식사 범위 미완료.'),
'BD':('Bengali cuisine과 Machher jhol의 벵골 가정식 범위를 확인. 방글라데시 모든 지역 식사를 검토하지 않았음.','Dhaka의 Tehari; Chittagong/메즈반의 상시 이용과 행사 역할 구별','벵골어 국가·지역별 개별 음식의 이용 맥락 확보가 크게 부족. 현지 친숙 음식 자체가 적다는 판단 아님.'),
'PK':('파키스탄 요리의 일상 가정식·펀자브 주메뉴·밥과 빵 동반을 확인.','Sindhi biryani; Balochi/Sindhi/Pashtun 명명 식사의 상시 이용','우르두·지역어 개별 식사 문서와 공식 관광 근거 대조 미완료. 목록 수를 식사 수로 대체하지 않음.'),
'MN':('몽골 요리와 Bansh 문서를 확인. 일상 고기·국수/쌀 식사와 특별한 날의 가열법을 구별.','지역 가정 국수·수프의 명명 정체성; Mantuu의 중심 식사 여부','몽골어 개별 식사 자료의 교차 확인 미완료. Khorkhog/Boodog는 특별한 때 이용을 확인하여 보류.'),
'BT':('영어·종카어 부탄 요리와 관광청의 범탕 메밀 식사 본문을 확인. Puta는 범탕 이용에 한정.','Khurle; Jangbuli; Chogdan의 Wikipedia 정체성·구성','Puta_(food) 영어 시도 경로 cache miss. 부탄 요리 문서로 정체성을 확인. 종카어에는 세부 음식별 이용 근거 부족.'),
'LB':('레바논 요리의 인기 스튜·지역 빵 음식과 일상 가정 이용을 확인.','명명된 가정 커리·속 채운 채소; 베이루트 상시 점심 식사','아랍어 개별 메뉴의 지역 친숙성 대조 미완료. 여름 반찬을 한끼로 자동 승격하지 않음.'),
'IR':('이란 요리와 Abgoosht·Baghali ghatogh·Kabab barg를 확인. 식당 주메뉴·북부 밥 동반 맥락에 한정.','Fesenjan/Ghormeh sabzi의 지역 가정식 범위; 이름별 rice dish 대조','페르시아어 지역 식사의 이용 맥락 대조 미완료. 이름만 나열된 경우 미승격.'),
'JO':('요르단 요리의 흔한 속 채운 채소와 개별 Galayet/Mansaf/Mujaddara/Makmoura를 재대조. 주메뉴 목록만 있던 4행 보류.','Kofta b tahini/bandura; Sajiyeh의 평소 가정·식당 이용','아랍어 개별 음식과 북부 지역 외식 추가 자료 미확보. 전통·국가대표만으로 인기 확정하지 않음.'),
'IL':('이스라엘 요리의 평일 가정·시장 식당·일상 샌드위치 맥락을 확인. 칠면조 지역 구성과 원형을 구별.','지역 Sabich/Shakshuka의 구성·식사 범위; 가정 주요리','히브리어·아랍어 개별 식사 대조 미완료. 기존 Couscous 보류 정체성을 재등록하지 않음.'),
'AE':('에미리트 요리 문서의 흔히 먹는 메뉴 단락을 확인했으나 일부 현지 철자와 기존 음식 정체성 대조 미완료.','frseeah; fireed; jisheid; mashwi의 정확한 Wikipedia 이름·구성','아랍어 이름/영문 철자/조리 범위 대조가 부족. 일반 걸프 음식을 UAE에 자동 귀속하지 않음.'),
'SA':('사우디 요리에서 나지드의 명명된 식사와 밥·밀·고기 구성을 확인. 축하연 중심 Mufattah 보류.','지역별 saleeg와 madfoon의 평소 끼니; 나지드·헤자즈 주메뉴','아랍어 개별 요리와 지역별 이용 자료 대조 미완료. 행사 대표음식을 상시 메뉴로 자동 포함하지 않음.'),
'OM':('오만 요리의 정오 주식·생선구이·쌀/고기 식사를 확인. Shuwa와 라마단 음식은 일상 이용 미확인으로 보류.','Madrouba; Harees의 오만 점심·저녁 역할','아랍어 개별 식사와 현대 상시 외식 근거 미확보. 특별식 여부와 비인기를 동일시하지 않음.')
}

def finalize(R,A,BASE,PREV,OUT,src):
 from urllib.parse import urlsplit
 import json,hashlib
 byid={f['id']:f for f in BASE+A['foods']}
 sm={s['url']:s for s in R['sources']}
 for au in R['countryAudit']:
  c=au['country'];scope,nxt,gap=CONTEXT[c]
  # Retained cases are audit decisions, not rejections.
  au['retentionAudit']=[x for x in au['candidatesRejected'] if x['reasonKo'].startswith('거절 아님:')]
  au['candidatesRejected']=[x for x in au['candidatesRejected'] if not x['reasonKo'].startswith('거절 아님:')]
  if c=='BT':
   for x in au['candidatesRejected']:
    if x['candidate'].startswith('Puta /'):x['resolutionKo']='최종 단계에서 Puta만 범탕 관광청 이용 근거를 추가해 승인. 나머지는 보류 유지.'
  used=set()
  for r in R['reviews']:
   if r['country']==c:
    used.update(e['url'] for e in r['usageEvidence'])
    if r['foodId']in byid:
     used.update(byid[r['foodId']]['sourceUrls'])
     for ing in byid[r['foodId']]['ingredients']:used.update(ing['sourceUrls'])
  for x in au['candidatesRejected']+au['retentionAudit']:used.update(x['sourceUrls'])
  checked=[sm[u]for u in sorted(used)if u in sm]
  au.update({'status':'review_complete_with_shortfall' if au['gap_to50'] else 'target_met_reviewed','scope':scope,'scopeKo':scope,'sourcesChecked':[s['id']for s in checked],'sourceUrlsChecked':[s['url']for s in checked],'wikipediaSourcesChecked':[s['id']for s in checked if urlsplit(s['url']).hostname.endswith('.wikipedia.org')],'supplementaryUsageSourcesChecked':[s['id']for s in checked if not urlsplit(s['url']).hostname.endswith('.wikipedia.org')],'sourceAccessGaps':[gap],'nextCandidates':[x.strip()for x in nxt.split(';')],'candidateChecksRecorded':len(au['consideredFoodIds'])+len(au['candidatesRejected']),'candidateCountScopeKo':'고유 전수 후보 수가 아니라 기록된 음식 ID 대조와 묶음 보류 항목 수. 일부 묶음에 여러 후보가 포함된다.','conclusionKo':f'확인된 한끼 {au["accepted_after"]}개, 목표 50개 대비 {au["gap_to50"]}개 부족. 미포함은 희귀·비인기·현지 음식 부재를 뜻하지 않는다. 이번 확인 범위를 넘는 후보는 조사 미완료로 남긴다.'})
 R['status']='research_review_final';R['completionScopeKo']='27개국 이번 수집·의미·식이·계열 감사를 마감. 모든 국가 50개 확보 목표는 미달이며 미확인 후보를 그대로 포함하지 않음.'
 R['summary']={'countries':len(R['countries']),'acceptedBefore':sum(a['accepted_before']for a in R['countryAudit']),'acceptedAfter':sum(a['accepted_after']for a in R['countryAudit']),'targetReachedCountries':[a['country']for a in R['countryAudit']if not a['gap_to50']],'newFoodRecords':len(A['foods']),'changedOrNewReviews':len(R['reviews']),'newFoodsHeld':sum(not r['include'] for r in R['reviews']if r['foodId'].startswith('WP7_AS_')),'familyRelationships':len(R['familyRelationships'])}
 for name,obj in [('asia_review.json',R),('asia_additions.json',A)]: (OUT/name).write_text(json.dumps(obj,ensure_ascii=False,indent=2)+'\n')
 text=['# 아시아·중동 27개국 한끼 후보 확대 최종 검토','',R['completionScopeKo'],'',f'기존 포함 {R["summary"]["acceptedBefore"]}개 국가-음식 연결에서 {R["summary"]["acceptedAfter"]}개로 변경했다. 새 음식 기록 {len(A["foods"])}개와 검토 {len(R["reviews"])}행을 보존한다. 새 기록 중 이용 근거가 부족한 음식은 전체 자료에 남기되 한끼에서는 제외한다.','', '| 국가 | 이전 | 최종 한끼 | 50개까지 부족 |','|---|---:|---:|---:|']
 for au in R['countryAudit']:text.append(f'| {au["country"]} | {au["accepted_before"]} | {au["accepted_after"]} | {au["gap_to50"]} |')
 text+=['','국가별 수는 서로 다른 명명 메뉴의 수다. 우동·소토 같은 명명된 변형은 별도 메뉴로 남기고 실제 음식 ID를 대표로 한 계열 관계를 붙였다. 모든 국수·모든 커리를 임의로 한 계열로 묶지 않았고 재료·식이 finding도 상속하지 않았다.','', '음식 정체성·국가 연결·재료는 Wikipedia에 한정했다. 베트남·부탄·네팔·스리랑카 공식 관광 자료는 식사 이용 확인 또는 보류에만 사용했다. 원문 일부 재료는 완전한 레시피가 아니며 미기재 재료 부재를 추론하지 않는다.','',f'식이 검수는 E001~E005, P001~P003, P008의 명시 core 충돌 {R["dietaryAudit"]["newFoodNegativeFindingCount"]}건을 기록했다. 달걀은 E001/E003, 유제품은 E001/E004이며 E002에 자동 전파하지 않는다. 미상 동물종은 E005를 보류한다. typical/선택/OR 구성으로 FALSE를 만들지 않았다. TRUE, 알레르기 안전, 종교 인증, 실제 업소 적합 판정은 없다.','', '최종 교정: 제육볶음과 범위가 겹치는 돼지불고기는 한끼 대표 중복을 제거했다. 인도의 Aloo gobi 근거를 Dhokla ID에 붙인 오류, 인도네시아에 Mamak sup kambing 구성을 전파한 연결, 네팔로 벵골 가정식 근거를 전파한 승격은 철회했다. 일본 지역 목록 3행, 필리핀 Tinola, 요르단 목록·행사 중심 4행도 같은 기준으로 보류했다. 원본 파일은 수정하지 않았다.','']
 for au in R['countryAudit']:
  text += [f'## {au["country"]}: {au["accepted_after"]}개 / 목표 미달 {au["gap_to50"]}개','',au['scopeKo'],'','확인 출처: '+', '.join(f'[{sm[u]["id"]}]({u})' for u in au['sourceUrlsChecked'])+'.','', '접근·조사 공백: '+au['sourceAccessGaps'][0],'', '다음 확인 후보(미승인): '+'; '.join(au['nextCandidates'])+'.','']
  if au['candidatesRejected']:
   text += ['보류·거절 기록:']
   for x in au['candidatesRejected']:text.append(f'- {x["candidate"]}: {x["reasonKo"]}'+(' '+x['resolutionKo'] if 'resolutionKo'in x else ''))
   text.append('')
 text += ['## 사용 한계','', '이 검토는 각 나라의 모든 현지 음식 전수 조사나 국민 섭취 빈도 순위가 아니다. 표본 수의 차이는 확인 범위와 이용 근거의 차이를 포함한다. 지역 명물·익숙한 가정식·식당 주메뉴로 범위를 기록했으며 국가 전체가 매일 먹는다는 뜻이 아니다. 차후 신뢰할 만한 현지 이용 근거와 Wikipedia 음식 정체성을 연결하면 보류 후보를 재검토할 수 있다.','']
 (OUT/'asia_notes.md').write_text('\n'.join(text))
 print('FINAL',R['summary'],'dietary',R['dietaryAudit']['newFoodNegativeFindingCount'])
