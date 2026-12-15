import json, hashlib
from pathlib import Path
from collections import Counter
P=Path('research_notes/남은 식이 판정 후속 검수')
packet=json.loads((P/'audit_c_blind.json').read_text())
OP=[x['id'] for x in packet['options']]
MEAT={'E001','E002','E003','E004','E005'}
SEA={'E001','E002','E003','E004','P003'}
DAIRY={'E001','E004'}
EGG={'E001','E003'}
PIG=MEAT|{'P001'}
BEEF=MEAT|{'P002'}
ALLIUM={'P008'}
HONEY={'E001'}
rows=[]
def source(n,url,section,paraphrase,purpose='food_facts',status='read',read=None):
 return dict(sourceId=n,url=url,status=status,accessedAt='2026-11-04',section=section,readScope=read or section,paraphrase=paraphrase,purpose=purpose)
def wiki(n,title,section,text,purpose='food_facts'):
 return source(n,'https://en.wikipedia.org/wiki/'+title,section,text,purpose)
def ing(n,name,role,basis,tags=(),src=('s1',),group=None,required=False,variant=None,applicable=True,origin=None):
 x=dict(ingredientId=n,name=name,presence=role,sourceIds=list(src),basis=basis)
 if group:x.update(alternativeGroupId=group,alternativeOperator='OR',alternativeRequired=required)
 if variant:x['scopedVariant']=variant
 if origin:x['originUncertainty']=origin
 return (x,set(tags),applicable)
def claim(status,ids,basis):return dict(status=status,sourceIds=ids,basis=basis)
def case(cid,ss,ingredients,scope,identity,country,meal=None,unc=(),false_opts=None,overrides=None):
 assigned=next(x for x in packet['cases'] if x['caseId']==cid)
 eligible=[x for x in ingredients if x[2]]
 groups={}
 for x,t,a in eligible:
  if x.get('alternativeGroupId'):groups.setdefault(x['alternativeGroupId'],[]).append((x,t))
 options={}
 for o in OP:
  definite=[];possible=[]
  for x,t,a in eligible:
   if o not in t:continue
   if x.get('alternativeGroupId'):
    g=groups[x['alternativeGroupId']]
    if x.get('alternativeRequired') and all(o in tt for xx,tt in g):definite.extend(xx['ingredientId'] for xx,tt in g)
    else:possible.append(x['ingredientId'])
   elif x['presence']=='core':definite.append(x['ingredientId'])
   else:possible.append(x['ingredientId'])
  ids=list(dict.fromkeys(definite or possible))
  expected='exclude' if definite else 'possible' if possible else 'unknown'
  evidence=list(dict.fromkeys(s for x,t,a in eligible if x['ingredientId'] in ids for s in x['sourceIds']))
  if not evidence:evidence=[s['sourceId'] for s in ss if s['purpose']!='usage_only' and s['status']=='read']
  if definite:reason='명시된 핵심 성분 또는 필수 대안군의 모든 선택지가 이 원료 제외 조건과 충돌한다. 아래 연결 재료의 범위에 한정한다.'
  elif possible:reason='전형·선택·변형 성분, 불확실한 원료 또는 일부만 충돌하는 대안군에 근거한 가능 충돌이다. 고정 성분으로 확정하지 않는다.'
  else:reason='직접 읽은 이 음식의 부분 구성에서 이 조건의 확정·가능 충돌은 확인하지 못했다. 원료 부재·적합·통과를 의미하지 않는다.'
  options[o]=dict(expected=expected,assessable=True,ingredientIds=ids,sourceIds=evidence,basis=reason,unassessableReason='none')
  if false_opts and o in false_opts:
   why,reason2=false_opts[o]
   options[o].update(expected='unknown',assessable=False,ingredientIds=[],basis=reason2,unassessableReason=why)
 if overrides:
  for o,d in overrides.items():options[o].update(d)
 if meal is None:meal=claim('not_in_scope',[],'이 사례에는 현지 식사 이용 주장이 주어지지 않았다.')
 row=dict(caseId=cid,assignmentRole=assigned['assignmentRole'],sources=ss,identity=identity,countryAssociation=country,mealUsage=meal,scopeResolution=scope,ingredients=[x for x,t,a in ingredients],options=options,uncertainties=list(unc))
 rows.append(row)

case('BTF001',[
 wiki('s1','Croatian_cuisine','Seafood L205–219; Stews L235','브루데트를 달마티아·두브로브니크의 여러 생선을 사용하는 스튜로 열거한다. 인접 부자라의 마늘은 별도 음식이다.','food_facts_and_usage'),
 wiki('s2','Brudet','Lead/infobox L114–131','크로아티아 해안의 생선 스튜. 여러 생선·채소·향신료와 와인 또는 식초를 쓰며 폴렌타·빵 등은 곁들임이다.','food_facts_and_usage'),
 source('s3','https://www.visit-croatia.co.uk/croatian-cuisine/eating-croatia/','Croatian dishes of note L14–21','크로아티아 여행 정보 사이트가 달마티아의 브로데트를 외식 때 찾을 대표 음식으로 소개한다. 이용 문맥만 썼다.','usage_only')],
 [ing('i1','fish','core','음식 정의와 재료 설명이 생선 스튜로 일치한다.',SEA,('s1','s2')),
  ing('i2','vegetables and spices','core','종류 미명시 채소·향신료를 함께 끓인다고 쓴다.',src=('s2',)),
  ing('i3','red or white wine or vinegar','optional','조리 액체의 대안이며 조사 조건에 없는 술은 별도 판정하지 않는다.',src=('s2',),group='liquid',required=True),
  ing('i4','polenta or bread','typical','보통 곁들임이며 스튜 내부와 구별한다.',src=('s2',),variant='serving accompaniment')],
 'Brudet라는 생선 스튜의 부분 구성을 확인했다. 다른 해산물 음식 행의 마늘을 옮기지 않았고 개별 어종·반찬을 필수로 합산하지 않았다.',
 claim('supported',['s1','s2'],'명명된 브루데트/브로데트가 생선 스튜로 직접 설명된다.'),claim('supported',['s1','s2'],'크로아티아 달마티아·크바르네르·이스트리아 연결이 명시된다.'),claim('supported',['s2','s3'],'주요리 분류와 여행자의 현지 식사 안내가 함께 뒷받침한다.'),unc=['채소·향신료의 세부 구성은 미명시다.','특정 업소 배합 또는 전국 섭취 빈도를 확정하지 않는다.'])

