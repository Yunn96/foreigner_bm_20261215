import json
from pathlib import Path
from collections import Counter
ROOT=Path('/Users/jeongyun_shin/foreigner_bm'); OUT=ROOT/'research_notes/현지 한끼 최종 보강'
BASE=json.loads((ROOT/'mvp/food-roulette/public/data/catalog.json').read_text()); FIFTH=json.loads((ROOT/'mvp/food-roulette/public/data/meal-scope.json').read_text())
old={(r['country'],r['foodId']):r for r in FIFTH['reviews']}; existing={f['id']:f for f in BASE['foods']+FIFTH['foods']}
cs='LB IR MA ET NG GH EG ZA MX BR PE AR US AU NZ CA CO CL EC BO CR CU DO JM GT PA TN DZ KE TZ SN JO IL AE SA OM FJ'.split()
sources=[]; sources_by={}; country_sources={c:[] for c in cs}
def src(slug,countries=(),status='read',note='주장에 필요한 Wikipedia 본문 부분을 직접 확인. 전체 문서 전수 검독·원 인용자료 독립 검증·인구 섭취빈도 조사는 아님.'):
 url='https://en.wikipedia.org/wiki/'+slug
 if url not in sources_by:
  s={'id':f'OT6_S{len(sources)+1:03}', 'url':url,'title':slug.replace('_',' '),'accessed':'2026-11-03','status':status,'notesKo':note};sources.append(s);sources_by[url]=s
 s=sources_by[url]
 for c in countries:
  if s['id'] not in country_sources[c]:country_sources[c].append(s['id'])
 return s
reviews=[]
def promote(c,f,slug,text,kind='explicit_popular',conf='contextual',roles=None):
 s=src(slug,[c]); p=old.get((c,f)); assert p and not p['include'],(c,f)
 reviews.append({'country':c,'foodId':f,'include':True,'tier':'everyday_meal','mealRoles':roles or ['lunch','dinner','main'],'usageEvidence':[{'sourceId':s['id'],'url':s['url'],'paraphraseKo':text,'shortQuote':'','evidenceType':kind}], 'reasonKo':'지역·계절 또는 제공 맥락은 위 근거 범위에 한정한다. 매일 먹거나 전국 모든 식당에서 판매한다는 뜻은 아니다.','confidence':conf,'previousInclude':p['include'],'previousTier':p['tier']})
