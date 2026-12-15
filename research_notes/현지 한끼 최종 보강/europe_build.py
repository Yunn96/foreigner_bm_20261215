import json,pathlib,collections
ROOT=pathlib.Path('/Users/jeongyun_shin/foreigner_bm'); OUT=ROOT/'research_notes/현지 한끼 최종 보강'
b=json.loads((ROOT/'mvp/food-roulette/public/data/catalog.json').read_text()); o=json.loads((ROOT/'mvp/food-roulette/public/data/meal-scope.json').read_text())
foods={f['id']:f for f in b['foods']+o['foods']}; before={(r['country'],r['foodId']):r for r in o['reviews']}
countries='IT FR ES PT DE GR PL UA TR GE GB IE BE NL CH AT HU CZ RO SE NO DK FI HR RS BA'.split()
sources=[]; lookup={}
def source(path,country,status='read',note='Wikipedia 관련 본문을 직접 열람. 한국어 의역이며 전국 섭취 빈도 조사가 아님.'):
 url=path if path.startswith('https:') else 'https://en.wikipedia.org/wiki/'+path
 if url in lookup:
  s=lookup[url];s['countriesConsidered']=sorted(set(s['countriesConsidered']+country.split()));return s['id']
 s={'id':f'EU6_S{len(sources)+1:03d}','url':url,'title':path.split('/')[-1].replace('_',' '),'accessed':'2026-11-03','status':status,'notesKo':note,'countriesConsidered':country.split()};sources.append(s);lookup[url]=s;return s['id']
def ev(path,country,para,kind='explicit_popular'):
 sid=source(path,country);s=next(s for s in sources if s['id']==sid);return {'sourceId':sid,'url':s['url'],'paraphraseKo':para,'shortQuote':'','evidenceType':kind}
reviews=[]
def review(c,f,evidence,confidence='explicit',roles=None,reason=None):
 old=before.get((c,f))
 assert old is None or not old['include'],(c,f)
 reviews.append({'country':c,'foodId':f,'include':True,'tier':'everyday_meal','mealRoles':roles or ['lunch','dinner','main'],'usageEvidence':evidence,'reasonKo':reason or '현대의 대중성·가정식·일반 판매 또는 식사 이용을 출처에서 확인. 지역 범위를 전국 모든 주민의 섭취 빈도로 확대하지 않음. 실제 업소·식이 적합성은 별도 판단.','confidence':confidence,'previousInclude':old['include'] if old else None,'previousTier':old['tier'] if old else None})