case('BTF007',[wiki('s1','Oyster_vermicelli','Infobox/lead L115–127','대만의 굴·미수아 국수이며 면은 밀가루와 소금이 주원료다. 별도 창자 국수는 굴을 돼지 대장으로 대체한다.')],
 [ing('i1','oysters','core','명명된 굴 국수의 주재료.',SEA),ing('i2','misua wheat noodles and salt','core','면의 주원료를 직접 설명한다.'),
 ing('i3','pig large intestine','variant_only','굴을 대신하는 별도 창자 국수다. 정확한 oyster vermicelli 구성으로 포함하지 않는다.',PIG,variant='large-intestine vermicelli; outside exact oyster form',applicable=False)],
 '굴 국수 자체를 판독했다. 굴을 없애고 창자로 대체한 명시적 대체 음식은 기록하되 현재 명명형의 돼지고기 충돌로 세지 않았다.',
 claim('supported',['s1'],'굴 국수와 한자명이 일치한다.'),claim('supported',['s1'],'대만 기원 및 타이베이 판매 장소가 명시된다.'),unc=['국물·조미료 전체는 미명시다.','대체형의 돼지 성분이 굴 국수의 공통 성분이라는 근거는 없다.'])

case('BTF008',[
 wiki('s1','Egyptian_cuisine','Desserts row L408','파크파키나는 계절 과일·과즙을 섞는 과일 샐러드이며 아이스크림을 자주 더한다.'),
 wiki('s2','Fakhfakhina','Lead and Preparation L108–119','일반 소개는 과일·과즙과 흔한 아이스크림이다. 별도 조리 예에서는 에슈타 층을 올리고 꿀·견과는 선택, 바닐라 아이스크림은 변형으로 쓴다.'),
 wiki('s3','Qishta','Lead L113–123','에슈타는 우유로 만드는 유제품의 이름이다.'),
 wiki('s4','Ashta','Disambiguation L110–111','지명 등이 함께 있는 동음이의 문서이며 유제품 항목을 가리킨다.')],
 [ing('i1','seasonal fruits and fruit juice','core','일반 정의의 과일 샐러드 공통 부분.',src=('s1','s2')),
 ing('i2','ice cream','typical','일반 정의에서 often으로 제시한다.',DAIRY,('s1','s2')),
 ing('i3','eshta dairy cream','variant_only','Preparation에 적힌 에슈타를 올리는 조리 예에 한정한다.',DAIRY,('s2','s3'),variant='eshta-layer preparation'),
 ing('i4','honey','optional','꿀은 optional toppings에 해당한다.',HONEY,('s2',)),
 ing('i5','nuts','optional','선택 토핑.',src=('s2',))],
 '일반 과일 샐러드형과 에슈타를 올린 조리 예를 구분했다. 음식명에 특정 조리형 한정어가 없으므로 에슈타를 모든 파크파키나의 필수 성분으로 올리지 않았다.',
 claim('supported',['s1','s2'],'명명된 이집트 과일 샐러드와 일치한다.'),claim('supported',['s1','s2'],'이집트 음식 연결이 직접 명시된다.'),unc=['아이스크림 내부의 달걀·첨가물은 확인하지 않았다.','에슈타 층의 필수성은 해당 조리 예에만 해당한다.'])

case('BTF009',[
 wiki('s1','Culture_of_Oman','Cuisine L136–138','하리스를 오만에서 흔한 밀·고기 음식으로 소개한다.','food_facts_and_usage'),
 wiki('s2','Omani_cuisine','Dishes L137','밀에 meat 또는 chicken을 섞어 걸쭉하게 조리하며 기를 곁들인다고 쓴다.'),
 wiki('s3','Ghee','Lead/description L187–192','기는 우유 버터를 정제한 지방이다.')],
 [ing('i1','wheat','core','오만 문서들의 공통 주재료.',src=('s1','s2')),
 ing('i2','meat of unspecified land animal','core','meat or chicken의 비가금 선택지. 종은 미명시.',MEAT,('s1','s2'),group='protein',required=True,origin='축종 미명시; 돼지·소를 특정하지 않음'),
 ing('i3','chicken','core','필수 고기 대안군의 닭고기 선택지.',MEAT,('s2',),group='protein',required=True),
 ing('i4','ghee','typical','served with ghee를 곁들임으로 분리한다.',DAIRY,('s2','s3'),variant='serving accompaniment')],
 '오만의 밀·고기형에 한정했다. 다른 나라 하리스의 양고기·소고기·향신료를 전용하지 않았다. 고기 또는 닭고기 선택군은 모든 선택지가 육상 동물이다.',
 claim('supported',['s1','s2'],'오만 문서 두 곳에서 정확한 음식명이 확인된다.'),claim('supported',['s1','s2'],'오만 음식 문맥이 직접적이다.'),claim('supported',['s1'],'common dishes의 하리스가 밀·고기 음식으로 직접 열거된다.'),unc=['비가금 meat의 축종과 조미료는 미명시다.'])