promote('IR','WP_D1256','Sosis_Bandari','이란 학생들에게 인기 있고 저렴한 샌드위치점·노점 메뉴로, 빵과 함께 식사로 제공된다.','explicit_popular','explicit')
promote('IR','WP_D099','Aush_reshteh','이란에서 흔히 만드는 아시 종류이며 특히 가을·겨울에 조리된다. 명절 이용도 함께 기록되어 있다.','explicit_common','explicit')
promote('IR','WP_D438','Kabab_barg','페르시아 요리 식당의 인기 메뉴로 쿠비데와 바르그를 함께 명시하고 이란 식당의 제공 조합을 설명한다.')
promote('LB','WP_D826','Lebanese_cuisine','양고기·요거트·밥 요리 라반 이모를 두마에서 인기 있는 음식으로 명시한다.')
promote('ET','WP_D465','Ethiopian_cuisine','킨체는 저렴하고 매우 흔한 아침 또는 저녁 식사로 명시된다.','explicit_common','explicit',['dinner','main'])
promote('NG','WP_D490','Nigerian_cuisine','방가 라이스는 나이지리아 남부 델타주와 동부에서 매우 흔한 쌀 요리로 명시된다.','explicit_common','explicit')
promote('NG','WP_D113','Moin_moin','요루바 지역에서 흔히 먹고 밥과 함께 식사가 된다고 명시한다. 단독 간식 이용과 구별한다.','explicit_common','contextual',['lunch','dinner','meal_with_accompaniment'])
promote('GH','WP_D961','Fufu','가나와 나이지리아의 주식으로 명시하며 가나형은 수프와 함께 먹는다고 설명한다.','staple','explicit',['lunch','dinner','staple_with_soup'])
promote('ZA','WP_D123','Bunny_chow','더반의 여러 집단에 인기 있으며 남아공의 소규모 포장식당과 인도계 식당에서 판매된다고 설명한다.','explicit_popular','explicit')
promote('MX','WP_D535','Mexican_cuisine','멕시코시티의 인기 음식이며 과달라하라의 흔한 음식으로 비리아를 명시한다.','explicit_popular','explicit')
promote('MX','WP_D126','Mexican_cuisine','타말은 멕시코 대부분 지역의 기본 주식으로 설명된다. 명절 음식이라는 별도 맥락도 보존한다.','staple')
promote('MX','WP_D537','Mexican_street_food','틀라유다는 오아하카에서 인기 있는 콩·토핑을 얹는 큰 토르티야로 설명된다.')
promote('MX','WP_D539','Mexican_street_food','틀라코요는 멕시코시티에서 인기가 높다고 명시한다.')
promote('MX','WP_D1005','Mexican_street_food','찰루파는 푸에블라에서 특히 인기 있는 속을 채운 토르티야 형태로 설명된다.')
promote('BR','WP_D552','Feij%C3%A3o_tropeiro','페이장 트로페이루가 인기를 얻었고 밥 등 곁들임과 함께 제공되는 음식이라고 설명한다.','explicit_popular','explicit')
promote('BR','WP_D1014','Bai%C3%A3o_de_dois','바이앙 지 도이스는 농촌에서 매우 흔하며 주로 밤에 만든다고 설명한다.','explicit_common','explicit',['dinner','main'])
promote('US','WP_D599','Chicken-fried_steak','치킨 프라이드 스테이크를 인기 음식으로 명시하며 보통 점심·저녁에 곁들임과 제공한다고 설명한다.','explicit_popular','explicit')
promote('US','WP_D597',"Po'_boy",'포보이는 뉴올리언스에서 인기 있으며 편의점·델리·동네 식당에서도 판매된다고 설명한다.','explicit_popular','explicit')
promote('US','WP_D1067','Poke_(dish)','하와이의 흔한 음식으로 현지 판매대·식당 이용을 설명하며 밥 위에 올린 포케 볼의 식사 맥락을 명시한다.','explicit_common','contextual',['lunch','dinner','meal_with_rice'])
promote('CL','WP5_OTX_006','Chilean_cuisine','칠레 패스트푸드·샌드위치 문맥에서 차카레로를 가장 인기 있는 샌드위치 중 하나로 명시한다.','explicit_popular','explicit')
promote('CR','WP5_OTX_011','Costa_Rican_cuisine','점심 식사를 카사도로 설명하고 밥·콩·주재료·샐러드로 구성한 한 끼와 저렴한 식당 제공 맥락을 보여 준다.','explicit_common')
promote('SA','WP5_OTX_039','Saudi_Arabian_cuisine','부카리 라이스를 설명하며 캅사와 마찬가지로 왕국에서 널리 퍼진 음식이라고 명시한다.','explicit_common')
foods=[];terms=[]; term_lookup={}; family=[]
def ing(raw,ko,pres='core',neg=(),unresolved=False):
 if raw not in term_lookup:
  t={'id':f'WP6_OT_T{len(terms)+1:03}','nameKo':ko,'nameEn':raw,'raw':raw,'language':'en','groupIds':[],'conflict':False,'translationPending':False};terms.append(t);term_lookup[raw]=t
 return {'raw':raw,'ko':ko,'presence':pres,'neg':list(neg),'term':term_lookup[raw],'unresolved':unresolved}
