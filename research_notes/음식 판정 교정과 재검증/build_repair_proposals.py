import json,pathlib,hashlib,copy
root=pathlib.Path(__file__).resolve().parents[2]; out=pathlib.Path(__file__).parent
runtime_path=root/'research_notes/음식 데이터 독립 표본 검수/runtime_before.json'
r=json.loads(runtime_path.read_text()); foods={f['id']:f for f in r['foods']}; terms={t['nameEn'].lower():t['id'] for t in r['terms']}
def wiki(s,lang='en'):return f'https://{lang}.wikipedia.org/wiki/{s}'
def ing(fid,suffix,en,ko,url,presence='core',role='article-described component',parent=None,group=None):
 f=foods[fid]; d={'id':f['compositionId']+'_R36_'+suffix,'termId':terms.get(en.lower(),'R36_TERM_'+en.upper().replace(' ','_')),'nameKo':ko,'nameEn':en,'raw':en,'language':'en','presence':'core' if presence=='alternative' else presence,'role':role,'form':'Wikipedia 명명 구성의 원문 재열람; 미기재 세부 배합 미추론','status':'supported','sourceUrls':url if isinstance(url,list) else [url]}
 if parent:d['parentIngredientId']=parent
 if group:d.update(choiceGroupId=group,choiceOperator='OR')
 return d
def base(fid,case,scope):
 f=foods[fid];return {'foodId':fid,'compositionId':f['compositionId'],'auditCaseId':case,'phase':'confirmed_7','nameEn':f['nameEn'],'scopeKo':scope,'originalScopeKo':f['scope'],'ingredientAdditions':[],'ingredientPatches':[],'decisions':[],'sourceReads':[]}
def read(p,url,section,summary):p['sourceReads'].append({'url':url,'status':'read','readDate':'2026-11-04','section':section,'paraphraseKo':summary,'readScope':'해당 절을 직접 읽음. 페이지 전체 또는 모든 원 인용자료를 검수했다는 뜻 아님.'})
def decision(p,ops,kind,ids,urls,ko,en,group=None):
 for op in ops:
  d={'optionId':op,'expected':'exclude' if kind!='possible' else 'possible','kind':kind,'ingredientIds':ids,'sourceUrls':urls,'reasonKo':ko,'reasonEn':en,'scopeKo':p['scopeKo'],'status':'source_reviewed'}
  if group:d['choiceGroup']=group
  p['decisions'].append(d)