review('FR','WP_D759',[ev('Pan_bagnat','FR','니스 일대에서 인기가 있고 대부분의 제과점·시장에서 판매되는 채소·달걀·생선 샌드위치라고 명시. 지역의 간편 식사 후보로 포함하며 때로 전채로도 제공됨을 보존.')],roles=['lunch','light_meal'])
review('FR','WP_D770',[ev('Pot-au-feu','FR','프랑스 전역에 익숙한 음식이며 국물 뒤 고기·채소를 먹는 두 코스의 식사, 빈부를 가리지 않는 가족 요리로 설명.','explicit_common')],confidence='contextual')
review('FR','WP_D295',[ev('https://fr.wikipedia.org/wiki/Croque-monsieur','FR','프랑스어 본문은 파리 브라스리·비스트로·카페의 전형적 메뉴로 설명하고 본식·패스트푸드로 분류. 일반 외식 메뉴 맥락을 확인했으며 인구 섭취율은 없음.','explicit_common')],confidence='contextual',roles=['lunch','light_meal'])
review('FR','WP_D764',[ev('https://fr.wikipedia.org/wiki/Hachis_parmentier','FR','현재 파리의 여러 브라스리가 감자 퓌레와 다진 소고기 형태를 제공한다고 설명. 가정식 설명도 있으며 식당에서의 보급 범위를 파리로 한정.','explicit_common')],confidence='contextual')
review('DE','WP_D331',[ev('Maultasche','DE','공장제 마울타셴의 전국적 편의식 인기가 커졌고 독일·바덴뷔르템베르크 소비량 추정이 소개됨. 국물 또는 양파와 볶아 제공하는 식사 형태도 명시.')])
review('DE','WP_D332',[ev('K%C3%B6nigsberger_Klopse','DE','오늘날 독일에서도 인기 있는 요리이며 통조림으로도 판매된다고 명시. 크림·케이퍼 소스 미트볼의 식사 맥락을 확인.')])
review('DE','WP_D1192',[ev('Fischbr%C3%B6tchen','DE','북부 독일에서 흔히 먹으며 패스트푸드 가판·포장 식당에서 일반적으로 제공되는 생선 샌드위치라고 명시.','explicit_common')],roles=['lunch','light_meal'])
review('PT','WP_D065',[ev('https://pt.wikipedia.org/wiki/Bacalhau_%C3%A0_Br%C3%A1s','PT','포르투갈어 본문에서 포르투갈에서 많이 소비되는 대표적 인기 대구 요리라고 직접 설명. 유명인의 선호만으로 판정하지 않음.')])
old=before[('ES','WP_D302')]
reviews.append({'country':'ES','foodId':'WP_D302','include':False,'tier':'side_or_component','mealRoles':['first_course'],'usageEvidence':[ev('https://es.wikipedia.org/wiki/Salmorejo','ES','코르도바에서 유래해 보통 식사의 첫 코스로 제공되는 차가운 수프이며 타파스·소스로도 쓰임. 독립 식사나 주요리라는 근거는 이번 열람에서 확보하지 못함.','meal_context')],'reasonKo':'첫 코스·타파스·소스 이용은 확인했으나 독립적인 점심·저녁 식사나 주요리 근거가 없어 기본 후보에는 넣지 않음. 식사 구성요소로 분류하며 인기 부족을 뜻하지 않음.','confidence':'contextual','previousInclude':old['include'],'previousTier':old['tier']})
review('ES','WP_D1180',[ev('Cocido_monta%C3%B1%C3%A9s','ES','칸타브리아에서 가장 흔히 찾을 수 있는 스튜로, 겨울철 점심에 주로 먹는 본식이라고 명시. 계절·지역 범위를 보존.','explicit_common')],roles=['lunch','main'])
review('UA','WP_D374',[ev('Ukrainian_cuisine','UA','현대 지역 음식 단락에서 슬로보다 우크라이나의 인기 두 번째 요리로 메밀 미트볼 hrechanyky를 명시.')])
review('UA','WP_D382',[ev('Ukrainian_cuisine','UA','체르카시 지역의 인기 현지 음식에 속을 채운 고기말이 kruchenyky를 명시. 전국 빈도를 뜻하지 않음.')])
review('UA','WP_D384',[ev('Ukrainian_cuisine','UA','폴타바 지역에서 속을 채운 halushky가 널리 퍼져 있다고 명시. 일반 halushky의 지역 이용 근거이며 세부 속 재료를 모든 구성에 덧붙이지 않음.','explicit_common')],confidence='contextual')
review('SE','WP5_EUX_028',[ev('Swedish_cuisine','SE','스웨덴의 일상 가정식 husmanskost를 정의한 뒤 그 예로 köttbullar를 열거하고, 전통 요리가 현재 일상 식사에서도 중요하다고 설명.','explicit_common')],confidence='contextual')
review('SE','WP5_EUX_029',[ev('Korv_Stroganoff','SE','학교 급식에서 가정으로 퍼진 뒤 스웨덴 요리의 기본 메뉴가 되었고, 2022년 인기 요리 순위도 소개됨.','staple')])
review('IE','WP_D1071',[ev('Irish_cuisine','IE','피시앤칩스 포장 음식이 인기 있고 아일랜드에서는 보통 chipper라 부른다고 명시.')])
review('IE','WP5_EUX_004',[ev('Irish_cuisine','IE','전통 메뉴 중 Irish stew가 현대 아일랜드에서 다시 인기를 얻었다고 명시. 단순한 국가 대표 표지만으로 올린 것이 아님.')])
review('BE','WP5_EUX_008',[ev('Carbonade_flamande','BE','벨기에 요리의 기본 메뉴이며 지역·가정별 조리법이 있고 벨기에 식당·감자튀김점에서 널리 판매된다고 명시.','staple')])
# Targeted classification refinement, no claim of rarity.
old=before[('FR','WP_D292')]
reviews.append({'country':'FR','foodId':'WP_D292','include':False,'tier':'regional_specialty','mealRoles':['dinner','main'],'usageEvidence':[ev('Tartiflette','FR','스키 후 식사로 자주 제공되고 1980년대 스키 리조트 식당 메뉴로 확산했다고 설명. 이번에는 계절·활동 맥락의 메뉴로 보존.','meal_context')],'reasonKo':'스키 리조트·스키 후 식사라는 구체 맥락은 확인했지만 주민 일반의 반복 점심·저녁 이용은 확인하지 못함. 희귀 음식이라는 판정이 아님.','confidence':'contextual','previousInclude':old['include'],'previousTier':old['tier']})
terms=[]; additions=[]
# Preserve exact source expressions. No new automatic vocabulary equivalences.
allterms={ (t.get('raw'),t.get('language')):t for t in b['terms']+o['terms'] }
def term(raw,ko):
 matches=[t for t in b['terms']+o['terms'] if t.get('raw')==raw and t.get('language')=='en']
 if len(matches)==1:return matches[0]['id']
 tid=f'WP6_EU_T{len(terms)+1:03d}';terms.append({'id':tid,'nameKo':ko,'nameEn':raw,'raw':raw,'language':'en','groupIds':[],'conflict':False,'translationPending':False});return tid