body=['E001','E002','E003','E004'];land=body+['E005']
def add(ko,en,c,slug,items,text,kind='explicit_common',scope='',extras=(),familyId=None):
 fid=f'WP6_OT_{len(foods)+1:03}';sid=src(slug,[c]);ss=[sid]+[src(x,[c]) for x in extras]; ii=[];nf=[];uf=[]
 for n,x in enumerate(items,1):
  iid=f'{fid}_I{n:03}'
  ii.append({'id':iid,'termId':x['term']['id'],'nameKo':x['ko'],'nameEn':x['raw'],'raw':x['raw'],'language':'en','presence':x['presence'],'role':'article-described component','form':'문서에 명시된 수준; 세부 배합·가공 미확인','status':'new_source_supported_not_independently_reaudited','sourceUrls':[s['url'] for s in ss]})
  for op in x['neg']:
   assert x['presence']=='core'
   nf.append({'optionId':op,'ingredientIds':[iid],'reasonKo':'문서의 명시 핵심 동물성 재료와 선택 제외 범위의 충돌만 기록한다. 전체 적합 판정은 아님.'})
  if x['unresolved']:uf.append({'optionId':'E005','ingredientIds':[iid],'reasonKo':'문서의 일반 고기 진술만으로 육상 동물 종을 확정하지 않아 E005 판정을 보류한다.'})
 f={'id':fid,'compositionId':fid.replace('WP6_OT_','WP6_OT_C'),'nameKo':ko,'nameEn':en,'localNames':[],'countries':[c],'categories':['main'],'scope':scope or 'Wikipedia 명명 음식의 부분 구성. 모든 변형과 업소 조리법을 대표하지 않음.','ingredients':ii,'uncertainties':['미기재 복합재료·소스·조리유·육수의 전체 구성 및 선택 재료','실제 주문 조합·양·교차접촉·인증·업소 판매·지도 검색 결과 미검증'],'sourceUrls':[s['url'] for s in ss],'mapQuery':en,'identityStatus':'new_source_supported','familyId':familyId or fid,'relationshipIds':[],'evaluations':{},'negativeFindings':nf}
 if uf:f['unresolvedNegativeFindings']=uf
 foods.append(f)
 reviews.append({'country':c,'foodId':fid,'include':True,'tier':'everyday_meal','mealRoles':['lunch','dinner','main'],'usageEvidence':[{'sourceId':sid['id'],'url':sid['url'],'paraphraseKo':text,'shortQuote':'','evidenceType':kind}],'reasonKo':'문서가 명시한 일반 이용 범위만 채택한다. 모든 지역·인구의 섭취 빈도나 식당 판매 여부는 미확인.','confidence':'contextual','previousInclude':None,'previousTier':None})
 return fid
