import json,copy,hashlib,collections,urllib.parse
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2]
OUT=Path(__file__).resolve().parent
P=json.load(open(OUT/'review_a_packet.json'))
DATE='2026-11-04'; OPTS=['E001','E002','E003','E004','E005','P001','P002','P003','P008']
E4=OPTS[:4];E5=OPTS[:5]
W=lambda title:'https://en.wikipedia.org/wiki/'+urllib.parse.quote(title.replace(' ','_'),safe=',_()')
terms={};foods=[];adj=[];reads=[]
def source(url,section,paraphrase):
 return dict(url=url,status='read',readDate=DATE,section=section,readScope='직접 표시된 지정 절·문단 판독; 전체 페이지나 인접 음식 전수 검증 아님.',paraphraseKo=paraphrase,accessFailureReason=None)
def setup(idx,scopeKo,scopeEn,srcs,root):
 r=P['cases'][idx];f=copy.deepcopy(r['baseline']['food']);q=r['queue']
 p=dict(foodId=f['id'],compositionId=f['compositionId'],nameEn=f['nameEn'],expectedNameEn=f['nameEn'],expectedIngredients=copy.deepcopy(f['ingredients']),caseId=q['caseId'],phase='prior_47_signal_adjudication',scopeNoteKo=scopeKo,scopeNoteEn=scopeEn,ingredientPatches=[],addIngredients=[],decisions=[],sourceReads=srcs)
 a=dict(caseId=q['caseId'],foodId=f['id'],nameEn=f['nameEn'],sampleArm=q['sampleArm'],country=q['country'],previousSignals=q['signals'],formerScope=f['scope'],currentScopeKo=scopeKo,scopeChangedProspectively=False,rootCause=root,sourceReads=srcs,options={})
 for o in OPTS:
  ref=r['referenceComparison']['options'][o]
  a['options'][o]=dict(formerReference=ref['referenceExpected'],formerStatus=ref['baselineStatus'],formerExplorationHeld=ref['baselineExcludedFromExploration'],observedDefiniteMiss=ref['definiteMissedFail'],observedDefiniteLeak=ref['definiteExploreAllLeak'],historicalClass=None,disposition='unchanged_supported_fail' if ref['baselineStatus']=='fail' else 'unchanged_insufficient_evidence',currentVerdict='exclude' if ref['baselineStatus']=='fail' else 'unknown',currentExplorationHeld=ref['baselineExcludedFromExploration'],reasonKo='기존 필수 충돌 판정 유지.' if ref['baselineStatus']=='fail' else '해당 원료의 명시 근거 부족; 부재·적합 판정 아님.',evidenceUrls=[s['url'] for s in srcs])
 return r,f,p,a

def add(f,p,en,ko,presence='optional',urls=None,role='source-described component',**extra):
 tid='R38A_TERM_'+en.upper().replace(' ','_').replace('/','_').replace('-','_').replace('(','').replace(')','')
 terms.setdefault(tid,dict(id=tid,nameEn=en,nameKo=ko,raw=en,language='en',groupIds=[],conflict=False,translationPending=False))
 iid=f['compositionId']+'_R38A_I'+str(len(p['addIngredients'])+1).zfill(3)
 ing=dict(id=iid,termId=tid,nameEn=en,nameKo=ko,raw=en,language='en',presence=presence,role=role,form='source-described; further processing unresolved',status='supported',sourceUrls=urls or [p['sourceReads'][0]['url']],**extra)
 p['addIngredients'].append(ing);return iid

def change(p,idx,**vals):
 original=p['expectedIngredients'][idx]; p['ingredientPatches'].append(dict(id=original['id'],**vals));return original['id']
def ix(p,n):return p['expectedIngredients'][n]['id']
def decide(p,a,opts,kind,ids,ko,en,cls=None,urls=None,choice=None):
 for o in opts:
  old=a['options'][o]
  cl=cls or ('confirmed_app_defect' if kind in ['core','required_any_of'] and old['formerStatus']!='fail' else 'possible_conflict' if kind=='possible' else 'unresolved' if kind=='unknown' else 'unchanged_supported_fail')
  d=dict(optionId=o,kind=kind,ingredientIds=ids,evidenceUrls=urls or [s['url'] for s in p['sourceReads']],reasonKo=ko,reasonEn=en,status='source_reviewed',adjudicationClass=cl)
  if kind=='unknown':d['hold']=True
  if choice:d['choiceGroup']=choice
  p['decisions'].append(d)
  old.update(historicalClass=cl,disposition='replace_with_reviewed_'+kind,currentVerdict='exclude' if kind in ['core','required_any_of'] else 'possible' if kind=='possible' else 'unknown',currentExplorationHeld=kind in ['possible','unknown'],reasonKo=ko)
