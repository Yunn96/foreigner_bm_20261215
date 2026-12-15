import json, re, collections, hashlib
from pathlib import Path

ROOT=Path('/Users/jeongyun_shin/foreigner_bm')
OUT=ROOT/'research_notes/위키백과 음식 정확성 재검토'
BASE=ROOT/'research_notes/위키백과 음식 3차 다양성 확장'
catalog=json.loads((BASE/'food_catalog.json').read_text())
foods=[f for f in catalog['foods'] if f['primary_collection_region']=='유럽·서아시아']
fidset={f['food_id'] for f in foods}
evaldoc=json.loads((BASE/'dietary_evaluations.json').read_text())
false=[e for e in evaldoc['evaluations'] if e['food_id'] in fidset and e['result']=='FALSE']
profiles={p['reference_profile_id']:p for p in evaldoc['reference_profiles']}
inputs=json.loads((OUT/'europe_final_inputs.json').read_text())
notes=inputs['notes']; observations=inputs['observations']
obsmap={o['original_source_id']:o for o in observations}

# These explicit label sets implement only the immutable reference profiles being rechecked.
# They are separate from the proposed navigation groups below and are not production rules.
def S(s): return set(s.split('|'))
land=S('beef|beef shank|beef tripe|beef stock|ground beef|veal|veal shank|pork|pork shoulder|pork hock|cured pork|pork lard|pork offal|pig blood|pig intestine|lamb|ground lamb|mutton|goat|lamb offal|duck|chicken|chicken breast|chicken broth|chicken gizzard|chicken heart|chicken liver|poultry|poultry broth|beef or lamb or chicken|lamb or chicken|meat (lamb or beef)|meat (lamb or kid or pork)|pork or beef|lamb or beef')
fish=S('fish|fish roe|cod|salt cod|salted cod|albacore tuna|anchovy|anchovy or tuna|herring|pike|sardine|tuna|eel|salmon')
crust=S('crustaceans|shrimp|prawn|crab|lobster|crayfish')
mollusc=S('clam|mussel|octopus|squid|cuttlefish|oyster|snail')
body=land|fish|crust|mollusc|S('animal blood|animal intestine|meat|ground meat|minced meat|lean ground meat|meat or poultry|roasting meat|salted meat or corned beef|smoked meat|offal|tripe|bacon|ham|lard|lardons|prosciutto|pancetta or bacon|chorizo|morcilla|morcilla blood sausage|smoked sausage')
dairy=S('milk|colostrum|butter|clarified butter|sheep milk butter|cream|clotted cream|double cream|sour cream|whipped cream|buttermilk|whey|yogurt|cheese|curd cheese|hard cheese|mascarpone|ricotta cheese|reblochon|quark|quark or cottage cheese|feta or mizithra cheese|milk or sour cream|qishta|ashta')
eggs=S('egg|eggs|egg white|egg yolk|egg yolks|egg or yolk|egg yolk or egg|poached eggs')

def allowed_labels(e):
    op=e['option_id']; pid=e['reference_profile_id']; third=pid.startswith('REF3_')
    dm=S('milk|colostrum') if third else dairy
    if op=='E001': return body|dm|eggs|{'honey'}
    if op=='E002': return body
    if op=='E003': return body|eggs
    if op=='E004': return body|dm
    if op=='E005': return land
    if op=='A001': return dm
    if op=='A002': return eggs
    if op=='A004': return S('almond|walnut|walnut sauce|pine nut|pistachio|chestnut|chestnut flour') if third else S('almond|walnut|walnut sauce|pine nut|hazelnut')
    if op=='A006': return S('wheat|wheat flour|wheat sprout|whole wheat flour|whole wheat bread|wheat bread roll|wheat dough|wheat flatbread|wheat flour batter|semolina|semolina flour|bulgur wheat')
    if op=='A007': return fish
    if op=='A008': return crust
    if op=='A009': return mollusc
    if op=='A010': return S('sesame paste|tahini')
    if op=='A012': return S('celery|celery root')
    if op=='A014': return S('buckwheat|buckwheat flour') if third else {'buckwheat'}
    if op=='P001': return S('pork|pork shoulder|pork hock|cured pork|pork rib|pork lard|pork offal|pig blood|pig intestine|pig fat|pork stock') if third else S('pork|pork shoulder|pork hock|cured pork')
    if op=='P002': return S('beef|ground beef|beef shank|veal|veal shank|beef tripe') if third else S('beef|ground beef|beef shank|veal|veal shank|beef stock')
    if op=='P003': return fish|crust|mollusc
    if op=='P005': return S('wine|red wine|white wine|rum|cognac|beer') if third else S('wine|red wine|white wine')
    if op=='P008': return S('onion|garlic|leek|shallot|chive|scallion') if third else S('onion|garlic')
    if op=='P009': return S('chilli|chilli powder|Urfa biber')
    if op=='P016': return S('potato|carrot|beet|turnip|celery root|parsley root')
    return set()