case('BTF013',[wiki('s1','Machher_jhol','Infobox/lead L111–129','방글라데시를 포함한 벵골권 생선 커리이며 밥과 먹는다. 마늘·양파·강황·생강·감자 등을 설명한다.','food_facts_and_usage')],
 [ing('i1','fish','core','생선 커리가 음식 정체성이다.',SEA),ing('i2','garlic and onions','core','본문이 liberally seasoned라고 명시한다.',ALLIUM),
 ing('i3','turmeric ginger potatoes and spices','core','본문의 부분 배합.'),ing('i4','tomato','typical','붉은색을 위해 더한다고 설명한다.'),
 ing('i5','coconut milk','variant_only','사진 설명의 pabda형 성분이며 유제품으로 취급하지 않는다.',variant='pabda machher jhol')],
 '방글라데시 선택을 특정 어종이나 다른 지역의 별도 배합 선택으로 간주하지 않았다. 본문 공통 생선·마늘·양파와 사진 변형을 분리했다.',
 claim('supported',['s1'],'명명된 생선 커리로 직접 정의한다.'),claim('supported',['s1'],'방글라데시 및 Bangla cuisine이 직접 명시된다.'),claim('supported',['s1'],'주요리·밥과 먹는 음식 및 벵골 가정 사용 어종 설명이 해당 지역의 식사 이용을 뒷받침한다.'),unc=['문서에 없는 육수·조미료는 미확인이다.'])

case('BTF017',[wiki('s1','Luosifen','Infobox/lead and Dish L120–147','중국 류저우의 쌀국수. 국물은 강달팽이와 돼지뼈를 끓이며 소·닭뼈도 사용할 수 있다. 토핑은 선택 가능하고 판매·가정 이용이 넓다.','food_facts_and_usage')],
 [ing('i1','river snails in broth','core','살이 국물에서 풀어져 풍미를 낸다는 설명까지 확인했다.',SEA),
 ing('i2','pork bones','core','본문 국물의 돼지뼈와 뒤의 소·닭뼈 허용을 종 대안으로 보존한다.',PIG,group='land_bones',required=True),
 ing('i3','beef bones','core','국물에서 사용 가능한 소뼈 대안.',BEEF,group='land_bones',required=True),
 ing('i4','chicken bones','core','국물에서 사용 가능한 닭뼈 대안.',MEAT,group='land_bones',required=True),
 ing('i5','rice vermicelli','core','명명된 쌀국수.'),ing('i6','pickled bamboo shoots peanuts tofu skin wood ear','typical','common toppings이며 손님이 선택할 수 있다.'),
 ing('i7','seafood topping','optional','국물과 별개인 선택 해산물 토핑이다.',SEA,variant='optional toppings'),
 ing('i8','pork topping','optional','국물과 별개인 선택 돼지고기 토핑이다.',PIG,variant='optional toppings')],
 '국물 달팽이는 확정하고, 국물 뼈의 축종은 대안군으로 보존했다. 모든 명시 뼈는 육상 동물이나 돼지·소 각각은 고정하지 않는다. 토핑은 필수 성분으로 합산하지 않는다.',
 claim('supported',['s1'],'뤄쓰펀과 한자명이 일치한다.'),claim('supported',['s1'],'중국 류저우·광시가 직접 명시된다.'),claim('supported',['s1'],'류저우 노점·작은 식당 판매와 전국 가정식 유통을 직접 기술한다.'),unc=['besides라는 표현은 추가와 대체의 관계를 엄밀히 구분하지 않는다. 종별 제외는 가능으로 유지한다.','절임·향신료 복합 성분 내부는 미확인이다.'])

case('BTF021',[wiki('s1','Tantuni','Infobox/lead, Preparation and Serving L123–177','튀르키예 메르신의 소고기 또는 양고기 볶음. 현대형은 소고기가 전형적이며 빵 안에 토마토·파슬리·양파를 넣는다. 요거트형은 별도다.')],
 [ing('i1','beef','core','소 또는 양고기의 필수 고기 선택군.',BEEF,group='meat',required=True),ing('i2','lamb','core','양고기도 허용되는 필수 선택군.',MEAT,group='meat',required=True),
 ing('i3','onion','core','서빙 조립 과정에서 빵 속 토핑으로 명시한다.',ALLIUM),ing('i4','cottonseed oil bread tomato parsley sumac red pepper','core','본문에 명시된 부분 조리 구성.'),
 ing('i5','garlic yogurt and butter sauce','variant_only','요구르틀루 탄투니의 소스이며 기본 탄투니에 합산하지 않는다.',DAIRY|ALLIUM,variant='Yoğurtlu Tantuni'),
 ing('i6','lung and beef fat','variant_only','초기 역사형 설명이며 현재 일반형 재료로 쓰지 않는다.',MEAT|BEEF,variant='historical early-to-mid-20th-century form',applicable=False)],
 '기본 탄투니의 고기 대안과 현재 조립법을 판독했다. 역사형 내장과 이름 붙은 요구르트형을 분리했다.',
 claim('supported',['s1'],'탄투니 음식 정의가 직접 있다.'),claim('supported',['s1'],'튀르키예·메르신 기원이 명시된다.'),unc=['현대형의 보통 소고기 사용은 모든 탄투니의 소고기 필수성을 뜻하지 않는다.'])