I=0
def food(n,ko,en,local,country,url,ings):
 global I
 fid=f'WP6_EU_{n:03d}';ingredients=[];negative=[]
 for raw,label,presence,options in ings:
  I+=1;iid=f'WP6_EU_I{I:04d}';ingredients.append({'id':iid,'termId':term(raw,label),'nameKo':label,'nameEn':raw,'raw':raw,'language':'en','presence':presence,'role':'ingredient','form':'Wikipedia 명시 재료 또는 선택 요소. 가공 세부 원료 미확인.','status':'new_source_supported_not_independently_reaudited','sourceUrls':[url]})
  for opt in options:
   assert presence=='core'
   negative.append({'optionId':opt,'ingredientIds':[iid],'reasonKo':f'출처의 명시 core 재료 {label}와 충돌. 다른 변형·업소 전체 판정이 아님.'})
 f={'id':fid,'compositionId':f'WP6_EU_C{n:03d}','nameKo':ko,'nameEn':en,'localNames':[{'text':local,'language':'en'}],'countries':[country],'categories':['sandwich' if country=='IE' else 'meal'],'scope':'Wikipedia 명시 일반 형태의 부분 구성. 선택·곁들임을 core와 분리하며 다른 레시피를 합산하지 않음.','ingredients':ingredients,'uncertainties':['전체 레시피·빵/가공품 세부 원료·재료 부재·양·교차접촉·인증·실제 업소 적합성 미확인.','출처 대조를 수행했으며 독립 재감사 전.'],'sourceUrls':[url],'mapQuery':local,'identityStatus':'new_source_supported','familyId':fid,'relationshipIds':[],'evaluations':{},'negativeFindings':negative}
 assert not any(x['nameEn'].casefold()==en.casefold() for x in foods.values())
 additions.append(f);return fid