def finish(p,a):
 for o,v in a['options'].items():
  if v['historicalClass'] is None:v['adjudicationClass']='unresolved' if v['currentVerdict']=='unknown' else 'unchanged_supported_fail'
  else:v['adjudicationClass']=v['historicalClass']
 a['confirmedDefectOptionIds']=[o for o,v in a['options'].items() if v['historicalClass']=='confirmed_app_defect']
 a['hasProposedChanges']=bool(p['decisions'] or p['ingredientPatches'] or p['addIngredients'])
 if a['hasProposedChanges']:foods.append(p)
 adj.append(a);reads.extend(dict(foodId=a['foodId'],**s) for s in p['sourceReads'])

u='https://cs.wikipedia.org/wiki/%C5%A0pan%C4%9Blsk%C3%BD_pt%C3%A1%C4%8Dek'
r,f,p,a=setup(0,'현재 체코 소고기 말이의 부분 구성. 역사상의 멸치형과 곁들임은 합산하지 않음.','Current Czech beef roll; historical anchovy recipes and sides remain separate.',[source(u,'Infobox/lead/History L117–129','현재 소고기 말이 속에 베이컨·소시지·달걀·피클이 명시된다. 멸치는 역사 문맥이다.'),source(W('Bacon'),'Lead L200–211','기본 베이컨 정의는 돼지고기이며 다른 동물 대체품은 별도로 이름 붙는다.')],'ingredient_omission')
b=add(f,p,'beef','소고기','core');bc=add(f,p,'bacon','베이컨','core',[u,W('Bacon')]);add(f,p,'eggs','달걀','core')
decide(p,a,E5+["P002"],'core',[b],'현재 소고기 말이의 필수 소고기.','Required beef in the current roll.')
decide(p,a,['P001'],'core',[bc],'현재 속재료의 돼지고기 베이컨.','Pork bacon in the current filling.')
finish(p,a)

u=W('Moo shu pork');r,f,p,a=setup(1,'Moo shu pork의 명시 돼지고기·달걀 구성. 중국형 양념은 변형 가능성으로만 둠.','Named pork and egg composition; Chinese seasoning remains variant-specific.',[source(W('American Chinese cuisine'),'Moo shu pork row L236','미국식과 원형의 차이를 설명하며 원형을 삭제하지 않는다.'),source(u,'Lead/Chinese/American Chinese L131–146','두 설명 모두 돼지고기·달걀을 명시하고 중국형에는 마늘·파가 있다.')],'ingredient_omission')
b=add(f,p,'pork','돼지고기','core',[u]);add(f,p,'eggs','달걀','core',[u]);g=add(f,p,'garlic','마늘','variant_only',[u]);s=add(f,p,'scallions','파','variant_only',[u])
decide(p,a,E5+['P001'],'core',[b],'명명된 돼지고기형의 필수 돼지고기.','Required pork in the named pork form.')
decide(p,a,['P008'],'possible',[g,s],'중국형 양념의 마늘·파 가능성.','Garlic and scallions in the Chinese variant.')
finish(p,a)

u=W('Tochitură');r,f,p,a=setup(2,'일반 Tochitură의 문서상 돼지·소·양·닭 고기 대안. 토마토소스와 곁들임은 필수 아님.','Documented pork/beef/lamb/chicken alternatives; sauce and accompaniments are not universal.',[source(u,'Lead L117–120','돼지고기형과 소·양·닭 지역 대안을 명시하며 소스 유무 두 형태를 구별한다.')],'required_alternative_group_omission')
change(p,0,presence='optional',role='with-tomato-sauce variety',status='supported')
gid=f['id']+'_R38A_MEAT'; ids=[add(f,p,en,ko,'core',[u],choiceGroupId=gid,choiceOperator='OR') for en,ko in [('pork','돼지고기'),('beef','소고기'),('lamb','양고기'),('chicken','닭고기')]]
group=dict(id=gid,required=True,exhaustive=True,scope='the four explicitly documented meat branches; not all real-world recipes',alternatives=[dict(ingredientIds=[v]) for v in ids])
decide(p,a,E5,'required_any_of',ids,'문서상 필수 고기 대안 네 분기가 모두 충돌.','All four documented required meat alternatives conflict.',choice=group)
decide(p,a,['P001'],'possible',[ids[0]],'돼지고기는 문서상 고기 대안 중 하나.','Pork is one documented meat alternative.')
decide(p,a,['P002'],'possible',[ids[1]],'소고기는 문서상 고기 대안 중 하나.','Beef is one documented meat alternative.')
finish(p,a)

