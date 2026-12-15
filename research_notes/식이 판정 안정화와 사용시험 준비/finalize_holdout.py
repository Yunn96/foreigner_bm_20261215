#!/usr/bin/env python3
"""Technical finalization only: arithmetic, immutable-input proof, result table and review queue.
No source retrieval, recipe interpretation, app edits or reference modification.
"""
import collections,datetime,hashlib,importlib.util,json,pathlib,re
HERE=pathlib.Path(__file__).resolve().parent
spec=importlib.util.spec_from_file_location('holdout_compare',HERE/'compare_holdout.py');c=importlib.util.module_from_spec(spec);spec.loader.exec_module(c)
def load(n):return json.loads((HERE/n).read_text())
def save(n,d):(HERE/n).write_text(json.dumps(d,ensure_ascii=False,indent=2)+'\n')
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def need(ok,message):
 if not ok:raise ValueError(message)
def cell(v):return str(v).replace('|','\\|').replace('\n',' ')
def main():
 integrity=c.verify();manifest=load('sample_manifest.json');result=load('comparison_fresh.json');registry=load('reference_freezes.json');need(set(registry)==set('abc'),'All3 frozen readers required')
 refs={l:load(f'audit_{l}_reference.json') for l in 'abc'}
 for l,r in registry.items():need(sha(HERE/r['filename'])==r['sha256'],f'Frozen reference changed:{l}')
 primaries={r['caseId']:(l,r) for l,d in refs.items() for r in d['cases'] if r['assignmentRole']=='primary'}
 need(len(primaries)==60,'60 unique primary refs required');need(sum(len(d['cases']) for d in refs.values())==66,'66 reads including overlap required')
 rows=result['cases'];need(len(rows)==60 and len({r['foodId'] for r in rows})==60,'60 unique result foods required');need({r['caseId'] for r in rows}==set(primaries),'Result/reference mismatch')
 need(collections.Counter(r['sampleArm'] for r in rows)=={'probability':48,'risk_targeted':12},'Arm mismatch');need(all(len(r['options'])==9 for r in rows),'9 predicates per case')
 excluded=set(load('holdout_exclusions.json')['combinedExcludedFoodIds']);need(not ({r['foodId'] for r in rows}&excluded),'Holdout contamination')
 arithmetic={}
 for arm in ['probability','risk_targeted']:
  armrows=[r for r in rows if r['sampleArm']==arm];calc=collections.Counter()
  for r in armrows:
   for opt,o in r['options'].items():
    expected=o['referenceExpected'];assessable=o['comparisonAssessable'];D=bool(assessable and expected=='exclude');P=bool(assessable and expected=='possible');status=o['baselineStatus'];pool=o['pool']
    independent={'referenceDefinite':D,'definiteMissedFail':D and status!='fail','definiteMissedButHeld':D and status!='fail' and not o['baselineExplorationEligible'],'definiteExploreAllLeak':D and pool['explore_all']['visible'],'definiteEverydayDenominator':D and pool['explore_everyday']['inAll'],'definiteExploreEverydayLeak':D and pool['explore_everyday']['visible'],'referencePossible':P,'possibleExploreAllLeak':P and pool['explore_all']['visible'],'potentialOverExclusionUnconfirmed':P and status=='fail'}
    for key,value in independent.items():need(o[key]==value,f'Arithmetic mismatch {r["caseId"]}/{opt}/{key}');calc[key]+=int(value)
    if expected=='unknown':need(not D and not P,f'Unknown entered conflict denominator:{r["caseId"]}/{opt}')
    if not assessable:need(not D and not P,f'Unassessable entered denominator:{r["caseId"]}/{opt}')
  need(dict(calc)==result['metricsByArm'][arm]['rawPairTotals'],f'Arm sum mismatch:{arm}')
  for key,value in calc.items():need(value==sum(m[key] for m in result['metricsByArm'][arm]['optionPairs'].values()),f'Per-option totals mismatch:{arm}/{key}')
  arithmetic[arm]={'foods':len(armrows),'optionPairs':9*len(armrows),'rawPairTotals':dict(calc),'referenceOutcomePairs':dict(collections.Counter(o['referenceExpected'] for r in armrows for o in r['options'].values()))}
 overlaps=[]
 for letter,d in refs.items():
  for r in d['cases']:
   if r['assignmentRole']!='overlap_quality_check':continue
   owner,p=primaries[r['caseId']];diffs={}
   for opt in c.a.OPTIONS:
    x=p['options'][opt];y=r['options'][opt]
    if (x['expected'],x['assessable'])!=(y['expected'],y['assessable']):diffs[opt]={'primaryExpected':x['expected'],'overlapExpected':y['expected'],'primaryAssessable':x['assessable'],'overlapAssessable':y['assessable']}
   overlaps.append({'caseId':r['caseId'],'primaryReader':owner,'overlapReader':letter,'optionDifferences':diffs,'labelAgreements':sum(p['options'][o]['expected']==r['options'][o]['expected'] for o in c.a.OPTIONS),'labelAndAssessabilityAgreements':9-len(diffs),'claimDifferences':{k:{'primary':p[k]['status'],'overlap':r[k]['status']} for k in ['identity','countryAssociation','mealUsage'] if p[k]['status']!=r[k]['status']}})
 need(len(overlaps)==6,'Exactly6 overlaps expected');need(len({x['caseId'] for x in overlaps})==6,'Duplicate overlap')
 for computed in overlaps:
  matching=[x for x in result['overlap'] if x['caseId']==computed['caseId']];need(len(matching)==1,'Overlap table mismatch');need(matching[0]['exactLabelAgreements']==computed['labelAgreements'],'Label agreement mismatch');need(matching[0]['exactLabelAndAssessabilityAgreements']==computed['labelAndAssessabilityAgreements'],'Assessability agreement mismatch')
 overlap_by_case={x['caseId']:x for x in overlaps}
 warnings=result.get('validationWarnings',[]);queue=[]
 for r in rows:
  opts=r['options'];signals=[]
  for field,kind in [('definiteExploreAllLeak','observed_reference_definite_exploration_leak'),('definiteMissedButHeld','observed_reference_definite_fail_missing_but_held'),('potentialOverExclusionUnconfirmed','observed_possible_reference_app_fail_UNCONFIRMED'),('possibleExploreAllLeak','source_possible_conflict_exploration_exposure_NOT_definite_error')]:
   ids=[k for k,o in opts.items() if o[field]]
   if ids:signals.append({'kind':kind,'optionIds':ids})
  ov=overlap_by_case.get(r['caseId'])
  if ov and (ov['optionDifferences'] or ov['claimDifferences']):signals.append({'kind':'independent_reader_disagreement_UNRESOLVED','detail':ov})
  unassessed={o:v['unassessableReason'] for o,v in opts.items() if v['unassessableReason']!='none'}
  if unassessed:signals.append({'kind':'source_scope_or_composition_unassessable','options':unassessed})
  rel=[w for w in warnings if w['caseId']==r['caseId'] and w.get('kind') in ['exclude_role_requires_adjudication','option_identity_gate','ingredient_without_read_wikipedia_fact']]
  if rel:signals.append({'kind':'role_or_evidence_protocol_warning','items':rel})
  claims={k:r[k]['status'] for k in ['identity','countryAssociation','mealUsage'] if r[k]['status'] in ['unresolved','mismatch']}
  if claims:signals.append({'kind':'claim_unresolved_or_mismatch','claims':claims})
  if signals:
   leak=sum(o['definiteExploreAllLeak'] for o in opts.values());doubt=any(s['kind'] in ['independent_reader_disagreement_UNRESOLVED','role_or_evidence_protocol_warning','source_scope_or_composition_unassessable'] for s in signals)
   queue.append({'caseId':r['caseId'],'foodId':r['foodId'],'nameEn':r['nameEn'],'country':r['country'],'sampleArm':r['sampleArm'],'priority':1 if leak else 2 if doubt else 3,'observedDefiniteLeakPairs':leak,'confirmedDefect':False,'status':'OBSERVED SIGNAL ONLY — exact composition/source comparison still required','baselineScope':r['baselineScope'],'referenceScope':r['referenceScope'],'signals':signals,'rootCause':'unassigned; no source adjudication performed','sourceUrls':sorted({s['url'] for s in r['referenceSources']})})
 queue.sort(key=lambda r:(r['priority'],-r['observedDefiniteLeakPairs'],r['caseId']))
 save('fresh_review_queue.json',{'generatedAt':datetime.datetime.now(datetime.timezone.utc).isoformat(),'status':'UNADJUDICATED_FRESH_REVIEW_QUEUE','scope':'No new source reads, automated semantic decisions or confirmed defect attribution. Possible exposures are not definite false negatives.','caseCount':len(queue),'priorityCounts':dict(collections.Counter(r['priority'] for r in queue)),'cases':queue})
 lines=['# 새 표본 60개 음식별 결과','','확률48개와 위험12개를 구분했다. D는 원문 참조의 확정 충돌, P는 가능한 충돌이다. D 누락은 앱에서 fail이 아닌 쌍, D 노출은 실제 전체 탐색 후보에 남은 쌍이다. P 노출은 확정 오류가 아니며 P→fail은 과잉 제외 의심이다. 미열람은 기록한 음식 사실 출처 중 read가 아닌 개수이고, 읽었지만 범위/구성 미확인은 별도로 표시했다. 모든 차이는 재판정 전 관찰 불일치다.','','|사례|음식|국가·문맥|표본|차수|유형|정체성|국가연결|한끼|사실출처 미열람/수|범위·구성 미확인 옵션|D 쌍|D 누락|D 노출|P 쌍|P 노출|P→fail 의심|','|---|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|']
 for r in rows:
  facts=[s for s in r['referenceSources'] if s.get('purpose') in ['food_facts','food_facts_and_usage']];unread=sum(s['status']!='read' for s in facts);opts=r['options'];counts=[sum(o[f] for o in opts.values()) for f in ['referenceDefinite','definiteMissedFail','definiteExploreAllLeak','referencePossible','possibleExploreAllLeak','potentialOverExclusionUnconfirmed']];not_source=sum(o['unassessableReason'] in ['scope_unresolved','identity_unresolved','insufficient_composition'] for o in opts.values());url=next((s['url'] for s in facts if s['status']=='read'),None);name=cell(r['nameEn']);name=f'[{name}]({url})' if url else name
  vals=[r['caseId'],name,f"{r['country']} / {r['contextKind']}",r['sampleArm'],r['cohort'],r['foodType'],r['identity']['status'],r['countryAssociation']['status'],r['mealUsage']['status'],f'{unread}/{len(facts)}',not_source,*counts];lines.append('|'+'|'.join(cell(v) if i!=1 else v for i,v in enumerate(vals))+'|')
 lines+=['','[전체 비교](comparison_fresh.json) · [검토 대기 목록](fresh_review_queue.json) · [최종 기술 검증](final_validation.json)']
 (HERE/'fresh_case_results.md').write_text('\n'.join(lines)+'\n')
 paired={r['caseId']:r for r in load('paired_current_private.json')['sample']};reg=load('repair_regression.json');scope=load('prospective_scope_regression.json');need(reg['confirmedPairs']==18 and reg['confirmedPassed']==18 and reg['allPassed'],'Confirmed regression failed');need(reg['actualPoolChecks']==168,'168 actual pool checks expected')
 for row in reg['regressions']:
  b=paired[row['caseId']];need(b['optionOutputs'][row['optionId']]['status']=='fail','Confirmed pair no longer fail');need(not b['poolResults'][row['optionId']]['explore_all']['visible'],'Confirmed pair exposed');need(all(x['pass'] for x in row['poolChecks']),'A recorded pool check failed')
 need(scope['actualPairs']==33 and scope['passed']==33,'Prospective33 failed')
 for row in scope['checks']:
  actual=paired[row['caseId']]['optionOutputs'][row['optionId']];need(actual['status']==row['proposedAppStatus'] and actual['explorationEligible']==row['proposedExplorationEligible'],'Prospective scope pair mismatch')
 need(all(x['pass'] and x['actualStatus']=='unknown' for x in reg['negativeControls']),'Species controls changed')
 testlog=(HERE/'app_tests.log').read_text();testcounts={k:int(re.search(r'^# '+k+r' (\d+)$',testlog,re.M).group(1)) for k in ['tests','pass','fail']};need(testcounts['tests']==testcounts['pass'] and testcounts['fail']==0 and testcounts['tests']>=85,'App tests failed')
 implementation=load('implementation_validation.json');need(implementation['tests']['passed']==testcounts['pass'] and implementation['tests']['failed']==0,'Implementation validation mismatch')
 outputs=['comparison_fresh.json','fresh_metrics.md','fresh_case_results.md','fresh_review_queue.json','finalize_holdout.py'];artifactfiles=['repair_regression.json','prospective_scope_regression.json','paired_baseline_after.json','followup_regression.json','implementation_validation.json','app_tests.log']
 validation={'status':'PASS','validatedAt':datetime.datetime.now(datetime.timezone.utc).isoformat(),'scope':'Technical validation only. Fresh source interpretations unadjudicated; no population accuracy or new confirmed defects.','immutableIntegrity':integrity,'referenceFreezes':registry,'checks':{'primary60UniqueFoods':True,'probability48Risk12Separate':True,'all9Predicates540PrimaryPairs':True,'sixOverlapReads54AdditionalPairsExcludedFromPrimaryDenominators':True,'unknownNeverTrueNegativeOrPass':True,'sourceUnreadSeparatedFromReadButUnresolved':True,'rawArithmeticMatchesPerOptionAndArmTotals':True,'noPriorOrRepairSourceReadFoodInFreshSample':True,'confirmed18StillFailWith168RecordedPoolChecks':True,'prospectiveScope33Matches':True,'negativeSpeciesControls3StayUnknown':True,'oldAuditsAndFrozenDietaryInputsUnchanged':True,'freshCaseTable60Rows':sum(1 for line in lines if line.startswith('|BTS'))==60},'independentArithmetic':arithmetic,'overlap':{'cases':6,'optionComparisons':54,'labelAgreements':sum(r['labelAgreements'] for r in overlaps),'labelAndAssessabilityAgreements':sum(r['labelAndAssessabilityAgreements'] for r in overlaps),'casesWithOptionDifferences':sum(bool(r['optionDifferences']) for r in overlaps),'casesWithClaimDifferences':sum(bool(r['claimDifferences']) for r in overlaps),'details':overlaps},'tests':{'counts':testcounts,'logFile':'app_tests.log','logSha256':sha(HERE/'app_tests.log'),'note':'Previously completed app tests at frozen implementation; not rerun because app inputs remain unchanged.'},'outputSha256':{n:sha(HERE/n) for n in outputs},'supportingArtifactSha256':{n:sha(HERE/n) for n in artifactfiles}}
 need(all(validation['checks'].values()),'Validation check false');save('final_validation.json',validation)
 print(json.dumps({'status':'PASS','metrics':arithmetic,'overlap':{k:v for k,v in validation['overlap'].items() if k!='details'},'reviewQueue':len(queue)},ensure_ascii=False,indent=2))
if __name__=='__main__':main()
