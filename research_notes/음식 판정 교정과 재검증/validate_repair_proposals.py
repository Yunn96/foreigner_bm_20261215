import json,pathlib,hashlib,collections
p=pathlib.Path(__file__).parent;root=p.parents[1];rp=root/'research_notes/음식 데이터 독립 표본 검수/runtime_before.json';r=json.loads(rp.read_text());fs={f['id']:f for f in r['foods']};ts={t['id'] for t in r['terms']};checks=[];pairs=set();seenfoods=set();receipts={}
for name in ['confirmed_repairs_proposed.json','pattern_repairs_proposed.json']:
 obj=json.loads((p/name).read_text());assert obj['baselineSha256']==hashlib.sha256(rp.read_bytes()).hexdigest();ts.update(t['id'] for t in obj['terms'])
 for patch in obj['foods']:
  f=fs[patch['foodId']];seenfoods.add(f['id']);assert f['compositionId']==patch['compositionId'];ingredients={i['id']:i for i in f['ingredients']}
  for i in patch['ingredientPatches']:assert i['id'] in ingredients;ingredients[i['id']]=i
  for i in patch['addIngredients']:assert i['id'] not in ingredients;assert i['termId'] in ts;ingredients[i['id']]=i
  for d in patch['decisions']:
   key=(f['id'],d['optionId']);assert key not in pairs; pairs.add(key);assert set(d['ingredientIds'])<=set(ingredients);assert d['evidenceUrls'] and all('wikipedia.org/' in u for u in d['evidenceUrls']);assert d['kind'] in ['core','required_any_of','possible'];
   if d['kind']=='core':assert all(ingredients[i]['presence']=='core' and not ingredients[i].get('choiceGroupId') for i in d['ingredientIds'])
   if d['kind']=='required_any_of':
    g=d['choiceGroup'];assert g['required'] is True and g['exhaustive'] is True;assert len(g['alternatives'])>=2;assert set(i for a in g['alternatives'] for i in a['ingredientIds'])==set(d['ingredientIds']);assert all(ingredients[i]['choiceGroupId']==g['id'] and ingredients[i]['choiceOperator']=='OR' for i in d['ingredientIds'])
  f['ingredients']=list(ingredients.values())
  for rec in patch['sourceReads']:
   receipts.setdefault(rec['url'],{'url':rec['url'],'status':'read','date':'2026-11-04','sections':[],'foodIds':[]})
   receipts[rec['url']]['sections']=list(dict.fromkeys(receipts[rec['url']]['sections']+[rec['section']]));receipts[rec['url']]['foodIds']=list(dict.fromkeys(receipts[rec['url']]['foodIds']+[patch['foodId']]))
checks=['frozen runtime hash unchanged','food and composition ids preserved','added ingredient ids unique after sequential integration','term references exist','decision ingredient references exist including phase1 references','no duplicate food-option proposals','Wikipedia evidence URLs present','core decisions use non-OR core ingredients','required groups have >=2 explicit alternatives','alternative ingredient union equals evaluated set','OR ingredient group/operator metadata matches']
obj={'date':'2026-11-04','passed':True,'checks':checks,'counts':{'uniqueFoods':len(seenfoods),'uniqueFoodOptionDecisions':len(pairs),'usedWikipediaPages':len(receipts)},'sha256':{n:hashlib.sha256((p/n).read_bytes()).hexdigest() for n in ['confirmed_repairs_proposed.json','pattern_repairs_proposed.json','population_pattern_flags.json']},'limits':'Structure and provenance consistency checks; not runtime engine validation or a new independent food audit.'}
(p/'repair_proposal_validation.json').write_text(json.dumps(obj,ensure_ascii=False,indent=2)+'\n');(p/'repair_source_receipts.json').write_text(json.dumps({'usedSources':list(receipts.values()),'auxiliaryNotUsed':[{'url':'https://en.wikipedia.org/wiki/Tirokafteri','status':'read','section':'Lead L118–119','purpose':'Possible variant context only; not used for corrections.'},{'url':'https://en.wikipedia.org/wiki/Ground_meat','status':'opened_only','purpose':'Exploratory open; factual body not used as evidence.'}]},ensure_ascii=False,indent=2)+'\n');print(obj['counts'])