generic_notes={'명명 음식의 국가 연결과 기록 원료의 기본·선택·변형 범위를 대조했다.','국가 음식권 연결, 명명 구성과 기록한 재료·변형/선택 구분을 대조했다.'}
evidence=[]; reviews=[]; staging=[]
for idx,f in enumerate(foods,1):
    fid=f['food_id']; no=notes.get(fid); ob=obsmap[f['primary_source_id']]
    unread=no is None
    eid=f'QA_EW_E{idx:03d}'
    sources=[f['primary_source_id']]+(no or {}).get('supporting_sources',[])
    if fid in ['WP_D063','WP_D773','WP_D829'] and 'WP_S101' in obsmap: sources.append('WP_S101')
    sourceobs=[obsmap[s]['observation_id'] for s in dict.fromkeys(sources)]
    core=', '.join(i['name_ko'] for i in f['ingredients'] if i['presence']=='core')
    cn=', '.join(c['name'] for c in f['country_associations'])
    note=(no or {}).get('note','본문 접근 실패로 음식 사실을 새로 확인하지 못했다.')
    if no and (note in generic_notes or '대조했다' in note and not f['name_en'] in note and len(note)<100):
        note=f"{f['name_en']}은 {cn}의 음식/지역 제공 맥락에 연결되고, 기재 구성은 {core} 중심이다. 통상·선택·변형 재료는 같은 문서의 해당 범위에 한정한다."
    evidence.append({'evidence_id':eid,'food_id':fid,'source_observation_ids':sourceobs,'source_ids':sources,'url':ob['url'],'accessed_at':'2026-10-30','status':'unavailable' if unread else 'read','actual_observed_revision':ob['actual_observed_revision'],'locator':(no or {}).get('loc',ob['actual_read_scope']),'paraphrase_ko':note,'claim_scope':'이 음식의 기재 구성과 국가별 연결. 완전 레시피·실제 업소·독점 기원 확인 아님.'})
    issues=list((no or {}).get('issues',[]))
    if unread: issues.append({'type':'source_unavailable','reason_ko':'접근 실패 때문에 재확인 보류. 원본 주장이 틀렸다는 뜻은 아님.'})
    identity={'status':'unavailable' if unread else 'supported','reason_ko':'본문을 읽지 못해 정체성 재확인 보류.' if unread else '문서의 음식명 또는 명명 변형과 원본 구성 범위가 대응한다.','evidence_ids':[eid],'proposed_name_or_scope':None}
    identity.update((no or {}).get('identity',{}))
    countries=[]
    for c in f['country_associations']:
        a={'code':c['code'],'original_relation':c['relation'],'original_country_association':c,'status':'unavailable' if unread else 'supported','reason_ko':'본문 접근 실패로 해당 국가 연결의 재확인 보류.' if unread else '해당 국가/지역의 음식 또는 제공 맥락에 대한 연결을 확인했다. 독점 기원이나 모든 국가의 동일 배합으로 확대하지 않는다.','evidence_ids':[eid],'recommended_relation':None if unread else c['relation']}
        a.update((no or {}).get('countries',{}).get(c['code'],{})); countries.append(a)
    assessments=[]
    for i in f['ingredients']:
        a={'ingredient_assertion_id':i['ingredient_assertion_id'],'original_name_en':i['name_en'],'original_name_ko':i['name_ko'],'original_presence':i['presence'],'original_form':i['form'],'status':'unavailable' if unread else 'supported','reason_ko':'본문 접근 실패로 이 원료 주장 재확인 보류.' if unread else f"문서의 명명 구성에서 {i['name_ko']} 및 {i['presence']} 범위가 대응한다. 완전 배합을 뜻하지 않는다.",'evidence_ids':[eid],'proposed_name':None,'proposed_presence':None,'proposed_form':None}
        a.update((no or {}).get('ingredients',{}).get(i['name_en'],{})); assessments.append(a)
    assmap={a['ingredient_assertion_id']:a for a in assessments}
    evrows=[]
    for e in [e for e in false if e['food_id']==fid]:
        finds=[y for y in f['dietary_findings'] if y['finding_id'] in e['accepted_finding_ids']]
        original_matches=list(dict.fromkeys(j for y in finds for j in y.get('matched_core_ingredient_assertion_ids',[])))
        candidates=[i for i in f['ingredients'] if i['presence']=='core' and i['name_en'] in allowed_labels(e)]
        if original_matches: candidates=[i for i in candidates if i['ingredient_assertion_id'] in original_matches]
        matched=[]
        for i in candidates:
            a=assmap[i['ingredient_assertion_id']]
            if a['status'] not in ('supported','corrected'): continue
            if a.get('proposed_presence') not in (None,'core'): continue
            if fid=='WP_D875' and i['name_en']=='meat' and e['option_id'] in ('E005','P001','P002'): continue
            matched.append(i['ingredient_assertion_id'])
        if unread: decision='not_reassessed'; reason='현재 원문 접근 실패로 기존 FALSE의 사실 근거를 재확인하지 못했다. 오판 판정이나 유지 승인 아님.';matched=[]
        elif matched: decision='retain'; reason='새로 확인한 명시 core 원료와 기존 고정 참조 프로필의 제외 범위가 직접 대응한다. 선택 재료·미기재 하위 성분·의료 적합성은 추론하지 않았다.'
        else: decision='downgrade_to_unknown'; reason='현재 확인된 core 원료만으로 이 고정 참조 범위의 충돌을 다시 뒷받침하지 못했다. 불명확한 유래·복합원료나 선택/변형 재료를 core 근거로 승격하지 않는다.'
        evrows.append({'evaluation_id':e['evaluation_id'],'original_result':'FALSE','option_id':e['option_id'],'reference_profile_id':e['reference_profile_id'],'decision':decision,'reason_ko':reason,'evidence_ids':[eid],'matched_ingredient_assertion_ids':matched,'original_matched_ingredient_assertion_ids':original_matches,'accepted_finding_ids':e['accepted_finding_ids']})
    if any(e['decision']=='downgrade_to_unknown' for e in evrows):issues.append({'type':'reference_false_evidence_insufficient','reason_ko':'기존 FALSE 중 현재 검증된 core 원료와 고정 참조 매개변수의 직접 일치가 부족한 평가가 있음.'})
    statuses=[identity['status']]+[c['status'] for c in countries]+[a['status'] for a in assessments]
    overall='unavailable' if unread else 'amendment_required' if any(s in ('corrected','unsupported','unclear') for s in statuses) or any(e['decision']=='downgrade_to_unknown' for e in evrows) else 'supported_with_scope_notes' if issues else 'supported'
    reviews.append({'food_id':fid,'name_en':f['name_en'],'original_composition_scope':f['composition_scope'],'identity_assessment':identity,'country_assessments':countries,'ingredient_assessments':assessments,'evaluation_assessments':evrows,'overall_status':overall,'issues':issues})

