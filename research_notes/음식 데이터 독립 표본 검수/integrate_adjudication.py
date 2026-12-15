#!/usr/bin/env python3
"""Apply a separately frozen adjudication to a new comparison layer, never to app data/references.
Usage: python3 integrate_adjudication.py --adjudication-sha256 HASH
"""
import argparse, copy, datetime, hashlib, importlib.util, json, pathlib, sys
from urllib.parse import urlparse
HERE=pathlib.Path(__file__).resolve().parent
spec=importlib.util.spec_from_file_location('audit_comparator',HERE/'compare_audit.py')
cmp=importlib.util.module_from_spec(spec);spec.loader.exec_module(cmp)
need=cmp.need;load=cmp.load;save=cmp.save;OPTIONS=cmp.OPTIONS;ARMS=cmp.ARMS
APP_DEFECT_TYPES={'confirmed_data_omission','confirmed_rule_gap','confirmed_over_exclusion'}
OTHER_ADJUDICATION_TYPES={'reader_correction','scope_unresolved','none','unresolved'}


def read_wiki(s):
    host=urlparse(s.get('url','')).hostname or ''
    return s.get('status')=='read' and s.get('purpose')!='usage_only' and (host=='wikipedia.org' or host.endswith('.wikipedia.org')) and bool(s.get('section')) and bool(s.get('paraphrase'))


def recalculate(cell,base,expected,assessable):
    """Only arithmetic flags change; all original evidence remains separately accessible."""
    b=base['output'];pool=base['pool'];definite=bool(assessable and expected=='exclude');possible=bool(assessable and expected=='possible')
    missed=definite and b['status']!='fail'
    cell.update({'referenceExpected':expected,'referenceAssessable':bool(assessable),'comparisonAssessable':bool(assessable),
        'referenceDefinite':definite,'referencePossible':possible,'definiteDetectedFail':definite and b['status']=='fail',
        'definiteMissedFail':missed,'definiteMissedButHeld':missed and not b['explorationEligible'],
        'definiteExplorationEligible':definite and b['explorationEligible'],'definiteExploreAllLeak':definite and pool['explore_all']['visible'],
        'definiteEverydayDenominator':definite and pool['explore_everyday']['inAll'],'definiteExploreEverydayLeak':definite and pool['explore_everyday']['visible'],
        'possibleExploreAllLeak':possible and pool['explore_all']['visible'],'possibleEverydayDenominator':possible and pool['explore_everyday']['inAll'],
        'possibleExploreEverydayLeak':possible and pool['explore_everyday']['visible'],'strictDefiniteFalsePassAll':definite and pool['strict_all']['visible'],
        'strictDefiniteFalsePassEveryday':definite and pool['strict_everyday']['visible'],'potentialOverExclusionUnconfirmed':possible and b['status']=='fail',
        'baselineFailReferenceUnknownNotFalsePositive':expected=='unknown' and b['status']=='fail'})
    return cell


