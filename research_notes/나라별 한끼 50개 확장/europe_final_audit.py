# Final source, identity, meal-role, and direct ingredient audit. No historical file mutations.
def remove_new(fid,why,existing=None):
 f=next(x for x in new if x['id']==fid)
 for q in checked:
  if norm(q['name'])==norm(f['nameEn']):q.update(decision='duplicate_existing_identity',basisKo=why,existingFoodId=existing)
 new[:]=[x for x in new if x['id']!=fid]
 revs[:]=[x for x in revs if x['foodId']!=fid]
 adds[:]=[x for x in adds if x['foodId']!=fid]
 links.difference_update({(c,k)for c,k in links if k==fid})
remove_new('WP7_EU_181','Irish seafood chowder와 같은 정체성. 기존 포함 기록의 별칭이라 새 음식 수에 더하지 않음.','WP5_EUX_003')
# Canederli is an explicitly documented Italian name of the existing bread-dumpling identity.
s=src('Semmelkn%C3%B6del','IT')
for r in revs:
 if r['foodId']=='WP7_EU_032':
  r['foodId']='WP_D340';p=prev.get(('IT','WP_D340'));r.update(previousInclude=p['include'] if p else None,previousTier=p['tier'] if p else None)
  r['identityAuditKo']='개별 문서가 북이탈리아 Canederli를 Semmelknödel의 현지명으로 명시. 별도 조리 변형을 만들지 않고 원래 ID 재사용.'
new[:]=[x for x in new if x['id']!='WP7_EU_032'];links.discard(('IT','WP7_EU_032'))
for q in checked:
 if q['name']=='Canederli':q.update(decision='reused_existing_alias',existingFoodId='WP_D340',basisKo='Semmelknödel 본문의 Trentino 현지명과 일치; 새 ID 제외.')
# Jota and Istrian stew are one named dish, with only shared ingredients core across the two country links.
s=src('Jota_(food)','HR');src('Jota_(food)','IT');f=next(x for x in new if x['id']=='WP7_EU_024')
f['countries'].append('HR');f['sourceUrls'].append(s['url']);f['localNames'].append({'text':'Istrian stew','language':'en'});f['scope']='이탈리아·크로아티아의 Jota/Istrian stew. 공통 명시 콩·감자만 core; 이탈리아 조리의 다른 재료는 지역 변형 기록이며 국가 간 자동 전파하지 않음.'
for i in f['ingredients']:
 if i['raw'] not in ['beans','potatoes']:i['presence']='variant_only'
 else:i['sourceUrls'].append(s['url'])
for r in revs:
 if r['foodId']=='WP7_EU_252':r['foodId']='WP7_EU_024'
new[:]=[x for x in new if x['id']!='WP7_EU_252'];links.discard(('HR','WP7_EU_252'));links.add(('HR','WP7_EU_024'))
for q in checked:
 if q['name']=='Istrian stew':q.update(decision='merged_shared_identity',existingFoodId='WP7_EU_024',basisKo='Jota (food) 본문에서 Istrian stew가 대체명이고 이탈리아·크로아티아 지역 연결을 명시.')
# The Quebec source explicitly identifies guedilles as lobster rolls. Existing core is lobster + bread only.
s=src('Cuisine_of_Quebec','CA')
for r in revs:
 if r['foodId']=='WP7_EU_230':
  r['foodId']='WP_D595';p=prev.get(('CA','WP_D595'));r.update(previousInclude=p['include'] if p else None,previousTier=p['tier'] if p else None)
new[:]=[x for x in new if x['id']!='WP7_EU_230'];links.discard(('CA','WP7_EU_230'));links.add(('CA','WP_D595'))
adds.append({'foodId':'WP_D595','country':'CA','sourceId':s['id'],'url':s['url'],'paraphraseKo':'현재 Québec 패스트푸드 식당의 흔한 메뉴로 guedilles를 소개하며 lobster roll로 직접 연결.','scopeCheckKo':'기존 핵심 구성은 바닷가재 살+롤빵만. 소스·미국 특정 조리법을 캐나다에 전파하지 않음.'})
for q in checked:
 if q['name']=='Guedille':q.update(decision='reused_existing_alias',existingFoodId='WP_D595',basisKo='Québec 문서가 lobster roll로 명시한 현지명에 한정해 재사용.')