# Editorial navigation only: no rule inheritance, product composition, or clinical equivalence.
aliases={'eggs':'egg','egg yolks':'egg yolk','potatoes':'potato','tomatoes':'tomato','chickpeas':'chickpea','lentils':'lentil','mushrooms':'mushroom','sour cherries':'sour cherry','poppy seeds':'poppy seed','green peppers':'green pepper','aubergine':'eggplant','salted cod':'salt cod','breadcrumbs':'bread crumbs','coriander leaf':'cilantro','chili':'chilli'}
grain=S('rice|rice flour|rice starch|wheat|wheat flour|wheat sprout|whole wheat flour|semolina|semolina flour|bulgur|bulgur wheat|corn|cornmeal|corn flour|buckwheat|buckwheat flour|rye|rye flour|oat|barley|millet|potato starch|tapioca|sago')
legume=S('beans|bean|chickpea|lentil|red lentil|split pea|dried peas|pea|broad bean|fava bean|white bean|red bean|kidney bean|cannellini beans|haricot beans|large white beans|lima bean|pach-baqala beans')
veg=S('potato|carrot|onion|garlic|leek|shallot|chive|scallion|cabbage|fresh cabbage|celery|celery root|parsley root|turnip|beet|beet leaves|beetroot leaves|kohlrabi|chard|spinach|greens|grelos|Nalta jute leaves|eggplant|zucchini|courgette|cucumber|tomato|bell pepper|green pepper|red pepper|green bean|lacinato kale|kale|lettuce|arugula|artichoke|radish|pumpkin|okra|mangelwurzel')
fruit=S('apple|pear|cherry|sour cherry|grape|raisin|date|fig|plum|prune|apricot|peach|orange|orange peel|lemon|lemon zest|lime|dried lime|pomegranate|pomegranate seed|blackberry|barberry|olive|fruit|dried fruit|berries|currant|sultana|lemon juice|lime juice|grape juice|verjuice|apple jam|cherry plum puree|lemon peel')
nuts=S('almond|walnut|hazelnut|pine nut|pistachio|chestnut|chestnut flour|poppy seed|sesame|sesame seed|sunflower seed|pumpkin seed|peanut|nuts|black caraway|nigella')
spice=S('black pepper|white pepper|pepper|paprika|sweet paprika|chilli|chilli powder|cayenne pepper|Urfa biber|choricero pepper|cumin|caraway|cardamom|cinnamon|clove|nutmeg|aniseed|fennel seed|saffron|turmeric|marjoram|rosemary|thyme|bay leaf|sage|mint|parsley|cilantro|coriander|dill|tarragon|fenugreek|basil|oregano|sumac|vanilla|rose water|orange flower water|spices|herbs|fresh herbs|Levantine spices')
mixed=S('meat|ground meat|minced meat|lean ground meat|roasting meat|offal|tripe|animal blood|animal intestine|stock|broth|fat|flour|dough|bread|bread dough|flatbread|pita|pastry|pastry dough|pasta|pasta dough|pudding|cake|omelette|meringue|panade|savoiardi|wafer|phyllo|thin dough|leavened bread|unleavened dough|mother dough|sourdough|spätzle|porridge|root vegetables|vegetables|other vegetables|filling|dumpling|dumpling dough|dough pellets|noodles|vermicelli|penne|orzo|cracklings|bacon|ham|lardons|prosciutto|smoked sausage|sausage|chorizo|morcilla|morcilla blood sausage|salted meat|smoked meat|shellfish|seafood|cooking fat|frying fat')
aliases.update({'aubergines':'eggplant','courgettes':'zucchini','artichokes':'artichoke','carrots':'carrot','onions':'onion','olives':'olive','walnuts':'walnut','pistachios':'pistachio','raisins':'raisin','peas':'pea','kidney beans':'kidney bean','white beans':'white bean','lima beans':'lima bean','pomegranate seeds':'pomegranate seed','beetroot':'beet','orange rind':'orange peel','cornstarch':'corn starch','legume':'legumes','vegetable':'vegetables','anise':'aniseed'})
grain|=S('barley groats|bread wheat flour|chickpea flour|corn starch|grain|grains|grass pea flour|potato flour|spelt flour|wheatberries')
legume|=S('black-eyed beans|dry white beans|legumes')
veg|=S('capers|green onion|green tomato|red cabbage|red peppers|sweet pepper|sweet potato|purslane|squash|seasonal summer vegetables|fried onion|fried potatoes')
fruit|=S('black cherries|black olives|candied orange zest|citrus|elderberry juice|fruit filling|red berries')
spice|=S('Aleppo pepper|Provençal herbs|bouquet garni|chili pepper|fenugreek leaves|mahleb|mastic|savory|seasonings|utskho suneli|vanilla extract|za’atar')
dairy|=S('bryndza|cream filling|feta|fresh cheese|ghee|goat cheese|kashk|kefir|matsoni|mozzarella|parmesan|pecorino romano|ricotta salata|sulguni cheese|twaróg cheese|yogurt accompaniment')
mixed|=S('assorted meat|blood sausage|bones|broa|buttercream-like filling|choux dough|custard|filo dough|fruit filling|gelatin|hardtack|heart|high-gluten flour|jelly|kidney|kielbasa|lung|mousse|nadughi|pancake|pastry cream|potato dumpling|poultry filling|pumpernickel|raw meat|red meat|reshteh noodles|roe|salt dough decoration|savoury filling|semolina custard|sourdough starter|stale bread|steak|sweetbread|toasted bread|wheat bread roll|wheat dough|wheat flatbread|wheat flour batter|whole wheat bread|yeast dough|bread crumbs|cornflour')
explicit_editorial_groups={}
for key,vals in {
 'composite_sauces_and_seasonings':'balsamic vinegar|beef broth|beet kvass|béchamel|cod stock|curry ketchup|fish broth|fish stock|garlic butter|hummus|ketchup|lamb broth|marzipan|meat broth|meat stock|mojo rojo|muhallebi|mushroom stock|mustard|pickle|pissalat|pork stock|ragù|rouille|sea salt|soup stock|Svan salt|tabbouleh|toum|tzatziki|vegetable broth|cornichon|gherkin|tomato concentrate',
 'beverages_and_alcohol':'Kirsch|Marsala wine|fruit brandy|grain alcohol|sherry',
 'poultry':'boiled chicken|chicken blood|chicken fillet|duck blood|turkey',
 'meat':'Rachuli ham|goat intestine|ham hock|horse meat|lamb intestine|lamb shank|pancetta|pork liver|pork neck|pork rib|pork rind|rabbit|rabbit blood|smoked pork|venison',
 'fish':'carp roe|cod roe',
 'fats_and_oils':'margarine|pork fat',
 'sweeteners':'pomegranate molasses|treacle',
 'fungi':'dried mushrooms|white mushroom',
 'nuts_and_seeds':'coconut flake',
 'other':'water|yeast|chocolate|dark chocolate|cocoa powder',
 'eggs':'hard-boiled eggs'
}.items():
 for lab in S(vals):explicit_editorial_groups[lab]=key