def main():
    ap=argparse.ArgumentParser();ap.add_argument('--adjudication-sha256',required=True);args=ap.parse_args()
    integrity=cmp.verify_immutable_inputs()
    frozen=load('reference_freezes.json')
    for letter,info in frozen.items():need(cmp.sha(HERE/info['filename'])==info['sha256'],f'Frozen reference {letter} changed')
    for name,expected in load('comparison_hashes.json')['outputSha256'].items():need(cmp.sha(HERE/name)==expected,f'Initial comparison artifact changed: {name}')
    packet_hash=load('adjudication_packet_hash.json');need(cmp.sha(HERE/'adjudication_packet.json')==packet_hash['sha256'],'Frozen adjudication packet changed')
    actual=cmp.sha(HERE/'adjudication.json');need(actual==args.adjudication_sha256,'Adjudication supplied freeze hash mismatch')
    existing=load('adjudication_freeze.json') if (HERE/'adjudication_freeze.json').exists() else None
    need(not existing or existing['sha256']==actual,'Refuse replacing frozen adjudication')
    decision_doc=load('adjudication.json');packet=load('adjudication_packet.json');pre=load('comparison_preliminary.json');baseline=load('baseline_private.json')
    need(not pre['missingReaders'] and len(pre['cases'])==120,'Final adjustment requires complete initial comparison')
    expected_cases=cmp.unique_map(packet['cases'],'caseId','packet');decision_cases=cmp.unique_map(decision_doc['cases'],'caseId','adjudication')
    need(set(expected_cases)==set(decision_cases),f'Adjudication cases differ missing={set(expected_cases)-set(decision_cases)}, extra={set(decision_cases)-set(expected_cases)}')
    base_by_case=cmp.unique_map(baseline['sample'],'caseId','baseline');rows=copy.deepcopy(pre['cases']);by_case={r['caseId']:r for r in rows}
    updates=[];confirmed=[];reader_corrections=[];excluded=[];adjudicated_pair_keys=set()
    for cid,c in decision_cases.items():
        decisions=cmp.unique_map(c['decisions'],'optionId',f'{cid} decisions')
        case_findings=cmp.unique_map(c.get('caseFindings',[]),'findingId',f'{cid} findings')
        need(set(decisions)<=set(OPTIONS),f'{cid}: invalid option ID')
        identity_unresolved=c.get('identityWideUnresolved',False)
        need(type(identity_unresolved) is bool,f'{cid}: identityWideUnresolved must be boolean')
        need(identity_unresolved or set(expected_cases[cid]['implicatedOptions'])<=set(decisions),f'{cid}: missing implicated option decisions {set(expected_cases[cid]["implicatedOptions"])-set(decisions)}')
        if identity_unresolved:
            for opt in OPTIONS:decisions.setdefault(opt,{'optionId':opt,'decisionStatus':'unresolved','finalExpected':None,'assessable':False,'scopeMatch':'unresolved','sourceReads':c.get('sourceReads',[]),'reason':c.get('identityReason','Identity-wide unresolved adjudication'),'confirmedDefectType':'unresolved'})
        by_case[cid]['scopeMatch']='PAIR_SPECIFIC_ADJUDICATION: see option decisions; unreviewed options remain unadjudicated'
        for opt,original_decision in decisions.items():
            d=copy.deepcopy(original_decision)
            if d.get('findingId'):
                need(d['findingId'] in case_findings,f'{cid}/{opt}: missing linked caseFinding')
                d['resolvedFinding']=case_findings[d['findingId']]
                d['effectiveReason']=d['resolvedFinding']['reason']
                d['effectiveSourceReads']=d['resolvedFinding']['sourceReads']
            else:
                d['effectiveReason']=d.get('reason','')
                d['effectiveSourceReads']=d.get('sourceReads',[])
            need(d.get('decisionStatus') in ('resolved','unresolved'),f'{cid}/{opt}: invalid decisionStatus')
            need(d.get('scopeMatch') in ('matched','mismatched','unresolved'),f'{cid}/{opt}: invalid scopeMatch')
            need(type(d.get('assessable')) is bool,f'{cid}/{opt}: invalid assessable')
            need(isinstance(d.get('sourceReads'),list) and isinstance(d.get('reason'),str) and d['reason'].strip(),f'{cid}/{opt}: missing sourceReads/reason')
            unresolved=d['decisionStatus']=='unresolved' or d['scopeMatch']!='matched' or identity_unresolved or d.get('excludeFromDefinitiveMetrics',False)
            if d['decisionStatus']=='unresolved':need(d['finalExpected'] is None and not d['assessable'],f'{cid}/{opt}: unresolved must have null expected/false assessable')
            else:need(d.get('finalExpected') in ('exclude','possible','unknown'),f'{cid}/{opt}: resolved must have valid expected')
            if d['assessable'] and d.get('finalExpected') in ('exclude','possible'):
                need(any(read_wiki(s) for s in d['effectiveSourceReads']),f'{cid}/{opt}: factual outcome lacks a directly read Wikipedia passage')
            defect_type=d.get('confirmedDefectType','none')
            need(defect_type in APP_DEFECT_TYPES|OTHER_ADJUDICATION_TYPES,f'{cid}/{opt}: unknown adjudication classification {defect_type}')
            if defect_type in APP_DEFECT_TYPES:
                need(d['decisionStatus']=='resolved' and any(read_wiki(source) for source in d['effectiveSourceReads']),f'{cid}/{opt}: confirmed app defect requires resolved source evidence')
            effective=bool(d['assessable'] and not unresolved)
            expected=d.get('finalExpected') or 'unknown'
            old=copy.deepcopy(by_case[cid]['options'][opt]);cell=by_case[cid]['options'][opt]
            b=base_by_case[cid];recalculate(cell,{'output':b['optionOutputs'][opt],'pool':b['poolResults'][opt]},expected,effective)
            cell['initialReference']={k:old[k] for k in ['referenceExpected','referenceAssessable','comparisonAssessable','referenceBasis','referenceIngredients','referenceSourceUrls']}
            cell['adjudication']=d;cell['adjudicationGateExcluded']=bool(unresolved)
            cell['referenceBasis']=d['effectiveReason'];cell['referenceSourceUrls']=[s.get('url') for s in d['effectiveSourceReads']]
            cell['referenceIngredients']=d.get('ingredients',[])
            cell['referenceIngredientsNote']='Adjudication source passage/reason controls adjusted outcome; initial reconstructed ingredients retained under initialReference.'
            cell['unassessableReasons']=[] if effective else (['contested_scope_or_verdict_unresolved'] if unresolved else ['adjudicator_unassessable'])
            cell['confirmedDefectType']=d.get('confirmedDefectType','unresolved')
            cell['confirmedOverExclusion']=bool(effective and defect_type=='confirmed_over_exclusion' and expected=='possible' and b['optionOutputs'][opt]['status']=='fail')
            if cell['confirmedOverExclusion']: cell['potentialOverExclusionUnconfirmed']=False
            adjudicated_pair_keys.add((cid,opt))
            update={'caseId':cid,'nameEn':by_case[cid]['nameEn'],'sampleArm':by_case[cid]['sampleArm'],'optionId':opt,
                'beforeExpected':old['referenceExpected'],'beforeAssessable':old['comparisonAssessable'],'finalExpected':d.get('finalExpected'),
                'finalComparisonAssessable':effective,'scopeMatch':d['scopeMatch'],'decisionStatus':d['decisionStatus'],'confirmedDefectType':d.get('confirmedDefectType'),
                'definiteMissBefore':old['definiteMissedFail'],'definiteMissAfter':cell['definiteMissedFail'],
                'exploreLeakBefore':old['definiteExploreAllLeak'],'exploreLeakAfter':cell['definiteExploreAllLeak'],'reason':d['effectiveReason']}
            updates.append(update)
            if unresolved:excluded.append(update)
            if defect_type in APP_DEFECT_TYPES and d['decisionStatus']=='resolved':confirmed.append(update)
            if defect_type=='reader_correction':reader_corrections.append(update)
    by_arm={arm:cmp.metrics([r for r in rows if r['sampleArm']==arm]) for arm in ARMS}
    breakdowns={arm:{field:{value:cmp.metrics([r for r in rows if r['sampleArm']==arm and r[field]==value]) for value in sorted({r[field] for r in rows if r['sampleArm']==arm})} for field in ['country','cohort','foodType','region','contextKind']} for arm in ARMS}
    reviewed_rows=copy.deepcopy(rows)
    for row in reviewed_rows:
        for opt,cell in row['options'].items():
            if (row['caseId'],opt) not in adjudicated_pair_keys:
                b=base_by_case[row['caseId']];recalculate(cell,{'output':b['optionOutputs'][opt],'pool':b['poolResults'][opt]},'unknown',False)
    result={**pre,'status':'ADJUDICATION_ADJUSTED_BEFORE_ONLY','generatedAt':datetime.datetime.now(datetime.timezone.utc).isoformat(),
        'integrity':integrity,'adjudicationSha256':actual,'scope':'Before-only comparison adjusted for a bounded18-case source adjudication. Unresolved/mismatched contested pairs excluded. Unreviewed primary reference discrepancies remain unadjudicated, not confirmed app errors.',
        'metricsByArm':by_arm,'breakdownsByArm':breakdowns,'cases':rows,'adjudicationChanges':updates,
        'excludedContestedPairs':excluded,'confirmedAdjudicatedDefectPairs':confirmed,'readerCorrectionPairs':reader_corrections,
        'adjudicatedPairOnlyMetricsByArm':{arm:cmp.metrics([r for r in reviewed_rows if r['sampleArm']==arm]) for arm in ARMS},
        'adjudicationCounts':{'cases':len(decision_cases),'optionDecisions':len(updates),'excludedContestedPairs':len(excluded),'confirmedDefectPairs':len(confirmed),'confirmedDefectUniqueFoods':len({u['caseId'] for u in confirmed}),'readerCorrectionPairs':len(reader_corrections)},
        'initialComparisonPreserved':'comparison_preliminary.json','initialMetricsPreserved':'metrics.md',
        'allInitialReferencesPreserved':True,'runtimeChangesMade':False}
    save('comparison_final.json',result)
    save('reference_adjudicated.json',{'source':'immutable initial primary references plus frozen adjudication overlay','adjudicationSha256':actual,'originalReferenceHashes':frozen,'updates':updates,'adjudication':decision_doc})
    cmp.write_markdown('metrics_final.md',result)
    path=HERE/'metrics_final.md';text=path.read_text().replace('# 동결 기준 대조 — 원문 판독 후 잠정 집계','# 동결 기준 대조 — 제한된 원문 재판정 반영').replace('음식/변형 범위와 출처 해석의 불일치는 아직 재판정하지 않았으며, 발견 신호를 확정된 앱 오류로 단정하지 않는다.','음식/변형 범위와 출처 해석의 핵심18사례만 별도 재판정했다. 나머지 최초 판독과의 차이는 확정된 앱 오류로 단정하지 않는다.').replace('comparison_preliminary.json의 breakdownsByArm','comparison_final.json의 breakdownsByArm')
    prefix=f"재판정 {len(decision_cases)}음식/{len(updates)}옵션결정을 별도 반영했다. 미해결·범위 불일치 {len(excluded)}옵션쌍은 최종 확정/가능충돌 분모에서 제외했다. 남은 표본 전체가 재판정을 받은 것은 아니므로 미재판정 불일치와 확정 결함을 구별한다. 최초 metrics.md·comparison_preliminary.json·모든 판독파일 및 앱 데이터는 보존했다. 앱 교정은 아직 하지 않았다.\n\n"
    text=text.replace('\n\n','\n\n'+prefix,1)
    text+='\n## 별도 재판정에서 확인한 결함과 나머지 불일치\n\n'
    text+=f"명시된 confirmed_data_omission / confirmed_rule_gap / confirmed_over_exclusion 결정 {len(confirmed)}옵션쌍({len({u['caseId'] for u in confirmed})}음식)은 comparison_final.json의 confirmedAdjudicatedDefectPairs에 별도 보존했다. 이는 전체 표본의 모든 불일치를 확정한 숫자가 아니다. 재판정 쌍만의 산술 집계는 adjudicatedPairOnlyMetricsByArm에 있다.\n"
    path.write_text(text)
    summary={'status':result['status'],'adjudicationCounts':result['adjudicationCounts'],'metricsByArm':by_arm,
        'adjudicatedPairOnlyMetricsByArm':result['adjudicatedPairOnlyMetricsByArm'],
        'initialRawMetricsByArm':pre['metricsByArm'],'excludedContestedPairs':excluded,
        'confirmedAdjudicatedDefectPairs':confirmed,'readerCorrectionPairs':reader_corrections,'sourceRecordStatusByArm':pre['sourceRecordStatusByArm'],
        'limits':['96 probability-selected foods and24 risk-selected foods reported separately',
            'Nine predicates are correlated option-pairs, not1080 independent foods',
            'All-scope and default-meal exploration denominators differ',
            'Only18 cases received final adjudication; remaining primary-reference discrepancies are unadjudicated',
            'Unknown does not establish absence or a true negative; no overall accuracy, CI, or venue-safety estimate',
            'Source access failures differ from unknown assessability conventions',
            'Before-only audit; app/code/data unchanged'],
        'referenceHashes':frozen,'adjudicationSha256':actual}
    save('final_metrics.json',summary)
    (HERE/'final_metrics.md').write_text(text)
    case_lines=['# 고유 주 사례120개 결과', '',
        '확률96개와 목적24개를 구분했다. 누락/노출 열은 최종 비교 가능한 reference definite-conflict 옵션만 적는다. 별표(*)는 해당 옵션의 마지막 원문 재판정이 resolved·matched인 경우다. 별표 없는 값은 최초 독립 판독과의 불일치이며 확정된 앱 결함으로 단정하지 않는다. 빈값(—)은 이 지표에 해당하지 않는다는 뜻이고 안전·적합·성분 부재를 뜻하지 않는다. 12겹침 과제는 아래120행에 중복 추가하지 않았다.', '',
        '음식 하나의 여러 옵션은 상관된 조건이며 독립 음식 수가 아니다. 엄격 조건 통과와 탐색 노출을 구분했고, 모든음식/한끼의 실제 선택국가 풀에서 노출 여부를 기록했다. 원문 미확보 기록이 있더라도 다른 직접 읽은 출처가 해당 판단을 뒷받침할 수 있다.', '',
        '| 사례·출처 | 음식 | 국가 | 최초차수 | 유형 | 표본 | 정체성 / 한끼이용 | fail누락 옵션 | 탐색노출 모든음식 / 한끼 | 평가 한계·재판정 |',
        '|---|---|---|---|---|---|---|---|---|---|']
    type_names={'grain_dough_staple':'곡물·반죽','liquid_stew_curry':'수프·스튜','other_solid_or_generic_meal':'기타·일반식','sweet_baked_dessert':'단맛·디저트'}
    for row in rows:
        cid=row['caseId'];cells=row['options']
        def codes(flag):
            vals=[]
            for opt,cell in cells.items():
                if cell[flag]:
                    d=cell.get('adjudication',{})
                    vals.append(opt+('*' if d.get('decisionStatus')=='resolved' and d.get('scopeMatch')=='matched' else ''))
            return ', '.join(vals) or '—'
        unassessed=sum(not c['comparisonAssessable'] for c in cells.values())
        unread=sum(s['status']!='read' for s in row['referenceSources'])
        unresolved_opts=[opt for opt,c in cells.items() if c.get('adjudicationGateExcluded')]
        limits=[]
        if unassessed:limits.append(f'옵션미평가{unassessed}')
        if unread:limits.append(f'미열람·불일치출처기록{unread}')
        if unresolved_opts:limits.append('미해결범위/판정 '+','.join(unresolved_opts))
        if cid in decision_cases:limits.append('[재판정](adjudication.json)')
        if row['mealUsage']['status']=='unresolved':limits.append('한끼근거미해결')
        links=f'[{cid}](audit_{row["reader"]}_reference.json) · [대조](comparison_final.json)'
        name=row['nameEn'].replace('|','/')
        case_lines.append(f'| {links} | {name} | {row["country"]} | {row["cohort"].split("_")[0]} | {type_names[row["foodType"]]} | {"확률" if row["sampleArm"]=="probability" else "위험"} | {row["identity"]["status"]} / {row["mealUsage"]["status"]} | {codes("definiteMissedFail")} | {codes("definiteExploreAllLeak")} / {codes("definiteExploreEverydayLeak")} | {"; ".join(limits) or "부분구성·부재미확인"} |')
    (HERE/'case_results.md').write_text('\n'.join(case_lines)+'\n')
    save('adjudication_freeze.json',{'sha256':actual,'filename':'adjudication.json','registeredAt':datetime.datetime.now(datetime.timezone.utc).isoformat(),'originalReferenceHashes':frozen})
    files=['comparison_final.json','reference_adjudicated.json','metrics_final.md','final_metrics.json','final_metrics.md','case_results.md','integrate_adjudication.py']
    save('comparison_final_hashes.json',{'adjudicationSha256':actual,'outputSha256':{name:cmp.sha(HERE/name) for name in files}})
    print(json.dumps({'adjudication':result['adjudicationCounts'],'metricsByArm':{arm:m['uniqueFoodCounts'] for arm,m in by_arm.items()}},indent=2))

if __name__=='__main__':
    try:main()
    except (ValueError,KeyError,FileNotFoundError,json.JSONDecodeError) as exc:
        print(f'VALIDATION FAILED: {exc}',file=sys.stderr);sys.exit(2)