for f in new:
 if f['id']=='WP7_EU_229':f['scope']='Québec 패스트푸드의 hot-dog bun에 onion+ground meat를 넣는 Pain à la viande. loaf형 meatloaf와 다름.'
# Replace the list-only German promotions with named source evidence; remaining candidates are held.
deproof={
'WP_D069':('German_cuisine','Saxony / Germany','작센의 전형적인 고기 식사 문맥이며 감자·소스 곁들임 주요리로 서술.'),
'WP_D333':('Rinderroulade','Germany','지난 세기 인기가 높아진 고기 요리로 저녁 제공을 명시. 현재는 축하 식사로도 즐기며 매일 메뉴라는 뜻은 아님.'),
'WP_D334':('Schweinshaxe','Bavaria','바이에른에서 특히 인기 있는 구운 돼지 다리이며 감자·양배추 곁들임 주요리로 명시.'),
'WP_D336':('Labskaus','Northern German coast','현재 북독일 해안 식당에서 흔히 제공한다고 명시하며 식사 조리법을 설명.'),
'WP_D337':('Himmel_und_Erde','Rhineland / Westphalia / Lower Saxony','이 지역에서 인기 있는 감자·사과 요리이고 소시지를 곁들여 제공. 앞선 주요리 분류와 결합한 지역 식사 판단.'),
'WP_D339':('Palatine_cuisine','Palatinate; autumn','가을에 흔히 제공하는 Zwiebelkuchen의 계절 식사 문맥. 연중 빈도는 확정하지 않음.'),
'WP_D835':('Swabian_cuisine','Swabia','Spätzle를 이용한 독립 음식 설명 뒤 치즈 캐서롤 Kässpätzle를 인기 요리로 직접 서술.'),
'WP_D836':('Birnen,_Bohnen_und_Speck','Northern Germany; August–September','북독일 여러 주에서 특히 인기 있는 스튜로 명시. 주로 8~9월에 먹는 계절성을 유지.'),
'WP_D839':('Palatine_cuisine','Palatinate','짭짤한 껍질 Dampfnudel은 유명한 지역 주요리이며 단맛·짠맛 곁들임 식사 방식을 명시.'),
'WP_D917':('Palatine_cuisine','Palatinate','지역 정육점 전반에서 판매하며 튀긴 조각을 감자·빵·사우어크라우트와 제공. 현재 지역 이용과 주요리 문맥.'),
'WP_D1195':('Lower_Saxon_cuisine','Lower Saxony / Bremen','지역에서 인기 있는 케일과 Pinkel 소시지의 겨울 식사 조합. 원래 주요리 분류와 결합.'),
'WP_D1196':('Cuisine_of_Hamburg','Northern Germany','Steckrübeneintopf를 북독일 전역에서 인기 있는 스튜로 직접 설명.'),
'WP7_EU_056':('Linsen_mit_Sp%C3%A4tzle','Swabia','현재 많은 전통 식당 메뉴, 회사·대학 식당과 가정에서 인기 있는 식사라고 명시.'),
'WP7_EU_057':('Swabian_cuisine','Swabia','가정 수프·스튜가 보통 주요리인 문맥에서 Gaisburger Marsch를 가장 인기 있는 스튜 중 하나로 명시.'),
'WP7_EU_058':('Bavarian_cuisine','Upper Bavaria','주요리 절에서 Schweinsbraten이 Upper Bavaria에서 흔하다고 직접 서술.'),
'WP7_EU_059':('Leberk%C3%A4se','Southern Germany','달걀·감자와 제공하는 팬 조리 Leberkäse가 매우 흔한 비어가르텐 메뉴라고 명시.'),
'WP7_EU_062':('German_cuisine','Berlin','베를린의 상징적 식사로 Eisbein을 명시하고 감자·사우어크라우트 상차림을 설명.'),
'WP7_EU_068':('German_cuisine','German Pomerania','포메른이 유명한 생선 요리로 Sahnehering을 소개. 독일 포메른 지역의 주요리 범위로 한정.'),
'WP7_EU_069':('Palatine_cuisine','Palatinate','감자와 quark·양파 조합이 매우 인기 있다고 명시. 앞선 명명된 완성 요리 구성과 대조.'),
'WP7_EU_078':('Cuisine_of_Hamburg','Hamburg / Northern Germany','Main dishes 절에서 Hamburg/North Germany의 유명한 Kohlrouladen mit Wirsing 식사를 서술.'),
'WP7_EU_080':('Franconian_cuisine','Franconia','흔히 먹는 지역 소시지 식사에서 식초 육수 Saure Zipfel 제공법을 설명. 전국 보급으로 해석하지 않음.'),
'WP7_EU_081':('Franconian_cuisine','Franconia','구운 돼지 어깨 Schäufele가 매우 잘 알려진 지역 고기 주요리라고 명시.'),
'WP7_EU_082':('Weisswurst','Bavaria','인기 있는 바이에른 소시지이며 본문이 점심으로 먹는 형태를 인정. 보통 아침 시간대라는 설명도 함께 유지.'),
}
for r in revs:
 if r['country']!='DE':continue
 fid=r['foodId']
 if fid in deproof:
  page,region,why=deproof[fid];s=src(page,'DE');r.update(region=region,countryLocality=region,localityScope=region,familiarityBasisKo=why,mealRoleBasisKo=why,reasonKo=why+' 전국·연중 섭취빈도나 식이 적합성은 미확인.')
  r['usageEvidence']=[{'sourceId':s['id'],'url':s['url'],'evidenceType':'regional_familiar','paraphraseKo':why,'shortQuote':''}]
 else:
  r.update(include=False,tier='usage_unverified',reasonKo='지역 목록·주요리 구성은 확인했으나 현재 친숙한 점심·저녁 이용 근거가 충분하지 않아 최종 기본 한끼에서 보류.',familiarityBasisKo='목록 수록이나 과거 전통을 현재 친숙성으로 확대하지 않음.')
  for e in r['usageEvidence']:e['paraphraseKo']='음식의 지역·구성·식사 역할만 확인한 목록. 현재 친숙성 승인 근거로 사용하지 않음.'
 if fid=='WP7_EU_065':r.update(tier='side_or_component',mealRoles=['snack','breakfast'],reasonKo='Hamburg cuisine 본문은 Krabbentoast를 아침 또는 점심 간식으로 명시. 독립 점심·저녁 한끼와 구분.')