ps=[]
p=base('WP_D1206','BTI014','Greek cuisine Dips에 기재된 페타 치즈·요구르트 구성. 다른 조리법 전체로 확장하지 않음.')
read(p,wiki('Greek_cuisine'),'Spreads and dips / Tirokafteri, L327','티로카프테리의 페타 치즈와 요구르트가 명시됨.');read(p,wiki('Feta'),'Lead, L180–186','페타는 양 또는 양·염소 젖으로 만드는 치즈로 정의됨.')
decision(p,['E001','E004'],'core',['WP_C1206_I001'],[wiki('Greek_cuisine'),wiki('Feta')],'기재 페타 치즈는 유제품으로 해당 제외 범위와 충돌한다.','The documented feta is dairy and conflicts with this exclusion.');ps.append(p)
p=base('WP5_ASX_026','BTI038','Nan gyi thoke의 기사에 기술된 닭고기 커리·혼합 구성. 가변 고명이나 다른 mont di 전체로 확장하지 않음.')
url=wiki('Nan_gyi_thoke'); read(p,url,'Ingredients and Preparation, L155–178','커리 조리에 마늘·양파가 들어가고 액젓은 조리와 최종 혼합에 명시됨.');read(p,wiki('Fish_sauce'),'Lead and Ingredients, L247,286','액젓은 생선 또는 갑각류 등 수산동물에서 유래하는 소스로 설명됨.')
x=ing(p['foodId'],'FISH_SAUCE','fish sauce','액젓',[url,wiki('Fish_sauce')],parent='WP5_ASX_C026_I002'); y=ing(p['foodId'],'GARLIC','garlic','마늘',url,parent='WP5_ASX_C026_I002');z=ing(p['foodId'],'ONION','onion','양파',url,parent='WP5_ASX_C026_I002');p['ingredientAdditions']=[x,y,z]
decision(p,['P003'],'core',[x['id']],[url,wiki('Fish_sauce')],'기재 조리·혼합 단계의 액젓은 수산동물 유래다.','Fish sauce in the described preparation is derived from aquatic animals.');decision(p,['P008'],'core',[y['id'],z['id']],[url],'기재 커리 조리에 마늘과 양파가 포함된다.','The documented curry preparation includes garlic and onion.');ps.append(p)
p=base('WP_D1335','BTI056','List of Peruvian dishes Patachi 항목의 밀·콩·베이컨·쇠고기·민트 수프 구성. 일반 Patachi의 개별 축종을 고정하지 않음.')
url=wiki('List_of_Peruvian_dishes');read(p,url,'Traditional dishes / Patachi, L209','명명된 목록 구성에 베이컨·쇠고기가 명시됨.');read(p,wiki('Patachi','es'),'Lead and Preparación, L111–124','넓은 음식군의 소·양·돼지 고기 대안은 특정 한 종의 필수성을 뒷받침하지 않음.')
decision(p,['E003','E004','E005'],'core',['WP_C1335_I004'],[url],'기재 목록 구성의 쇠고기는 육류 제외 범위와 충돌한다. 개별 축종 조건 P001/P002에는 이 교정을 전용하지 않는다.','Beef in the named list composition conflicts with the meat exclusions; species-specific exclusions remain outside this repair.');p['notDecided']=['P001','P002'];ps.append(p)
p=base('WP7_EU_278','BTI080','Parmo 문서 도입부의 닭고기 또는 돼지고기 커틀릿 형태. 역사적 가지 요리나 미기재 채식 대체형은 이 구성에 포함하지 않음.')
url=wiki('Parmo');read(p,url,'Infobox and lead, L121–125','현행 정의는 닭 또는 돼지 커틀릿에 소스·치즈를 얹는 형태. 역사적 원형은 별도.')
g='WP7_EU_278_R36_OR01'; x=ing(p['foodId'],'CHICKEN','chicken','닭고기',url,'alternative',group=g);y=ing(p['foodId'],'PORK','pork','돼지고기',url,'alternative',group=g);p['ingredientAdditions']=[x,y];group={'id':g,'required':True,'exhaustive':True,'scopeKo':p['scopeKo'],'sourceUrls':[url],'alternatives':[{'id':g+'_A1','ingredientIds':[x['id']]},{'id':g+'_A2','ingredientIds':[y['id']]}]}
decision(p,['E002','E003','E005'],'required_any_of',[x['id'],y['id']],[url],'기사의 필수 커틀릿 대안 둘 다 육류다. 돼지고기만 항상 든다는 뜻은 아니다.','Both documented cutlet alternatives are meat; this does not make pork mandatory.',group);p['notDecided']=['P001'];ps.append(p)
p=base('WP8_OT_001','BTI097','Fried rice Ghana 절에 기술된 달걀·채소 및 chicken/beef/shrimp 중 선택한 고기 포함 구성. 해당 진술 안의 열거 대안을 닫힌 집합으로 표현하며 모든 업소·채식 변형의 전체 집합을 주장하지 않음.')
url=wiki('Fried_rice');read(p,url,'Africa / Ghana, L432','기재 볶음밥에 spring onions와 선택한 고기(chicken, beef, shrimp)가 명시됨. 소스는 usually로 구분됨.')
g='WP8_OT_C001_OR01'; a=['WP8_OT_001_I004','WP8_OT_001_I005','WP8_OT_001_I006'];
for iid in a:
 z=copy.deepcopy(next(i for i in foods[p['foodId']]['ingredients'] if i['id']==iid));z.update(presence='core',status='supported');p['ingredientPatches'].append(z)
