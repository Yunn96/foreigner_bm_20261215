import json,re,unicodedata,collections,urllib.parse,pathlib
ROOT=pathlib.Path('research_notes/위키백과 음식 3차 다양성 확장')
w=json.load(open(ROOT/'europe_working.json')); old=json.load(open('research_notes/위키백과 나라별 음식 확장 수집/food_catalog.json')); prior=json.load(open('research_notes/위키백과 나라별 음식 확장 수집/europe_delta.json')); opts=json.load(open('research_notes/음식 룰렛 식이 규칙과 데이터/option_catalog.json'))['entries']; valid={x['id'] for x in opts}
cn={'IT':'이탈리아','FR':'프랑스','ES':'스페인','PT':'포르투갈','DE':'독일','GR':'그리스','PL':'폴란드','UA':'우크라이나','TR':'튀르키예','GE':'조지아','LB':'레바논','IR':'이란'}
def url(key):
 l,t=key.split(':',1) if ':' in key else ('en',key)
 return 'https://'+l+'.wikipedia.org/wiki/'+urllib.parse.quote(t,safe="_()'-.,")
def normurl(u):return urllib.parse.unquote(u).split('#')[0].rstrip('/').replace(' ','_')
def norm(s):return re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower())
def split(s):return [x for x in s.split(';') if x]
# Directly observed redirect titles, not inferred through URL spelling alone.
redirs={'Panelle':'Panella','Hachis_Parmentier':"Shepherd's_pie",'Tumbet':'Tombet','Kokoreç':'Kokoretsi','Quarkkeulchen':'Quarkkäulchen','Bratkartoffeln':'German_fries',"Escudella_i_carn_d'olla":'Escudella','de:Schnüsch':'de:Schnüüsch','Pão_de_ló':'Pão_de_Ló'}
# Fixed ingredient-exclusion reference predicates; not clinical eligibility rules.
P={
'E001':{'excluded_origins':['explicit animal body or slaughter ingredient','explicit avian egg','explicit animal milk','honey'],'unresolved_composite_origins':'UNKNOWN','processing_aids':'UNKNOWN'},
'E002':{'excluded_origins':['explicit animal body or slaughter ingredient'],'egg_allowed':True,'dairy_allowed':True,'honey_allowed':True,'rennet':'UNKNOWN'},
'E003':{'excluded_origins':['explicit animal body or slaughter ingredient','explicit avian egg'],'dairy_allowed':True,'honey_allowed':True,'rennet':'UNKNOWN'},
'E004':{'excluded_origins':['explicit animal body or slaughter ingredient','explicit animal milk'],'egg_allowed':True,'honey_allowed':True,'unresolved_dairy_origins':'UNKNOWN'},
'E005':{'excluded_origins':['explicit land mammal or poultry ingredients'],'fish_allowed':True,'crustaceans_allowed':True,'molluscs_allowed':True,'egg_allowed':True,'dairy_allowed':True,'honey_allowed':True,'unidentified_meat':'UNKNOWN'},
'A001':{'selected_targets':['explicit milk','colostrum'],'milk_species_scope':'all named animal milk','baked_milk_exception':False,'quantity_exception':False,'butter_cheese_yogurt_cream_subingredients':'not inferred; UNKNOWN unless milk explicitly recorded'},
'A002':{'selected_targets':['egg','egg white','egg yolk'],'bird_egg_scope':'all avian eggs','baked_egg_exception':False,'quantity_exception':False,'omelette_mayonnaise_custard_subingredients':'not inferred'},
'A003':{'target':'explicit peanut','refined_oil_exception':'not evaluated; no oil origin inferred'},
'A004':{'selected_nut_ingredients':['almond','walnut','pine nut','pistachio','chestnut'],'all_nuts_avoidance':False,'unspecified_nuts':'UNKNOWN'},
'A006':{'selected_targets':['explicit wheat','wheat flour','wheat sprout','semolina (catalog-listed target)'],'other_grains':'not excluded','unspecified_flour_and_bread_and_bulgur':'UNKNOWN'},
'A007':{'fish_scope':'all explicitly named fish and fish roe','allowed_fish_species':[],'shellfish':'independent options'},
'A008':{'crustacean_scope':'all crustaceans','generic_seafood_or_shellfish':'UNKNOWN'},
'A009':{'mollusc_scope':'all molluscs','generic_seafood_or_shellfish':'UNKNOWN'},
'A010':{'target':'explicit sesame','unspecified_seeds':'UNKNOWN'},
'A011':{'target':'explicit mustard','composite_sauce':'not inferred'},
'A012':{'target':'explicit celery and celery root','forms':'all named parts and preparations'},
'A014':{'exact_target':'buckwheat grain/flour','other_individual_foods':'not excluded by this reference'},
'P001':{'excluded_targets':['explicit pork flesh including ribs','explicit pork stock','explicit pig blood','explicit pork offal','explicit pig intestine','explicit pig fat','explicit pork lard'],'unnamed_bacon_ham_lard_origin':'UNKNOWN','halal_status':'UNKNOWN'},
'P002':{'excluded_targets':['explicit beef','explicit veal','explicit beef tripe'],'milk_allowed':True,'unnamed_animal_origin':'UNKNOWN'},
'P003':{'excluded_groups':['all explicitly named fish','all explicitly named crustaceans','all explicitly named molluscs'],'generic_seafood_or_shellfish':'UNKNOWN','seaweed':'not excluded'},
'P005':{'excluded_inputs':['wine added during preparation','rum added during preparation','cognac added during preparation','beer added during preparation'],'rule_type':'ingredient-use prohibition','residual_ethanol_threshold':'not evaluated','cooking_removes_alcohol':'not assumed','religious_certification':'UNKNOWN'},
'P008':{'excluded_species':['onion','garlic','leek','shallot','chive','scallion'],'forms':'explicit named culinary ingredient, all named parts; unidentified composite and flavour oil not evaluated','FODMAP_or_religious_equivalence':'not assumed'},
'P009':{'selected_inputs':['chilli','chilli powder','Urfa biber'],'rule_type':'complete exclusion of these explicitly named ingredients only','intensity_threshold':'not evaluated','generic_pepper_paprika_and_red_pepper_paste':'UNKNOWN; heat and species not inferred','does_not_mean':'universal non-spicy eligibility'},
'P016':{'selected_inputs':['potato','carrot','beet','turnip','celery root','parsley root'],'forms':'explicit named edible ingredient in recorded composition; unspecified root vegetables UNKNOWN','botanical_and_religious_scope':'specific ingredient avoidance only; not a complete botanical underground-part list or Jain rule','alliums':'independent P008 profile'}
}
profiles=[{'profile_id':'EW3_REF_'+k+'_01','option_id':k,'is_user_profile':False,'parameters':v} for k,v in P.items()]
land=set(split('pork;beef;ground beef;veal;beef tripe;lamb;lamb offal;goat;chicken;chicken breast;poultry;poultry broth;duck;turkey;pig blood;pork offal;pig intestine;pork lard;pig fat;duck blood;rabbit blood;chicken blood'))
land.update(split('rabbit;lamb intestine;goat intestine;pork rib;pork stock'))
animal=land|set(split('meat;minced meat;ground meat;animal blood;animal intestine;offal;raw meat;bacon;ham;sausage;smoked sausage;kielbasa;lard;cracklings'))
animal.update(split('meat stock;red meat;blood sausage;chorizo;sweetbread;heart;lung;kidney;tripe;bones'))
fish=set(split('fish;fish roe;cod;salt cod;sardine;anchovy;tuna;pike;herring;cod roe;carp roe;eel'))
fish.add('fish stock')
crust=set(split('shrimp;crab;lobster'));moll=set(split('clam;mussel;squid;octopus;snail'))
egg=set(split('egg;egg yolk;egg white'));milk={'milk','colostrum'}
nuts=set(split('walnut;almond;pine nut;pistachio;chestnut;chestnut flour;walnut sauce'))
wheat=set(split('wheat;wheat flour;whole wheat bread;wheat sprout;semolina'))
allium=set(split('onion;garlic;leek;shallot;chive;scallion'))
def match(x):
 z=set()
 if x in animal|fish|crust|moll:z.update(['E001','E002','E003','E004'])
 if x in land:z.add('E005')
 if x in egg:z.update(['E001','E003','A002'])
 if x in milk:z.update(['E001','E004','A001'])
 if x=='honey':z.add('E001')
 if x in nuts:z.add('A004')
 if x=='peanut':z.add('A003')
 if x in wheat:z.add('A006')
 if x in fish:z.update(['A007','P003'])
 if x in crust:z.update(['A008','P003'])
 if x in moll:z.update(['A009','P003'])
 if x in {'sesame','sesame paste'}:z.add('A010')
 if x=='mustard':z.add('A011')
 if x in {'celery','celery root'}:z.add('A012')
 if x in {'buckwheat','buckwheat flour'}:z.add('A014')
 if x in {'pork','pig blood','pig fat','pork offal','pig intestine','pork lard','pork rib','pork stock'}:z.add('P001')
 if x in {'beef','ground beef','veal','beef tripe'}:z.add('P002')
 if x in {'wine','red wine','white wine','rum','cognac','beer'}:z.add('P005')
 if x in allium:z.add('P008')
 if x in {'chilli','chilli powder','Urfa biber'}:z.add('P009')
 if x in {'potato','carrot','beet','turnip','celery root','parsley root'}:z.add('P016')
 return z