u=W('Iranian cuisine');r,f,p,a=setup(3,'Khoresh-e alu esfenaj 행의 자두·시금치·고기. 축종과 인접 행 성분은 추정하지 않음.','Only the named prunes/spinach/meat row; animal species remains unresolved.',[source(u,'Stew table L274–280','해당 행은 자두·시금치·고기이며 고기의 종을 명명하지 않는다.')],'existing_core_ingredient_to_option_link_gap')
decide(p,a,E4,'core',[ix(p,2)],'해당 행의 필수 고기 성분.','Required meat in the named row.')
decide(p,a,['E005'],'unknown',[ix(p,2)],'고기 축종 미확인으로 육상동물 판정을 보류.','Unspecified meat origin prevents a land-animal determination.')
finish(p,a)

u=W('Birnen, Bohnen und Speck');r,f,p,a=setup(4,'독일 배·콩·슈페크 스튜. 독일 슈페크의 돼지 지방/고기 정의만 결합.','German pear/bean/speck stew, linked to German pork speck.',[source(u,'Lead/Ingredients L122–131','배·콩·슈페크가 주재료인 독일 스튜다.'),source(W('Speck'),'Lead L120','독일의 슈페크는 돼지 지방이며 고기가 붙기도 한다.')],'existing_core_ingredient_origin_link_gap')
change(p,2,status='supported',sourceUrls=[u,W('Speck')])
decide(p,a,['E005','P001'],'core',[ix(p,2)],'독일 슈페크의 명시 돼지 유래.','Explicit pork origin of German speck.')
finish(p,a)

u=W('Luosifen');r,f,p,a=setup(5,'달팽이 국물과 문서상 돼지·소·닭 뼈 대안. 선택 토핑은 필수로 합산하지 않음.','Snail broth and documented pork/beef/chicken bone alternatives; toppings remain optional.',[source(u,'Lead/Broth/Toppings L125–150','국물은 달팽이·돼지뼈이며 소·닭뼈도 사용할 수 있다. 토핑은 선택된다.')],'required_alternative_group_and_option_link_gap')
gid=f['id']+'_R38A_BONES';pork=change(p,2,status='supported',presence='core',choiceGroupId=gid,choiceOperator='OR')
beef=add(f,p,'beef bones','소뼈','core',[u],choiceGroupId=gid,choiceOperator='OR');chicken=add(f,p,'chicken bones','닭뼈','core',[u],choiceGroupId=gid,choiceOperator='OR');ids=[pork,beef,chicken]
group=dict(id=gid,required=True,exhaustive=True,scope='documented broth bone alternatives',alternatives=[dict(ingredientIds=[v]) for v in ids])
decide(p,a,['E005'],'required_any_of',ids,'문서상 국물 뼈 대안은 모두 육상동물 유래.','All documented broth-bone alternatives derive from land animals.',choice=group)
decide(p,a,['P001'],'possible',[pork],'돼지뼈는 국물 뼈의 한 대안.','Pork bones are one broth alternative.')
decide(p,a,['P002'],'possible',[beef],'소뼈는 국물 뼈의 한 대안.','Beef bones are one broth alternative.')
finish(p,a)

u=W('Souvlaki');r,f,p,a=setup(6,'일반 고기 꼬치. 통상 돼지고기와 접시형 닭·양 예시는 필수 대안 전부라고 단정하지 않음.','Generic meat skewer; usual pork and example chicken/lamb are not exhaustive alternatives.',[source(u,'Lead and Variations L157–195','고기 꼬치 정의, 통상 돼지고기, 접시형의 닭·양 예시, 선택 양파를 구별했다.')],'reference_example_list_promoted_to_exhaustive')
on=add(f,p,'onion','양파','optional',[u],role='optional wrap/plate accompaniment')
decide(p,a,['E005'],'possible',[ix(p,1)],'통상 돼지고기이나 예시 목록의 완전성은 미확인.','Pork is usual; listed meat examples are not exhaustive.',cls='reference_overstatement')
decide(p,a,['P001'],'possible',[ix(p,1)],'돼지고기는 통상적이며 모든 꼬치의 필수는 아님.','Pork is usual, not mandatory for every skewer.')
decide(p,a,['P008'],'possible',[on],'일부 피타·접시형의 양파 곁들임.','Onion accompanies some wrap and plate forms.')
finish(p,a)

