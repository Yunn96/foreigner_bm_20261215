#!/usr/bin/env python3
"""Compare separately frozen fresh source references against post-repair app. No source research.
Register only on explicit reader freeze: --register-reference a=SHA256 --validate-packet a.
Run without flags after all three primary references are frozen. Never edits prior audit.
"""
import argparse, collections, datetime, hashlib, importlib.util, json, pathlib, sys
HERE=pathlib.Path(__file__).resolve().parent
OLD=HERE.parent/'음식 데이터 독립 표본 검수'
spec=importlib.util.spec_from_file_location('prior_audit',OLD/'compare_audit.py')
a=importlib.util.module_from_spec(spec);spec.loader.exec_module(a)
a.HERE=HERE
def load(name):return json.loads((HERE/name).read_text())
def save(name,value):(HERE/name).write_text(json.dumps(value,ensure_ascii=False,indent=2)+'\n')
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def need(ok,message):
 if not ok:raise ValueError(message)
def verify():
 result=a.verify_immutable_inputs()
 old=load('previous_audit_hashes.json')
 for name,digest in old['files'].items():need(sha(OLD/name)==digest,'Prior audit changed: '+name)
 result['priorAuditUnchangedFiles']=len(old['files'])
 historical=load('previous_research_hashes.json')
 for name,digest in historical.items():need(sha(HERE.parent.parent/name)==digest,'Previous research changed: '+name)
 result['allThreePreviousResearchFilesUnchanged']=len(historical)
 return result

def weighted(rows):
 flags=['referenceDefinite','definiteMissedFail','definiteMissedButHeld','definiteExploreAllLeak','definiteEverydayDenominator','definiteExploreEverydayLeak','referencePossible','potentialOverExclusionUnconfirmed']
 sums={k:sum(r['designWeight']*sum(o[k] for o in r['options'].values()) for r in rows) for k in flags}
 den=sums['referenceDefinite']; everyday=sums['definiteEverydayDenominator']
 return {'kind':'Horvitz-Thompson estimated pair totals; ratios descriptive for untouched frame; nine predicates clustered within food',
 'weightedPairTotals':sums,'weightedMissRatio':sums['definiteMissedFail']/den if den else None,
 'weightedAllExploreLeakRatio':sums['definiteExploreAllLeak']/den if den else None,
 'weightedEverydayExploreLeakRatio':sums['definiteExploreEverydayLeak']/everyday if everyday else None,
 'confidenceIntervals':None,'note':'No population-wide accuracy and no binomial CI over dependent option pairs.'}

def summarize(rows):
 metrics=a.metrics(rows)
 flags=['referenceDefinite','definiteMissedFail','definiteMissedButHeld','definiteExploreAllLeak','definiteEverydayDenominator','definiteExploreEverydayLeak','referencePossible','possibleExploreAllLeak','potentialOverExclusionUnconfirmed']
 metrics['rawPairTotals']={k:sum(o[k] for r in rows for o in r['options'].values()) for k in flags}
 metrics['factSourceReadStatusFoods']=dict(collections.Counter('has_read_wikipedia_fact' if any(a.valid_fact(s) for s in r['referenceSources']) else 'no_read_wikipedia_fact' for r in rows))
 metrics['explicitUnassessableReasons']=dict(collections.Counter(o.get('unassessableReason','missing') for r in rows for o in r['options'].values()))
 return metrics

def write_md(result):
 lines=['# 새 표본 재검증 결과','', '이 결과는 기존 세 감사 240개와 모든 교정 조사 중 원문 확인 음식을 제외한 모집단의 새 표본이다. 참조와 앱의 관찰 불일치이며, 범위 재판정 전 모든 차이를 확정 오류로 부르지 않는다. UNKNOWN을 참음성·통과로 세지 않는다.','', '|표본|고유 음식|확정 충돌 쌍|fail 누락|전체 탐색 노출|한 끼 탐색 노출/분모|가능 충돌 쌍|과잉 제외 의심|','|---|---:|---:|---:|---:|---:|---:|---:|']
 for arm,m in result['metricsByArm'].items():
  q=m['rawPairTotals'];lines.append(f"|{arm}|{m['assignedUniqueFoods']}|{q['referenceDefinite']}|{q['definiteMissedFail']}|{q['definiteExploreAllLeak']}|{q['definiteExploreEverydayLeak']}/{q['definiteEverydayDenominator']}|{q['referencePossible']}|{q['potentialOverExclusionUnconfirmed']}|")
 lines+=['','원문 미열람과 읽었지만 구성·범위 미확인을 별도로 집계했다. 확률 표본과 위험 표본은 합산하지 않는다. 가중 지표는 JSON에 별도 보존하며, 신뢰구간·전체 정확도는 산출하지 않았다.','','[전체 비교](comparison_fresh.json) · [표본 설계](protocol.md)']
 (HERE/'fresh_metrics.md').write_text('\n'.join(lines)+'\n')