# Read but not accepted German source inspections are kept in the source register, never presented as positive evidence.
for page in ['Knipp','Kassler','Saxon_cuisine','https://de.wikipedia.org/wiki/Dibbelabbes']:
 s=src(page,'DE');s['notesKo']='본문 직접 열람. 일반 조리·과거 문맥 또는 단순 지역 목록만으로 기본 한끼 승인을 늘리지 않음.'
for r in revs:
 if r['foodId']=='WP7_EU_065':
  s=src('Cuisine_of_Hamburg','DE');r['usageEvidence']=[{'sourceId':s['id'],'url':s['url'],'evidenceType':'contextual_common','paraphraseKo':r['reasonKo'],'shortQuote':''}]
# Precise geography instead of repeating a multi-country-region bucket for each dish.
regions={'Arrosticini':'Abruzzo','Cavatelli with meat sauce':'Molise','Pisarei e faśö':'Piacenza / Emilia-Romagna','Cjarsons':'Carnia / Friuli','Jota':'Trieste / Friuli-Venezia Giulia','Pansoti':'Liguria','Trenette al pesto':'Liguria','Cotoletta alla milanese':'Milan / Lombardy','Casoncelli':'Bergamo / Brescia','Tortelli di zucca':'Mantua','Agnolotti':'Piedmont','Paniscia':'Novara / Piedmont','Strangolapreti':'Trentino','Maiale ubriaco':'Tuscany','Risi e bisi':'Veneto','Brinjula':'Guria','Tsitsila isrim-maqvalshi':'Imereti','Ajapsandali':'Kakheti','Beuschel':'Vienna','Selchfleisch':'Vienna','Kasnocken':'Salzburg / Upper Styria','Paistetut muikut':'Finnish inland lake regions','Karelian hot pot':'Karelia / Finland','Kalakukko':'Savo','Mustamakkara':'Tampere'}
for r in revs:
 f=foods.get(r['foodId']);reg=regions.get(f['nameEn']) if f else None
 if reg and not(r['foodId']=='WP7_EU_024' and r['country']=='HR'):r.update(region=reg,countryLocality=reg,localityScope=reg)