case('BTF023',[
 wiki('s1','Pakistani_cuisine','Barbecue and kebabs L308–310','샤미 케밥은 파키스탄 전역에서 먹는 케밥 종류로 명시된다.','food_facts_and_usage'),
 wiki('s2','Shami_kebab','Infobox/lead and Preparation L122–138','고기 패티로 보통 소고기, 양·닭 변형이 있고 infobox는 fish도 허용한다. 병아리콩·달걀 결착, 육류 조리 예의 마늘, 선택 양파 등을 설명한다.')],
 [ing('i1','beef','core','육류/어류 필수 선택군의 전형적 선택지.',BEEF,('s2',),group='protein',required=True),
 ing('i2','lamb or mutton','core','같은 필수 선택군의 양고기 선택지.',MEAT,('s2',),group='protein',required=True),
 ing('i3','chicken','core','닭고기 변형을 명시한다.',MEAT,('s2',),group='protein',required=True),
 ing('i4','fish','core','infobox의 meat or fish가 허용하는 어류 선택지. 본문 상세 조리법은 없다.',SEA,('s2',),group='protein',required=True),
 ing('i5','chickpeas and spices','core','패티의 명시 부분 구성.',src=('s2',)),
 ing('i6','egg','typical','도입은 결착제로 설명하나 Preparation은 may be added로 적어 필수성을 낮춘다.',EGG,('s2',)),
 ing('i7','garlic','variant_only','명시된 소/양고기 조리 예에서 사용한다. 어류형의 상세는 없다.',ALLIUM,('s2',),variant='beef/lamb preparation'),
 ing('i8','onion','optional','본문에서 반죽에 may be added; 생양파 샐러드는 별도 곁들임이다.',ALLIUM,('s2',))],
 '음식군에 명시된 고기/어류 선택지를 유지했다. 파키스탄 선택만으로 소고기형을 고정하지 않는다. 달걀의 정의·조리절 표현 차이와 마늘의 상세 조리 예 범위를 남겼다.',
 claim('supported',['s1','s2'],'샤미 케밥을 직접 확인했다.'),claim('supported',['s1','s2'],'파키스탄의 널리 먹는 요리로 설명한다.'),claim('unresolved',['s1','s2'],'현지 친숙성은 지지하지만 상세 문서는 snack/appetizer로 적는다. 점심·저녁 한 끼로서의 정확한 이용 범위는 확인하지 못했다.'),unc=['infobox의 fish와 본문의 육류 중심 설명 사이 상세 비대칭이 있다.','달걀은 도입의 결착제 설명과 may be added 표현이 달라 전형 성분으로 남겼다.'])

case('BTF024',[
 wiki('s1','Dutch_cuisine','Dinner/stamppot L456–461','케일과 감자를 섞는 부런콜 스탐폿. 베이컨·그레이비·머스터드·훈제 소시지와 내며 인기 있는 겨울 식사로 설명한다.','food_facts_and_usage'),
 wiki('s2','Rookworst','Lead and modern forms L122–132','전통 루크보르스트는 돼지고기·돼지 장이며 현대 소·닭고기형 및 소 콜라겐 케이싱도 있다.'),
 wiki('s3','Bacon','Lead L200–211','기본 베이컨은 염장 돼지고기이고 다른 동물의 베이컨은 별도 이름으로 구별한다.')],
 [ing('i1','kale and potatoes','core','섞여 있는 음식 내부의 공통 부분.'),
 ing('i2','bacon','typical','served with의 곁들임. 매쉬 내부의 필수 성분으로 보지 않는다.',PIG,('s1','s3'),variant='serving accompaniment'),
 ing('i3','rookworst','typical','곁들이는 소시지는 육상 고기이며 돼지·소 등의 종류가 있을 수 있다.',MEAT|{'P001','P002'},('s1','s2'),variant='serving accompaniment',origin='정확한 소시지 축종·케이싱은 접시마다 미확인'),
 ing('i4','gravy','typical','곁들임 그레이비의 내부 원료는 기재하지 않는다.',src=('s1',),variant='serving accompaniment',origin='육수·지방의 원료 미명시'),
 ing('i5','mustard','typical','곁들임으로 기재.',variant='serving accompaniment')],
 '이름이 가리키는 케일·감자 매쉬와 같이 내는 고기·그레이비를 분리했다. 서빙 예시를 매쉬 내부 필수 고기로 바꾸지 않았다.',
 claim('supported',['s1'],'정확한 이름의 행을 확인했다.'),claim('supported',['s1'],'네덜란드 음식과 직접 연결된다.'),claim('supported',['s1'],'인기 있는 네덜란드 음식 및 추운 날 식사라는 설명이 있다.'),unc=['그레이비 성분을 추정하지 않았다.','함께 나오는 고기를 사용자가 먹는지, 매쉬에 섞는지는 문서가 확정하지 않는다.'])

case('BTF025',[
 wiki('s1','Irish_stew','Infobox and lead L137–148','전통 양고기·양고기 노령육이며 현대에는 소고기, 염소 새끼도 사용한다. 감자·양파·파슬리가 기본, 당근 등은 선택이다.'),
 wiki('s2','Irish_cuisine','Lead L170–175; modern cuisine L385','아이리시 스튜를 대표 음식으로 소개하고 전통 요리의 인기 회복을 기술한다.','usage_only')],
 [ing('i1','lamb or mutton','core','필수 고기 선택군의 전통 선택지.',MEAT,group='meat',required=True),
 ing('i2','beef','core','현대에 흔한 대안이지만 모든 스튜에 필수는 아니다.',BEEF,group='meat',required=True),
 ing('i3','kid goat','core','문서가 허용하는 다른 고기 대안.',MEAT,group='meat',required=True),
 ing('i4','onions','core','basic ingredients에 직접 포함한다.',ALLIUM),ing('i5','potatoes and parsley','core','본문의 기본 재료.'),
 ing('i6','carrots cooking wine beer','optional','sometimes로 설명된 항목을 필수로 올리지 않는다.')],
 '고기 대안을 한 필수 OR군으로 정리했다. 아일랜드 선택으로 양고기 또는 소고기 한 종류를 고정하지 않았다.',
 claim('supported',['s1'],'아이리시 스튜 정체성이 확인된다.'),claim('supported',['s1','s2'],'아일랜드 대표 요리로 명시된다.'),claim('supported',['s1','s2'],'주요리 분류와 현대의 대표 식사·인기 설명이 있다.'),unc=['일정한 단일 레시피가 없다는 원문 경고를 보존한다.'])

case('BTF026',[wiki('s1','Zarangollo','Infobox and lead L111–120','스페인 무르시아의 달걀·주키니·양파 요리. 감자는 때때로 더하고 올리브유에 볶는다. 생선은 함께 먹는 다른 주요리다.')],
 [ing('i1','eggs','core','스크램블드에그가 음식 정의다.',EGG),ing('i2','onion','core','본문과 infobox에 명시한다.',ALLIUM),
 ing('i3','zucchini and olive oil','core','본문 조리 구성.'),ing('i4','potatoes','optional','occasionally로 적혀 있다.')],
 '달걀·채소 요리 자체만 판독했다. 곁들일 수 있는 생선 주요리를 내부 성분으로 합치지 않았다.',
 claim('supported',['s1'],'이름과 조리 정의가 일치한다.'),claim('supported',['s1'],'스페인 무르시아 연결이 명시된다.'),unc=['곁들임 주요리와 내부 성분을 구별했다.'])