u=W('Brazilian cuisine');r,f,p,a=setup(7,'Bife à parmegiana라는 명명 소고기 스테이크형. 세부 문서의 햄은 가능 첨가형으로 분리.','Named beef-steak bife form; detailed-page ham is a possible addition.',[source(u,'Popular dishes L271','고기·밀가루·달걀·치즈·토마토소스형을 설명한다.'),source(W('Parmigiana'),'Outside Italy L166','브라질 소고기 스테이크형의 이름을 bife à parmegiana로 명시한다.'),source(W('Bife à parmegiana'),'Lead L110–112','세부 문서는 햄을 포함한 설명과 닭고기 사진을 가진다.'),source(W('Ham'),'Lead L199–205','햄의 돼지고기 다리 유래를 확인했다.')],'named_species_origin_link_gap')
b=add(f,p,'beef','소고기','core',[u,W('Parmigiana')]);h=add(f,p,'ham','햄','variant_only',[W('Bife à parmegiana'),W('Ham')]);change(p,0,nameEn='beef',nameKo='소고기',termId='R38A_TERM_BEEF',sourceUrls=[u,W('Parmigiana')],status='supported')
# Avoid duplicate beef assertion: use the corrected original assertion and discard addition.
p['addIngredients'].remove(next(x for x in p['addIngredients'] if x['id']==b));b=ix(p,0)
decide(p,a,['E005','P002'],'core',[b],'명명 bife 스테이크형의 소고기 근거.','Beef evidence for the named bife steak form.')
decide(p,a,['P001'],'possible',[h],'세부 문서의 햄 포함 조리형 가능성.','Possible ham-containing detailed preparation.')
finish(p,a)

u=W('Maharashtrian cuisine');r,f,p,a=setup(8,'Bombay duck fry의 생선만 확인. 튀김옷·기름·양념의 부재는 추론하지 않음.','Only the named fish is established; batter, oil and seasoning remain unspecified.',[source(u,'Seafood L323–342','인기 해산물 목록에서 Bombay duck fry를 확인했다.'),source(W('Bombay duck'),'Taxonomy/lead L137–156','Bombay duck은 lizardfish 종이다.')],'insufficient_partial_composition_not_established_defect')
finish(p,a)

u=W('Torly');r,f,p,a=setup(9,'일반 Torly 혼합 채소 캐서롤. 고기 포함 Preparation은 한 조리형으로 두고 가능 보류.','Generic mixed-vegetable Torly; meat-bearing Preparation is one possible form.',[source(u,'Lead/Preparation L113–121','도입은 고기가 흔한 채소 캐서롤, Preparation은 소·양·닭과 양파·마늘 조리형이다.')],'prospective_generic_scope_clarification')
a['scopeChangedProspectively']=True
b=add(f,p,'beef','소고기','variant_only',[u]);g=add(f,p,'garlic','마늘','variant_only',[u]);ch=add(f,p,'chicken','닭고기','variant_only',[u]);la=add(f,p,'lamb','양고기','variant_only',[u])
decide(p,a,E4,'possible',[ix(p,2)],'일반명에서 고기 포함형은 가능 조리형.','Meat-bearing preparation is possible under the generic name.',cls='prospective_scope_refinement')
decide(p,a,['E005'],'possible',[b,ch,la],'명시 소·양·닭 조리형 가능성.','Possible beef/lamb/chicken preparation.',cls='prospective_scope_refinement')
decide(p,a,['P002'],'possible',[b],'고기 포함형 중 소고기 가능성.','Beef is possible in a meat-bearing form.',cls='prospective_scope_refinement')
decide(p,a,['P008'],'possible',[ix(p,6),g],'양파·마늘은 기재된 조리형의 성분.','Onion and garlic occur in the described preparation.',cls='prospective_scope_refinement')
finish(p,a)

u=W('Chicken fillet roll');r,f,p,a=setup(10,'닭고기를 이름으로 명시한 필렛 롤. 별도 vegan 대체품과 선택 양파를 구분.','Named chicken fillet roll; separate vegan substitutes and optional onion are distinguished.',[source(u,'Lead/Variations L122–134','닭고기 필렛 롤 정의와 선택 양파를 확인했다.')],'possible_ingredient_not_operationally_held')
decide(p,a,['P008'],'possible',[ix(p,5)],'양파는 롤의 선택 추가 재료.','Onion is an optional roll ingredient.')
finish(p,a)

u=W('Uchepo');r,f,p,a=setup(11,'어린 옥수수 tamal 기본형과 유제품 곁들임·디저트형을 분리.','Tender-maize tamal; dairy accompaniments and dessert form remain optional.',[source(u,'Lead L107–110','단독 제공, 치즈·사워크림 곁들임, 연유 디저트형을 구별한다.')],'possible_ingredient_not_operationally_held')
decide(p,a,['E001','E004'],'possible',[ix(p,3),ix(p,4),ix(p,5)],'유제품은 곁들임 또는 디저트형 가능성.','Dairy occurs in accompaniment or dessert forms.')
finish(p,a)