# Rebuild all new negative findings from the actual supported-option semantics.
# No inferred composition for sauces, stocks, ragus, processed sausages, cheese names, or generic meat species.
flesh={'pork','beef','chicken','lamb','veal','duck','goat','mutton','rabbit','reindeer','roast beef','turkey'}
aquatic={'fish','salmon','cod','herring','canned tuna','catfish','clams','crab','crayfish','cuttlefish','eel','goby fish','hake','lamprey','mussels','octopus','salted cod','sardines','seafood','shrimp','sprat','squid','swordfish','trout'}
animal_unspecified={'meat','ground meat','minced meat','barbecued meat','smoked meat','heart','liver','lungs','tripe','meat jelly','bacon','ham','smoked ham','lard','lardons','guanciale','pancetta','salami','mortadella','sea urchin','goose fat','oxtail','ham hock'}
dairy={'milk','cheese','butter','cream','Parmesan cheese','Swiss cheese','curd cheese','reblochon cheese','sheep cheese','sour cream','yogurt','quark'}
eggs={'egg','eggs','egg noodles'}
alliums={'onion','onions','garlic','leek','chives','scallion','green onion'}
for f in new:
 f['negativeFindings']=[]
 for i in f['ingredients']:
  if i['presence']!='core':continue
  raw=i['raw']; opts=[]
  if raw in flesh:opts+=['E001','E002','E003','E004','E005']
  elif raw in aquatic or raw in animal_unspecified:opts+=['E001','E002','E003','E004']
  elif raw in dairy:opts+=['E001','E004']
  elif raw in eggs:opts+=['E001','E003']
  if raw=='pork':opts+=['P001']
  if raw in {'beef','veal','roast beef'}:opts+=['P002']
  if raw in aquatic:opts+=['P003']
  if raw in alliums:opts+=['P008']
  for option in opts:f['negativeFindings'].append({'optionId':option,'ingredientIds':[i['id']],'reasonKo':f'문서가 직접 명시한 core 재료 {raw}와 이 제외 조건이 충돌. 복합 원료의 숨은 배합·다른 변형·실제 업소 적합성은 추정하지 않음.'})
 f['evaluations']={}
 for i in f['ingredients']:
  if i['presence']=='core' and i['raw'] in {'fish stock','chicken broth','bouillon','dashi','meat sauce','Neapolitan ragù','avgolemono sauce','mayonnaise','white sauce','béchamel sauce','pesto','gravy','barbecue sauce','curry'}:
   f['uncertainties'].append(f"{i['raw']}: 복합 재료의 실제 원료 구성 미확인. 이름만으로 식이 FALSE를 만들지 않음.")
# Keep exact decision/state aligned after audit; historical source assertions remain immutable.
for q in checked:
 r=next((r for r in revs if r['country']==q['country'] and r['foodId']==names.get(norm(q['name']))),None)
 if r and not r['include']:q.update(decision='excluded_'+r['tier'],basisKo=r['reasonKo'])