case('BTF027',[wiki('s1','Chipa','Infobox/lead L125–140 and Variants L163–169','일반 치파는 치즈 풍미 빵이며 주재료표에 전분·지방·우유·달걀·치즈가 있다. 아라미로형의 돼지지방/마가린/라드, 다른 육류·양파 변형을 별도로 설명한다.')],
 [ing('i1','milk and cheese','core','명명된 일반 치즈빵의 주재료표.',DAIRY),ing('i2','egg','core','일반 주재료표가 달걀을 명시한다.',EGG),
 ing('i3','cassava starch corn starch','core','일반 주재료표의 전분.'),ing('i4','fat unspecified','uncertain','일반 주재료표 fat의 동물 유래 여부는 미명시.',MEAT,origin='종류 미명시 지방; 동물 지방 가능성은 별도 아라미로 진술로 뒷받침됨'),
 ing('i5','pork fat or lard','variant_only','아라미로의 지방 대안 중 동물성 선택지.',PIG,group='aramiro_fat',required=False,variant='chipa aramirõ'),
 ing('i6','margarine','variant_only','아라미로 지방 대안; 세부 배합은 미확인.',group='aramiro_fat',required=False,variant='chipa aramirõ'),
 ing('i7','ground meat','variant_only','chipa so’o의 속재료를 일반형에 합치지 않는다.',MEAT,variant='chipa so’o',origin='육종 미명시'),
 ing('i8','onion','variant_only','chipa chutita의 속재료이며 일반 치파 고정 성분은 아니다.',ALLIUM,variant='chipa chutita')],
 '일반 치즈빵의 주재료표와 이름 붙은 변형을 분리했다. 아르헨티나 선택만으로 파라과이 변형 하나를 고르지 않았다. 일반형과 전 음식군을 동일시하지 않는다.',
 claim('supported',['s1'],'일반 치파/치파시토의 정체성이 확인된다.'),claim('supported',['s1'],'북동 아르헨티나 기원·이름 및 미시오네스 등의 변형 이용이 명시된다.'),unc=['70여 변형을 일반 치파의 단일 레시피로 합치지 않는다.','지방 대안 문구는 세 선택지가 어디까지 연결되는지 엄밀하지 않아 돼지 성분은 가능으로 유지한다.'])

case('BTF028',[wiki('s1','Arancini','Lead L146–159; Ingredients and variations L177–185','속을 넣고 빵가루를 입혀 튀긴 시칠리아 쌀볼. 흔한 라구형은 고기·치즈, 부로형은 햄·치즈/베샤멜이며 버섯·피스타치오·가지 등 변형도 있다.')],
 [ing('i1','rice and breadcrumbs','core','일반 쌀볼 정의의 공통 구성.'),
 ing('i2','meat ragù','variant_only','흔한 al ragù 속재료. 육종은 특정하지 않는다.',MEAT,variant='al ragù',origin='meat/mince의 축종 미명시'),
 ing('i3','mozzarella or caciocavallo','variant_only','라구형의 치즈 대안.',DAIRY,variant='al ragù'),
 ing('i4','prosciutto','variant_only','도입의 al burro 속재료.',PIG,variant='al burro'),
 ing('i5','butter mozzarella or béchamel','variant_only','부로형에 명시된 유제품 선택지. 베샤멜 내부를 별도로 확장하지 않는다.',DAIRY,variant='al burro'),
 ing('i6','mushrooms pistachios or aubergine','variant_only','서로 다른 특제 변형의 속재료.',variant='ai funghi / al pistacchio / alla norma')],
 '일반 아란치니는 여러 속재료를 가진 음식군이다. 라구형·부로형을 이름에 없는 고정 선택으로 만들지 않았고 모든 변형을 동시에 합산하지 않았다.',
 claim('supported',['s1'],'명명된 쌀볼 음식군이 직접 설명된다.'),claim('supported',['s1'],'이탈리아·시칠리아 연결이 명시된다.'),unc=['명시된 부분 구성 외 달걀 코팅·육수 등을 추정하지 않았다.','고기 라구만으로 소고기·돼지고기를 특정할 수 없다.'])

case('BTF031',[wiki('s1','Georgian_cuisine','Salads row L355, surrounding rows L352–360','정확한 샐러드 행은 오이·토마토·조지아 허브·잎채소·카헤티안 오일이며 호두 소스를 때때로 함께 먹는다고 한다. 이웃 봄 샐러드의 달걀은 별도다.')],
 [ing('i1','cucumber tomato Georgian herbs greens and Kakhetian oil','core','해당 명명 행의 부분 배합. 허브·잎채소를 특정 파속 식물로 바꾸지 않는다.'),
 ing('i2','walnut sauce','optional','sometimes eaten with의 선택 소스. 내부 조미료를 추정하지 않는다.',origin='소스 세부 배합 미명시')],
 'L355의 정확한 행을 찾았다. 인접 샐러드의 달걀과 다른 조지아 소스의 마늘을 전용하지 않았다.',
 claim('supported',['s1'],'영문·조지아어 명명 행이 일치한다.'),claim('supported',['s1'],'조지아 샐러드 목록의 직접 명명이다.'),unc=['허브·잎채소·호두 소스 내부는 더 구체적으로 명시되지 않는다.','9개 unknown은 모든 원료의 부재를 뜻하지 않는다.'])

