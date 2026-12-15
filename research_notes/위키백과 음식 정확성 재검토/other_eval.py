"""Review existing FALSE only after manual claim-level source assessment.
This is a transparent research crosswalk, not a runtime dietary rule engine.
It does not use editorial ingredient groups, infer compound contents, or emit TRUE.
"""
def ns(s):return set(s.split('|'))
MAMMAL=ns('beef|beef steak|ground beef|beef patty|veal|pork|pork chop|salt pork|salted pork|pork rind|pork skin|pork bones|cow feet|cow skin|cow tripe|cow trotters|lamb|lamb chop|lamb intestine|lamb liver|lamb offal|lamb stomach|lamb tail or flank|sheep intestines|sheep meat|sheep tripe|mutton|goat meat|camel meat|alpaca|llama|guinea pig|rabbit|squirrel|lamb or beef|beef or lamb|cow or sheep head|venison or beef|lamb or mutton')
POULTRY=ns('chicken|chicken breast|chicken blood|chicken gizzard|chicken hearts|chicken liver|pulled chicken|hen|duck|pigeon|turkey')
GENERIC_BODY=ns('meat|minced meat|dried meat|smoked meat|offal|intestines|tripe|heart|liver|tongue|steak')
FISH=ns('fish|raw fish|mullet|mullet fish|dried fish|smoked dried fish|salted cod|sardine|snoek|tuna|whitebait')
CRUST=ns('shrimp|dried shrimp|crayfish|dried crayfish|crayfish powder|crab meat|lobster meat|shrimp or crayfish')
MOLL=ns('clams|cuttlefish|oyster|mussel')
EGG=ns('egg|eggs|egg white|egg whites|egg yolk|boiled chicken eggs|boiled egg|fried egg|hard-boiled egg|poached egg|egg-based topping')
MILK=ns('milk|condensed milk|sweetened condensed milk|evaporated milk|sour milk|buttermilk')
DAIRY=MILK|ns('milk or cream|cream|reduced cream|whipped cream|butter|clarified butter|ghee|cheese|cream cheese|fresh cheese|Swiss cheese|provolone cheese|queso fresco|queso panela|queijo coalho|mozzarella|yogurt|sour cream|feta|blue cheese')
ANIMALFAT=ns('animal fat|lard|pork lard|pork fat|bacon fat|caul fat|pork sausage drippings')
# Explicit OR bundles whose members are all inside these existing predicates.
ALLBODY_OR=ns('meat or seafood|meat and/or seafood|meat or shellfish|fish or shellfish|shrimp or fish|beef, lamb or chicken|beef, lamb, goat, ram or chicken|chicken or pork|chicken, turkey, beef, lamb or fish')
LANDBODY_OR=ns('beef, lamb or chicken|beef, lamb, goat, ram or chicken|chicken or pork')
BODY=MAMMAL|POULTRY|GENERIC_BODY|FISH|CRUST|MOLL|ANIMALFAT|ALLBODY_OR
NUTS=ns('almond|almonds|walnut|pecan|pistachios')
WHEAT=ns('wheat|wheat flour|wheat dough|durum wheat semolina')
ALLIUM=ns('onion|onions|red onion|dried onion|fried onion|fried onions|grilled onion|garlic')
CHILI=ns('chili|chili pepper|chili peppers|chilies|chili flakes|chili powder|dried chili|green chili|red chili|habanero|jalapeno|jalapeños|chipotle|guajillo chili|pasilla chili|aji|aji pepper|aji amarillo|ají amarillo|aji panca|aji mirasol|green aji|rocoto|rocoto pepper|chiltepin|yellow chili')
ROOTS=ns('potato|potatoes|mashed potato|dehydrated potato|white potato|yellow potatoes|sweet potato|sweet potato flour|cassava|cassava flour|cassava meal|cassava puree|cassava starch|dried cassava flour|grated cassava|manioc flour|yam|yam flour|carrot|beet|beetroot|onion|onions|red onion|dried onion|fried onion|fried onions|grilled onion|garlic|ginger')

