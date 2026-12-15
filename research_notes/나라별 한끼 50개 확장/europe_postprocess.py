# Preserve source IDs and assigned new IDs while applying independent audit decisions.
remove=[]
for f in new:
 if norm(f['nameEn']) in heldnames:
  remove.append(f['id'])
  for q in checked:
   if norm(q['name'])==norm(f['nameEn']):q.update(decision='held_existing_identity',basisKo='이전 정확성 감사 보류 정체성과 겹침. 새 ID로 부활시키지 않고 제외.')
new[:]=[f for f in new if f['id'] not in remove]
revs[:]=[r for r in revs if r['foodId'] not in remove]
adds[:]=[r for r in adds if r['foodId'] not in remove]
links.difference_update({(c,fid) for c,fid in links if fid in remove})
for fid in remove:foods.pop(fid,None)
for r in revs:
 if r['foodId'] in ['WP7_EU_012','WP7_EU_013','WP7_EU_014','WP7_EU_015','WP7_EU_016']:
  r.update(include=False,tier='side_or_component',mealRoles=['starter'],reasonKo='흔한 체코 수프임은 확인했지만 주된 식사 또는 단독 가벼운 식사로 쓰는 근거가 부족하여 기본 한끼에서는 제외.',mealRoleBasisKo='수프 식사 과정만 확인; 한끼 주요리 미확인.')
  for q in checked:
   if q['country']=='CZ' and names.get(norm(q['name']))==r['foodId']:q.update(decision='meal_role_unconfirmed',basisKo=r['reasonKo'])
for f in new:
 if f['id']=='WP7_EU_054':
  f['scope']='시칠리아 Trapani의 Couscous al pesce: 생선과 함께 조리·제공되는 명명된 완성 지역 요리. 이전 보류된 광범위 Couscous(곡물/여러 국가의 서로 다른 조리) 기록을 복원하지 않음.'
 if f['id']=='WP7_EU_180':
  f.update(nameEn='British vindaloo',nameKo='British vindaloo',localNames=[{'text':'British vindaloo','language':'en'}],mapQuery='vindaloo',scope='영국 curry-house의 매운 카레 주요리. 여러 고기 선택이 있는 영국형으로, Goan pork vindalho의 돼지고기 핵심 구성을 상속하지 않음.',familyId='WP7_AS_116')
  u='https://en.wikipedia.org/wiki/Vindaloo';f['sourceUrls'].append(u);s=src(u,'GB')
  rid='EU7_R_VINDALOO';f['relationshipIds'].append(rid)
  families.append({'id':rid,'type':'regional_variant','foodIds':['WP7_AS_116','WP7_EU_180'],'familyId':'WP7_AS_116','fromFoodId':'WP7_AS_116','toFoodId':f['id'],'sourceId':s['id'],'sourceUrls':[u],'basisKo':'본문이 Goan pork vindalho와 여러 고기를 선택하는 British restaurant form의 계보·조리 차이를 직접 설명. 식이 finding은 상속하지 않음.','inheritDietFindings':False})
# Scope regional familiarity precisely.
for r in revs:
 if r['country']=='GE' and r['foodId'] in ['WP_D788','WP_D791','WP_D397']:
  r['usageEvidence'][0]['evidenceType']='regional_familiar'
 for f in new:
  if r['foodId']==f['id'] and f['nameEn'] in ['Chirbuli','Malakhto','Sinori','Achma']:
   reg='Abkhazia' if f['nameEn']=='Achma' else 'Adjara'
   r.update(region=reg,countryLocality=reg,localityScope=reg)
# Same identity as AS052, but Crimean recipe core ingredients not validated against its Uyghur profile.
for q in checked:
 if q['country']=='UA' and q['name']=='Laghman':q.update(decision='composition_scope_unconfirmed',basisKo='크림 식사 이용은 확인. 아시아 Uyghur Laghman 기록과 같은 정체성이므로 새 ID 증량 금지, 구성 범위 대조 전 국가 연결 보류.')
new[:]=[f for f in new if f['id']!='WP7_EU_167']
revs[:]=[r for r in revs if r['foodId']!='WP7_EU_167']
links.discard(('UA','WP7_EU_167'))
# Semantic duplicate and first-course audit.
for q in checked:
 if q['country']=='PT' and q['name']=='Prego':q.update(decision='duplicate_existing_identity',existingFoodId='WP5_EU_015',basisKo='이미 포함된 Prego (Portuguese beef sandwich)와 같은 음식이므로 새 ID 및 중복 한끼 집계 제외.')