uncertain={x:{'A001','E001','E004'} for x in split('butter;ghee;cheese;mozzarella;quark;feta;yogurt;goat cheese;cream;double cream;sour cream;clotted cream;qishta;ashta;nadughi;kefir;Nantua sauce;cream sauce')}
uncertain.update({x:{'A006'} for x in split('flour;bread;stale bread;bread dough;dough;unleavened dough;pasta;penne;phyllo;pastry;hardtack;spätzle;orzo;vermicelli;bulgur;dough pellets;dumpling dough;yeast dough;bread crumbs;cake;panade')})
uncertain.update({x:{'A002','E001','E003'} for x in split('omelette;mayonnaise;custard;pastry cream;mousse;pudding')})
uncertain.update({x:{'A004'} for x in split('nuts')})
uncertain.update({x:{'A008','A009','P003'} for x in split('seafood;shellfish')})
uncertain.update({x:{'P001','E005'} for x in split('bacon;ham;lard;sausage;smoked sausage;kielbasa')})
uncertain.update({x:{'E005'} for x in split('meat;minced meat;ground meat;animal blood;animal intestine;offal;raw meat;meat stock;red meat;blood sausage;chorizo;sweetbread;heart;lung;kidney;tripe;bones')})
uncertain.update({x:{'A001','E001','E004'} for x in split('parmesan;pecorino romano')})
uncertain.update({x:{'P009'} for x in split('pepper;red pepper;green pepper;paprika;red pepper paste')})
uncertain['root vegetables']={'P016'}
K={}
for pair in '''pasta=파스타|beans=콩|chickpeas=병아리콩|chickpea=병아리콩|water=물|stale bread=묵은 빵|onion=양파|olive oil=올리브유|vegetables=채소|semolina=세몰리나|carrot=당근|celery=셀러리|garlic=마늘|black pepper=후추|cheese=치즈|potato=감자|chickpea flour=병아리콩가루|salt=소금|parsley=파슬리|pepper=후추|flour=가루(곡물종 미상)|lard=라드|milk=우유|yeast=효모|cracklings=지방 튀김|sardine=정어리|pine nut=잣|raisin=건포도|seafood=해산물(세부종 미상)|hardtack=건빵|sauce=소스|chestnut flour=밤가루|rosemary=로즈메리|orange rind=오렌지 껍질|fennel seed=회향씨|dough=반죽|powdered sugar=슈거파우더|custard=커스터드|jelly=젤리|pastry cream=페이스트리크림|butter=버터|honey=꿀|mozzarella=모차렐라|tomato=토마토|basil=바질|balsamic vinegar=발사믹식초|penne=펜네|chilli=고추|parmesan=파르메산|pecorino romano=페코리노로마노|anchovy=앤초비|red wine=적포도주|fish=생선|shellfish=패류(분류 미상)|broth=육수(유래 미상)|clam=조개|mussel=홍합|shrimp=새우|squid=오징어|crab=게|eel=장어|octopus=문어|whole wheat bread=통밀빵|egg=달걀|olive=올리브|vinegar=식초|tuna=참치|bread dough=빵반죽|pissalat=피살라|goat cheese=염소치즈|lamb=양고기|salt cod=염장대구|pike=강꼬치고기|panade=파나드|Nantua sauce=낭튀아소스|cream sauce=크림소스|minced meat=다진 고기|cream=크림|meat=고기(종 미상)|root vegetables=뿌리채소|prune=프룬|egg yolk=노른자|vanilla=바닐라|rum=럼|sugar=설탕|buckwheat flour=메밀가루|pork=돼지고기|beef=소고기|cabbage=양배추|leek=리크|turnip=순무|chicken=닭고기|sausage=소시지|eggplant=가지|red pepper=붉은 고추|zucchini=애호박|bell pepper=피망|wheat flour=밀가루|grass pea flour=그래스피가루|corn flour=옥수수가루|mother dough=발효종 반죽|pork lard=돼지 라드|almond=아몬드|cod=대구|walnut=호두|spices=향신료|margarine=마가린|molasses=당밀|ghee=기|omelette=오믈렛|kidney bean=강낭콩|grape juice=포도즙|corn=옥수수|nadughi=나두기|unleavened dough=무발효 반죽|poultry=가금류|walnut sauce=호두소스|turkey=칠면조|blackberry=블랙베리|grape=포도|mint=민트|cornmeal=옥수수가루|ajika=아지카|beet leaves=비트잎|bread=빵|rice=쌀|porridge=곡물죽|millet=기장|poppy seed=양귀비씨|buckwheat=메밀|dried peas=말린 완두|toasted bread=구운 빵|pickled cucumber=절인 오이|dough pellets=반죽 알갱이|beet=비트|sauerkraut=절인 양배추|sunflower oil=해바라기유|pickle=피클|dill pickle=딜피클|pea=완두|mayonnaise=마요네즈|ham=햄|pancake=팬케이크|sour cream=사워크림|quark=크바르크|fruit=과일|cake=케이크|colostrum=초유|berries=베리류|mousse=무스|chilli powder=고춧가루|lemon juice=레몬즙|qishta=키슈타|pistachio=피스타치오|rose water=장미수|Nalta jute leaves=황마잎|wheat=밀|legumes=콩류|lentil=렌틸|fava bean=잠두|citrus=감귤류|cilantro=고수|caramel=캐러멜|atar syrup=아타르시럽|clotted cream=클로티드크림|nuts=견과류(종 미상)|ashta=아슈타|yogurt=요구르트|pastry=페이스트리|syrup=시럽|orange peel=오렌지 껍질|chard=근대|goat=염소고기|pig fat=돼지 지방|bay leaf=월계수잎|double cream=더블크림|nutmeg=넛메그|white pepper=백후추|vermicelli=가는 면|oil=기름(유래 미상)|spätzle=슈페츨레|pear=배|bacon=베이컨|veal=송아지고기|shallot=샬롯|white wine=백포도주|tomato sauce=토마토소스|mushroom=버섯|chanterelle=살구버섯|morel=곰보버섯|cinnamon=계피|chocolate=초콜릿|broad bean=잠두|green bean=풋강낭콩|kohlrabi=콜라비|elderberry juice=엘더베리즙|dumpling=덤플링|lemon peel=레몬껍질|apple=사과|clove=정향|pork stock=돼지고기육수|fish stock=생선육수|mushroom stock=버섯육수|animal blood=동물 피(종 미상)|poultry broth=가금류육수|duck blood=오리 피|rabbit blood=토끼 피|pig blood=돼지 피|dill=딜|kefir=케피르|chive=차이브|pork offal=돼지 내장|pig intestine=돼지 창자|marjoram=마조람|barley=보리|baking powder=베이킹파우더|baking soda=베이킹소다|dumpling dough=만두반죽|yeast dough=효모반죽|bulgur=불구르|tomato paste=토마토페이스트|pomegranate molasses=석류당밀|cornichon=코르니숑|sumac=수마크|green tomato=풋토마토|herbs=허브|purslane=쇠비름|spinach=시금치|grain=곡물|stock=육수(유래 미상)|cottonseed oil=면실유|paprika=파프리카분말|animal intestine=동물 창자(종 미상)|offal=내장(종 미상)|lamb intestine=양 창자|goat intestine=염소 창자|sweetbread=스위트브레드|heart=심장|lung=폐|kidney=콩팥|phyllo=필로반죽|red pepper paste=고추페이스트|Urfa biber=우르파고추|raw meat=날고기|chicken breast=닭가슴살|pudding=푸딩|grains=곡물|dried fruit=말린 과일|feta=페타|lemon=레몬|fish roe=생선알|cod roe=대구알|carp roe=잉어알|bread crumbs=빵가루|orange=오렌지|cognac=코냑|orange flower water=오렌지꽃물|ground beef=다진 소고기|ground meat=다진 고기|snail=달팽이|tripe=위 내장(종 미상)|orzo=오르조|lamb offal=양 내장|split pea=쪼갠 완두|parsley root=파슬리뿌리|kielbasa=키엘바사|white bean=흰콩|smoked sausage=훈제소시지|horseradish paste=서양고추냉이페이스트|herring=청어|tomato puree=토마토퓌레|sour cherry=사워체리|saffron=사프란|advieh=아드비에|turmeric=강황|barberry=바베리|date=대추야자|red meat=붉은 고기(종 미상)|lime juice=라임즙|verjuice=미숙포도즙|lime=라임|egg white=흰자|corn syrup=옥수수시럽|wheat sprout=밀싹|cardamom=카르다몸|vegetable oil=식물성 기름|peanut=땅콩|cucumber=오이|pomegranate=석류|red bean=붉은콩|cumin=쿠민|sugar syrup=설탕시럽|chorizo=초리소|blood sausage=피소시지|pork rib=돼지갈비|pancetta=판체타|bones=뼈|duck=오리|chicken blood=닭 피|beef tripe=소 위|fat=지방(유래 미상)|caraway=캐러웨이|meat stock=고기육수(종 미상)|chestnut=밤|thyme=타임|scallion=파'''.split('|'):
 a,b=pair.split('=',1);K[a]=b
