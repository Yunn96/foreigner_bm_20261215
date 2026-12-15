import json,hashlib,collections,urllib.parse
from pathlib import Path
B=Path(__file__).parent
rulesfile=B/'source_read_rules.json'; doc=json.loads(rulesfile.read_text()); datafile=Path('research_notes/남은 식이 판정 후속 검수/runtime_after.json'); runtime=json.loads(datafile.read_text()); foodmap={f['id']:f for f in runtime['foods']}
idx=collections.defaultdict(list)
for r in doc['rules']:
 for raw in r['rawNames']:idx[(r['language'],raw)].append(r)
invdoc=json.loads((B/'ingredient_guard_research.json').read_text()); candidates=json.loads((B/'remaining_candidates_before.json').read_text())['pairs']
lexical={('en','coconut milk'):['COCONUT'],('en','coconut cream'):['COCONUT'],('en','soy milk'):['SOYMILK'],('en','rice milk'):['RICEMILK'],('en','bean curd'):['TOFU']}
urlkeys={urllib.parse.unquote(s['url']):s['id'] for s in doc['sources']}
linked=[]
for f in runtime['foods']:
 srcs=sorted({urlkeys[urllib.parse.unquote(u)] for u in f.get('sourceUrls',[]) if urllib.parse.unquote(u) in urlkeys})
 if srcs:linked.append({'foodId':f['id'],'nameEn':f['nameEn'],'definitionSourceIds':srcs,'foodAssertionNewlyReviewed':False})
doc['actualNewFoodSourceExposureIds']=[]
doc['foodSourceExposureExplanation']='No food-specific source adjudication was performed in this rule task. Ingredient definitions were read. The separate conservativeDefinitionPageOverlapFoodIds list captures direct URL overlap already present in food.sourceUrls and may be excluded conservatively, without calling those food assertions rechecked.'
doc['conservativeDefinitionPageOverlapFoodIds']=[x['foodId'] for x in linked]
doc['definitionPageOverlapDetails']=linked
rulesfile.write_text(json.dumps(doc,ensure_ascii=False,indent=2)+'\n')
sha=hashlib.sha256(rulesfile.read_bytes()).hexdigest()
patches=json.loads(Path('mvp/food-roulette/public/data/dietary-corrections.json').read_text()); overrides={(f['foodId'],d['optionId']) for f in patches['foods'] for d in f['decisions']}
triage=[]
for row in candidates:
 f=foodmap[row['foodId']]; hit=[];unmapped=[];lex=[]
 for ingredient in f['ingredients']:
  key=(ingredient['language'],ingredient['raw']); rs=[r for r in idx[key] if row['optionId'] in r['optionIds']]
  if rs:hit.append({'ingredientId':ingredient['id'],'rawName':ingredient['raw'],'language':ingredient['language'],'ruleIds':[r['id'] for r in rs],'sourceIds':sorted({s for r in rs for s in r['sourceIds']})})
 for flag in row['ingredientFlags']:
  i=next(i for i in f['ingredients'] if i['id']==flag['id']);k=(i['language'],i['raw'])
  if k in lexical:lex.append({'ingredientId':i['id'],'rawName':i['raw'],'sourceIds':lexical[k],'outcome':'this_literal_does_not_support_dairy_mapping; no_absence_or_pass_inferred'})
  elif not any(row['optionId'] in r['optionIds'] for r in idx[k]):unmapped.append({'ingredientId':i['id'],'rawName':i['raw'],'language':i['language'],'reason':'No reviewed exact mapping for this option; not proof of no conflict.'})
 if (f['id'],row['optionId']) in overrides:outcome='food_specific_reviewed_override'
 elif row['currentDisposition'] in ['held','fail']:outcome='already_held_or_failed_before_generic_guard'
 elif hit:outcome='reviewed_exact_mapping_supports_unknown_hold'
 elif lex and not unmapped:outcome='lexical_candidate_not_supported_by_reviewed_identity'
 else:outcome='unresolved_no_exact_mapping_for_option'
 triage.append({'key':row['key'],'foodId':f['id'],'optionId':row['optionId'],'mechanicalOutcome':outcome,'baselineDisposition':row['currentDisposition'],'matchingEvidence':hit,'unmappedFlaggedIngredients':unmapped,'lexicalNonMappings':lex,'foodSourceNewlyReviewed':False,'sourceReviewCompleted':False,'basis':'Mechanical comparison of frozen stage37 ingredient snapshots and current stage38 override keys; actual final runtime pool measured by parent separately.'})
for x in invdoc['inventory']:
 key=(x['language'],x['rawName']); rs=idx[key]
 x['mappingStatus']='reviewed_exact_identity_mapping' if rs else 'reviewed_lexical_nonmapping' if key in lexical else 'unresolved_no_reviewed_exact_mapping'
 x['ruleIds']=[r['id'] for r in rs];x['supportedOptionIds']=sorted({o for r in rs for o in r['optionIds']});x['sourceIds']=sorted({s for r in rs for s in r['sourceIds']}) if rs else lexical.get(key,[])
 x['foodAssertionsNewlyReviewed']=False