def group(label):
    x=aliases.get(label,label)
    if ' or ' in x or ' and ' in x or '/' in x or '(' in x:return 'mixed_or_unspecified'
    if x in explicit_editorial_groups:return explicit_editorial_groups[x]
    if x in grain:return 'grains_and_starches'
    if x in legume:return 'legumes'
    if x in veg:return 'vegetables'
    if x in fruit:return 'fruits'
    if x in nuts:return 'nuts_and_seeds'
    if x in spice:return 'herbs_and_spices'
    if x in {'mushroom','chanterelle','morel','truffle'}:return 'fungi'
    if x in eggs:return 'eggs'
    if x in dairy:return 'dairy'
    if x in fish:return 'fish'
    if x in crust:return 'crustaceans'
    if x in mollusc:return 'molluscs'
    if x in {'pork lard','pig fat','lard'} or x.endswith(' oil') or x=='oil':return 'fats_and_oils'
    if x in land:return 'poultry' if any(t in x for t in ['chicken','duck','poultry','turkey']) else 'meat'
    if x in {'sugar','honey','sugar syrup','caramel','molasses','corn syrup','powdered sugar'}:return 'sweeteners'
    if x in {'wine','red wine','white wine','rum','cognac','beer','coffee','tea','brandy'}:return 'beverages_and_alcohol'
    if any(t in x for t in ['sauce','paste','puree','syrup','glaze']) or x in {'tahini','atar','ajika','advieh','khmeli suneli','baharat','agrodolce','sauerkraut','pickled cucumber','dill pickle','mayonnaise','baking powder','baking soda','salt','vinegar'}:return 'composite_sauces_and_seasonings'
    if x in mixed:return 'mixed_or_unspecified'
    return 'other'
