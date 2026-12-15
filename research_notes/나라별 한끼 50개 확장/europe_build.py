import json,re,unicodedata
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2]; OUT=Path(__file__).parent
base=json.load(open(ROOT/'mvp/food-roulette/public/data/catalog.json')); final=json.load(open(ROOT/'mvp/food-roulette/public/data/meal-scope-final.json'))
foods={f['id']:f for f in base['foods']+final['foods']}; prev={(r['country'],r['foodId']):r for r in final['reviews']}
links={(c,f['id']) for f in foods.values() for c in f['countries']};links.update((a['country'],a['foodId']) for a in final['countryAssociationAdditions'])
COUNTRIES='IT FR ES PT DE GR PL UA TR GE GB IE BE NL CH AT HU CZ RO SE NO DK FI HR RS BA US CA'.split()
def norm(s):return re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower())
names={norm(f['nameEn']):f['id'] for f in foods.values()}
for f in foods.values():
 for n in f.get('localNames',[]):names.setdefault(norm(n['text']),f['id'])
terms={}; sources={}; revs=[]; new=[]; adds=[]; checked=[]; aliases={}; families=[]
raw=json.load(open(ROOT/'research_notes/위키백과 음식 4차 최종 수집/food_catalog.json'))
heldids={x['id'] for x in base['meta']['heldFoods']}
def walk(x):
 if isinstance(x,dict):
  if x.get('id',x.get('food_id')) in heldids:yield x
  for v in x.values():yield from walk(v)
 elif isinstance(x,list):
  for v in x:yield from walk(v)
heldnames={norm(str(x.get('nameEn',x.get('name_en','')))) for x in walk(raw)}- {''}
for x in walk(raw):
 for n in x.get('name_local',[]):
  if norm(n.get('text','')):heldnames.add(norm(n['text']))

def src(page,c):
 url=page if page.startswith('https:') else 'https://en.wikipedia.org/wiki/'+page
 if url not in sources:sources[url]={'id':f'EU7_S{len(sources)+1:03}','url':url,'title':url.split('/wiki/')[-1].replace('_',' '),'accessed':'2026-11-03','status':'read','notesKo':'관련 본문·식사/지역 이용 문맥 직접 열람. 인구 섭취 빈도조사 아님. 문서의 역할과 지역 범위만 채택.','countriesConsidered':[]}
 if c not in sources[url]['countriesConsidered']:sources[url]['countriesConsidered'].append(c)
 return sources[url]

def add(c,name,page,ingredients,reason,region='',kind='contextual_meal',fid=None):
 kind = 'contextual_common' if kind == 'contextual_meal' else kind
 s=src(page,c); oldid=fid or names.get(norm(name));
 checked.append({'country':c,'name':name,'sourceId':s['id'],'decision':'accepted','basisKo':reason})
 # Held identities are removed in postprocessing without renumbering later rows.
 if oldid:
  f=foods[oldid]
  if (c,oldid) not in links:
   adds.append({'foodId':oldid,'country':c,'sourceId':s['id'],'url':s['url'],'paraphraseKo':reason,'scopeCheckKo':'기존 음식의 이름·부분 구성 범위와 새 국가의 동일 음식 연결을 대조. 재료·보류 감사는 바꾸지 않음.'});links.add((c,oldid))
 else:
  oldid=f'WP7_EU_{len(new)+1:03}'; ins=[]
  for j,ing in enumerate([x for x in ingredients.split(';') if x]):
   presence='optional' if ing.startswith('?') else 'core';ing=ing.lstrip('?');key=ing
   if key not in terms:terms[key]={'id':f'WP7_EU_T{len(terms)+1:04}','raw':ing,'language':'en','nameEn':ing,'nameKo':ing,'status':'source_wording_only_not_verified_synonym'}
   ins.append({'id':f'{oldid}_I{j+1:03}','termId':terms[key]['id'],'nameKo':ing,'nameEn':ing,'raw':ing,'language':'en','presence':presence,'role':'ingredient','form':'문서가 명시한 부분 구성; 가공 세부 구성 미확인','status':'new_source_supported_not_independently_reaudited','sourceUrls':[s['url']]})
  f={'id':oldid,'compositionId':oldid+'_C','nameKo':name,'nameEn':name,'localNames':[{'text':name,'language':'und'}],'countries':[c],'categories':['meal'],'scope':'Wikipedia 문서의 명명된 음식·부분 구성. 문서에 없는 재료 부재는 추론하지 않음.','ingredients':ins,'uncertainties':['완전한 레시피·실제 업소 구성·교차접촉·인증·미기재 재료 부재 미확인.','현지명 한국어 음역과 언어코드는 추후 별도 검수.'],'sourceUrls':[s['url']],'mapQuery':name,'identityStatus':'new_source_supported','familyId':oldid,'relationshipIds':[],'evaluations':{},'negativeFindings':[],'ingredientEvidenceStatus':'source_partial' if ins else 'not_documented'}
  # Only source-explicit unambiguous body/egg/dairy ingredients; no inferred hidden allergens.
  table={'pork':['E001','E002','E003','E004','E005','P001'],'beef':['E001','E002','E003','E004','E005','P002'],'chicken':['E001','E002','E003','E004','E005'],'lamb':['E001','E002','E003','E004','E005'],'veal':['E001','E002','E003','E004','E005','P002'],'fish':['E001','E002','E003','E004'],'salmon':['E001','E002','E003','E004'],'cod':['E001','E002','E003','E004'],'herring':['E001','E002','E003','E004'],'egg':['E001','E003'],'eggs':['E001','E003'],'milk':['E001','E004'],'cheese':['E001','E004'],'butter':['E001','E004'],'cream':['E001','E004']}
  for i in ins:
   if i['presence']=='core':
    for option in table.get(i['raw'],[]):f['negativeFindings'].append({'optionId':option,'ingredientIds':[i['id']],'reasonKo':f"출처 명시 핵심 재료 {i['raw']}와 제외 조건 충돌. 다른 조리법의 적합성을 확정하지 않음."})
  if not ins: f['uncertainties'].append('이 조사에서는 출처가 식사 이용만 뒷받침하며 구성 재료는 문서화하지 못함. 자동 식이 적합 판정 불가.')
  new.append(f);foods[oldid]=f;names[norm(name)]=oldid;links.add((c,oldid))
 p=prev.get((c,oldid))
 if p and p['include']:return
 if any(r['country']==c and r['foodId']==oldid for r in revs):return
 revs.append({'country':c,'foodId':oldid,'include':True,'tier':'everyday_meal','mealRoles':['lunch','dinner','main'],'usageEvidence':[{'sourceId':s['id'],'url':s['url'],'paraphraseKo':reason,'shortQuote':'','evidenceType':kind}],'reasonKo':reason+' 전국 모든 주민의 잦은 섭취를 뜻하지 않으며 식이 적합성은 별도다.','confidence':'explicit' if kind=='explicit_popular' else 'contextual','previousInclude':p['include'] if p else None,'previousTier':p['tier'] if p else None,'region':region or c,'countryLocality':region or c,'localityScope':region or c,'familiarityBasisKo':reason,'mealRoleBasisKo':reason,'familiarityScope':'regional' if region else 'country_context'})