x=ing(p['foodId'],'SPRING_ONION','spring onion','파',url,parent='WP8_OT_001_I002');p['ingredientAdditions']=[x];group={'id':g,'required':True,'exhaustive':True,'scopeKo':p['scopeKo'],'sourceUrls':[url],'alternatives':[{'id':g+'_A'+str(i+1),'ingredientIds':[iid]} for i,iid in enumerate(a)]}
decision(p,['E002','E004'],'required_any_of',a,[url],'기재 고기 대안은 닭·소·새우이며 모두 동물 몸 성분이다. 어느 한 축종이나 육상동물 조건으로 확대하지 않는다.','Each listed meat choice is animal flesh; no single species or land-animal exclusion is inferred.',group);decision(p,['P008'],'core',[x['id']],[url],'Ghana 절의 채소 목록에 파가 명시된다.','Spring onion is explicitly listed in the Ghana composition.');p['notDecided']=['E005','P002','P003'];ps.append(p)
p=base('WP_D784','BTI101','Georgian cuisine Adjara의 호두·토마토 오믈렛 chirbuli 구성. 오믈렛의 명시적 달걀 정의만 연결하며 우유·버터·다른 속재료는 추론하지 않음.')
url=wiki('Georgian_cuisine');read(p,url,'Adjara, L191','Chirbuli는 호두·토마토 오믈렛으로 명명됨.');read(p,wiki('Omelette'),'Infobox and lead, L202–207','오믈렛을 달걀 요리로 정의하며 우유 등 첨가·조리유는 가변적으로 기술됨.')
x=ing(p['foodId'],'EGG','egg','달걀',[url,wiki('Omelette')],parent='WP_C784_I001');p['ingredientAdditions']=[x];decision(p,['E001','E003'],'core',[x['id']],[url,wiki('Omelette')],'명명된 오믈렛 구성의 달걀을 근거로 판정한다.','The named omelette component explicitly entails eggs.');ps.append(p)
p=base('WP_D1138','BTI116','Perkedel Ingredients의 감자 패티·파·달걀 코팅 조리형. 옥수수/두부/다른 조리형은 결합하지 않음. 고기는 생략 가능.')
url=wiki('Perkedel');read(p,url,'Ingredients, L140–144','감자 혼합물에 파를 넣고 노른자 또는 푼 달걀을 입혀 튀기는 조리형. 고기는 생략 가능.')
g='WP_C1138_OR01';x=ing(p['foodId'],'EGG_YOLK','egg yolk','달걀노른자',url,'alternative','coating',parent='WP_C1138_I004',group=g);y=ing(p['foodId'],'BEATEN_EGG','beaten egg','푼 달걀',url,'alternative','coating',parent='WP_C1138_I004',group=g);p['ingredientAdditions']=[x,y];z=copy.deepcopy(next(i for i in foods[p['foodId']]['ingredients'] if i['id']=='WP_C1138_I002'));z['status']='supported';p['ingredientPatches']=[z];group={'id':g,'required':True,'exhaustive':True,'scopeKo':p['scopeKo'],'sourceUrls':[url],'alternatives':[{'id':g+'_A1','ingredientIds':[x['id']]},{'id':g+'_A2','ingredientIds':[y['id']]}]}
decision(p,['E001','E003'],'required_any_of',[x['id'],y['id']],[url],'기재 필수 코팅 대안은 둘 다 달걀 성분이다.','Both documented required coating alternatives contain egg.',group);decision(p,['P008'],'core',['WP_C1138_I002'],[url],'감자 패티 혼합물에 파가 명시되어 있다.','Scallion is explicit in the potato patty mixture.');ps.append(p)
obj={'schemaVersion':1,'date':'2026-11-04','status':'source_reviewed_proposal_not_applied','baselineSha256':hashlib.sha256(runtime_path.read_bytes()).hexdigest(),'limits':['No ingredient absence or venue safety inferred.','This file repairs exactly the confirmed 18 pairs; other confirmed-old or newly suspected pairs require separate review.','required/exhaustive refer only to the explicitly scoped documented composition.'],'counts':{'foods':len(ps),'decisions':sum(len(p['decisions']) for p in ps)},'foods':ps}

for p in ps:
 p['scopeNoteKo']=p.pop('scopeKo'); p['scopeNoteEn']='Only the named article-described composition; not every recipe or restaurant version.'
 p['addIngredients']=p.pop('ingredientAdditions')
 for d in p['decisions']:d['evidenceUrls']=d.pop('sourceUrls')
known={t['id'] for t in r['terms']}
obj['terms']=[{'id':i['termId'],'nameKo':i['nameKo'],'nameEn':i['nameEn'],'raw':i['raw'],'language':'en','groupIds':[],'conflict':False,'translationPending':False} for p in ps for i in p['addIngredients'] if i['termId'] not in known]
(out/'confirmed_repairs_proposed.json').write_text(json.dumps(obj,ensure_ascii=False,indent=2)+'\n');print(obj['counts'])
