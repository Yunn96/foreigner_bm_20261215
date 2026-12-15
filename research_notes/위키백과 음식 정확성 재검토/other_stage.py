import re
def names(s): return set(s.split('|'))
ALIAS={'almonds':'almond','beans':'bean','black beans':'black bean','black olives':'black olive','black-eyed peas':'black-eyed pea','chickpeas':'chickpea','chilies':'chili pepper','chili peppers':'chili pepper','chili':'chili pepper','cocoa powder':'cocoa','egg whites':'egg white','eggs':'egg','fava beans':'fava bean','french fries':'French fries','groundnut':'peanut','groundnut paste':'peanut paste','lentils':'lentil','maize':'corn','maize flour':'corn flour','maize meal':'cornmeal','manioc flour':'cassava flour','manioc leaves':'cassava leaves','mullet fish':'mullet','olives':'olive','onions':'onion','peanuts':'peanut','potatoes':'potato','raisins':'raisin','sweetcorn':'sweet corn','tomatoes':'tomato','ají amarillo':'aji amarillo','jalapeños':'jalapeno','powdered sugar':'icing sugar','kumara':'sweet potato'}
DIRECT={
'legumes':names('bean|beans|black bean|black beans|black-eyed pea|black-eyed peas|black-eyed peas or cowpeas|boiled bean|brown lentils|chickpea|chickpeas|dry bean|fava bean|fava beans|ground chickpeas or broad beans|lentil|lentils|lima bean|locust bean|locust beans|pea|peas|peeled beans|pinto bean|red beans|split red lentils|sprouted fava beans|sugar beans|peanut|peanuts|groundnut|groundnut paste|ground peanut cake|bambara nut flour'),
'nuts_and_seeds':names('almond|almonds|egusi seeds|ground nuts|kangaroo grass seed|locally gathered seeds|nuts|ogbono seed|pecan|pistachios|pumpkin seed|safflower kernel|seeds|sesame|spinifex seed|toasted nuts|walnut|wattleseed'),
'vegetables':names('Aponogeton distachyos flowers|Ethiopian mustard greens|baobab leaves|beet|beetroot|bell pepper|cabbage|carrot|celery|chive|cocoyam leaves|collard greens|cucumber|eggplant|fresh red peppers|garlic|gomen greens|green bean|green bell pepper|heart of palm|jambu|jute leaves|kale|leaf vegetable|leafy greens|lettuce|mallows|manioc leaves|mashed pumpkin|nopales|oha leaves|okazi leaves|okra|onion|onions|preserved vegetables|pickled vegetable|puha|pumpkin|pumpkin leaves|radish|red onion|salad greens|sauerkraut|scallion|spinach|squash|tomato|tomatoes|unripe tomato|ugu leaves|utazi leaves|uziza leaves|vegetables|watercress|waterleaf|wild leafy greens|wild spinach|winter squash|zucchini'),
'fruits':names('apple|apricot|avocado|black olive|black olives|caper|cherry|citrus juice|coconut|coconut flakes|coconut milk|desiccated coconut|dried apricot|dried fruit|dried peach|fruit|grape|ground coconut|guava|key lime juice|lemon|lemon juice|lime|lime juice|naranjilla|olive|olives|orange|palm fruit|palm fruit pulp|pineapple|pomegranate|preserved lemon|quince|raisin|raisins|raisins or sultanas|ripe banana|tamarind'),
'herbs_and_spices':names('aji|aji amarillo|aji mirasol|aji panca|aji pepper|ají amarillo|anise|annatto|aromatics|bay leaf|black pepper|cardamom|cayenne pepper|chili|chili flakes|chili pepper|chili peppers|chili powder|chilies|chiltepin|chipotle|cilantro|cinnamon|clove|coriander|cumin|dried chili|ehuru|epazote|fennel|fenugreek|fenugreek seed|ginger|green aji|green chili|guajillo chili|habanero|herbs|hot chili and cayenne|hot red pepper|huacatay|jalapeno|jalapeños|marjoram|mint|mirasol pepper|mustard seed|nutmeg|oregano|paprika|parsley|pasilla chili|peppercorn|pimento|poblano pepper|red chili|red pepper|rocoto|rocoto pepper|saffron|scent leaf|spices|sweet and hot peppers|thyme|turmeric|unripe pepper|vanilla|yellow chili'),
'fish':names('fish|dried fish|mullet|mullet fish|raw fish|salted cod|sardine|smoked dried fish|snoek|tuna|whitebait'),
'crustaceans':names('crab meat|crayfish|crayfish powder|dried crayfish|dried shrimp|lobster meat|shrimp|shrimp or crayfish'),
'molluscs':names('clams|cuttlefish|mussel|oyster'),
'poultry':names('chicken|chicken blood|chicken breast|chicken gizzard|chicken hearts|chicken liver|duck|hen|pigeon|pulled chicken|turkey'),
'meat':names('alpaca|bacon|beef|beef or lamb|beef patty|beef steak|beef, beef jerky or chorizo|camel meat|chalona|charqui|chicharron|chorizo|corned beef|cow feet|cow or sheep head|cow skin|cow tripe|cow trotters|deli meats|dried meat|goat meat|ground beef|guinea pig|ham|ham or sausage|hamburger patty|heart|intestines|kefta|lamb|lamb chop|lamb intestine|lamb liver|lamb offal|lamb or beef|lamb or mutton|lamb stomach|lamb tail or flank|liver|llama|meat|minced meat|mutton|offal|polony|pork|pork bones|pork chop|pork rind|pork skin|rabbit|salt pork|salted pork|sausage|sausage meat|sheep intestines|sheep meat|sheep tripe|smoked meat|squirrel|steak|tongue|tripe|veal|venison or beef'),
'eggs':names('boiled chicken eggs|boiled egg|egg|egg white|egg whites|egg yolk|egg-based topping|fried egg|hard-boiled egg|poached egg'),
'dairy':names('Swiss cheese|ayibe cheese|blue cheese|buttermilk|cheese|condensed milk|cream|cream cheese|crema|evaporated milk|feta|fresh cheese|milk|milk or cream|mozzarella|provolone cheese|queijo coalho|queso fresco|queso panela|reduced cream|sour cream|sour milk|sweetened condensed milk|whipped cream|yogurt'),
'fats_and_oils':names('animal fat|bacon fat|butter|caul fat|clarified butter|cooking oil|fat|frying oil|ghee|hydrogenated coconut oil|lard|lard or vegetable shortening|margarine or butter|niter kibbeh|oil|oil, shortening or lard|olive oil|palm oil|pork fat|pork lard|pork sausage drippings|red palm oil|seed oil|shortening|vegetable oil|vegetable or palm oil'),
'sweeteners':names('brown sugar|caramel|caster sugar|chancaca syrup|golden syrup|honey|icing sugar|molasses|powdered sugar|sugar|sugar syrup'),
'beverages_and_alcohol':names('beer|chicha|port wine|red wine|sherry'),
'fungi':names('mushrooms|yeast'),
'other':names('baking powder|baking soda|kaun|leavening agent|plant ash|potash|salt|sea salt|water'),
}
GRAIN=re.compile(r'(^| )(flour|meal|starch|corn|maize|rice|wheat|barley|millet|oats|sorghum|grain|cassava|potato|potatoes|kumara|yam|cocoyam|enset|plantain|bread|dough|pasta|noodles|vermicelli|pastry|tortilla|biscuit|cracker|pancake|dumpling|chips|fries|hominy|samp|semolina|teff|olluco)( |$)')
COMPOSITE=re.compile(r'(sauce|soup|dressing|marinade|gravy|stock|broth|paste|chutney|vinegar|salsa|ketchup|seasoning|icing|meringue|custard|jam|cake|chocolate|sprinkles|candy|sweets|marshmallow|praline)')
SPICE_MIX=names('awaze|berbere|curry|curry paste|curry powder|harissa|inamona|mitmita|mole negro|mustard|ras el hanout|shito|soy sauce|tucupi|yaji|mayonnaise|chimichurri|guacamole|atchar')
FORMS=names('boiled|canned|cracked|crushed|crustless|dehydrated|desiccated|dried|dry|fresh|fried|grated|grilled|ground|hard-boiled|hydrogenated|mashed|minced|nixtamalized|peeled|pickled|poached|powdered|preserved|puffed|pulled|raw|refried|ripe|roasted|rolled|salted|smoked|split|sprouted|sweetened|toasted|unripe|whipped')
def stage(a,ia,food_id):
 raw=a['name_en'];low=raw.lower();normal=ia.get('proposed_name_en',ALIAS.get(raw,raw));group=None
 for g,ns in DIRECT.items():
  if raw in ns:group=g;break
 compound=bool(COMPOSITE.search(low)) or raw in SPICE_MIX
 alternative=bool(re.search(r'\bor\b|and/or',low))
 if group is None:
  if compound:group='composite_sauces_and_seasonings' if re.search(r'(sauce|soup|dressing|marinade|gravy|stock|broth|chutney|vinegar|salsa|ketchup|seasoning)',low) or raw in SPICE_MIX else 'mixed_or_unspecified'
  elif GRAIN.search(low) or raw in names('black chuno|gari|garri cassava flour|injera|kitcha|eish baladi|pap|dry pap|tapioca gum|wassa|starches|starchy tuber|couscous'):group='grains_and_starches'
  else:group='mixed_or_unspecified'
 if raw in names('batter|dough|flour|flour coating|flour dough|roasted flour|flour and water thickener|filling|meat and/or seafood|meat or seafood|meat or shellfish|fish or shellfish|shrimp or fish|legumes, roots or nuts|white meat|pepper|thickener|custard or ice cream|meat pie|salad|stew|farofa|gbegiri|ewedu soup|beef, lamb or chicken|beef, lamb, goat, ram or chicken|chicken or pork|chicken, turkey, beef, lamb or fish|doner kebab meat'):group='mixed_or_unspecified'
 form=[w for w in re.findall(r'[a-z-]+',low) if w in FORMS]
 if ia.get('proposed_form'):form.append(ia['proposed_form'])
 # An editorial label, never a claim that a compound contains a particular allergen.
 unresolved=compound or alternative or group in ['mixed_or_unspecified','other'] or raw in names('kaun|achi|chalona|charqui|cocoyam|quince|wassa|ugba|pepper|coriander|tapioca gum|oil|cooking oil|frying oil|seed oil|vegetable oil|fat|animal fat|meat|minced meat|fish|seafood|bread|breadcrumbs|pastry|pasta|vermicelli|noodles|semolina|couscous') or bool(ia.get('translation_link_hold'))
 status='needs_review' if unresolved else ('proposed_alias' if normal!=raw else 'exact_label')
 base=normal
 if form and not compound and not alternative:
  base=re.sub(r'^(?:'+ '|'.join(sorted(FORMS,key=len,reverse=True))+r')\s+','',normal,flags=re.I)
 return {'food_id':food_id,'ingredient_assertion_id':a['ingredient_assertion_id'],'raw_name_en':raw,'raw_name_ko':a['name_ko'],'proposed_normalized_label':normal,'proposed_name_ko':ia.get('proposed_name_ko',a['name_ko']),'base_concept':base,'preparation_form':{'original_form':a['form'],'explicit_label_forms':form,'species_or_material':'not inferred beyond raw label'},'role':ia.get('proposed_role',a['role']),'presence':ia.get('proposed_presence',a['presence']),'proposed_group':group,'concept_resolution_status':status,'compound_contents':'unresolved_not_expanded' if compound else 'not_inferred','alternative_group':raw if alternative else None,'automatic_filter_inheritance':False,'option_link_status':'hold_for_translation_or_concept_review' if unresolved else 'editorial_proposal_only','note_ko':'기존 원료명 범위에서 제안한 탐색·편집용 분류. 자동 식이·알레르기 상속 없음. 가공품의 하위성분 및 미지정 동물종·가루·기름 원료는 추정하지 않는다.'}