u=W('Omani cuisine');r,f,p,a=setup(12,'오만 harees의 wheat + meat or chicken 구성. 미상 meat를 육상동물로 단정하지 않음.','Omani wheat with meat or chicken; unspecified meat is not presumed terrestrial.',[source(W('Culture of Oman'),'Cuisine L138','harees를 밀·고기 요리로 설명한다.'),source(u,'Dishes L137','밀에 meat or chicken을 섞고 기를 곁들인다고 한다.')],'reference_unresolved_branch_promoted_to_definite')
decide(p,a,['E005'],'unknown',[ix(p,1)],'meat or chicken의 미상 meat 분기가 남음.','The meat-or-chicken wording leaves an unresolved meat branch.',cls='reference_overstatement')
finish(p,a)

u=W('Indori poha');r,f,p,a=setup(13,'찐 포하와 통상 양파 곁들임. 판매자별 조리 차이를 유지.','Steamed poha with usual onion accompaniment; vendor variation remains.',[source(u,'Infobox/Lead/History L110–117','양파는 통상 곁들임이며 판매자마다 조리가 달라진다.')],'possible_ingredient_not_operationally_held')
decide(p,a,['P008'],'possible',[ix(p,1)],'양파는 통상적 곁들임.','Onion is a usual accompaniment.')
finish(p,a)

u=W('Hash browns');r,f,p,a=setup(14,'일반 감자 해시브라운의 일부 양파 조리형. 역사적 버터와 별개 팬케이크 재료를 합치지 않음.','Generic potato hash browns with some onion recipes; history and potato pancakes remain separate.',[source(u,'Lead/History/Preparation L138–168','일부 조리법은 양파를 더하며 달걀 결착형은 potato pancake로 구별한다.')],'possible_ingredient_omission')
on=add(f,p,'onion','양파','optional',[u]);decide(p,a,['P008'],'possible',[on],'일부 해시브라운 조리법의 양파.','Onion in some hash-brown recipes.')
finish(p,a)

u=W('Australian cuisine');r,f,p,a=setup(15,'호주식 소고기 버거와 선택 베이컨·양파.','Australian beef burger with optional bacon and onion.',[source(u,'Take-away L344','소고기 패티 기본형과 베이컨·양파 추가 옵션을 구별한다.'),source(W('Bacon'),'Lead L200–211','기본 베이컨의 돼지 유래를 확인했다.')],'possible_ingredient_not_operationally_held')
decide(p,a,['P001'],'possible',[ix(p,6)],'베이컨은 선택 추가 재료.','Pork bacon is an optional addition.')
decide(p,a,['P008'],'possible',[ix(p,8)],'튀긴 양파는 선택 추가 재료.','Fried onion is an optional addition.')
finish(p,a)

u=W('Dutch cuisine');r,f,p,a=setup(16,'케일·감자 stamppot와 통상 제공 고기를 분리. 소시지의 육종 변형은 가능성만 반영.','Kale/potato mash; served bacon/sausage and sausage-origin variants remain possible.',[source(u,'Dinner/stamppot L459–461','케일·감자에 베이컨·그레이비·소시지를 곁들인다고 설명한다.'),source(W('Bacon'),'Lead L200–211','베이컨의 돼지 유래를 확인했다.'),source(W('Rookworst'),'Lead/modern forms L125–132','전통 돼지 소시지와 현대 소·닭 대안을 구별한다.')],'possible_accompaniment_not_operationally_held')
b=add(f,p,'beef in rookworst','로크보르스트의 소고기','variant_only',[u,W('Rookworst')],role='possible sausage accompaniment')
decide(p,a,E5+['P001'],'possible',[ix(p,2)],'돼지 베이컨은 통상 제공 곁들임.','Pork bacon is a usual accompaniment.')
decide(p,a,['P002'],'possible',[b],'소고기형 소시지 곁들임 가능성.','A beef-sausage accompaniment is possible.')
finish(p,a)

u=W('Arancini');r,f,p,a=setup(17,'속재료가 다른 일반 아란치니. 라구·부로형은 전체의 필수 속이 아님.','Generic arancini with varied fillings; ragù and burro are not mandatory.',[source(u,'Lead/Ingredients and variations L157–159,183–185','고기·치즈·프로슈토 속과 채소형을 구별한다.'),source(W('Prosciutto'),'Meaning/Manufacture L159,176','프로슈토는 햄이며 돼지·멧돼지 다리 제품을 설명한다.'),source(W('Ham'),'Lead L199–205','햄의 돼지고기 정의를 확인했다.')],'possible_variant_not_operationally_held')
decide(p,a,E4,'possible',[ix(p,2)],'라구 고기 속은 통상 변형의 구성.','Meat ragù is a common variant filling.')
decide(p,a,['E005','P001'],'possible',[ix(p,5)],'프로슈토 속의 돼지 유래 가능성.','Pork-derived prosciutto is a possible filling.')
finish(p,a)

