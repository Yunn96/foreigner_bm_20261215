#!/usr/bin/env python3
"""Compare original120 reference-fixed outputs before/after. Not an independent test."""
import argparse,copy,datetime,importlib.util,json,pathlib
HERE=pathlib.Path(__file__).resolve().parent;OLD=HERE.parent/'음식 데이터 독립 표본 검수'
spec=importlib.util.spec_from_file_location('prior',OLD/'compare_audit.py');audit=importlib.util.module_from_spec(spec);spec.loader.exec_module(audit)
def load(p):return json.loads(p.read_text())
def save(n,d):(HERE/n).write_text(json.dumps(d,ensure_ascii=False,indent=2)+'\n')
def summary(rows):
 flags=['referenceDefinite','definiteMissedFail','definiteMissedButHeld','definiteExploreAllLeak','definiteEverydayDenominator','definiteExploreEverydayLeak','referencePossible','potentialOverExclusionUnconfirmed']
 return {'uniqueFoods':len(rows),'uniqueFoodsWithDefiniteMiss':sum(any(o['definiteMissedFail'] for o in r['options'].values()) for r in rows),'pairs':{f:sum(o[f] for r in rows for o in r['options'].values()) for f in flags}}
def main():
 ap=argparse.ArgumentParser();ap.add_argument('--baseline',default='paired_current_private.json');ap.add_argument('--changed-scope-ids',nargs='*',default=[]);args=ap.parse_args()
 old=load(OLD/'comparison_final.json');current=load(HERE/args.baseline);baseline={r['caseId']:r for r in current['sample']};changed=set(args.changed_scope_ids)
 if (HERE/'freeze_request.json').exists():changed.update(load(HERE/'freeze_request.json').get('changedScopeFoodIds',[]))
 rows=[];changes=[]
 for previous in old['cases']:
  r=copy.deepcopy(previous);b=baseline[r['caseId']]
  r['comparisonKind']='reference_fixed_paired_benchmark_not_fresh_accuracy';r['postRepairScope']=b['food'].get('scope');r['scopeChangedDuringRepair']=r['foodId'] in changed
  for option,o in r['options'].items():
   actual=b['optionOutputs'][option];pool=b['poolResults'][option];D=o['referenceDefinite'];P=o['referencePossible'];miss=D and actual['status']!='fail'
   o.update({'beforeStatus':o['baselineStatus'],'beforeExploreAllVisible':o['pool']['explore_all']['visible'],'baselineStatus':actual['status'],'baselineExcludedFromExploration':actual['excludedFromExploration'],'baselineExplorationEligible':actual['explorationEligible'],'baselineStrictEligible':actual['strictEligible'],'definiteDetectedFail':D and actual['status']=='fail','definiteMissedFail':miss,'definiteMissedButHeld':miss and not actual['explorationEligible'],'definiteExplorationEligible':D and actual['explorationEligible'],'definiteExploreAllLeak':D and pool['explore_all']['visible'],'definiteEverydayDenominator':D and pool['explore_everyday']['inAll'],'definiteExploreEverydayLeak':D and pool['explore_everyday']['visible'],'possibleExploreAllLeak':P and pool['explore_all']['visible'],'possibleEverydayDenominator':P and pool['explore_everyday']['inAll'],'possibleExploreEverydayLeak':P and pool['explore_everyday']['visible'],'strictDefiniteFalsePassAll':D and pool['strict_all']['visible'],'strictDefiniteFalsePassEveryday':D and pool['strict_everyday']['visible'],'potentialOverExclusionUnconfirmed':P and actual['status']=='fail','baselineFailReferenceUnknownNotFalsePositive':o['referenceExpected']=='unknown' and actual['status']=='fail','baselineReasons':actual['reasons'],'pool':pool})
   if o['beforeStatus']!=actual['status'] or o['beforeExploreAllVisible']!=pool['explore_all']['visible']:changes.append({'caseId':r['caseId'],'foodId':r['foodId'],'optionId':option,'beforeStatus':o['beforeStatus'],'afterStatus':actual['status'],'beforeExploreAllVisible':o['beforeExploreAllVisible'],'afterExploreAllVisible':pool['explore_all']['visible'],'referenceExpected':o['referenceExpected'],'referenceComparisonAssessable':o['comparisonAssessable'],'scopeChanged':r['scopeChangedDuringRepair']})
  rows.append(r)
 comparableBefore=[r for r in old['cases'] if r['foodId'] not in changed];comparableAfter=[r for r in rows if r['foodId'] not in changed]
 byArm={arm:{'before':summary([r for r in comparableBefore if r['sampleArm']==arm]),'after':summary([r for r in comparableAfter if r['sampleArm']==arm])} for arm in ['probability','risk_targeted']}
 result={'status':'PAIRED_TUNING_BENCHMARK_NOT_INDEPENDENT_ACCURACY','generatedAt':datetime.datetime.now(datetime.timezone.utc).isoformat(),'reference':'Immutable original final adjudicated120; unresolved33 remain withheld; no retroactive relabeling','currentBaseline':args.baseline,'changedScopeFoodIds':sorted(changed),'scopeChangedCasesHeld':[r['caseId'] for r in rows if r['scopeChangedDuringRepair']],'comparableMetricsByArm':byArm,'originalAll120MetricsByArm':old['metricsByArm'],'changes':changes,'cases':rows}
 save('paired_comparison.json',result)
 lines=['# 기존 표본의 교정 전후 대응 비교','','이전 120개 참조를 고정하고 앱 출력 변화만 비교했다. 수리에 사용한 표본이므로 새 독립 정확도가 아니다. 원래 보류33쌍의 판단을 소급 변경하지 않는다. 구성 범위를 바꾼 음식은 양쪽 비교 분모에서 별도로 뺀다.','','|표본|비교 음식|확정 충돌 쌍|fail 누락 전→후|전체 탐색 노출 전→후|한 끼 노출 전→후|','|---|---:|---:|---:|---:|---:|']
 for arm,m in byArm.items():
  a=m['before'];b=m['after'];x=a['pairs'];y=b['pairs'];lines.append(f"|{arm}|{a['uniqueFoods']}|{x['referenceDefinite']}|{x['definiteMissedFail']}→{y['definiteMissedFail']}|{x['definiteExploreAllLeak']}→{y['definiteExploreAllLeak']}|{x['definiteExploreEverydayLeak']}→{y['definiteExploreEverydayLeak']}|")
 lines+=['',f"구성 변경으로 대응 비교에서 보류한 음식: {len(result['scopeChangedCasesHeld'])}개. 원시 출력 변화 {len(changes)}쌍은 [JSON](paired_comparison.json)에 보존했다.",'','이 수치는 확정된18쌍의 회귀검사와 별개이며, 남은 모든 불일치를 확정 앱 오류로 해석하지 않는다.']
 (HERE/'paired_metrics.md').write_text('\n'.join(lines)+'\n');print(json.dumps(byArm,ensure_ascii=False,indent=2))
if __name__=='__main__':main()