observ=w['access_observations'];byurl=collections.defaultdict(list)
for a in observ:byurl[normurl(a['url'])].append(a)
rows=w['rows'];sources=[];foods=[];source_map={};evid_n=0
for n,r in enumerate(rows,1):
 countries,key,name,ko,desc,core,typical,optional,categories,locator=r
 fid=f'EW3_D{n:03}';sid=source_map.get(key)
 if sid is None:
  sid=f'EW3_S{len(sources)+1:03}';source_map[key]=sid;u=url(key);obs=list(byurl[normurl(u)])
  if normurl(url(redirs.get(key,key)))!=normurl(u):obs+=byurl[normurl(url(redirs.get(key,key)))]
  rr=[a['revision_id'] for a in obs if a.get('revision_id')]
  sources.append({'source_id':sid,'url':u,'requested_url':u,'canonical_url':url(redirs.get(key,key)),'title':key.split(':')[-1].replace('_',' ')+' — Wikipedia','language':key.split(':')[0] if ':' in key else 'en','verification_status':'확인','accessed_at':'2026-10-29','revision_id':rr[-1] if rr else None,'access_method':'web.run open/find contextual article body; listed composition locator directly inspected','license_note':'Wikipedia contributors. Korean paraphrase and structured extraction; source URL retained. Exact revision reuse terms not fully checked.','evidence':[],'observations':obs,'production_eligible':False})
 source=next(s for s in sources if s['source_id']==sid);evid_n+=1;eid=f'EW3_E{evid_n:03}'
 source['evidence'].append({'evidence_id':eid,'locator':'Article body/infobox L'+locator,'paraphrase_ko':desc+' 명시 재료: '+', '.join(K.get(x,x+' (원문)') for x in split(core))+'.','claim_type':'food_identity_country_and_composition','scope':'이름·국가 연결·나열한 원료의 문서상 구성에 한정. typical/optional 및 대안 원료는 별도 원료 레코드에 보존.'})
 ings=[]
 for pres,part in [('core',core),('typical',typical),('optional',optional)]:
  for x in split(part):ings.append({'name_en':x,'name_ko':K.get(x,x+' (원문, 번역 미검수)'),'presence':pres,'form':'원문 기재 수준; 별도 제품·종·하위 재료 미추론','role':'article-described component','evidence_ids':[eid]})
 known=collections.defaultdict(list);unknown=collections.defaultdict(list)
 for i in ings:
  x=i['name_en']
  for oid in match(x): (known if i['presence']=='core' else unknown)[oid].append(x)
  for oid in uncertain.get(x,set()):unknown[oid].append(x)
 finds=[]
 for oid in sorted(set(known)|set(unknown)):
  neg=bool(known.get(oid));items=known[oid] if neg else unknown[oid]
  finds.append({'option_id':oid,'result':'FALSE' if neg else 'UNKNOWN','scope':fid+'_C01의 직접 기재 원료와 고정 참조 회피 하위조건만; 음식명 전체·임상·식당 적합성 아님.','reference_parameters':{'profile_id':'EW3_REF_'+oid+'_01','is_user_profile':False,'catalog_option_id':oid,'evaluation_mode':'explicit ingredient avoidance predicate only','clinical_suitability':'UNKNOWN','cross_contact':'UNKNOWN','quantity_and_tolerance':'UNKNOWN',**P[oid]},'reason_ko':('명시 core 원료 '+', '.join(K.get(x,x) for x in items)+'가 참조 회피 대상과 충돌한다.' if neg else '관련 원료 '+', '.join(K.get(x,x) for x in items)+'는 선택·통상·대안 구성 또는 기재되지 않은 유래/하위 성분 확인이 필요하다. 확정 제외나 통과로 바꾸지 않는다.'),'evidence_ids':[eid]})
 food={'food_id':fid,'primary_source_id':sid,'name_en':name,'name_local':[],'name_ko':ko,'name_ko_status':'연구자 번역/음역; 현지 검수 미완료','country_associations':[{'code':c,'name':cn[c],'relation':'documented cuisine/serving or regional-tradition association; non-exclusive','scope':'국가 음식 문서의 명시 항목 또는 개별 문서의 국가/지역 연결; 독점 기원·영유권 주장 아님','evidence_ids':[eid]} for c in countries.split(',')],'categories':categories.split(';'),'description_ko':desc,'composition_id':fid+'_C01','composition_scope':'Wikipedia의 기재 구성 또는 이름에 적은 구체 형태만. 완전 레시피가 아니며 optional에는 선택 성분과 대안군을 포함한다. 일반형 전체의 고정 배합으로 간주하지 않음.','ingredients':ings,'variants':[],'composition_completeness':'partial','unresolved_components':['미기재 복합 원료·소스·반죽·조리유의 하위 성분과 유래','대안군·선택 원료의 실제 조합과 업소 레시피','임상 기준·분량·잔류량·종교/공정 인증·교차 접촉','Google 지도 검색명 정확도와 현지어 발음/철자 검수'],'reported_dietary_labels':[],'dietary_findings':finds,'maps_query':name.split(' (')[0],'maps_query_status':'planned_untested','source_ids':[sid],'production_eligible':False,'identity_relationship_candidates':[]}
 if source['language']!='en':food['name_local']=[{'text':key.split(':',1)[1].replace('_',' ').replace(' (doce)',''),'language':source['language'],'evidence_ids':[eid]}]
 if optional:food['variants']=[{'name':'문서의 선택·대안 원료(개별 레시피 미구체화)','ingredients':split(optional),'evidence_ids':[eid],'scope':'대안/선택 원료를 모두 동시에 넣는 레시피가 아님; 독립 음식 수로 세지 않음'}]
 foods.append(food)