u=W('Bánh xèo');r,f,p,a=setup(18,'일반 반쎄오와 통상·지역 속재료/소스. 별개 bánh khoái 재료는 상속하지 않음.','Generic bánh xèo with usual/regional fillings and dip; bánh khoái stays separate.',[source(u,'Lead/Variations L134–159','속의 돼지고기·새우·파는 통상 재료이며 지역 조리와 곁들임이 다르다.')],'possible_variant_not_operationally_held')
decide(p,a,E4,'possible',[ix(p,3),ix(p,4)],'돼지고기·새우는 통상 속재료.','Pork and prawns are common fillings.')
decide(p,a,['E005','P001'],'possible',[ix(p,3)],'돼지고기는 통상 속재료.','Pork is a common filling.')
decide(p,a,['P003'],'possible',[ix(p,4),ix(p,8)],'새우 속과 생선 소스 곁들임 가능성.','Possible prawn filling and fish-sauce dip.')
decide(p,a,['P008'],'possible',[ix(p,5)],'파는 통상·지역 속재료.','Green onion is a common/regional filling.')
finish(p,a)

u=W('Ratatouille');r,f,p,a=setup(19,'일반 계절 채소 라타투이. 통상 양파·마늘과 사진 속 별도 크림소스를 구별.','Generic seasonal-vegetable ratatouille; usual alliums and pictured cream sauce remain distinct.',[source(u,'Lead/infobox L174–186','계절 채소 구성에 양파·마늘이 통상적이며 조리는 지역·가구별로 다르다.')],'possible_ingredient_not_operationally_held')
decide(p,a,['P008'],'possible',[ix(p,3),ix(p,4)],'양파·마늘은 통상 배합.','Onion and garlic are usual ingredients.')
finish(p,a)

u=W('Kibbeh');r,f,p,a=setup(20,'일반 Kibbeh 음식군으로 전향적 범위를 명확히 함. 고기·생선·채소형을 동시에 필수로 두지 않음.','Prospectively clarified generic kibbeh family; meat/fish/meatless forms remain separate.',[source(u,'Lead/Levant/Lebanon L167–173,191–202','도입 고기형 외 레바논의 채소형·생선형과 요구르트형을 명시한다.')],'prospective_broad_name_scope_refinement_not_proven_historical_overexclusion')
a['scopeChangedProspectively']=True
change(p,0,presence='typical',role='meat-bearing kibbeh forms',status='supported')
b=add(f,p,'beef','소고기','variant_only',[u]);la=add(f,p,'lamb','양고기','variant_only',[u]);fi=add(f,p,'fish','생선','variant_only',[u]);on=add(f,p,'onion','양파','variant_only',[u])
decide(p,a,E4,'possible',[ix(p,0)],'기존 도입 고기형에서 일반 음식군으로 범위 명확화.','Scope clarified from the lead meat form to the generic family.',cls='prospective_scope_refinement')
decide(p,a,['E005'],'possible',[b,la],'소·양고기형은 음식군의 일부.','Beef and lamb forms are part of the family.')
decide(p,a,['P002'],'possible',[b],'소고기형 가능성.','A beef form is possible.')
decide(p,a,['P003'],'possible',[fi],'Kibbet samak의 생선형 가능성.','The kibbet samak fish form is possible.')
decide(p,a,['P008'],'possible',[on],'무육형 속의 양파 가능성.','Onion occurs in a meatless filling.')
finish(p,a)

u=W('Cháo lòng');r,f,p,a=setup(21,'돼지 내장 쌀죽과 선택 조미료. 이웃 일반 cháo의 축종은 합산하지 않음.','Pork-offal porridge and optional condiments; neighboring generic cháo stays separate.',[source(W('Vietnamese cuisine'),'Soup/cháo table L635','해당 행은 쌀죽과 돼지 내장이다.'),source(u,'Lead/Description/Ingredients L118–146','돼지 내장·육수와 선택 생선소스·파·샬롯을 구별한다.'),source(W('Fish sauce'),'Infobox L172–177','생선소스의 생선 원료를 확인했다.')],'possible_condiment_omission')
fs=add(f,p,'fish sauce','생선소스','optional',[u,W('Fish sauce')]);sc=add(f,p,'scallions','파','optional',[u]);sh=add(f,p,'shallots','샬롯','optional',[u]);decide(p,a,['P003'],'possible',[fs],'생선소스는 조절 가능한 조미료.','Fish sauce is an adjustable condiment.');decide(p,a,['P008'],'possible',[sc,sh],'파·샬롯은 조미·고명 가능성.','Scallions and shallots are possible seasoning/garnish.')
finish(p,a)