new[:]=[f for f in new if f['id']!='WP7_EU_114']
revs[:]=[r for r in revs if r['foodId']!='WP7_EU_114']
links.discard(('PT','WP7_EU_114'))
for r in revs:
 if r['foodId']=='WP7_EU_008':r.update(include=False,tier='side_or_component',mealRoles=['starter'],reasonKo='비엔나의 친숙한 국물 요리지만 주된 한끼 역할을 확인하지 못하여 전채로 제외.',mealRoleBasisKo='전채 국물의 인기와 단독 한끼 역할을 분리.')
# Kasnocken is an explicitly pan-fried named Salzburg/Upper Styrian variant, not a spelling alias.
f=next(x for x in new if x['id']=='WP7_EU_011');f.update(familyId='WP_D835',scope='잘츠부르크·상부 슈타이어마르크의 pan-fried Kasnocken. 층을 쌓아 굽는 Käsespätzle와 문서가 구분한 지역 조리 변형.');f['relationshipIds'].append('EU7_R_KASNOCKEN')
s=src('K%C3%A4sesp%C3%A4tzle','AT')
families.append({'id':'EU7_R_KASNOCKEN','type':'regional_variant','foodIds':['WP_D835','WP7_EU_011'],'familyId':'WP_D835','sourceId':s['id'],'sourceUrls':[s['url']],'basisKo':'본문이 Salzburg/Upper Styria의 Kasnocken을 pan-fried 변형으로 구분. 같은 가족으로 연결하며 식이 판정은 상속하지 않음.','inheritDietFindings':False})
for f in new:
 if f['nameEn']=='Antalya tahinli piyaz':f['scope']='안탈리아의 tahini/tarator 소스를 쓰는 주요리형 piyaz. 일반적인 양파·콩 메제 전체에 한끼 판정을 확장하지 않음.'
# Valencian and Castilian names designate the same baked-rice dish.
for r in revs:
 if r['foodId']=='WP7_EU_281':
  r['foodId']='WP_D907';p=prev[('ES','WP_D907')];r.update(previousInclude=p['include'],previousTier=p['tier'])
new[:]=[f for f in new if f['id']!='WP7_EU_281'];links.discard(('ES','WP7_EU_281'))
for q in checked:
 if q['country']=='ES' and q['name']=='Arròs al forn':q.update(decision='reused_existing_alias',existingFoodId='WP_D907',basisKo='Valencian Arròs al forn과 Castilian Arroz al horno는 같은 음식. 기존 ID의 식사 이용만 보강.')
for r in revs:
 if r['foodId']=='WP_D296':
  s=src('French_onion_soup','FR');r.update(include=False,tier='side_or_component',mealRoles=['starter'],reasonKo='인기와 별개로 직접 문서의 식사 역할은 전채. 점심·저녁 주요리 근거가 부족하여 기본 한끼 제외.',mealRoleBasisKo='문서 infobox의 Starter 역할.');r['usageEvidence']=[{'sourceId':s['id'],'url':s['url'],'evidenceType':'contextual_common','paraphraseKo':r['reasonKo'],'shortQuote':''}]
 if r['foodId']=='WP7_EU_087':r.update(include=False,tier='usage_unverified',reasonKo='리옹 과거 식당 명성은 확인했으나 오늘날 현지 식사 친숙성 근거는 확보하지 못해 보류.',mealRoleBasisKo='장어 스튜 식사 역할은 가능하나 현재 이용 문맥 미확인.')
 if r['foodId']=='WP7_EU_082':
  s=src('Weisswurst','DE');r['usageEvidence'].append({'sourceId':s['id'],'url':s['url'],'evidenceType':'regional_familiar','paraphraseKo':'바이에른에서 인기 있으며 아침-점심 사이 간식 외에 Weißwurst로 구성된 점심도 허용된다고 본문이 명시. 저녁 메뉴로 일반화하지 않음.','shortQuote':''});r['mealRoles']=['lunch'];r['mealRoleBasisKo']='본문에서 명시한 점심 식사 형태에 한정.'
 if r['foodId']=='WP7_EU_217':
  s=src('Charleston_red_rice','US');r['usageEvidence'].append({'sourceId':s['id'],'url':s['url'],'evidenceType':'regional_familiar','paraphraseKo':'Georgia/South Carolina 해안에서 흔한 쌀 요리이며 본문이 traditional meal로 서술. 메인 역할의 맥락 근거로 한정.','shortQuote':''})
for f in new:
 if f['id']=='WP7_EU_217':
  for i in f['ingredients']:
   if i['raw'] in ['bacon','onion']:i['presence']='typical'
# Match candidate decisions to final inclusion after all audit corrections.
for q in checked:
 r=next((r for r in revs if r['country']==q['country'] and r['foodId']==names.get(norm(q['name']))),None)
 if r and not r['include']:q.update(decision='excluded_'+r['tier'],basisKo=r['reasonKo'])