# Source-reported labels, never PASS conclusions.
for f in foods:
 if f['name_en'] in {'Şakşuka','Spanakorizo','Tombet'}:
  f['reported_dietary_labels']=[{'label':'vegan' if f['name_en']=='Şakşuka' else 'vegetarian','scope':'원문이 기술한 채소형 표기; 식이 적합·부재·교차 접촉 검증 아님','evidence_ids':[f['ingredients'][0]['evidence_ids'][0]]}]
# Explicit identity relations; generic cuisine article sharing is not a reason to merge.
oldnames={f['name_en']:f['food_id'] for f in old['foods']};newnames={f['name_en']:f['food_id'] for f in foods}
relations={
'Ciceri e tria':('Pasta e ceci','named regional fried-pasta form; parent/new-batch relation'),
'Pasta e ceci':('Pasta e fagioli','named chickpea form replacing beans; both newly collected names; relationship not two aliases'),
'Pan bagnat':('Salade niçoise','sandwich containing the salad; distinct assembled dish'),
'Käsespätzle':('Spätzle','named cheese-and-onion assembled preparation'),
'Chakhrakina':('Khachapuri','named beet-leaf and cheese filled regional form'),
'Achma':('Khachapuri','named multilayer cheese/bread form; cuisine source explicitly connects them'),
'Ghomi':('Elarji','ghomi is the corn-porridge base; existing elarji adds sulguni'),
'Briam':('Ratatouille','English redirect reaches existing ratatouille article, but Greek cuisine explicitly names its vegetable composition; retained as named regional form'),
'Tombet':('Ratatouille','article calls it a Mallorcan regional counterpart; named layered preparation retained'),
'Feijoada à transmontana':('Feijoada (Brazilian)','Portuguese named red-bean/pork regional stew; source links Brazilian tradition; not a spelling alias'),
'Shirin polo':('Morasa polo','article explicitly calls shirin polo a simplified version of morassa polo; retain named version, not independent food family'),
'Mjadrat fasoulya':('Mujaddara','similar-name relationship candidate: cuisine article describes kidney-bean/lentil stew separately from lentil/rice mujaddara; shared family relationship remains unverified'),
'Quarkkäulchen':('Syrniki (syrnyky)','Saxon potato-and-quark pancake is described separately and article lists syrniki under See also; related preparations, not an alias'),
'Kazandibi':('Tavukgöğsü (traditional chicken form)','caramelized-bottom pudding; source explicitly describes derivative and alternative muhallebi form')}
for f in foods:
 if f['name_en'] in relations:
  target,why=relations[f['name_en']];tid=oldnames.get(target,newnames.get(target));assert tid,(target,why)
  f['identity_relationship_candidates'].append({'related_food_id':tid,'relationship':'named_variant_or_related_preparation_review_required','reason':why,'evidence_ids':f['ingredients'][0]['evidence_ids'],'merge_decision':'retain separate named preparation; not necessarily independent food family'})
 if f['name_en']=='Şakşuka':f['identity_relationship_candidates'].append({'related_name':'Shakshouka','relationship':'similar_name_distinct_dish','reason':'Article explicitly distinguishes Turkish olive-oil vegetable meze from North African egg dish','evidence_ids':f['ingredients'][0]['evidence_ids'],'merge_decision':'do_not_merge'})
 if 'cuisine' in next(k for k,v in source_map.items() if v==f['primary_source_id']):f['identity_review_note']='같은 cuisine 페이지를 공유한 음식과 이름·구성 항목을 대조함. URL 공유만으로 병합하지 않음.'