add('오만 하리스','Omani harees','OM','Culture_of_Oman',[ing('wheat','밀'),ing('meat','고기',neg=body,unresolved=True),ing('ghee','기','typical')],'오만의 흔한 음식 목록에 하리스를 명시한다.','explicit_common','오만 문서의 밀·고기형 하리스. 다른 나라 하리스와 자동 병합하지 않는다.',extras=['Omani_cuisine'])
add('오만 카불리','Omani qabuli','OM','Culture_of_Oman',[ing('rice','쌀'),ing('meat','고기',neg=body,unresolved=True),ing('nuts','견과','typical'),ing('raisins','건포도','typical'),ing('ghee','기','typical')],'오만의 흔한 음식 목록에 고기·쌀 카불리를 명시한다.','explicit_common','오만의 카불리/카불리 밥. 상세 종·견과 종류·육수 구성은 미확인.',extras=['Omani_cuisine'])
add('자메이카 브라운 스튜 치킨','Jamaican brown stew chicken','JM','Brown_stew_chicken',[ing('chicken','닭고기',neg=land),ing('Scotch bonnet peppers','스카치 보닛 고추','typical'),ing('onions','양파','typical'),ing('carrots','당근','typical'),ing('ketchup','케첩','typical')],'밥·콩을 곁들인 저녁 음식이며 특히 일요일 식사로 설명한다. 자메이카 문서도 브라운 스튜 닭고기형을 명시한다.','explicit_common','자메이카 닭고기 브라운 스튜. 다른 카리브 스튜의 재료를 통합하지 않음.',extras=['Jamaican_cuisine'])
add('브라질 아호스 이 페이장','Brazilian rice and beans','BR','Brazilian_cuisine',[ing('rice','쌀'),ing('beans','콩'),ing('garlic','마늘','typical'),ing('lard or vegetable oil','라드 또는 식물성 기름','variant_only')],'쌀과 콩을 브라질 식탁의 기본이며 매우 인기 있는 음식으로 명시한다.','staple','브라질 밥·콩 기본 식사. 조리 지방 대안을 고정 동물성 성분으로 판정하지 않음.')
co=add('콜롬비아 산코초','Colombian sancocho','CO','Colombian_cuisine',[ing('meat','고기',neg=body,unresolved=True),ing('plantain','플랜테인','typical'),ing('cassava','카사바','typical'),ing('corn','옥수수','typical'),ing('potato','감자','typical')],'콜롬비아 인기 수프로 산코초를 명시하며 지역마다 가금류·생선과 채소 구성이 달라진다고 설명한다.','explicit_popular','콜롬비아 산코초의 지역별 고기·채소 대안이 있는 부분 구성. 파나마 닭·얌형과 재료를 섞지 않음.',extras=['Sancocho'],familyId='WP5_OTX_021')
family.append({'id':'OT6_R001','foodIds':['WP5_OTX_021',co],'familyId':'WP5_OTX_021','type':'explicit_variant_family','sourceUrls':['https://en.wikipedia.org/wiki/Sancocho'],'evidenceKo':'산코초 문서의 콜롬비아·파나마 국가별 변형. 추첨 계열만 공유하며 재료 판정은 각각 유지.'});foods[-1]['relationshipIds']=['OT6_R001']
add('사우디 부카리 라이스','Saudi Bukhari rice','SA','Saudi_Arabian_cuisine',[ing('rice','쌀'),ing('meat','고기',neg=body,unresolved=True),ing('ghee','기'),ing('chickpeas','병아리콩'),ing('onion','양파'),ing('tomato juice','토마토즙'),ing('black pepper','후추'),ing('cumin','쿠민'),ing('carrots','당근')],'부카리 라이스는 왕국에서 특히 사랑받으며 캅사만큼 널리 퍼진 음식으로 명시된다.','explicit_popular')
# Read sources used for conservative decisions and the country audit.
for slug,countries in [('Iranian_cuisine',['IR']),('Moroccan_cuisine',['MA']),('Couscous',['MA','DZ','TN']),('Fijian_cuisine',['FJ']),('New_Zealand_cuisine',['NZ']),('Whitebait',['NZ']),('Fritter',['NZ']),('Harira',['MA']),('Saleeg',['SA']),('Bandeja_paisa',['CO']),('Picadillo',['CU']),('Cuban_cuisine',['CU']),('Ghanaian_cuisine',['GH']),('Egyptian_cuisine',['EG']),('South_African_cuisine',['ZA']),('Peruvian_cuisine',['PE']),('Argentine_cuisine',['AR']),('Canadian_cuisine',['CA']),('Tunisian_cuisine',['TN']),('Algerian_cuisine',['DZ']),('Culture_of_Kenya',['KE']),('Tanzanian_cuisine',['TZ']),('Chipsi_mayai',['TZ']),('List_of_Australian_and_New_Zealand_dishes',['AU','NZ']),('Ewa_aganyin',['NG']),('Sancocho',['PA'])]:
 if slug=='Cuban_cuisine': continue # keyword lookup had no matching relevant prose; not counted as read
 if slug=='Culture_of_Kenya': continue # music fragments and feast-only clue do not count as a cuisine-section read
 src(slug,countries)