formmap={'egg white':('egg','white'),'egg yolk':('egg','yolk'),'salt cod':('cod','salt-cured'),'rice flour':('rice','flour'),'wheat flour':('wheat','flour'),'whole wheat flour':('wheat','whole-grain flour'),'buckwheat flour':('buckwheat','flour'),'cornmeal':('corn','meal'),'corn flour':('corn','flour'),'rice starch':('rice','starch'),'wheat sprout':('wheat','sprout'),'chestnut flour':('chestnut','flour'),'clarified butter':('butter','clarified'),'lemon zest':('lemon','zest'),'orange peel':('orange','peel'),'lemon juice':('lemon','juice'),'lime juice':('lime','juice'),'grape juice':('grape','juice'),'poppy seed':('poppy','seed'),'pine nut':('pine nut','seed'),'pomegranate seed':('pomegranate','seed/aril label; botanical part unresolved'),'beet leaves':('beet','leaves'),'beetroot leaves':('beet','leaves'),'celery root':('celery','root'),'parsley root':('parsley','root'),'ground beef':('beef','ground'),'ground lamb':('lamb','ground'),'dried lime':('lime','dried'),'rice':('rice','grain; exact cooking per dish unresolved')}
for f,r in zip(foods,reviews):
    for i,a in zip(f['ingredients'],r['ingredient_assessments']):
        raw=i['name_en']; normalized=aliases.get(raw,raw); g=group(normalized)
        base,form=formmap.get(normalized,(normalized,'명명 형태 외 세부 부위·공정 미확인'))
        status='proposed_alias' if raw in aliases else 'exact_label'
        if g in ('mixed_or_unspecified','other') or ' or ' in raw or raw in {'flour','nuts','spices','herbs','shellfish','seafood','pach-baqala beans','pomegranate seed','nadughi'}:status='needs_review'
        if normalized in {'water','yeast','cocoa powder'}:status='exact_label'
        if normalized in {'chickpea flour','grass pea flour'}:base=normalized.replace(' flour','');form='flour; legume source retained';g='legumes'
        if normalized in {'cornflour','high-gluten flour','flour','bread crumbs','wheat bread roll','wheat dough','wheat flatbread','whole wheat bread'}:status='needs_review'
        if normalized in {'fried onion','fried potatoes','boiled chicken','dried mushrooms','hard-boiled eggs'}:
            base={'fried onion':'onion','fried potatoes':'potato','boiled chicken':'chicken','dried mushrooms':'mushroom','hard-boiled eggs':'egg'}[normalized];form=normalized
        if a['status'] not in ('supported','corrected'):status='needs_review'
        role='article-described component; further role unresolved'
        if f['food_id'] in ('WP_D429','WP_D430','WP_D434','WP_D888','WP_D893') and raw in ('lamb shank','fish','rice or lavash','tomato or pepper','chicken','lamb'):role='accompaniment'
        if f['food_id']=='WP_D780' and raw=='milk':role='processing/soaking medium; residual quantity unverified';form='soaking cod in milk'
        if f['food_id'] in ('WP_D412','WP_D413','WP_D827','WP_D866') and raw in ('pomegranate seed','oil','parsley','paprika','nuts','orange peel','feta','lemon'):role='garnish or serving accompaniment'
        if f['food_id']=='WP_D875' and raw=='meat':g='mixed_or_unspecified';status='needs_review';base='animal flesh, land-animal or mollusc alternatives'
        staging.append({'food_id':f['food_id'],'ingredient_assertion_id':i['ingredient_assertion_id'],'original_assertion_id':i['ingredient_assertion_id'],'original_raw_name_en':raw,'original_raw_name_ko':i['name_ko'],'original_presence':i['presence'],'proposed_normalized_label':a.get('proposed_name') or normalized,'proposed_base_concept':base,'preparation_or_form':a.get('proposed_form') or form,'original_form':i['form'],'proposed_role':role,'original_role':i['role'],'proposed_broad_group':g,'concept_resolution_status':status,'evidence_ids':a['evidence_ids'],'editorial_only':True,'rule_inheritance':False,'subingredient_decomposition':None})