case('BTF036',[
 wiki('s1','Maharashtrian_cuisine','Seafood L243–244 and Special dishes/Seafood L323–342','봄베이덕은 생선 종류이며 Bombay duck fry를 인기 있는 콘칸 해산물 음식에 열거한다. 조리 배합은 없다.','food_facts_and_usage'),
 wiki('s2','Bombay_duck','Taxonomy/lead L137–156','Bombay duck은 Harpadon nehereus라는 어류다.')],
 [ing('i1','Bombay duck fish','core','정확한 튀김 음식명이 지정한 생선이며 식문화 문서도 어종임을 확인한다.',SEA,('s1','s2'))],
 '인기 음식 목록의 정확한 fry 항목과 어종을 확인했다. 생선의 역사적 말린 조미료형은 현재 튀김 배합으로 가져오지 않는다.',
 claim('supported',['s1','s2'],'Bombay duck fry라는 정확한 음식과 어류 정체성을 확인했다.'),claim('supported',['s1'],'인도 마하라슈트라·콘칸 음식으로 직접 연결된다.'),claim('supported',['s1'],'콘칸 지역의 인기 해산물 음식으로 직접 열거된다.'),unc=['튀김옷·기름·향신료·소스의 조리 구성이 없다.'],false_opts={o:('insufficient_composition','정확한 생선 튀김은 확인했지만 목록과 어종 설명만으로 튀김옷·지방·양념의 해당 조건을 평가할 조리 구성을 읽을 수 없었다. 부재로 보지 않는다.') for o in ('E005','P001','P002','P008')})

case('BTF038',[
 wiki('s1','Wat_(food)','Overview L136–151 and Misir wat L154–158','일반 왓의 고기·정제 버터 설명과 별개로 미시르 왓은 붉은 렌틸콩·마늘·양파·향신료의 비건 스튜라고 명시한다.','food_facts_and_usage'),
 source('s2','https://www.metrosouth.health.qld.gov.au/__data/assets/pdf_file/0024/470247/cookbook-chapter-5-main-meals.pdf','Printed p90/PDF page7, Notes L225–232','호주 퀸즐랜드 Metro South Health의 Healthy New Communities 요리 자료가 미시르 왓을 에티오피아·에리트레아의 흔한 음식이라고 설명한다. 이 사용 진술만 적용했다.','usage_only')],
 [ing('i1','split red lentils and spices','core','Misir wat 하위절의 명시 재료.'),ing('i2','garlic and onion','core','정확한 하위절이 둘 다 명시한다.',ALLIUM)],
 '렌틸콩 미시르 왓의 하위절에 한정했다. 일반 왓이나 도로 왓의 고기·달걀·정제 버터를 자동 상속하지 않았다. 보건기관 레시피는 현지 이용에만 썼다.',
 claim('supported',['s1'],'정확한 Misir wat 하위절을 확인했다.'),claim('supported',['s1','s2'],'에티오피아 음식 연결을 직접 확인했다.'),claim('supported',['s1','s2'],'비건 요리로 인기와 단식기 수요, 에티오피아의 흔한 음식이라는 사용 진술이 있다.'),unc=['비건이라는 설명도 실제 업소 전체 원료 확인 또는 안전 판정으로 바꾸지 않는다.'])

case('BTF040',[
 wiki('s1','Feteer_meshaltet','Infobox/lead L115–124','프티르 메샬테트는 얇은 반죽과 기를 여러 겹 쌓는 이집트 페이스트리다. 단맛·짠맛 곁들임을 내며 속을 채운 feteer는 구별한다.'),
 wiki('s2','Ghee','Lead/description L187–192','기는 우유 버터로 만드는 정제 버터다.')],
 [ing('i1','flour dough','core','여러 겹 반죽이 음식 정의다.'),ing('i2','ghee','core','본문에 반죽과 함께 층을 이루는 성분으로 직접 명시한다.',DAIRY,('s1','s2')),
 ing('i3','honey','optional','단맛 곁들임으로 찍어 먹는 선택지.',HONEY,variant='sweet accompaniment'),
 ing('i4','cheese','optional','짠맛 곁들임이며 속을 채운 음식과 구별한다.',DAIRY,variant='savory accompaniment'),
 ing('i5','molasses jam olives torshi','optional','다른 명시 곁들임. 토르시 내부를 추정하지 않는다.',variant='accompaniments')],
 'plain feteer meshaltet의 반죽·기 층을 확인했다. 속을 채운 feteer 가족을 이 정확한 이름에 합치지 않았다.',
 claim('supported',['s1'],'정확한 메샬테트와 채운 feteer의 차이를 원문이 명시한다.'),claim('supported',['s1'],'이집트 기원·전통 요리라고 명시한다.'),unc=['곁들임은 내부 고정 배합으로 보지 않는다.'])

case('BTF052',[
 wiki('s1','Cuisine_of_Quebec','Main courses L257/L278 and Fast food L327','피자게티는 퀘벡 패스트푸드·가족식당의 흔한 세트 식사다.','food_facts_and_usage'),
 wiki('s2','Pizza-ghetti','Redirect to Pizza in Canada, Pizza-ghetti L197–204','일반 피자 조각과 토마토 소스 스파게티 세트가 기본 설명. 몬트리올의 다른 변형은 스파게티를 모차렐라 밑의 피자 토핑으로 쓴다.','food_facts_and_usage')],
 [ing('i1','pizza slice','core','기본 세트의 한 부분이나 피자 배합은 구체화하지 않는다.',src=('s2',),origin='도우·치즈·토핑 배합 미명시'),
 ing('i2','spaghetti with tomato-based sauce','core','기본 세트의 다른 부분. 소스 내부를 추정하지 않는다.',src=('s2',),origin='소스·파스타 배합 미명시'),
 ing('i3','mozzarella','variant_only','몬트리올의 피자 위 스파게티 변형에서 명시된 치즈.',DAIRY,('s2',),variant='spaghetti topping under mozzarella')],
 '기본 세트와 스파게티를 피자 위에 얹는 변형을 분리했다. 기본 피자·토마토 소스만으로 치즈·고기·마늘의 존재를 추정하지 않았다.',
 claim('supported',['s1','s2'],'명명된 세트 음식의 정체성이 확인된다.'),claim('supported',['s1','s2'],'퀘벡 및 캐나다 연결이 직접적이다.'),claim('supported',['s1','s2'],'흔한 가족식당·패스트푸드 메뉴라는 설명이 직접 있다.'),unc=['기본 세트의 복합 식품 배합이 없어 특정 육류·달걀·파속의 존재와 부재를 모두 판정할 수 없다.'],false_opts={o:('insufficient_composition','기본 세트의 피자·파스타·소스 내부 배합이 제시되지 않아 이 옵션에 필요한 원료 판독을 끝낼 수 없다. 다른 피자 종류의 토핑을 옮기지 않았다.') for o in ('E002','E003','E005','P001','P002','P003','P008')})