roll='https://en.wikipedia.org/wiki/Chicken_fillet_roll'
f=food(1,'치킨 필레 롤','Chicken fillet roll','Chicken fillet roll','IE',roll,[('baguette','바게트','core',[]),('chicken','닭고기','core',['E001','E002','E003','E004','E005']),('butter','버터','optional',[]),('mayonnaise','마요네즈','optional',[]),('lettuce','양상추','optional',[]),('onion','양파','optional',[]),('cheese','치즈','optional',[]),('condiments','조미 소스','optional',[])])
review('IE',f,[ev(roll,'IE','아일랜드 전역의 편의점·슈퍼마켓·주유소·일반 식당에서 매우 널리 파는 델리 음식이며 점심 또는 간식으로 분류.','explicit_common')],roles=['lunch','light_meal'])
plough="https://en.wikipedia.org/wiki/Ploughman's_lunch"
f=food(2,'플라우맨스 런치',"Ploughman's lunch","Ploughman's lunch",'GB',plough,[('bread','빵','core',[]),('cheese','치즈','core',['E001','E004']),('onions (fresh or pickled)','양파(생것 또는 절임)','core',[]),('ham','햄','optional',[]),('green salad','채소 샐러드','optional',[]),('hard boiled eggs','삶은 달걀','optional',[]),('apple','사과','optional',[]),('butter','버터','typical',[]),('sweet pickle','달콤한 피클','typical',[])])
review('GB',f,[ev(plough,'GB','영국의 차가운 식사로 보통 점심에 먹고 펍과 특히 연결되어 있다고 설명. 전국 보급의 역사도 확인.','explicit_common')],confidence='contextual',roles=['lunch','main'])
# Non-promoted pages actually read, preserving why country totals are not a popularity census.
extras=[
('Croque_monsieur','FR','조리·역사 본문 확인. 현재 외식 보급 근거는 별도 프랑스어 문서를 사용.'),('Quiche','FR','구성·역사·제공 온도는 확인했으나 현지 반복 점심·저녁 이용의 충분한 근거를 확보하지 못함.'),('https://fr.wikipedia.org/wiki/Quiche','FR','본문의 인기 설명은 미국·영국의 확산을 가리킴. 프랑스 현대 빈도로 전용하지 않음.'),('French_cuisine','FR','croque 검색의 관련 문단은 아침 식사 변형. 점심 빈도로 전용하지 않음.'),('German_cuisine','DE','기존 인기 소시지·빵/저녁 맥락 등 확인. 특정 미검증 음식으로 일반화하지 않음.'),('Italian_cuisine','IT CH','파스타·수프·토스카나·스위스 지역 단락 확인. 일반 범주 빈도를 개별 미검증 요리로 전용하지 않음.'),('Spanish_cuisine','ES','칸타브리아 인기 스튜 등 관련 단락 열람. 변경에는 구체 개별 문서 사용.'),('Portuguese_cuisine','PT','일반 식사·생선·육류 문단 열람. 대구 전반의 보급을 모든 개별 대구 요리로 전용하지 않음.'),('Greek_cuisine','GR','인기 패스트푸드와 아침 식사 문맥 열람. 특정 파이를 점심 본식으로 자동 승격하지 않음.'),('Sauerbraten','DE','국가 대표·해외 독일식 식당 제공 설명은 있으나 현재 독일인의 반복 식사 빈도와 구별.'),('Minestrone','IT','구성·현대 조리 문화와 고대 기본 식단 설명 확인. 고대 staple 문구를 현대 빈도로 전용하지 않음.'),('Ribollita','IT','농촌 기원·과거 금요일 단식·식사 코스는 확인. 현대 일반 이용의 충분한 근거 없음.'),('Fasolada','GR','국민 음식이라는 표현과 구성 확인. 해당 표지만으로 기본 후보를 확대하지 않음.'),('Spanakorizo','GR','전형적인 농촌 요리·본식 형태 확인. 이번 한정 탐색에서 반복 이용 근거 추가 확보 못함.'),('Lobiani','GE','라차식 변형이 가장 인기라는 설명은 있으나 현재 기록의 일반 점심·저녁 이용은 추가 확인 못함.'),('Polish_cuisine','PL','전국의 흔한 요리 목록으로 가는 링크 확인. 목적지 목록에는 명절 음식도 섞여 있어 모두 승격하지 않음.'),('List_of_Polish_dishes','PL','수프·본식 목록은 열람했으나 단순 수록을 반복 식사 빈도로 간주하지 않음.'),('Czech_cuisine','CZ','수프·빵·고기 문단 확인. 기존 vepřo knedlo zelo에 직접 적용할 대중성 근거 부족.'),('Austrian_cuisine','AT','인기 비엔나 요리 목록과 식사 시간 확인. 기존 veal Wiener schnitzel의 현대 반복 이용 추가 근거는 보류.'),('Wiener_schnitzel','AT','본문의 인기 변형은 돼지고기형. 기존 송아지고기 구성에 그대로 전용하지 않음.'),('Turkish_cuisine','TR','mantı의 보통 본식 제공은 확인. 이 표현을 전체 주민의 섭취 빈도로 확대하지 않음.'),('Belgian_cuisine','BE','현재 재료·본식 목록 확인. 카르보나드 승격은 개별 문서의 명시 staple·판매 근거 사용.'),('British_cuisine','GB','빅토리아 시대 산업화 식사 단락 열람. 과거 노동자 인기를 현대 shepherd pie 빈도로 전용하지 않음.'),('Hungarian_cuisine','HU','Jókai 수프가 점심·저녁 자체라는 식사 역할 확인. 널리 소비된다는 별도 근거는 부족.'),('Romanian_cuisine','RO','sarmale 구성·국가 맥락 확인. 현대 반복 점심·저녁 빈도는 추가 확인 못함.'),('Arancini','IT','시칠리아의 기본 음식·연중 판매·인기 finger food라는 설명 확인. 현재는 간편식/간식과 한 끼 경계가 불명확하여 기본 승격 보류.'),('https://pl.wikipedia.org/wiki/Kotlet_mielony','PL','조리·통상 곁들임 문단 확인. 출처 부족 경고가 있고 인기 빈도는 확보하지 못함.'),('https://pl.wikipedia.org/wiki/Krupnik_(zupa)','PL','구성·조리 형태만 확인. 반복 식사 이용 보강 근거 없음.')]
for path,c,n in extras:source(path,c,note=n)
for path,c,n in [('Cacio_e_pepe','IT','popular 문자열 검색 결과 없음. 이 호출에서 관련 본문 미확보.'),('Krupnik_(soup)','PL','popular 검색 결과 없음. 개별 본문 독립 확인으로 세지 않음.'),('Vep%C5%99o_knedlo_zelo','CZ','popular 검색 결과 없음. 개별 본문 독립 확인으로 세지 않음.'),('https://pl.wikipedia.org/wiki/Krupnik','PL','동음 문서 검색으로 유의미한 음식 본문 미확보.')]:source(path,c,'existence_only',n)
for path,c,n in [('Kotlet_mielony','PL','영어 개별 문서 404; 폴란드어 문서로 관련 구성 확인.'),('List_of_Polish_cuisine_dishes','PL','부모 문서의 링크 목적지 캐시 미스. 공개 현행 List_of_Polish_dishes로 관련 목록 확인.')]:source(path,c,'unavailable',n)
# Account for no-change countries explicitly; local-file scan does not equal article check.
audit=[]
for c in countries:
 rs=[r for r in o['reviews'] if r['country']==c];rr=[r for r in reviews if r['country']==c];sids=[s['id'] for s in sources if c in s['countriesConsidered'] and s['status']=='read']
 new=[f for f in additions if c in f['countries']];prom=[r for r in rr if r['include'] and r['previousInclude'] is False]
 reason='새로 확인한 근거에 해당하는 행만 변경. 검토하지 않은 기존 행은 5차 상태 그대로 보존.' if rr else ('관련 원문은 점검했으나 이번 제한된 탐색에서 추가 승격에 충분한 증거를 확보하지 못함. 미검증은 드물다는 뜻이 아님.' if sids else '기존 5차 국가별 목록·보류 상태만 스캔. 이번 차수에 이 국가의 추가 원문을 열람하지 않았고 변경하지 않음. 표본이 얕다는 공백을 보존.')
 audit.append({'country':c,'baselineTotal':len(rs),'baselineEveryday':sum(r['include'] for r in rs),'scanStatus':'existing_country_food_rows_scanned','articleCheckStatus':'targeted_relevant_text_read' if sids else 'not_rechecked_this_round','readSourceIds':sids,'changedReviewCount':len(rr),'promotedExistingCount':len(prom),'newFoodCount':len(new),'resultingTotal':len(rs)+len(new),'resultingEveryday':sum(r['include'] for r in rs)+len(prom)+len(new),'reasonKo':reason})