# Supplementary identity evidence: the two cucumber soups are explicitly called similar,
# rather than translating one existing Polish record into a purported new Ukrainian alias.
u='https://en.wikipedia.org/wiki/Rassolnik';sid=f'EW3_S{len(sources)+1:03}';eid=f'EW3_E{evid_n+1:03}'
sources.append({'source_id':sid,'url':u,'requested_url':u,'canonical_url':u,'title':'Rassolnik — Wikipedia','language':'en','verification_status':'확인','accessed_at':'2026-10-29','revision_id':None,'access_method':'web.run open article body L132–149','license_note':'Wikipedia contributors; concise Korean paraphrase.','evidence':[{'evidence_id':eid,'locator':'Article body L136–149','paraphrase_ko':'라솔니크의 우크라이나 사용명과 보급을 적고, 폴란드 주파 오구르코바를 비슷한 음식으로 설명한다.','claim_type':'identity_relationship','scope':'기존 폴란드 오이수프와의 관련성 검토만. 러시아 일반형 배합을 우크라이나형 필수 배합으로 전이하지 않음.'}],'observations':byurl[normurl(u)],'source_quality_notes':['본문에 인용 보강 요청 표기가 있음.'],'production_eligible':False})
f=next(f for f in foods if f['name_en']=='Rosolnyk');f['source_ids'].append(sid);f['identity_relationship_candidates'].append({'related_food_id':oldnames['Zupa ogórkowa'],'relationship':'similar_named_regional_soup_not_documented_as_alias','reason':'Rassolnik article explicitly identifies Ukrainian naming and calls Polish cucumber soup similar; full Ukrainian composition remains incomplete.','evidence_ids':[eid],'merge_decision':'retain named regional soup; do not claim independent food family'})
for s in sources:
 if any(x in s['url'] for x in ['Kaszanka','J%C3%A4gerschnitzel','Quarkkeulchen']):s['source_quality_notes']=['직접 본 문서에 인용 부족/출처 보강 요청 표기가 있음. Wikipedia 기재 사실 추출이며 외부 신뢰성 검증은 아님.']
