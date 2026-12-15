import json,re,collections,pathlib,hashlib
root=pathlib.Path(__file__).resolve().parents[2];out=pathlib.Path(__file__).parent
rp=root/'research_notes/음식 데이터 독립 표본 검수/runtime_before.json';bp=root/'research_notes/음식 데이터 독립 표본 검수/baseline_private.json'
r=json.loads(rp.read_text());b={x['foodId']:x['options'] for x in json.loads(bp.read_text())['allFoodSingleOptionOutputs']}
# Broad lexical discovery only. No rule below authorizes exclusion or verifies composition.
patterns={
'egg':(r'\b(?:eggs?|yolks?|omelettes?|omelets?)\b',['E001','E003']),
'dairy':(r'\b(?:milk|butter|cream|cheese|feta|yogu?rt|ghee|buttermilk|curd|mozzarella|cheddar|parmesan|ricotta)\b',['E001','E004']),
'allium':(r'\b(?:garlic|onions?|scallions?|shallots?|leeks?|chives?)\b',['P008']),
'land_meat':(r'\b(?:beef|pork|chicken|duck|turkey|lamb|mutton|goat|veal|bacon|ham|venison|rabbit|goose)\b',['E001','E002','E003','E004','E005']),
'seafood':(r'\b(?:fish|shrimp|prawn|crab|lobster|krill|anchov|sardine|tuna|salmon|oyster|mussel|clam|scallop|squid|octopus|cuttlefish)\w*\b',['E001','E002','E003','E004','P003']),
'pork':(r'\b(?:pork|bacon|ham|lard)\b',['P001']),
'beef':(r'\b(?:beef|veal)\b',['P002']),
}
flags=[]
for f in r['foods']:
 for i in f['ingredients']:
  txt=' '.join(str(i.get(k,'')) for k in ['nameEn','raw']).lower();choice=bool(i.get('choiceGroupId') or i.get('choiceGroupIds') or i.get('choiceOperator')=='OR' or re.search(r'\bor\b',txt)); core=i.get('presence')=='core'; cats=[]
  for group,(pat,ops) in patterns.items():
   if re.search(pat,txt):
    cats.append(group)
    for op in ops:
     status=b[f['id']][op]
     if status['status']=='fail':continue
     flags.append({'foodId':f['id'],'compositionId':f['compositionId'],'nameEn':f['nameEn'],'countries':f.get('availableCountries',f['countries']),'ingredientId':i['id'],'ingredientName':i['nameEn'],'presence':i['presence'],'ingredientStatus':i.get('status'),'pattern':group,'optionId':op,'baselineStatus':status['status'],'baselineExplorationEligible':status['explorationEligible'],'candidateType':'choice_group_missing_definite' if choice else 'recorded_core_missing_definite' if core else 'noncore_missing_possible_review','choiceGroupId':i.get('choiceGroupId'),'sourceUrls':i.get('sourceUrls',[]),'reviewStatus':'unreviewed_lexical_flag'})
  if (choice or re.search(r'\b(?:sauce|broth|stock|paste|gravy|curry|sausage|dumpling|dough|mayonnaise|omelette)\b',txt)) and not cats:
   flags.append({'foodId':f['id'],'compositionId':f['compositionId'],'nameEn':f['nameEn'],'countries':f.get('availableCountries',f['countries']),'ingredientId':i['id'],'ingredientName':i['nameEn'],'presence':i['presence'],'ingredientStatus':i.get('status'),'pattern':'choice_unclassified' if choice else 'composite_unclassified','optionId':None,'baselineStatus':None,'baselineExplorationEligible':None,'candidateType':'source_composition_review_needed','choiceGroupId':i.get('choiceGroupId'),'sourceUrls':i.get('sourceUrls',[]),'reviewStatus':'unreviewed_lexical_flag'})
pairs={(x['foodId'],x['optionId']) for x in flags if x['optionId']};sources=collections.Counter(u for x in flags if x['candidateType']=='recorded_core_missing_definite' for u in x['sourceUrls'])
obj={'date':'2026-11-04','scope':'all 2244 frozen runtime foods; metadata and recorded ingredient text only; not original-source census','inputHashes':{'runtime_before.json':hashlib.sha256(rp.read_bytes()).hexdigest(),'baseline_private.json':hashlib.sha256(bp.read_bytes()).hexdigest()},'rules':{k:{'regex':v[0],'candidateOptionIds':v[1]} for k,v in patterns.items()},'limits':['All flags are hypotheses, not confirmed defects.','Lexical false positives include coconut milk, cocoa butter, cream of tartar, egg alternatives, imitation meat, soy fish sauce, side dishes and broad family forms.','Recorded missing ingredients cannot be detected if no words/metadata hint at them.','Optional/typical variants are not definite conflicts.','Choice groups require source-grounded required/exhaustive review before exclusions.'],'counts':{'foodsScanned':len(r['foods']),'ingredientAssertionsScanned':sum(len(f['ingredients']) for f in r['foods']),'flags':len(flags),'flaggedFoods':len({x['foodId'] for x in flags}),'candidateFoodOptionPairs':len(pairs),'byPattern':dict(collections.Counter(x['pattern'] for x in flags)),'byCandidateType':dict(collections.Counter(x['candidateType'] for x in flags))},'flags':flags}
(out/'population_pattern_flags.json').write_text(json.dumps(obj,ensure_ascii=False,indent=2)+'\n')
print(json.dumps(obj['counts'],ensure_ascii=False,indent=2)); print('TOP SOURCES',sources.most_common(20))
for source in ['https://en.wikipedia.org/wiki/Greek_cuisine','https://en.wikipedia.org/wiki/Georgian_cuisine','https://en.wikipedia.org/wiki/List_of_Peruvian_dishes']:
 print('\nSOURCE',source)
 ids=list(dict.fromkeys(x['foodId'] for x in flags if source in x['sourceUrls'] and x['candidateType']=='recorded_core_missing_definite'))
 for fid in ids:
  ff=[x for x in flags if x['foodId']==fid and source in x['sourceUrls'] and x['candidateType']=='recorded_core_missing_definite'];print(fid,ff[0]['nameEn'],sorted({x['ingredientName'] for x in ff}),sorted({x['optionId'] for x in ff}))