def matches(op,profile,name):
 # Name sets were manually scoped to the existing profile text; no diagnosis rules.
 if op=='E001':return name in BODY|EGG|DAIRY|{'honey'}
 if op=='E002':return name in BODY
 if op=='E003':return name in BODY|EGG
 if op=='E004':return name in BODY|DAIRY
 if op=='E005':return name in MAMMAL|POULTRY|LANDBODY_OR
 if op=='A001':
  return name in (MILK if profile=='REF2_045' else (ns('milk|cream|butter|milk or cream|condensed milk|sweetened condensed milk|evaporated milk') if profile=='REF_A001_v1' else DAIRY))
 if op=='A002':return name in EGG
 if op=='A003':return name in ns('peanut|peanuts|groundnut|groundnut paste|ground peanut cake')
 if op=='A004':return name in (ns('almond|almonds|walnut') if profile=='REF3_047' else NUTS)
 if op=='A006':return name in WHEAT or (profile=='REF3_048' and name=='semolina')
 if op=='A007':return name in FISH
 if op=='A008':return name in CRUST
 if op=='A009':return name in MOLL
 if op=='A010':return name=='sesame'
 if op=='A011':return name=='mustard seed'
 if op=='A012':return name=='celery'
 if op=='A015':return name in MAMMAL|{'lard','pork lard','pork fat'}
 if op=='P001':return name in (ns('pork|pork chop|salt pork|salted pork') if profile=='REF_P001_v1' else ns('pork|pork chop|pork rind|pork skin|salt pork|salted pork|pork fat|pork lard|lard|pork bones|pork sausage drippings'))
 if op=='P002':return name in (ns('beef|beef steak|ground beef|beef patty|veal') if profile=='REF_P002_v1' else ns('beef|beef steak|ground beef|beef patty|veal|cow feet|cow skin|cow tripe|cow trotters'))
 if op=='P003':return name in FISH|CRUST|MOLL
 if op=='P005':return name in {'red wine','port wine'}
 if op=='P008':return name in ALLIUM or (profile=='REF2_044' and name in {'scallion','chive'})
 if op=='P009':return name in CHILI
 if op=='P016':return name in ROOTS
 return False

def assess(e,original,assessments,identity_status,source_unavailable=False):
 matched=[]
 if identity_status in ['supported','corrected']:
  for a,ia in zip(original,assessments):
   if ia['status'] not in ['supported','corrected'] or ia.get('proposed_presence',a['presence'])!='core':continue
   # A semantic change to a label needs a separate profile adjudication.
   if ia.get('proposed_name_en',a['name_en'])!=a['name_en']:continue
   if matches(e['option_id'],e['reference_profile_id'],a['name_en']):matched.append(a['ingredient_assertion_id'])
 if matched:
  return {'decision':'retain','reason_ko':'새로 읽은 Wikipedia 본문에서 이 한정 구성의 core 원료를 확인하고 기존 고정 참조 프로필의 명시 원료 배제 범위와 직접 대조했다. 조합 식품의 하위성분이나 실제 업소·임상 적합성은 추론하지 않았다.','matched_ingredient_assertion_ids':matched}
 if source_unavailable:
  return {'decision':'not_reassessed','reason_ko':'현재 원문 접근 또는 본문 확보 실패로 기존 FALSE의 근거를 새로 재평가하지 못했다. 원본은 삭제하지 않으며 현재 적용은 보류한다.','matched_ingredient_assertion_ids':[]}
 return {'decision':'downgrade_to_unknown','reason_ko':'이번 읽기 범위에서는 정체성·core 포함 범위와 기존 프로필의 직접 원료 연결을 모두 재확인한 충돌 원료가 없다. 선택/전형/변형 재료 또는 미확인 복합재료 하위성분으로 FALSE를 유지하지 않는다. 자료 부족에 따른 UNKNOWN 제안이며 적합 판정이 아니다.','matched_ingredient_assertion_ids':[]}