# Failed, wrong-topic, unresolved or excluded discovery attempts remain out of food totals.
queues=[];used={normurl(s['url']) for s in sources}
for a in observ:
 u=normurl(a['url'])
 if a['status']=='확인 불가':queues.append({'candidate_id':f'EW3_Q{len(queues)+1:03}','name':urllib.parse.unquote(a['url'].split('/wiki/')[-1]).replace('_',' '),'url':a['url'],'verification_status':'확인 불가','accessed_at':'2026-10-29','reason':a['reason'],'ingredient_verified_on_this_path':False,'later_alternative_source_may_exist':True})
wrong={'https://en.wikipedia.org/wiki/Kartoffelsalat':'영화로 연결. 음식 아님. 독일어 실제 음식 문서로 분리.','https://en.wikipedia.org/wiki/Pyzy':'마을로 연결. Pyzy (dish)로 분리.','https://en.wikipedia.org/wiki/Balila':'요르단 도시로 연결. Lebanese cuisine의 음식 항목으로 확인.','https://pt.wikipedia.org/wiki/Jardineira':'의류로 연결. 신규 음식에서 제외.','https://pt.wikipedia.org/wiki/Queijada':'행정구역으로 연결. Queijada (doce)로 분리.','https://en.wikipedia.org/wiki/Panisse':'동음이의 문서; 기존 farinata와의 구체형 구별 근거 부족하여 제외.','https://en.wikipedia.org/wiki/Canederli':'Knödel 일반 문서로 연결. 기존 Semmelknödel과 관계 범위를 확정하지 못해 제외.','https://en.wikipedia.org/wiki/Fava_Santorinis':'식물 종 문서로 연결. 독립 조리음식으로 수록하지 않음.','https://en.wikipedia.org/wiki/Kourabiedes':'Ghorayeba 일반 문서로 연결. 다른 지역 조사와 정체성 관계 미확정으로 제외.'}
for u,reason in wrong.items():queues.append({'candidate_id':f'EW3_Q{len(queues)+1:03}','name':urllib.parse.unquote(u.split('/wiki/')[-1]),'url':u,'verification_status':'불일치','accessed_at':'2026-10-29','reason':reason,'ingredient_verified_on_this_path':False})
counts=collections.Counter(c['code'] for f in foods for c in f['country_associations']);basecounts=collections.Counter(c['code'] for f in old['foods'] for c in f['country_associations']);cats=collections.Counter(c for f in foods for c in f['categories']);neg=collections.Counter(x['option_id'] for f in foods for x in f['dietary_findings'] if x['result']=='FALSE');unk=collections.Counter(x['option_id'] for f in foods for x in f['dietary_findings'] if x['result']=='UNKNOWN')
# Structural and baseline-name/primary-article QA.
old_sources={s['source_id']:s for s in old['sources']};oldurls=collections.defaultdict(list)
for f in old['foods']:
 s=old_sources[f['primary_source_id']];oldurls[normurl(s.get('canonical_url_key',s['url']))].append(f['food_id'])
