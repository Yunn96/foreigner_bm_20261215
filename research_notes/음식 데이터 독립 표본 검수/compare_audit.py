#!/usr/bin/env python3
"""Read-only frozen-reference comparison; no web research, no app edits, no semantic adjudication.

Register a reader only after explicit freeze notification:
  python3 compare_audit.py --register-reference b=SHA256 --validate-packet b
Final comparison (requires all three registered readers):
  python3 compare_audit.py
Partial inspection is explicit and never writes final filenames:
  python3 compare_audit.py --partial a b
"""
import argparse, collections, datetime, hashlib, json, pathlib, sys
from urllib.parse import urlparse
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent.parent
OPTIONS = ['E001','E002','E003','E004','E005','P001','P002','P003','P008']
ARMS = ['probability','risk_targeted']
FACT_PURPOSES = {'food_facts','food_facts_and_usage'}


def load(name):
    return json.loads((HERE/name).read_text())


def save(name, value):
    (HERE/name).write_text(json.dumps(value, ensure_ascii=False, indent=2)+'\n')


def sha(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()


def need(condition, message):
    if not condition:
        raise ValueError(message)


def schema_validate(value, schema, at='$'):
    """Validates every validation keyword used by the frozen local schema.
    Standard-library implementation avoids implicit external dependency/version changes.
    It refuses unknown validation keywords rather than silently skipping them.
    """
    allowed = {'$schema','$id','title','description','notes','type','enum','const','required','properties','additionalProperties','items'}
    need(set(schema)<=allowed, f'{at}: unsupported schema keywords {set(schema)-allowed}')
    def matches(t):
        return {'object':isinstance(value,dict), 'array':isinstance(value,list),
                'string':isinstance(value,str), 'boolean':type(value) is bool,
                'null':value is None, 'number':type(value) in (int,float),
                'integer':type(value) is int}[t]
    if 'type' in schema:
        ts=schema['type'] if isinstance(schema['type'],list) else [schema['type']]
        need(any(matches(t) for t in ts), f'{at}: wrong type; expected {ts}')
    if 'const' in schema: need(value==schema['const'], f'{at}: const mismatch')
    if 'enum' in schema: need(value in schema['enum'], f'{at}: enum mismatch {value!r}')
    if isinstance(value,dict):
        need(set(schema.get('required',[]))<=set(value), f'{at}: missing required fields {set(schema.get("required",[]))-set(value)}')
        props=schema.get('properties',{})
        if schema.get('additionalProperties') is False: need(set(value)<=set(props),f'{at}: unexpected fields')
        for k,s in props.items():
            if k in value: schema_validate(value[k],s,f'{at}.{k}')
    if isinstance(value,list) and 'items' in schema:
        for i,item in enumerate(value): schema_validate(item,schema['items'],f'{at}[{i}]')


def verify_immutable_inputs():
    snapshot=load('snapshot_hashes.json')
    checked=[]
    for name, spec in snapshot['artifacts'].items():
        need((HERE/name).is_file(),f'Missing frozen artifact: {name}')
        need(sha(HERE/name)==spec['sha256'],f'Frozen artifact modified: {name}')
        checked.append(name)
    for source,spec in snapshot['sourceInputs'].items():
        need(sha(HERE/spec['snapshot'])==spec['sha256'],f'Frozen source modified: {source}')
        need(sha(ROOT/source)==spec['sha256'],f'Current app changed after freeze: {source}')
        checked += [spec['snapshot'],str(source)]
    return {'status':'verified','checkedCount':len(checked),'files':checked,'frozenAt':snapshot['frozenAt']}


def valid_fact(source):
    host=urlparse(source.get('url','')).hostname or ''
    return source.get('status')=='read' and source.get('purpose') in FACT_PURPOSES and (host=='wikipedia.org' or host.endswith('.wikipedia.org'))


def unique_map(items, field, context):
    result={i[field]:i for i in items}
    need(len(result)==len(items),f'{context}: duplicate {field}')
    return result


def validate_reader(letter, registry, schema, packet, base_by_case):
    filename=f'audit_{letter}_reference.json'
    need(letter in registry,f'Reader {letter} not explicitly registered frozen')
    need((HERE/filename).is_file(),f'Missing reference {filename}')
    need(sha(HERE/filename)==registry[letter]['sha256'],f'Frozen reader {letter} changed')
    data=load(filename)
    schema_validate(data,schema)
    need(data['packet']==letter,f'Reader {letter}: packet mismatch')
    assignments=unique_map(packet['cases'],'caseId',f'packet {letter}')
    cases=unique_map(data['cases'],'caseId',f'reader {letter}')
    need(set(assignments)==set(cases),f'Reader {letter}: assignment mismatch missing={set(assignments)-set(cases)}, extra={set(cases)-set(assignments)}')
    warnings=[]
    for cid,c in cases.items():
        prefix=f'{letter}/{cid}'
        need(c['assignmentRole']==assignments[cid]['assignmentRole'],f'{prefix}: wrong assignment role')
        need(set(c['options'])==set(OPTIONS),f'{prefix}: missing/extra option IDs')
        sources=unique_map(c['sources'],'sourceId',prefix)
        ingredients=unique_map(c['ingredients'],'ingredientId',prefix)
        for sid,s in sources.items():
            need(urlparse(s['url']).scheme in ('http','https'),f'{prefix}/{sid}: invalid source URL')
            for field in ['accessedAt','section','readScope']:
                if not s[field].strip(): warnings.append({'caseId':cid,'packet':letter,'kind':'source_metadata_blank','sourceId':sid,'field':field})
            if s['status']=='read' and not s['paraphrase'].strip(): warnings.append({'caseId':cid,'packet':letter,'kind':'read_source_without_paraphrase','sourceId':sid})
            if s['status']!='read': warnings.append({'caseId':cid,'packet':letter,'kind':'source_not_read','sourceId':sid,'status':s['status'],'url':s['url']})
            if not s.get('purpose'): warnings.append({'caseId':cid,'packet':letter,'kind':'source_purpose_missing','sourceId':sid})
        def refs(ids, mapping, context):
            need(len(ids)==len(set(ids)),f'{prefix}/{context}: repeated references')
            need(set(ids)<=set(mapping),f'{prefix}/{context}: unresolved refs {set(ids)-set(mapping)}')
        for iid,i in ingredients.items():
            refs(i['sourceIds'],sources,iid)
            if not any(valid_fact(sources[s]) for s in i['sourceIds']): warnings.append({'caseId':cid,'packet':letter,'kind':'ingredient_without_read_wikipedia_fact','ingredientId':iid})
        for claim in ['identity','countryAssociation','mealUsage']:
            refs(c[claim]['sourceIds'],sources,claim)
            if c[claim]['status'] in ('supported','mismatch'):
                need(any(sources[s]['status']=='read' for s in c[claim]['sourceIds']),f'{prefix}/{claim}: claimed verdict without read source')
            if c[claim]['status']!='supported': warnings.append({'caseId':cid,'packet':letter,'kind':'claim_status','claim':claim,'status':c[claim]['status'],'basis':c[claim]['basis']})
        for opt,o in c['options'].items():
            refs(o['sourceIds'],sources,opt+'/sources');refs(o['ingredientIds'],ingredients,opt+'/ingredients')
            if o['assessable'] and o['expected'] in ('exclude','possible'):
                need(bool(o['ingredientIds']),f'{prefix}/{opt}: assessable conflict has no ingredients')
                need(any(valid_fact(sources[s]) for s in o['sourceIds']),f'{prefix}/{opt}: conflict cites only unread/non-Wikipedia/usage-only source')
                for iid in o['ingredientIds']:
                    need(any(valid_fact(sources[s]) for s in ingredients[iid]['sourceIds']),f'{prefix}/{opt}: ingredient {iid} lacks read Wikipedia facts')
            if o['assessable'] and c['identity']['status']!='supported': warnings.append({'caseId':cid,'packet':letter,'kind':'option_identity_gate','optionId':opt})
            if o['assessable'] and o['expected']=='exclude':
                attached=[ingredients[i] for i in o['ingredientIds']]
                if not any(i['presence']=='core' or (i.get('alternativeOperator')=='OR' and i.get('alternativeRequired')) for i in attached):
                    warnings.append({'caseId':cid,'packet':letter,'kind':'exclude_role_requires_adjudication','optionId':opt,'ingredientIds':o['ingredientIds']})
        need(cid in base_by_case,f'{prefix}: unknown frozen case')
    return data,warnings


def compare_case(ref, base, reader):
    # Names/scope evidence are included for humans; no semantic inference or automatic attribution.
    sources={s['sourceId']:s for s in ref['sources']}
    ingredients={i['ingredientId']:i for i in ref['ingredients']}
    options={}
    for opt in OPTIONS:
        r=ref['options'][opt]; b=base['optionOutputs'][opt]; pool=base['poolResults'][opt]
        has_facts=any(valid_fact(sources[s]) for s in r['sourceIds'])
        gate=r['assessable'] and ref['identity']['status']=='supported' and has_facts
        definite=gate and r['expected']=='exclude';possible=gate and r['expected']=='possible'
        missed=definite and b['status']!='fail'
        for scope in ['all','everyday']:
            need(pool['explore_'+scope]['visible']==(pool['explore_'+scope]['inAll'] and b['explorationEligible']), f"Baseline explore inconsistency {base['caseId']}/{opt}/{scope}")
            need(pool['strict_'+scope]['visible']==(pool['strict_'+scope]['inAll'] and b['strictEligible']), f"Baseline strict inconsistency {base['caseId']}/{opt}/{scope}")
        options[opt]={
            'referenceExpected':r['expected'],'referenceAssessable':r['assessable'],'comparisonAssessable':bool(gate),
            'unassessableReasons':([] if r['assessable'] else ['reader_unassessable'])+([] if ref['identity']['status']=='supported' else ['identity_not_supported'])+([] if has_facts else ['no_read_factual_source_for_option']),
            'baselineStatus':b['status'],'baselineExcludedFromExploration':b['excludedFromExploration'],
            'baselineExplorationEligible':b['explorationEligible'],'baselineStrictEligible':b['strictEligible'],
            'referenceDefinite':bool(definite),'referencePossible':bool(possible),
            'definiteDetectedFail':bool(definite and b['status']=='fail'),
            'definiteMissedFail':bool(missed),'definiteMissedButHeld':bool(missed and not b['explorationEligible']),
            'definiteExplorationEligible':bool(definite and b['explorationEligible']),
            'definiteExploreAllLeak':bool(definite and pool['explore_all']['visible']),
            'definiteEverydayDenominator':bool(definite and pool['explore_everyday']['inAll']),
            'definiteExploreEverydayLeak':bool(definite and pool['explore_everyday']['visible']),
            'possibleExploreAllLeak':bool(possible and pool['explore_all']['visible']),
            'possibleEverydayDenominator':bool(possible and pool['explore_everyday']['inAll']),
            'possibleExploreEverydayLeak':bool(possible and pool['explore_everyday']['visible']),
            'strictDefiniteFalsePassAll':bool(definite and pool['strict_all']['visible']),
            'strictDefiniteFalsePassEveryday':bool(definite and pool['strict_everyday']['visible']),
            'potentialOverExclusionUnconfirmed':bool(possible and b['status']=='fail'),
            'baselineFailReferenceUnknownNotFalsePositive':bool(r['expected']=='unknown' and b['status']=='fail'),
            'referenceBasis':r['basis'],'referenceIngredients':[ingredients[i] for i in r['ingredientIds']],
            'referenceSourceUrls':[sources[s]['url'] for s in r['sourceIds']],
            'baselineReasons':b['reasons'],'pool':pool,
        }
    return {'caseId':base['caseId'],'foodId':base['foodId'],'sampleArm':base['sampleArm'],'reader':reader,
        'country':base['country'],'region':base['region'],'cohort':base['cohort'],'foodType':base['foodType'],
        'contextKind':base['contextKind'],'designWeight':base['designWeight'],'inclusionProbability':base['inclusionProbability'],
        'nameEn':base['food']['nameEn'],'baselineScope':base['food'].get('scope'),
        'referenceScope':ref['scopeResolution'],'scopeMatch':'UNADJUDICATED: exact name/variant/source correspondence requires review before error attribution',
        'identity':ref['identity'],'countryAssociation':ref['countryAssociation'],'mealUsage':ref['mealUsage'],
        'referenceSources':ref['sources'],'referenceUncertainties':ref['uncertainties'],'options':options}


FLAGS=['comparisonAssessable','referenceDefinite','referencePossible','definiteDetectedFail','definiteMissedFail','definiteMissedButHeld','definiteExplorationEligible','definiteExploreAllLeak','definiteEverydayDenominator','definiteExploreEverydayLeak','possibleExploreAllLeak','possibleEverydayDenominator','possibleExploreEverydayLeak','strictDefiniteFalsePassAll','strictDefiniteFalsePassEveryday','potentialOverExclusionUnconfirmed','baselineFailReferenceUnknownNotFalsePositive']

def metrics(rows):
    option_metrics={}
    for opt in OPTIONS:
        cells=[r['options'][opt] for r in rows]
        counts={f:sum(bool(c[f]) for c in cells) for f in FLAGS}
        counts.update({'assignedFoods':len(rows),'readerUnassessable':sum(not c['referenceAssessable'] for c in cells),
            'comparisonUnassessable':sum(not c['comparisonAssessable'] for c in cells),
            'assessableUnknownNotTrueNegative':sum(c['comparisonAssessable'] and c['referenceExpected']=='unknown' for c in cells),
            'readerUnassessableByExpected':dict(collections.Counter(c['referenceExpected'] for c in cells if not c['referenceAssessable'])),
            'unassessableClassification':{
                'readerDeclaredDespiteFactualSourceAndSupportedIdentity':sum(not c['referenceAssessable'] and 'identity_not_supported' not in c['unassessableReasons'] and 'no_read_factual_source_for_option' not in c['unassessableReasons'] for c in cells),
                'identityNotSupported':sum('identity_not_supported' in c['unassessableReasons'] for c in cells),
                'noReadFactualSourceCitedForOption':sum('no_read_factual_source_for_option' in c['unassessableReasons'] for c in cells),
                'note':'Categories may overlap; reader-declared unassessability with a read fact source may reflect incomplete composition or different unknown conventions, not failed source access.'}})
        option_metrics[opt]=counts
    food_flags=['referenceDefinite','definiteMissedFail','definiteMissedButHeld','definiteExploreAllLeak','definiteEverydayDenominator','definiteExploreEverydayLeak','referencePossible','possibleExploreAllLeak','possibleEverydayDenominator','possibleExploreEverydayLeak','strictDefiniteFalsePassAll','potentialOverExclusionUnconfirmed']
    food_ids={f:[r['caseId'] for r in rows if any(o[f] for o in r['options'].values())] for f in food_flags}
    return {'assignedUniqueFoods':len(rows),'selectedCountryCount':len({r['country'] for r in rows}),
        'optionPairs':option_metrics,'uniqueFoodCounts':{k:len(v) for k,v in food_ids.items()},'uniqueFoodCaseIds':food_ids,
        'foodsWithAnyUnassessableOption':sum(any(not o['comparisonAssessable'] for o in r['options'].values()) for r in rows),
        'foodsAllOptionsUnassessable':sum(all(not o['comparisonAssessable'] for o in r['options'].values()) for r in rows),
        'claims':{claim:dict(collections.Counter(r[claim]['status'] for r in rows)) for claim in ['identity','countryAssociation','mealUsage']}}


def overlaps(readers):
    primary={c['caseId']:(letter,c) for letter,d in readers.items() for c in d['cases'] if c['assignmentRole']=='primary'}
    rows=[]
    for letter,d in readers.items():
        for c in d['cases']:
            if c['assignmentRole']!='overlap_quality_check':continue
            cid=c['caseId']
            if cid not in primary:
                rows.append({'caseId':cid,'overlapReader':letter,'pendingPrimaryReader':True});continue
            owner,p=primary[cid]
            diffs={o:{'primary':p['options'][o]['expected'],'overlap':c['options'][o]['expected'],
                'primaryAssessable':p['options'][o]['assessable'],'overlapAssessable':c['options'][o]['assessable']}
                for o in OPTIONS if (p['options'][o]['expected'],p['options'][o]['assessable'])!=(c['options'][o]['expected'],c['options'][o]['assessable'])}
            claims={k:{'primary':p[k]['status'],'overlap':c[k]['status']} for k in ['identity','countryAssociation','mealUsage']}
            rows.append({'caseId':cid,'primaryReader':owner,'overlapReader':letter,'optionDifferences':diffs,
                'exactLabelAgreements':sum(p['options'][o]['expected']==c['options'][o]['expected'] for o in OPTIONS),
                'exactLabelAndAssessabilityAgreements':9-len(diffs),'claims':claims,
                'claimDisagreements':[k for k,v in claims.items() if v['primary']!=v['overlap']],
                'primaryScope':p['scopeResolution'],'overlapScope':c['scopeResolution'],
                'primarySources':[{'url':s['url'],'status':s['status']} for s in p['sources']],
                'overlapSources':[{'url':s['url'],'status':s['status']} for s in c['sources']],
                'status':'UNADJUDICATED' if diffs or any(v['primary']!=v['overlap'] for v in claims.values()) else 'exact_labels_agree_only'})
    return sorted(rows,key=lambda r:r['caseId'])


def review_queue(rows,overlap_rows,warnings):
    queue=[]
    for r in rows:
        signals=[]
        for field,label in [('definiteMissedFail','reference_definite_baseline_not_fail'),('definiteExploreAllLeak','reference_definite_explore_leak'),('possibleExploreAllLeak','reference_possible_explore_leak'),('potentialOverExclusionUnconfirmed','possible_reference_baseline_fail_UNCONFIRMED')]:
            opts=[opt for opt,o in r['options'].items() if o[field]]
            if opts:signals.append({'kind':label,'optionIds':opts})
        for claim in ['identity','countryAssociation','mealUsage']:
            if r[claim]['status'] in ('mismatch','unresolved'):
                signals.append({'kind':'claim_requires_review','claim':claim,'status':r[claim]['status']})
        relevant=[w for w in warnings if w['caseId']==r['caseId'] and w.get('kind') in ['exclude_role_requires_adjudication','option_identity_gate','ingredient_without_read_wikipedia_fact']]
        if relevant:signals.append({'kind':'reference_protocol_warning','items':relevant})
        if signals:
            queue.append({'caseId':r['caseId'],'foodId':r['foodId'],'nameEn':r['nameEn'],'country':r['country'],'sampleArm':r['sampleArm'],
                'signals':signals,'status':'UNCONFIRMED — needs exact dish/variant/source comparison before attribution',
                'baselineScope':r['baselineScope'],'referenceScope':r['referenceScope'],
                'rootCause':'not assigned; distinguish source/variant mismatch, omitted ingredient, role/OR, origin, and policy/profile only after adjudication',
                'options':{k:v for k,v in r['options'].items() if v['definiteMissedFail'] or v['possibleExploreAllLeak'] or v['potentialOverExclusionUnconfirmed']},
                'sources':r['referenceSources']})
    return {'cases':queue,'overlapDisagreements':[r for r in overlap_rows if r.get('status')=='UNADJUDICATED'],'sourceAndMetadataIssues':warnings}


def write_markdown(name, result):
    lines=['# 동결 기준 대조 — 원문 판독 후 잠정 집계','',
        '이 표는 독립 판독 결과와 수리 전 앱 출력의 산술 대조다. 음식/변형 범위와 출처 해석의 불일치는 아직 재판정하지 않았으며, 발견 신호를 확정된 앱 오류로 단정하지 않는다. 확률표본과 목적표본을 분리했다. UNKNOWN은 정답·무충돌·통과로 세지 않았다.','',
        f"검수 파일: {', '.join(result['readers'])}. 주 사례 {len(result['cases'])}개. 전체 입력 및 현재 앱 동결 해시 검증 통과. 이 실행의 미완료 판독자: {', '.join(result['missingReaders']) or '없음'}.",'']
    for arm,label in [('probability','확률 표본'),('risk_targeted','별도 위험 표본')]:
        m=result['metricsByArm'][arm];u=m['uniqueFoodCounts']
        lines += [f'## {label} — {m["assignedUniqueFoods"]} 고유 음식','',
            f"확정충돌이 최소1개 있는 음식 {u['referenceDefinite']}개 중 fail누락 음식 {u['definiteMissedFail']}개, 모든음식 탐색 노출 {u['definiteExploreAllLeak']}개. 기본한끼의 확정충돌 음식 {u['definiteEverydayDenominator']}개 중 탐색 노출 {u['definiteExploreEverydayLeak']}개. 음식 하나의 여러 옵션은 별도 독립 음식으로 세지 않았다.",'',
            f"일부 옵션 미평가 음식 {m['foodsWithAnyUnassessableOption']}개, 모든옵션 미평가 {m['foodsAllOptionsUnassessable']}개. 가능한충돌의 탐색 노출 음식 {u['possibleExploreAllLeak']}개는 확정충돌 누락과 합치지 않는다.",'',
            '| 옵션 | 확정충돌 | fail누락 / 확정 | 누락 중 탐색보류 | 모든음식 노출 / 확정 | 한끼 노출 / 한끼확정 | 가능충돌 노출 / 가능 | 엄격 확정충돌 통과 | 미평가 |',
            '|---|---:|---:|---:|---:|---:|---:|---:|---:|']
        for opt,m in m['optionPairs'].items():
            lines.append(f"| {opt} | {m['referenceDefinite']} | {m['definiteMissedFail']}/{m['referenceDefinite']} | {m['definiteMissedButHeld']} | {m['definiteExploreAllLeak']}/{m['referenceDefinite']} | {m['definiteExploreEverydayLeak']}/{m['definiteEverydayDenominator']} | {m['possibleExploreAllLeak']}/{m['referencePossible']} | {m['strictDefiniteFalsePassAll']} | {m['comparisonUnassessable']} |")
        lines += ['', '분모0인 0/0은 비율 계산 불가다. 엄격 통과0은 제외 검출의 정확성 증명이 아니다. 가능한충돌과 기존 fail의 차이는 과잉제외 의심으로만 분류하며, reference unknown과 기존 fail의 차이는 false positive가 아니다.','']
    lines += ['## 겹침 판독 — 주 사례 분모에 미포함','',
        '| 사례 | 주/겹침 판독자 | 옵션 정확라벨 일치/9 | 옵션+평가가능 일치/9 | 불일치 옵션 | 정체성/국가/이용 불일치 |',
        '|---|---|---:|---:|---|---|']
    for r in result['overlap']:
        if r.get('pendingPrimaryReader'):lines.append(f"| {r['caseId']} | 대기/{r['overlapReader']} | — | — | 대기 | 대기 |");continue
        lines.append(f"| {r['caseId']} | {r['primaryReader']}/{r['overlapReader']} | {r['exactLabelAgreements']}/9 | {r['exactLabelAndAssessabilityAgreements']}/9 | {', '.join(r['optionDifferences']) or '없음'} | {', '.join(r['claimDisagreements']) or '없음'} |")
    lines += ['','겹침12개는 작은 고정 품질점검 표본이다. 단순 일치 수는 전체 검수의 정확도나 독립 인간 검증이 아니다.','',
        '미평가 수는 미열람 음식 수가 아니다. 원문을 읽어도 구성 근거 부족·변형 범위 미해결로 판독자가 assessable=false를 쓸 수 있다. 또한 판독자마다 충돌이 미확립된 unknown의 assessable 표시에 차이가 있다. 원문 접근 상태, 정체성 gate, 옵션별 factual source 연결, 판독자 선언을 JSON에서 따로 기록했다. 겹침표는 라벨뿐 아니라 assessable 차이도 별도로 비교한다.', '',
        '국가·수집차수·유형·지역별 세부 집계는 comparison_preliminary.json의 breakdownsByArm에 있다. 출처 접근/메타데이터 문제와 재판정 대상은 review_queue.json에 있다. 이 집계는 표본의 관찰 분자/분모이며 모집단 전체 정확도·신뢰구간을 제시하지 않는다.']
    (HERE/name).write_text('\n'.join(lines)+'\n')



def build_adjudication_packet(result, readers, base_by_case):
    by_case={r['caseId']:r for r in result['cases']}
    selected={}
    def add(cid,reason):
        if cid in by_case: selected.setdefault(cid,[]).append(reason)
    for overlap in result['overlap']:
        if overlap.get('optionDifferences'):
            add(overlap['caseId'],'blind_overlap_option_label_or_assessability_disagreement')
    for row in result['cases']:
        if any(o['potentialOverExclusionUnconfirmed'] for o in row['options'].values()):
            add(row['caseId'],'baseline_FALSE_vs_reference_possible_UNCONFIRMED')
    for cid in ['BTI087','BTI101','BTI080','BTI097','BTI108']:
        add(cid,'requested_sentinel_definite_leak_or_required_OR_semantics')
    # Explicit metadata/scope contrast shortlist, not inferred food facts or automatic errors.
    contrasts={
        'BTI014':'baseline names a specific cuisine-table row; reference describes broad spread recipe variation',
        'BTI050':'baseline scope explicitly treats generally/puede/suele filling statements as noncore; reference assigns definite meat conflict',
        'BTI096':'baseline generic partial dish scope versus reference Serbian localized composition',
        'BTI116':'baseline selected preparation scope versus reference broad Perkedel family',
        'BTI026':'baseline scope explicitly avoids all-type species inference; reference definite land-animal exclusion',
    }
    for cid,reason in contrasts.items():
        if len(selected)>=20:break
        if cid in by_case and any(o['definiteExploreAllLeak'] for o in by_case[cid]['options'].values()):add(cid,reason)
    records=[]
    for cid,reasons in selected.items():
        row=by_case[cid];base=base_by_case[cid]
        refs=[{'reader':letter,'reference':c} for letter,d in readers.items() for c in d['cases'] if c['caseId']==cid]
        implicated=set()
        for opt,o in row['options'].items():
            if o['definiteMissedFail'] or o['potentialOverExclusionUnconfirmed']:implicated.add(opt)
        for ov in result['overlap']:
            if ov['caseId']==cid:implicated.update(ov.get('optionDifferences',{}))
        records.append({'caseId':cid,'foodId':row['foodId'],'nameEn':row['nameEn'],'selectedCountry':row['country'],
            'sampleArm':row['sampleArm'],'selectionReasons':reasons,'implicatedOptions':[o for o in OPTIONS if o in implicated],
            'baselineFood':base['food'],'frozenOptionOutputs':base['optionOutputs'],'frozenPoolResults':base['poolResults'],
            'independentBlindReferences':refs,'rawDiscrepancy':row['options'],
            'requiredDecision':'Read relevant source passages for exact named variant; decide reference predicate and whether baseline claimed recipe matches. Do not attribute omission or role error until exact scope is established.'})
    return {'auditId':'BiteTrip-independent-audit-2026-11-03-v1','stage':'bounded_final_adjudication_before_repairs',
        'uniqueCases':len(records),'policyDefinitions':load('audit_a_blind.json')['options'],
        'instructions':['Read primary source passages; preserve all original reference, sampler, baseline and input files.',
            'Every option-label/assessability overlap disagreement and every FALSE-vs-possible food signal is included. Extra selected cases are sentinels or scope contrasts, not a second probability sample.',
            'Possible conflicts and access gaps elsewhere remain disclosed uncertainties; do not expand this into a new all-case research pass.',
            'Reference unknown never disproves baseline FALSE. Confirm over-exclusion only from affirmative role/OR/variant evidence, including baseline additional source if necessary.',
            'For contested pairs unresolved after bounded review, mark unresolved and exclude from finalized reference-definite/possible denominators; retain raw preliminary counts separately.',
            'Write adjudication.json separately. Do not change app/runtime data or the frozen files.'],
        'suggestedDecisionFields':{'caseId':'existing ID','optionId':'one of9 or scope/country/usage',
            'decisionStatus':'resolved or unresolved','finalExpected':'exclude / possible / unknown, or null if unresolved',
            'assessable':'boolean; false for unresolved contested pairs','scopeMatch':'matched / mismatched / unresolved',
            'sourceReads':'array of url/status/accessedAt/section/paraphrase','reason':'source-grounded decision',
            'confirmedDefectType':'none / ingredient_omission / role_OR_error / variant_source_mismatch / policy_profile_scope / unresolved; use only if proven',
            'originalReferencesPreserved':True},'cases':records}


def main():
    ap=argparse.ArgumentParser()
    ap.add_argument('--register-reference',action='append',default=[],metavar='LETTER=SHA256')
    ap.add_argument('--validate-packet',choices=list('abc'))
    ap.add_argument('--partial',nargs='+',choices=list('abc'))
    args=ap.parse_args()
    integrity=verify_immutable_inputs()
    registry=load('reference_freezes.json') if (HERE/'reference_freezes.json').exists() else {}
    for pair in args.register_reference:
        letter,expected=pair.split('=',1)
        need(letter in 'abc' and len(letter)==1 and len(expected)==64,'Invalid reference registration')
        filename=f'audit_{letter}_reference.json'
        need(sha(HERE/filename)==expected,f'Reference {letter}: supplied freeze hash mismatch')
        need(letter not in registry or registry[letter]['sha256']==expected,f'Refuse replacing frozen reference {letter}')
        if letter not in registry: registry[letter]={'filename':filename,'sha256':expected,'registeredAt':datetime.datetime.now(datetime.timezone.utc).isoformat(),'authorization':'Explicit reader/parent freeze notification before registration'}
    if args.register_reference:save('reference_freezes.json',registry)
    schema=load('output_schema.json');manifest=load('sample_manifest.json');baseline=load('baseline_private.json');runtime=load('runtime_before.json')
    base_by_case=unique_map(baseline['sample'],'caseId','baseline sample');runtime_by_food=unique_map(runtime['foods'],'id','runtime')
    need(len(base_by_case)==120,'Frozen baseline primary count !=120')
    need({r['caseId'] for r in manifest['sample']}==set(base_by_case),'Manifest/baseline cases differ')
    need(collections.Counter(r['sampleArm'] for r in baseline['sample'])=={'probability':96,'risk_targeted':24},'Wrong sample arm counts')
    for cid,b in base_by_case.items():need(b['food']==runtime_by_food[b['foodId']],f'Frozen baseline food differs from runtime: {cid}')
    letters=[args.validate_packet] if args.validate_packet else args.partial or list('abc')
    readers={};warnings=[]
    for letter in letters:
        readers[letter],issues=validate_reader(letter,registry,schema,load(f'audit_{letter}_blind.json'),base_by_case);warnings+=issues
    if args.validate_packet:
        report={'packet':args.validate_packet,'assignments':len(readers[args.validate_packet]['cases']),'valid':True,'issues':warnings,'integrity':integrity}
        save(f'validation_{args.validate_packet}.json',report)
        print(json.dumps({'valid':True,'packet':args.validate_packet,'assignments':44,'warnings':len(warnings)}));return
    primary=[(letter,c) for letter,d in readers.items() for c in d['cases'] if c['assignmentRole']=='primary']
    need(len({c['caseId'] for _,c in primary})==len(primary),'Duplicate primary across readers')
    if not args.partial:need(len(primary)==120 and {c['caseId'] for _,c in primary}==set(base_by_case),'Missing primary cases')
    rows=[compare_case(c,base_by_case[c['caseId']],letter) for letter,c in primary]
    rows.sort(key=lambda r:r['caseId'])
    overlap_rows=overlaps(readers)
    if not args.partial:need(len(overlap_rows)==12,'Expected exactly12 overlap assignments')
    by_arm={arm:metrics([r for r in rows if r['sampleArm']==arm]) for arm in ARMS}
    breakdowns={arm:{field:{value:metrics([r for r in rows if r['sampleArm']==arm and r[field]==value]) for value in sorted({r[field] for r in rows if r['sampleArm']==arm})} for field in ['country','cohort','foodType','region','contextKind']} for arm in ARMS}
    source_counts={arm:dict(collections.Counter(s['status'] for r in rows if r['sampleArm']==arm for s in r['referenceSources'])) for arm in ARMS}
    result={'status':'PRELIMINARY_UNADJUDICATED','generatedAt':datetime.datetime.now(datetime.timezone.utc).isoformat(),
        'readers':letters,'missingReaders':[x for x in 'abc' if x not in readers],'integrity':integrity,'frozenReferences':{k:registry[k] for k in letters},
        'scope':'Raw reference-versus-frozen-app discrepancy counts; scope/source interpretation not independently adjudicated yet; no overall accuracy, no CI, no unknown true negatives',
        'metricsByArm':by_arm,'sourceRecordStatusByArm':source_counts,'breakdownsByArm':breakdowns,'overlap':overlap_rows,'cases':rows}
    queue=review_queue(rows,overlap_rows,warnings)
    if not args.partial: save('adjudication_packet.json',build_adjudication_packet(result,readers,base_by_case))
    prefix='partial_' if args.partial else ''
    save(prefix+'comparison_preliminary.json',result);save(prefix+'review_queue.json',queue);write_markdown(prefix+'metrics.md',result)
    hashes={name:sha(HERE/name) for name in [prefix+'comparison_preliminary.json',prefix+'review_queue.json',prefix+'metrics.md','compare_audit.py']}
    save(prefix+'comparison_hashes.json',{'inputFrozenReferences':{k:registry[k] for k in letters},'outputSha256':hashes})
    print(json.dumps({'primary':len(rows),'readers':letters,'reviewCases':len(queue['cases']),'overlapDisagreements':len(queue['overlapDisagreements']),
        'metricsByArm':{arm:{'assignedFoods':m['assignedUniqueFoods'],**m['uniqueFoodCounts']} for arm,m in by_arm.items()}},indent=2))

if __name__=='__main__':
    try:main()
    except (ValueError,KeyError,FileNotFoundError,json.JSONDecodeError) as exc:
        print(f'VALIDATION FAILED: {exc}',file=sys.stderr);sys.exit(2)