u=W('Spanish omelette');r,f,p,a=setup(22,'감자·달걀 일반형, 선택 양파와 갈리시아 초리소형을 분리.','Potato/egg base with optional onion and separate Galician chorizo variant.',[source(u,'Lead/Preparation L168–175,198–205','무양파형과 지역 초리소 첨가형을 명시한다.'),source(W('Chorizo'),'Spain L192–193','스페인 초리소는 대체로 돼지고기·지방·마늘을 사용한다.')],'possible_variant_omission')
c=add(f,p,'Spanish chorizo','스페인 초리소','variant_only',[u,W('Chorizo')]);decide(p,a,['E002','E004','E005','P001'],'possible',[c],'갈리시아 초리소 첨가형의 돼지 유래 가능성.','Possible pork origin in the Galician chorizo variant.');decide(p,a,['P008'],'possible',[ix(p,3)],'양파 포함·미포함형을 모두 명시.','Both onion and onion-free forms are explicit.')
finish(p,a)

u=W('Cornbread');r,f,p,a=setup(23,'넓은 콘브레드군의 우유·달걀·돼지 성분은 조리형별 가능성. 과거 보류 원본은 보존.','Broad cornbread family: dairy/egg/pork possibilities by variant; historical holds remain intact.',[source(u,'Baked/Skillet/Crackling/Corn pone L184–212','조리형마다 우유·달걀·돼지 지방·돼지 껍질이 다르며 대체 기름도 있다.'),source(W('Bacon'),'Lead L200–211','베이컨 기름의 돼지 유래를 연결했다.')],'possible_variant_omission_with_preserved_prior_holds')
e=add(f,p,'eggs','달걀','variant_only',[u]);m=add(f,p,'milk','우유','variant_only',[u]);b=add(f,p,'bacon drippings','베이컨 기름','variant_only',[u,W('Bacon')]);pr=add(f,p,'pork cracklings','돼지 껍질 튀김','variant_only',[u]);decide(p,a,['E001'],'possible',[e,m,b,pr],'조리형별 달걀·우유·돼지 성분 가능성.','Egg, milk and pork occur in some forms.');decide(p,a,['E002','E005','P001'],'possible',[b,pr],'일부 조리형의 돼지 지방·껍질.','Pork fat or cracklings occur in some forms.');decide(p,a,['E003'],'possible',[e,b,pr],'일부 조리형의 달걀 또는 돼지 성분.','Egg or pork occurs in some forms.');decide(p,a,['E004'],'possible',[m,b,pr],'일부 조리형의 우유 또는 돼지 성분.','Milk or pork occurs in some forms.')
finish(p,a)

# Every past signal receives an explicit disposition, including no-op cases.
for a in adj:
 for v in a['options'].values():
  if v['observedDefiniteMiss'] and v['historicalClass'] not in ['confirmed_app_defect','reference_overstatement','prospective_scope_refinement','unresolved']:
   raise ValueError(('unclassified prior definite miss',a['foodId'],v))
 a['signalDispositions']=[]
 for s in a['previousSignals']:
  keys=s.get('optionIds',list(s.get('options',{})))
  a['signalDispositions'].append(dict(signal=s['kind'],options={o:dict(classification=a['options'][o]['adjudicationClass'],disposition=a['options'][o]['disposition'],reasonKo=a['options'][o]['reasonKo']) for o in keys}))
count=collections.Counter(d['kind'] for p in foods for d in p['decisions'])
classes=collections.Counter(v['adjudicationClass'] for a in adj for v in a['options'].values())
defects=[dict(foodId=a['foodId'],optionIds=a['confirmedDefectOptionIds']) for a in adj if a['confirmedDefectOptionIds']]
counts=dict(cases=len(adj),optionAdjudications=len(adj)*9,proposedFoods=len(foods),proposedDecisions=sum(count.values()),byKind=dict(count),byAdjudicationClass=dict(classes),confirmedDefectFoods=len(defects),confirmedDefectPairs=sum(len(x['optionIds']) for x in defects),newTerms=len(terms),newIngredientAssertions=sum(len(p['addIngredients']) for p in foods))
proposal=dict(schemaVersion=1,date=DATE,status='source_reviewed_proposal_not_applied',counts=counts,terms=list(terms.values()),foods=foods)
adjudication=dict(date=DATE,status='source_reviewed_frozen',counts=counts,confirmedDefects=defects,cases=adj,classificationNote='Unchanged supported FAIL and unchanged insufficient evidence are separately labelled; operational decisions are not historical defect counts. No absence/safety/PASS is inferred.')
# Conservative source-URL exposure: whole shared-source footprint is excluded, not claimed read.
allfoods={}
for path in (ROOT/'mvp/food-roulette/public/data').glob('*.json'):
 try: d=json.load(open(path))
 except: continue
 if not isinstance(d,dict):continue
 for key in ['foods','newFoods']:
  for f in d.get(key,[]):
   if isinstance(f,dict) and f.get('id'):allfoods[f['id']]=f