overlaps=[]
for s in sources:
 key=normurl(s['canonical_url'])
 if key in oldurls:overlaps.append({'url':s['canonical_url'],'baseline_food_ids':oldurls[key],'new_food_ids':[f['food_id'] for f in foods if f['primary_source_id']==s['source_id']],'decision':'reviewed different named entries sharing cuisine article; do not merge by URL' if 'cuisine' in key else 'identity review required'})
oldnorm={norm(f['name_en']) for f in old['foods']};nameoverlap=[f['name_en'] for f in foods if norm(f['name_en']) in oldnorm]
ids=[f['food_id'] for f in foods];assert len(ids)==len(set(ids));assert not nameoverlap;assert len({norm(f['name_en']) for f in foods})==len(foods)
eids={e['evidence_id'] for s in sources for e in s['evidence']};sids={s['source_id'] for s in sources}
for f in foods:
 assert f['primary_source_id'] in sids and f['production_eligible'] is False
 for i in f['ingredients']:assert set(i['evidence_ids'])<=eids
 for x in f['dietary_findings']:assert x['option_id'] in valid and x['reference_parameters']['profile_id'] in {p['profile_id'] for p in profiles} and set(x['evidence_ids'])<=eids and x['result']!='TRUE'
meta={'dataset_id':'EW3-2026-10-29','date':'2026-10-29','timezone':'Asia/Seoul','stage':'Wikipedia descriptive research staging','is_synthetic_dataset':False,'production_eligible':False,'baseline_food_count':627,'source_policy':'음식 사실은 직접 열람한 Wikipedia 본문만. 원문 성분 부재·업소 적합성·수요를 추론하지 않음.','attribution':'Wikipedia contributors; concise Korean paraphrase/translation and structured extraction; no images or full source copied.','food_count':len(foods),'source_count':len(sources),'evidence_count':len(eids),'ingredient_count':sum(len(f['ingredients']) for f in foods),'language_counts':dict(collections.Counter(s['language'] for s in sources)),'access_observation_count':len(observ),'failed_access_count':sum(a['status']=='확인 불가' for a in observ),'failed_unique_urls':len({normurl(a['url']) for a in observ if a['status']=='확인 불가'}),'directly_read_unique_urls_in_log':len({normurl(a['url']) for a in observ if a['status']=='확인'}),'food_fact_source_unique_urls':len(sources),'reference_profiles':profiles,'dietary_known_negative_count':sum(neg.values()),'dietary_unknown_findings_count':sum(unk.values()),'dietary_pass_count':0,'dietary_negative_counts_by_option':dict(sorted(neg.items())),'dietary_unknown_counts_by_option':dict(sorted(unk.items())),'remaining_options_policy':'여기에 기록되지 않은 실제119개 옵션은 UNKNOWN. 고정 참조 프로필은 사용자 실제 설정이 아니며 전체 조건 지원이 아님.','evaluation_policy':'FALSE는 명시 core 단일 원료의 고정 배제 하위조건만. optional/typical/대안군·복합 하위성분·미상 유래는 UNKNOWN. 종교/인증·임상·접촉·정량은 모두 UNKNOWN.','category_counts':dict(cats),'copyright_handling':'짧은 연구자 한국어 요약과 사실 필드만. 공개 재배포 전 판본·라이선스 확인 필요.','qa':{'ids_unique':True,'source_evidence_refs_valid':True,'option_ids_in_actual_119_catalog':True,'reference_profiles_explicit':True,'all_compositions_partial':True,'all_production_eligible_false':True,'normalized_name_overlap_with_baseline_627':nameoverlap,'primary_article_overlaps':overlaps,'semantic_identity_scope':'named regional/parent relations recorded; not asserted to be 174 independent food families','no_bot_block_bypass':True},'access_observations':observ}
coverage={c:{'baseline_count':basecounts[c],'new_count':counts[c],'cumulative':basecounts[c]+counts[c],'target_new_connections':15,'shortfall_to_15':max(0,15-counts[c]),'meaning':'non-exclusive country associations, not 15 independent origin claims'} for c in cn}
d={'metadata':meta,'sources':sources,'foods':foods,'discovery_queue':queues,'coverage':coverage}
meta['food_fact_source_unique_urls']=len({f['primary_source_id'] for f in foods})
meta['identity_supplement_source_count']=1
meta['observed_revision_source_count']=sum(s['revision_id'] is not None for s in sources)
meta['country_association_count']=sum(counts.values())
meta['identity_relationship_count']=sum(len(f['identity_relationship_candidates']) for f in foods)
meta['qa']['baseline_names_read_scope']='All 627 English and Korean names, observed local names, country associations and primary-source URLs were compared; baseline has no separate alias field. English-parenthetical base strings were also compared. No normalized exact match.'
meta['qa']['ingredient_presence_values']=sorted({i['presence'] for f in foods for i in f['ingredients']})
meta['qa']['source_records_have_observed_access']=all(s['observations'] for s in sources)
for f in foods:
 for i in f['ingredients']:
  if i['name_en'] in {'green pepper','rabbit','wine'}:i['name_ko']={'green pepper':'초록 고추류(맵기 미상)','rabbit':'토끼고기','wine':'포도주'}[i['name_en']]
(ROOT/'europe_delta.json').write_text(json.dumps(d,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({'foods':len(foods),'sources':len(sources),'evidence':len(eids),'ingredients':meta['ingredient_count'],'negative':sum(neg.values()),'unknown':sum(unk.values()),'coverage':counts,'languages':meta['language_counts'],'name_overlap':nameoverlap,'article_overlap_count':len(overlaps),'failed_urls':meta['failed_unique_urls']},ensure_ascii=False,indent=2))