for slug,c,why in [('Boil-up','NZ','HTTP 429; 우회·반복 수집하지 않음.'),('Pork_and_p%C5%ABh%C4%81','NZ','도구 cache miss로 본문 확보 실패.'),('Kotlet','IR','HTTP 404. 이름만으로 판정하지 않음.'),('Macarona_b%C3%A9chamel','EG','도구 cache miss로 본문 확보 실패.'),('Mashuai','OM','개별 문서 도구 cache miss; 국가 요리 문서의 구성 설명만 확인.')]:src(slug,[c],'unavailable',why)
# One unchanged inclusion flag may still receive a better documented exclusion tier.
fid='WP_D627';p=old[('NZ',fid)];s=src('Whitebait',['NZ'])
reviews.append({'country':'NZ','foodId':fid,'include':False,'tier':'regional_specialty','mealRoles':['seasonal_main'],'usageEvidence':[{'sourceId':s['id'],'url':s['url'],'paraphraseKo':'뉴질랜드 화이트베이트는 고가 별미이며 판매가 어획 계절 전후로 제한된다고 설명한다. 인기 조리법이라는 사실만으로 일상식에 포함하지 않는다.','shortQuote':'','evidenceType':'seasonal_special_context'}],'reasonKo':'인기와 일상 식사 접근성은 다르므로 기본 한 끼에는 보류하고 전체 기록을 유지한다.','confidence':'contextual','previousInclude':p['include'],'previousTier':p['tier']})
# Final explicit limits by country. All inventories scanned; article reads were targeted.
limits={'IR':'찌개 계열 전체의 인기 표현을 개별 모든 찌개에 전이하지 않음. 다른 밥·케밥 변형의 개별 이용 근거는 미확인.','MA':'쿠스쿠스의 주식·금요일 이용은 확인했으나 기존 WP_D454 감사 보류를 새 ID로 우회하지 않음. 하리라는 전채·간식·라마단 맥락.','ET':'도루 와트는 금식 종료, 팁스는 기념일 맥락이어서 일상식으로 자동 전환하지 않음.','MX':'지역 인기 길거리 음식·주식에 한정. 축제용 몰레의 유명세를 일상식으로 바꾸지 않음.','NZ':'화이트베이트는 인기라도 계절·고가 별미. 치즈롤 등 식사/간식 경계와 보일업 본문 확보 공백이 남음.','FJ':'팔루사미는 흔한 메뉴와 의례·로보 맥락이 혼재. 생선 수루와는 이름·구성만으로 일상 빈도를 확정하지 않음. 기본0 유지.','OM':'일상 이용이 명시된 하리스·카불리만 추가. 기존 마슈아이·캅사는 자동 승격하지 않음.','TN':'쿠스쿠스의 주식 표현과 행사 중심 제공 표현이 공존하며 WP_D454 기존 보류를 유지.','DZ':'쿠스쿠스는 주식이나 기존 WP_D454 보류를 우회하지 않음. 스프 라마단 인기와 식사 전체를 구별.','CL':'차카레로만 승격. 엠파나다 WP_D137 감사 보류를 새 ID로 우회하지 않음.','CO':'보고타 인기 다이어트 반데하 파이사 변형을 기존 일반 반데하 파이사 전체로 전이하지 않음.','SA':'살리그는 인기와 전통 축하행사 맥락이 공존해 기존 보류 유지.','NG':'에와 아가닌의 높은 인기는 확인했으나 아침 강조가 있어 이번 점심·저녁 기본으로 확대하지 않음.','US':'포케는 밥과 함께 먹는 맥락을 표시하고 모든 포케 접시를 완전한 한 끼로 보장하지 않음.'}
audit=[]
for c in cs:
 rows=[r for r in FIFTH['reviews'] if r['country']==c]; changes=[r for r in reviews if r['country']==c]; new=[f for f in foods if c in f['countries']]
 read=[x for x in country_sources[c] if next(s for s in sources if s['id']==x)['status']=='read'];unavail=[x for x in country_sources[c] if next(s for s in sources if s['id']==x)['status']=='unavailable']
 audit.append({'country':c,'inventoryScanned':True,'previousCountryFoodRows':len(rows),'previousIncluded':sum(r['include'] for r in rows),'reviewMode':'targeted_article_read' if read else 'inventory_and_fifth_notes_only','sourceIdsRead':read,'sourceIdsUnavailable':unavail,'changedRows':len(changes),'existingPromotions':sum(r['include'] and r['previousInclude'] is False for r in changes),'newFoodCount':len(new),'newIncluded':sum(r['include'] and r['previousInclude'] is None for r in changes),'reasonKo':limits.get(c, '확인한 명시 이용 근거만 반영. 이 한차례 탐색에서 추가 근거를 확보하지 못한 음식은 기존 판정을 유지.' if read else '기존 목록·5차 판정은 검토했으나 이번 제한된 탐색에서 추가 음식 본문을 직접 확인하지 않음. 조사 완료·음식 부족으로 해석하지 않는다.'),'exhaustive':False})