case('BTF058',[
 wiki('s1','Brazilian_cuisine','Popular dishes row L271','밀가루·달걀흰자를 입힌 튀긴 고기에 치즈와 토마토 소스를 올린다. 파르메산·모차렐라 표현은 대체 관계로 읽어 특정 치즈를 고정하지 않는다.','food_facts_and_usage'),
 wiki('s2','Parmigiana','International variations L166','브라질의 beef steak parmegiana를 정확히 bife à parmegiana라고 부른다.'),
 wiki('s3','Bife_%C3%A0_parmegiana','Lead L110–112','상파울루 기원 및 브라질 전역의 인기 요리라고 설명한다. 별도 이 문서의 조리 진술에는 모차렐라·햄·파르메산이 함께 나온다.','food_facts_and_usage')],
 [ing('i1','beef steak','core','교차 문서가 정확한 bife 이름을 beef steak로 직접 정의한다.',BEEF,('s1','s2')),
 ing('i2','egg whites','core','선택한 명명 조리형의 빵가루옷에 명시한다.',EGG,('s1',)),
 ing('i3','cheese (Parmesan or mozzarella)','core','포괄 치즈는 명시된다. 특정 종류의 동시 필수성을 주장하지 않는다.',DAIRY,('s1',)),
 ing('i4','wheat flour tomato sauce oregano','core','주어진 범위에 해당하는 기재 부분 배합.',src=('s1',)),
 ing('i5','ham','variant_only','별도 상세 문서의 햄 추가 조리 진술. 주어진 표의 배합에 필수로 합치지 않는다.',PIG,('s3',),variant='dedicated article ham-topped composition')],
 '주어진 치즈·토마토 소스 조리형의 핵심 구성은 확인했다. 특정 치즈의 OR 문구와 별도 상세 문서의 햄 추가형은 분리했다. 정확한 bife 명칭의 소고기 정의는 교차 읽었다.',
 claim('supported',['s1','s2','s3'],'정확한 이름의 음식과 beef steak 의미를 확인했다.'),claim('supported',['s1','s3'],'브라질·상파울루 기원이 직접 명시된다.'),claim('supported',['s1','s3'],'인기 음식 목록 및 브라질 전역의 popularized 설명이 있다.'),unc=['원래 표와 상세 문서는 치즈·햄 구성 진술이 다르다. 햄은 가능 변형으로 남겼다.','치즈의 응고제와 토마토 소스 내부는 미확인이다.'])

case('BTF060',[
 wiki('s1','Birnen,_Bohnen_und_Speck','Infobox/lead/Ingredients L118–131','배·콩·슈페크 스튜이며 북독일 여러 주에서 인기 있고 주로 8–9월에 먹는다. 감자는 지역 가정 조리에서 더한다.','food_facts_and_usage'),
 wiki('s2','Speck','Lead L120','독일의 슈페크는 고기가 붙거나 붙지 않은 절인 돼지지방이라고 구분한다.')],
 [ing('i1','speck pork fat/bacon','core','음식명·정의의 필수 스페크이며 독일 문맥의 돼지 유래를 직접 확인한다.',PIG,('s1','s2')),
 ing('i2','pears and beans','core','음식 정의의 공통 구성.'),ing('i3','potatoes','typical','북독일 시골 주방에서 더하는 성분이며 이름의 세 기본 성분과 구별한다.')],
 '배·콩·독일 슈페크 스튜의 정확한 부분 구성을 확인했다. 다른 나라 슈페크 의미를 독일 스튜의 선택지로 옮기지 않았다.',
 claim('supported',['s1','s2'],'명명된 스튜와 독일 슈페크 성분이 확인된다.'),claim('supported',['s1'],'북독일 여러 주가 직접 명시된다.'),claim('supported',['s1'],'해당 주에서 인기 및 8–9월 식사 이용을 설명한다.'),unc=['양념·육수의 세부 배합은 미명시다.'])

case('BTF020',[
 wiki('s1','Australian_cuisine','Take-away and convenience foods L334–345','호주 햄버거는 구운 소고기 패티·상추·토마토·빵·소스로 정의된다. 베이컨·치즈·양파·달걀·비트·파인애플은 추가 옵션이다.','food_facts_and_usage'),
 wiki('s2','Bacon','Lead L200–211','기본 베이컨은 돼지고기 제품이며 다른 동물의 제품은 구별된 이름을 쓴다.')],
 [ing('i1','beef patty','core','호주 햄버거의 정의에 직접 명시한다.',BEEF),
 ing('i2','bread lettuce tomato','core','기본 구성.'),ing('i3','tomato sauce or barbecue sauce','core','기본 소스 대안이며 내부 원료는 미명시.',origin='복합 소스 배합 미확인'),
 ing('i4','bacon','optional','common options to add의 추가 선택 성분.',PIG,('s1','s2')),
 ing('i5','cheese','optional','추가 옵션.',DAIRY),ing('i6','fried onion','optional','추가 옵션.',ALLIUM),ing('i7','fried egg','optional','추가 옵션.',EGG),
 ing('i8','beetroot and pineapple','optional','추가 옵션.')],
 '정확한 Australian hamburgers 문장을 직접 읽었다. 소고기 패티 기본형과 common options to add를 구별하고 달걀·치즈·양파를 필수로 올리지 않았다.',
 claim('supported',['s1'],'호주 햄버거의 구체 정의가 있다.'),claim('supported',['s1'],'호주 고유 햄버거와 미국 체인형의 차이를 설명한다.'),claim('supported',['s1'],'호주의 피시앤칩스 가게에서 주로 파는 테이크아웃 음식이라는 직접 진술이 있다.'),unc=['기본 소스·빵 내부의 모든 재료는 미확인이다.'])