def rows(c,page,txt,reason,region='',kind='contextual_meal'):
 for line in txt.strip().splitlines():
  n,_,ing=line.partition('|');add(c,n.strip(),page,ing.strip(),reason,region,kind)

def usage(c,name,wikipage,ingredients,usageurl,reason,region='',publisher='',sourceType='official_tourism',fid=None):
 add(c,name,wikipage,ingredients,reason,region,'regional_familiar' if region else 'contextual_common',fid)
 foodid=fid or names.get(norm(name)); us=src(usageurl,c)
 us.update(sourcePurpose='meal_usage_only',publisher=publisher,sourceType=sourceType,reliabilityNoteKo='국가·지역 관광기관 또는 편집 책임이 있는 음식문화 자료의 직접 본문. 지역 식사 제공·친숙성 근거로만 사용하며 재료·식이·음식 정체성은 Wikipedia를 유지.',notesKo='본문 직접 열람. 관광 안내의 지역 대표·식사 문맥을 확인했으며 인구 섭취빈도 조사로 간주하지 않음.')
 for r in revs:
  if r['country']==c and r['foodId']==foodid:
   r['usageEvidence']=[{'sourceId':us['id'],'url':us['url'],'paraphraseKo':reason,'shortQuote':'','evidenceType':'regional_familiar' if region else 'contextual_common'}]
 for q in checked:
  if q['country']==c and q['name']==name:q['usageSourceId']=us['id']

def save():
 audits=[]
 for c in COUNTRIES:
  bc=next(x for x in final['meta']['countryCounts'] if x['code']==c); rr=[x for x in revs if x['country']==c]; after=bc['everyday']+sum(int(x['include'])-int(x['previousInclude'] is True) for x in rr)
  audits.append({'country':c,'baselineTotal':bc['all'],'baselineEveryday':bc['everyday'],'targetEveryday':50,'resultingTotal':len([1 for cc,f in links if cc==c]),'resultingEveryday':after,'gapTo50':max(0,50-after),'changedReviewCount':len(rr),'newFoodCount':sum(c in x['countries'] for x in new),'readSourceIds':[s['id'] for s in sources.values() if c in s['countriesConsidered']],'checkedCandidates':[x for x in checked if x['country']==c],'scanStatus':'final_reviewed_with_documented_gaps','reasonKo':'목표 50개. 출처 확인된 친숙한 식사·지역 주요리만 반영하며 부족분은 빈칸을 추정해 채우지 않음.'})
 details=json.load(open(OUT/'europe_country_audit_detail.json'))
 for a in audits:a.update(details[a['country']])
 review={'region':'Europe and North America','countries':COUNTRIES,'metadata':{'date':'2026-11-03','targetPerCountry':50,'status':'final_reviewed_with_documented_gaps','policy':'정체성·국가·재료는 Wikipedia. 사용자 승인에 따라 식사 이용·친숙성만 신뢰할 국가/지역 관광기관 및 책임 있는 여행매체로 보강. 지역 주요리·가정식 포함, 목록 수록·전통성·간식·의례식만으로 자동 포함하지 않음. 50 미달은 미확인 공백이며 자료의 상한이나 음식의 희귀성을 의미하지 않음.'},'sources':list(sources.values()),'reviews':revs,'countryAssociationAdditions':adds,'countryAudit':audits,'familyRelationships':families}
 (OUT/'europe_review.json').write_text(json.dumps(review,ensure_ascii=False,indent=2))
 (OUT/'europe_additions.json').write_text(json.dumps({'foods':new,'terms':list(terms.values()),'metadata':review['metadata']},ensure_ascii=False,indent=2))
 print('saved',len(revs),'reviews',len(new),'newfoods',len(sources),'sources');print([(x['country'],x['resultingEveryday']) for x in audits])

exec((OUT/'europe_rows.py').read_text())
exec((OUT/'europe_postprocess.py').read_text())
exec((OUT/'europe_final_audit.py').read_text())
save()