def translation(a):
 en,ko=a['name_en'],a['name_ko'];fix=None
 if en=='tripe' and ko=='천엽':fix=('위 내장(부위 미특정)','tripe는 특정 위 부위인 천엽만을 뜻하지 않으므로 원료 연결을 좁히지 않는다.')
 elif 'shellfish' in en and ('조개' in ko or '패류' in ko):fix=(ko.replace('조개류','갑각류·연체동물 범주(shellfish)').replace('패류','갑각류·연체동물 범주(shellfish)'),'shellfish를 조개 또는 패류로만 연결하면 영문 범위를 좁힐 수 있다. 개별 동물군을 확정하지 않는다.')
 elif en=='coriander' and ko=='고수씨':fix=('고수(잎·씨 형태 재확인)','영문 coriander만으로 씨라는 부위를 확정하지 않는다. 읽은 조리 문맥의 부위 증거를 추가 확인해야 한다.')
 elif en=='pepper' and ko in ['고추','후추']:fix=('pepper(고추·후추 범위 미확정)','단독 pepper는 이 표기만으로 고추나 후추 하나에 확정 연결할 수 없다.')
 elif en=='raw fish' and ko=='생선':fix=('날생선','raw라는 생식 형태를 한국어와 별도 form에도 보존해야 한다.')
 elif en=='pork chop' and ko=='돼지갈비':fix=('돼지고기 찹(부위 재확인)','chop을 갈비로만 좁힌 부위 연결은 별도 근거가 필요하다.')
 elif en=='brown sugar' and ko=='흑설탕':fix=('갈색 설탕(brown sugar)','한국 유통 제품명 흑설탕과 일대일 동일하다고 확정하지 않고 원문 색·가공 범위를 보존한다.')
 elif en=='green aji' and ko=='풋고추':fix=('풋 아히 고추(green ají)','aji라는 원문 명칭을 없애지 않고 보존한다.')
 elif en=='condensed milk' and ko=='가당 연유':fix=('연유(가당 여부는 원문별 확인)','영문 라벨에 sweetened가 없는 경우 이 라벨만으로 가당 형태를 확정하지 않는다.')
 if not fix:return None
 return {'proposed_name_ko':fix[0],'translation_reason_ko':fix[1],'translation_link_hold':True,'translation_review_scope':'740개 고유 영문/한글 라벨 쌍 대조 중 확인된 범위 차이; 현지명 전체 검증 아님'}