case('BTF047',[wiki('s1','Tochitur%C4%83','Infobox/lead and varieties L114–120','돼지고기를 자체 지방에 조리는 루마니아 음식이며 지역에 따라 소·양·닭고기도 가능하다. 토마토 소스 유무형, 내장·베이컨·소시지 전통형과 달걀·양젖치즈 곁들임을 구분한다.','food_facts_and_usage')],
 [ing('i1','pork','core','도입의 돼지고기형과 뒤의 지역 대안을 함께 보존한다.',PIG,group='meat',required=True),
 ing('i2','beef','core','지역별로 사용할 수 있는 고기 대안.',BEEF,group='meat',required=True),
 ing('i3','lamb','core','지역별로 사용할 수 있는 고기 대안.',MEAT,group='meat',required=True),
 ing('i4','chicken','core','지역별로 사용할 수 있는 고기 대안.',MEAT,group='meat',required=True),
 ing('i5','pork fat','variant_only','토마토 소스 없는 전통형의 명시 지방.',PIG,variant='without tomato sauce'),
 ing('i6','offal bacon and smoked sausage','variant_only','전통형의 내장·가공육. 내장과 소시지 축종은 별도로 확정하지 않는다.',MEAT|{'P001'},variant='traditional organ-and-sausage form',origin='일부 고기의 종은 미명시; bacon만 돼지 분류'),
 ing('i7','over-easy egg','typical','전통적으로 served with인 별도 곁들임.',EGG,variant='serving accompaniment'),
 ing('i8','sheep cheese','typical','폴렌타와 함께 내는 치즈이며 스튜 내부와 구별한다.',DAIRY,variant='serving accompaniment'),
 ing('i9','tomato sauce','optional','유무의 두 형태를 문서가 구분한다.'),ing('i10','mămăligă','typical','별도 곁들임.',variant='serving accompaniment')],
 '루마니아 선택만으로 지역 고기형 하나를 고르지 않았다. 공통 필수 육류 OR와 토마토 유무 변형, 내장형, 달걀·치즈 곁들임을 분리했다.',
 claim('supported',['s1'],'정확한 음식 정의와 여러 지역형이 확인된다.'),claim('supported',['s1'],'루마니아와 그 지역형을 직접 설명한다.'),claim('supported',['s1'],'토마토 소스형이 가장 흔하고 대부분 식당에서 준비된다는 직접 진술이 있다.'),unc=['선택 국가만으로 pork-only 또는 beef-only 변형을 확정하지 않는다.','마늘·양파는 이 문서에 명시되지 않는다.'])

# Validate only against supplied schema and blind assignment packet; never open app data.
result=dict(auditId=packet['auditId'],packet='c',reader='Codex blind reader C',completedAt='2026-11-04',cases=rows)
assert len(rows)==22 and Counter(x['assignmentRole'] for x in rows)=={'primary':20,'overlap_quality_check':2}
assert {x['caseId'] for x in rows}=={x['caseId'] for x in packet['cases']}
for c in rows:
 assert set(c['options'])==set(OP)
 sids={x['sourceId'] for x in c['sources']}; iids={x['ingredientId'] for x in c['ingredients']}
 assert len(iids)==len(c['ingredients'])
 for i in c['ingredients']:assert set(i['sourceIds'])<=sids
 for o in c['options'].values():
  assert set(o['sourceIds'])<=sids and set(o['ingredientIds'])<=iids
  assert o['assessable'] or (o['expected']=='unknown' and o['unassessableReason']!='none')
  assert o['expected']=='unknown' or o['ingredientIds']
try:
 import jsonschema
 jsonschema.Draft202012Validator(json.loads((P/'output_schema.json').read_text())).validate(result)
 validation='jsonschema Draft202012Validator 통과'
except ModuleNotFoundError:
 # The provided schema uses only these simple validation keywords.
 # Check every declared field recursively without depending on an external package.
 def validate_schema(value,schema,path='$'):
  kinds={'object':dict,'array':list,'string':str,'boolean':bool,'null':type(None)}
  if 'type' in schema:
   types=schema['type'] if isinstance(schema['type'],list) else [schema['type']]
   assert any(isinstance(value,kinds[t]) for t in types), (path,'type',types)
  if 'const' in schema:assert value==schema['const'],(path,'const')
  if 'enum' in schema:assert value in schema['enum'],(path,'enum')
  if isinstance(value,dict):
   for k in schema.get('required',[]):assert k in value,(path,'required',k)
   props=schema.get('properties',{})
   if schema.get('additionalProperties') is False:assert set(value)<=set(props),(path,'additionalProperties')
   for k,v in value.items():
    if k in props:validate_schema(v,props[k],path+'.'+k)
  if isinstance(value,list) and 'items' in schema:
   for n,v in enumerate(value):validate_schema(v,schema['items'],path+'['+str(n)+']')
 validate_schema(result,json.loads((P/'output_schema.json').read_text()))
 validation='제공 schema의 type/required/const/enum/items/properties/additionalProperties 전항목 재귀 검증 통과 (외부 jsonschema 패키지 없음)'
out=P/'audit_c_reference.json'
out.write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
counts=Counter(o['expected'] for c in rows for o in c['options'].values())
unassessable=[(c['caseId'],k,v['unassessableReason']) for c in rows for k,v in c['options'].items() if not v['assessable']]
print(validation)
print('cases',len(rows),'roles',dict(Counter(x['assignmentRole'] for x in rows)))
print('options',dict(counts),'unassessable',unassessable)
print('SHA256',hashlib.sha256(out.read_bytes()).hexdigest())