def main():
 ap=argparse.ArgumentParser();ap.add_argument('--register-reference',action='append',default=[]);ap.add_argument('--validate-packet',choices=list('abc'));ap.add_argument('--partial',nargs='+',choices=list('abc'));args=ap.parse_args()
 integrity=verify();registry=load('reference_freezes.json') if (HERE/'reference_freezes.json').exists() else {}
 for pair in args.register_reference:
  letter,digest=pair.split('=',1);need(letter in 'abc' and len(letter)==1,'Bad reader');name=f'audit_{letter}_reference.json';need(sha(HERE/name)==digest,'Supplied reference hash mismatch');need(letter not in registry or registry[letter]['sha256']==digest,'Refuse overwrite frozen reference')
  registry[letter]={'filename':name,'sha256':digest,'registeredAt':datetime.datetime.now(datetime.timezone.utc).isoformat(),'authorization':'Explicit reader/parent freeze notification'}
 if args.register_reference:save('reference_freezes.json',registry)
 manifest=load('sample_manifest.json');base={r['caseId']:r for r in load('baseline_private.json')['sample']};schema=load('output_schema.json')
 need(len(base)==60,'Expected60 unique cases');need(collections.Counter(r['sampleArm'] for r in base.values())=={'probability':48,'risk_targeted':12},'Wrong arms')
 need(not ({r['foodId'] for r in base.values()} & set(load('holdout_exclusions.json')['combinedExcludedFoodIds'])),'Contaminated fresh sample')
 letters=[args.validate_packet] if args.validate_packet else args.partial or list('abc');readers={};warnings=[]
 for letter in letters:
  reader,issues=a.validate_reader(letter,registry,schema,load(f'audit_{letter}_blind.json'),base);readers[letter]=reader;warnings+=issues
  for case in reader['cases']:
   for opt,o in case['options'].items():
    need(o['assessable']==(o['unassessableReason']=='none'),f"{case['caseId']}/{opt}: inconsistent assessability reason")
    if not o['assessable']:need(o['expected']=='unknown',f"{case['caseId']}/{opt}: unassessable must be unknown")
 if args.validate_packet:
  save(f'holdout_validation_{args.validate_packet}.json',{'valid':True,'assignments':len(readers[args.validate_packet]['cases']),'issues':warnings,'integrity':integrity});print(json.dumps({'packet':args.validate_packet,'valid':True,'warnings':len(warnings)}));return
 primary=[(letter,c) for letter,d in readers.items() for c in d['cases'] if c['assignmentRole']=='primary'];need(len({c['caseId'] for _,c in primary})==len(primary),'Duplicate primary')
 if not args.partial:need(len(primary)==60,'Missing primary reference')
 rows=[]
 for letter,ref in primary:
  row=a.compare_case(ref,base[ref['caseId']],letter)
  for opt in a.OPTIONS:row['options'][opt]['unassessableReason']=ref['options'][opt]['unassessableReason']
  rows.append(row)
 rows.sort(key=lambda r:r['caseId']);overlap=a.overlaps(readers)
 if not args.partial:need(len(overlap)==6,'Expected6 overlap assignments')
 result={'status':'FRESH_POST_REPAIR_REFERENCE_DISCREPANCIES_UNADJUDICATED','generatedAt':datetime.datetime.now(datetime.timezone.utc).isoformat(),'scope':'Untouched remaining frame only; no overall accuracy; unknown is not true negative; targeted risk kept separate',
 'eligibleHoldoutFoods':manifest['eligibleHoldoutFoods'],'excludedFoodCount':manifest['excludedFoodCount'],'singleSampleStrata':manifest['singleSampleStrata'],'integrity':integrity,'frozenReferences':registry,
 'metricsByArm':{arm:summarize([r for r in rows if r['sampleArm']==arm]) for arm in a.ARMS},'weightedProbability':weighted([r for r in rows if r['sampleArm']=='probability']),
 'sourceRecordStatusByArm':{arm:dict(collections.Counter(s['status'] for r in rows if r['sampleArm']==arm for s in r['referenceSources'])) for arm in a.ARMS},'overlap':overlap,'cases':rows,'validationWarnings':warnings}
 prefix='partial_' if args.partial else '';save(prefix+'comparison_fresh.json',result)
 if not args.partial:write_md(result);save('comparison_fresh_hashes.json',{'inputReferenceHashes':registry,'outputs':{n:sha(HERE/n) for n in ['comparison_fresh.json','fresh_metrics.md','compare_holdout.py']}})
 print(json.dumps({'primary':len(rows),'rawPairsByArm':{arm:m['rawPairTotals'] for arm,m in result['metricsByArm'].items()}},indent=2))
if __name__=='__main__':
 try:main()
 except (ValueError,KeyError,FileNotFoundError,json.JSONDecodeError) as e:print('VALIDATION FAILED:',e,file=sys.stderr);sys.exit(2)