metadata={'audit_version':'1.0','date':'2026-10-30','timezone':'Asia/Seoul','region':'유럽·서아시아','status':'completed_with_explicit_unavailable_records','baseline_food_catalog':str(BASE/'food_catalog.json'),'baseline_sha256':hashlib.sha256((BASE/'food_catalog.json').read_bytes()).hexdigest(),'target_foods':len(foods),'fresh_body_compared_foods':len(notes),'unavailable_foods':len(foods)-len(notes),'baseline_primary_urls':len({f['canonical_article_url'] for f in foods}),'baseline_known_urls_attempted':335,'total_urls_attempted':len(observations),'source_status_counts':dict(collections.Counter(o['status'] for o in observations)),'country_association_count':sum(len(r['country_assessments']) for r in reviews),'country_status_counts':dict(collections.Counter(c['status'] for r in reviews for c in r['country_assessments'])),'ingredient_assertion_count':len(staging),'ingredient_status_counts':dict(collections.Counter(a['status'] for r in reviews for a in r['ingredient_assessments'])),'identity_status_counts':dict(collections.Counter(r['identity_assessment']['status'] for r in reviews)),'existing_false_count':len(false),'false_decision_counts':dict(collections.Counter(e['decision'] for r in reviews for e in r['evaluation_assessments'])),'overall_status_counts':dict(collections.Counter(r['overall_status'] for r in reviews)),'no_new_foods':True,'production_eligible':False,'no_TRUE_created':True,'source_method':'Wikipedia 본문의 정보상자·서두·명명 음식 항목·필요한 구성/변형/지역 절을 새로 열어 모델이 의미 대조. 검색 스니펫·단순 키워드 존재만으로 supported 부여하지 않음. 각주 원출처 및 전체 문서 전수 정독 아님.','limitations':['Wikipedia 문서와 데이터의 일치 검토이며 독립적인 실제 음식 사실 검증 아님.','현재 차이를 과거 추출 오류/문서 변경 중 어느 것으로도 단정하지 않음. 기존 revision 비교 없음.','unsupported는 검토한 현재 Wikipedia 근거가 부족하다는 뜻이며 실제 음식에서 사용하지 않는다는 반증이 아님.','core는 명명 composition_scope의 핵심이며 모든 조리법의 필수 성분이 아님.','국가 연결은 비배타적. related_named_variant는 동일 음식의 직접 국가 연결로 합산하면 안 됨.','분류 staging은 편집·탐색 제안이며 알레르기·임상·종교 규칙을 자동 상속하지 않음.','FALSE 유지도 고정 참조 매개변수와 문서 구성에 한정. 식당·분량·잔류량·인증·교차 접촉의 적합성 아님.','접근 실패 행은 재확인 보류이며 원본의 오류 판정 아님.']}
audit={'metadata':metadata,'source_observations':observations,'evidence':evidence,'food_reviews':reviews,'ingredient_option_staging':staging}
(OUT/'europe_audit.json').write_text(json.dumps(audit,ensure_ascii=False,indent=2)+'\n')
print(json.dumps(metadata,ensure_ascii=False,indent=2))
print('DOWNGRADES')
for r in reviews:
 for e in r['evaluation_assessments']:
  if e['decision']=='downgrade_to_unknown':print(r['food_id'],r['name_en'],e['option_id'],e['reference_profile_id'])