result={'region':'Africa Americas Oceania Middle East final targeted review','countries':cs,'sources':sources,'reviews':reviews,'countryAssociationAdditions':[],'familyRelationships':family,'countryAudit':audit,'policy':{'baselinePreserved':True,'scope':'2026-11-03 사용자 마지막 탐색. 37국 재고 스캔 및 선택 문서 본문 확인. 전수 검증 아님.','readDefinition':'해당 주장 부분을 직접 읽음; 검색 결과만으로 승격 없음.','heldRecords':'WP_D137 Empanada, WP_D454 Couscous 유지. 보류를 새 ID로 우회하지 않음.','noDietaryTrue':True,'noInferredAbsence':True,'noNationalEqualsPopular':True,'researchRound':'15 batched web tool calls; bounded round closed'}}
for name,obj in [('other_review.json',result),('other_additions.json',{'foods':foods,'terms':terms})]: (OUT/name).write_text(json.dumps(obj,ensure_ascii=False,indent=2)+'\n')
# References, previous-state, uniqueness, country coverage, and explicit-core checks.
assert len(cs)==37 and len({(r['country'],r['foodId']) for r in reviews})==len(reviews)
sourceids={s['id']:s for s in sources}; newids={f['id'] for f in foods}; assert not newids.intersection(existing)
for r in reviews:
 if r['foodId'] in existing: assert (r['previousInclude'],r['previousTier'])==(old[(r['country'],r['foodId'])]['include'],old[(r['country'],r['foodId'])]['tier'])
 else: assert r['foodId'] in newids and r['previousInclude'] is None and r['previousTier'] is None
 for e in r['usageEvidence']: assert sourceids[e['sourceId']]['url']==e['url'] and sourceids[e['sourceId']]['status']=='read'
for f in foods:
 for nf in f['negativeFindings']:
  for iid in nf['ingredientIds']: assert next(i for i in f['ingredients'] if i['id']==iid)['presence']=='core'
 assert f['evaluations']=={}
summary={'countriesConsidered':37,'countriesWithReadSources':sum(bool(a['sourceIdsRead']) for a in audit),'existingPromotions':sum(r['include'] and r['previousInclude'] is False for r in reviews),'existingExclusionClarifications':sum(not r['include'] and r['previousInclude'] is False for r in reviews),'newFoods':len(foods),'newIncluded':sum(r['include'] and r['previousInclude'] is None for r in reviews),'changedReviewRows':len(reviews),'sources':len(sources),'readSources':sum(s['status']=='read' for s in sources),'unavailableSources':sum(s['status']=='unavailable' for s in sources),'newTerms':len(terms),'newIngredientAssertions':sum(len(f['ingredients']) for f in foods),'negativeFindingRecords':sum(len(f['negativeFindings']) for f in foods),'unresolvedNegativeFindingRecords':sum(len(f.get('unresolvedNegativeFindings',[])) for f in foods),'checks':'passed'}
(OUT/'other_validation.json').write_text(json.dumps(summary,ensure_ascii=False,indent=2)+'\n');print(json.dumps(summary,ensure_ascii=False))