# Final Italian spot check: reject a regional recipe with no current familiarity evidence.
for r in revs:
 if r['foodId']=='WP7_EU_034':r.update(include=False,tier='usage_unverified',reasonKo='Maiale ubriaco는 Tuscany의 지역 조리법과 곁들임만 확인. 현재 친숙한 식사 이용을 확인하지 못해 보류.',familiarityBasisKo='지역 조리법의 존재와 친숙성은 다름.')
 if r['foodId']=='WP7_EU_026':
  s=src('Trenette_al_pesto','IT');why='Liguria/Genoa의 trenette를 pesto와 함께 완성 음식으로 흔히 제공한다고 개별 문서가 명시.';r['usageEvidence']=[{'sourceId':s['id'],'url':s['url'],'evidenceType':'regional_familiar','paraphraseKo':why,'shortQuote':''}];r.update(familiarityBasisKo=why,mealRoleBasisKo=why,reasonKo=why)
 if r['foodId']=='WP_D340' and r['country']=='IT':r.update(region='Trentino / South Tyrol',countryLocality='Trentino / South Tyrol',localityScope='Trentino / South Tyrol')
for f in new:
 if f['id']=='WP7_EU_279':
  i=next(i for i in f['ingredients'] if i['raw']=='goose fat');f['negativeFindings'].append({'optionId':'E005','ingredientIds':[i['id']],'reasonKo':'Truffade 본문이 감자를 goose fat에 조리한다고 직접 명시. 육상 조류 유래 몸 재료이며 optional lardons와 구별.'})
for q in checked:
 if q['name']=='Maiale ubriaco':q.update(decision='excluded_usage_unverified',basisKo='지역 조리법 확인, 현재 친숙성 미확인.')
# Source-explicit dairy taxonomy, checked in the same food articles; not guessed from the name.
named_dairy={'fior di latte':'Neapolitan_cuisine','brocciu':'Cuisine_of_Corsica','kajmak':'Serbian_cuisine','Parmigiano Reggiano':'Italian-American_cuisine'}
for f in new:
 for i in f['ingredients']:
  if i['presence']!='core':continue
  if i['raw'] in named_dairy:
   for op in ['E001','E004']:f['negativeFindings'].append({'optionId':op,'ingredientIds':[i['id']],'reasonKo':'동일 음식 문서의 구성 절과 유제품/치즈 설명을 함께 대조한 명시 core 유제품. 우유 유래를 소고기 고기 제외로 확대하지 않음.'})
  if i['raw']=='oxtail':
   s=src('Oxtail',f['countries'][0]);i['sourceUrls'].append(s['url']);f['sourceUrls'].append(s['url'])
   for op in ['E005','P002']:f['negativeFindings'].append({'optionId':op,'ingredientIds':[i['id']],'reasonKo':'Oxtail 문서가 소의 꼬리이며 육류라고 직접 정의. 원 음식 문서의 명시 core oxtail에만 적용.'})
for r in revs:
 if r['foodId']=='WP7_EU_025':
  s=src('https://it.wikipedia.org/wiki/Pansoti','IT');r['usageEvidence'].append({'sourceId':s['id'],'url':s['url'],'evidenceType':'contextual_common','paraphraseKo':'제노바의 특징적 지역 파스타 음식이며 primo piatto로 직접 분류. 지역 친숙성의 문맥 판단으로 한정하고 소비빈도 수치로 취급하지 않음.','shortQuote':''})
 if r['foodId']=='WP7_EU_038':
  s=src('Coda_alla_vaccinara','IT');why='Testaccio·Trastevere trattoria에서 흔히 볼 수 있는 로마의 oxtail secondo 식사라고 직접 명시.';r['usageEvidence']=[{'sourceId':s['id'],'url':s['url'],'evidenceType':'regional_familiar','paraphraseKo':why,'shortQuote':''}];r.update(familiarityBasisKo=why,mealRoleBasisKo=why,reasonKo=why)