result={'region':'europe_final','countries':countries,'metadata':{'reviewDate':'2026-11-03','baseline':'fifth meal-scope.json','scope':'one bounded targeted round, 26 country lists scanned; not an exhaustive contemporary popularity survey','unknownIsNotRare':True,'existingFoodIngredientsUnchanged':True,'baselineDietaryRulesUnchanged':True,'newDietaryTRUE':0,'rawPreserved':True},'sources':sources,'reviews':reviews,'countryAssociationAdditions':[],'countryAudit':audit,'familyRelationships':[]}
(OUT/'europe_review.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
(OUT/'europe_additions.json').write_text(json.dumps({'foods':additions,'terms':terms,'metadata':{'source':'Wikipedia','newFoodCount':len(additions),'newTermCount':len(terms),'ingredientClaimCount':I,'noDietaryTrue':True,'partialCompositions':True}},ensure_ascii=False,indent=2)+'\n')
print(json.dumps({'reviews':len(reviews),'promotions':sum(r['previousInclude'] is False and r['include'] for r in reviews),'newFoods':len(additions),'newDefault':sum(r['include'] for r in reviews),'sourcesByStatus':dict(collections.Counter(s['status'] for s in sources)),'newTerms':len(terms),'ingredientClaims':I},ensure_ascii=False))