shared={s['url'] for s in reads}
norm=lambda u:urllib.parse.unquote(u).replace(' ','_')
sharednorm={norm(u) for u in shared}
exposed={a['foodId'] for a in adj}
for fid,f in allfoods.items():
 if any(norm(u).split('#')[0] in sharednorm for u in f.get('sourceUrls',[])):exposed.add(fid)
sourceout=dict(date=DATE,directReadFoodIds=[a['foodId'] for a in adj],exposedFoodIds=sorted(exposed),exposureMethod='Conservative union of 24 assigned cases and all catalog rows sharing any read source URL (including cuisine pages and multi-variant dish pages); sharing a URL is exposure exclusion, not a claim of having adjudicated that row.',sharedSourceUrls=sorted(shared),reads=reads,uniqueSourceCount=len({s['url'] for s in reads}),sourceFailures=[])
for name,obj in [('proposals_a.json',proposal),('adjudication_a.json',adjudication),('source_read_a.json',sourceout)]:
 (OUT/name).write_text(json.dumps(obj,ensure_ascii=False,indent=2)+'\n')
lines=['# 47사례 중 A 배정 24음식 원문 재판정','', '## 과거 신호와 원문이 실제로 충돌하는가','', '### Takeaway',f"24음식·216옵션을 판독했다. 확정 과거 결함은 {counts['confirmedDefectFoods']}음식·{counts['confirmedDefectPairs']}쌍이며 운용 결정 {counts['proposedDecisions']}건과 다르다.",'','### Cited Findings']
for a in adj:
 lines.append(f"- **{a['nameEn']}** — {a['sourceReads'][0]['paraphraseKo']} [{a['sourceReads'][0]['section']}]({a['sourceReads'][0]['url']})")
lines+=['','### Inferences','- Souvlaki의 예시 육종과 Omani harees의 미상 meat 분기는 E005 확정 제외를 증명하지 못한다. 두 과거 확정 참조를 과잉으로 분리하고 UNKNOWN 보류한다. [Souvlaki](https://en.wikipedia.org/wiki/Souvlaki), [Omani cuisine](https://en.wikipedia.org/wiki/Omani_cuisine)','- Kibbeh는 기존 도입 고기형 판정이 틀렸다고 단정하지 않는다. 일반명 범위를 전향적으로 명확히 하여 가능 보류로 바꾼다. [Kibbeh](https://en.wikipedia.org/wiki/Kibbeh)','- Torly도 일반명과 구체 고기 Preparation을 전향적으로 분리한다. [Torly](https://en.wikipedia.org/wiki/Torly)','','### Gaps','- Bombay duck fry의 튀김옷·기름·양념, Khoresh와 harees의 미상 고기 종은 확보되지 않았다. 미기재 원료의 부재나 업소 안전성을 판정하지 않았다.','','## 어떤 교정을 제안하는가','','### Takeaway','원본을 유지하는 음식별 증거층을 제안했다. 아직 앱에 적용하지 않았다.','','### Cited Findings','- Luosifen은 문서상 뼈 대안과 토핑을 구분한다. [Luosifen](https://en.wikipedia.org/wiki/Luosifen)','- Tochitură는 고기 대안과 소스 유무를 구분한다. [Tochitură](https://en.wikipedia.org/wiki/Tochitur%C4%83)','- Bife라는 소고기 이름 연결은 별도 항목에서 확인했다. [Parmigiana](https://en.wikipedia.org/wiki/Parmigiana)','','### Inferences','- 확정 고기/동물성 연결의 결함은 필수 충돌로, 선택·통상·지역 성분은 가능성 보류로 처리한다. 상세 구분과 모든9옵션의 이전/현재 판정은 adjudication_a.json에 있다.','','### Gaps','- 확률표본 밖 전체 정확도, 인간 전문가 검증, 레시피 전수성, 실제 업소 적합성은 검증하지 않았다.','','## 새 검증의 오염을 어떻게 막는가','','### Takeaway','직접 판독 24음식과 공통 cuisine 원문 URL 노출을 보수적으로 분리했다.','','### Cited Findings','- 공통 목록의 인접 행이 함께 표시된다. [Iranian cuisine](https://en.wikipedia.org/wiki/Iranian_cuisine), [Vietnamese cuisine](https://en.wikipedia.org/wiki/Vietnamese_cuisine)','','### Inferences','- source_read_a.json의 exposedFoodIds는 새 표본 제외를 위한 보수적 집합이며 원문 재판정 완료 수가 아니다.','','### Gaps','- 전체 앱 누적 자료와 결합한 최종 제외 합집합·새 표본 설계는 조정 담당자가 검증해야 한다.','']
(OUT/'notes_a.md').write_text('\n'.join(lines))
print(json.dumps(counts,ensure_ascii=False,indent=2))