invdoc['phase']='definition_rules_frozen_candidate_triage_complete'
invdoc['rulesDocument']={'path':str(rulesfile),'sha256':sha,'sourceCount':len(doc['sources']),'ruleCount':len(doc['rules'])}
invdoc['rules']=[]
invdoc['mechanicalCandidateTriage']=triage
invdoc['unmappedNames']=[{'language':x['language'],'rawName':x['rawName'],'status':x['mappingStatus'],'candidateFoodIds':x['candidateFoodIds']} for x in invdoc['inventory'] if not x['ruleIds']]
invdoc['actualNewFoodSourceExposureIds']=[];invdoc['conservativeDefinitionPageOverlapFoodIds']=doc['conservativeDefinitionPageOverlapFoodIds']
(B/'ingredient_guard_research.json').write_text(json.dumps(invdoc,ensure_ascii=False,indent=2)+'\n')
options={'E001','E002','E003','E004','E005','P001','P002','P003','P008'}
checks=[]
def check(name,result):
 checks.append({'test':name,'pass':bool(result)})
 if not result:raise ValueError(name)
sources={s['id']:s for s in doc['sources']}
check('source IDs unique',len(sources)==len(doc['sources']))
check('rule IDs unique',len({r['id'] for r in doc['rules']})==len(doc['rules']))
check('every rule source read',all(s in sources and sources[s]['status']=='read' for r in doc['rules'] for s in r['sourceIds']))
check('all sources Wikipedia HTTPS',all((u:=urllib.parse.urlparse(s['url'])).scheme=='https' and (u.hostname=='wikipedia.org' or u.hostname.endswith('.wikipedia.org')) for s in doc['sources']))
check('only supported option IDs',all(set(r['optionIds'])<=options for r in doc['rules']))
check('every literal is inventory exact raw language',all((r['language'],n) in {(x['language'],x['rawName']) for x in invdoc['inventory']} for r in doc['rules'] for n in r['rawNames']))
check('each literal has individual justification',all(n in r['basis']['literalJustification'] for r in doc['rules'] for n in r['rawNames']))
check('all 2609 pairs triaged uniquely',len(triage)==2609 and len({t['key'] for t in triage})==2609)
check('no food reread falsely claimed',all(not t['foodSourceNewlyReviewed'] and not t['sourceReviewCompleted'] for t in triage))
negatives=[('coconut milk','E001'),('coconut cream','E004'),('soy milk','E004'),('rice milk','E001'),('bean curd','E004'),('eggplant','E003'),('nut milk','E004'),('vegetable broth','E005'),('fish sauce','E005'),('milk','P002'),('goat cheese','E005'),('chicken eggs','E005'),('meat or fish','P001'),('meat or fish','P002'),('meat or fish','E005'),('Bombay duck fish','E005'),('fish dipping sauce','E001')]
for raw,option in negatives:check(f'no unreviewed propagation {raw}/{option}',not any(option in r['optionIds'] for r in idx[('en',raw)]))
for lang,raw,opt in [('en','onion','P008'),('en','beef','P002'),('en','pork','P001'),('en','egg','E003'),('en','milk','E004'),('en','fish sauce','P003'),('en','chicken or pork','P001'),('ko','대파','P008'),('pt','toucinho','P001'),('en','Bombay duck fish','P003')]:check(f'exact reviewed mapping {lang}:{raw}/{opt}',any(opt in r['optionIds'] for r in idx[(lang,raw)]))
# Applicability over all retained ingredient assertions is not source adjudication.
application=[]
for f in runtime['foods']:
 matches=[]
 for i in f['ingredients']:
  rs=idx[(i['language'],i['raw'])]
  if rs:matches.append({'ingredientId':i['id'],'rawName':i['raw'],'language':i['language'],'ruleIds':[r['id'] for r in rs]})
 if matches:application.append({'foodId':f['id'],'matchedIngredients':matches})
invdoc['baselineGlobalMechanicalApplicability']=application
(B/'ingredient_guard_research.json').write_text(json.dumps(invdoc,ensure_ascii=False,indent=2)+'\n')
summary={'readSources':len(doc['sources']),'rules':len(doc['rules']),'mappedExactRawLanguageNames':sum(bool(x['ruleIds']) for x in invdoc['inventory']),'lexicalNonmappingNames':sum(x['mappingStatus']=='reviewed_lexical_nonmapping' for x in invdoc['inventory']),'unresolvedNames':sum(x['mappingStatus']=='unresolved_no_reviewed_exact_mapping' for x in invdoc['inventory']),'candidatePairs':len(triage),'candidateFoods':len({x['foodId'] for x in triage}),'candidateMechanicalOutcomes':dict(collections.Counter(x['mechanicalOutcome'] for x in triage)),'globalBaselineFoodsWithLiteralMatch':len(application),'globalBaselineMatchedIngredientAssertions':sum(len(x['matchedIngredients']) for x in application),'newFoodSourceAdjudications':0,'conservativeDefinitionPageOverlapFoods':len(linked),'checksPassed':len(checks)}
validation={'schemaVersion':1,'phase':'source_rules_frozen','date':'2026-11-04','sourceRulesSha256':sha,'summary':summary,'checks':checks,'limitations':['All source checks are ingredient identity/definition checks; no new food recipe assertions were reread in this subtask.','Mechanical global applicability is not food-source exposure, number of app defects, final runtime holds or accuracy.','Parent measures final rule application after new food-specific corrections and valid original FALSE preservation.','No source-derived safe/absence/TRUE claims. Unmapped terms remain unknown.','Actual fresh holdout exclusion can conservatively include definition-page URL overlaps without claiming those food assertions newly adjudicated.']}
(B/'rule_validation.json').write_text(json.dumps(validation,ensure_ascii=False,indent=2)+'\n')
print(json.dumps(summary,ensure_ascii=False,indent=2));print('SOURCE_RULES_SHA256',sha)
