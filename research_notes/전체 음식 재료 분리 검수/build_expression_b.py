"""Encode the manually read 142-case decision table; never infer semantic splits.
The TSV is the human-readable, manually adjudicated input. This script only
assigns stable IDs, joins source receipts and validates coverage.
"""
import csv,json,hashlib,collections
from pathlib import Path
D=Path(__file__).parent
load=lambda n:json.loads((D/n).read_text())
write=lambda n,d:(D/n).write_text(json.dumps(d,ensure_ascii=False,indent=2)+'\n')
partition=load('expression_review_b_partition.json')
snapshot=load('current-inventory-snapshot.json')
original={f['id']:f for f in snapshot['foods']}
decisions=list(csv.DictReader((D/'expression_b_decisions.tsv').open(),delimiter='\t'))
bykey={r['key']:r for r in decisions}
expected={f["foodId"]+'/'+str(n) for f in partition['foods'] for n,_ in enumerate(f['ingredients'],1)}
assert set(bykey)==expected and len(bykey)==len(decisions)==142
foods=[];sources=[];cases=[]
for f in partition['foods']:
    fid=f['foodId'];sid='R41_EXPR_B_SRC_'+fid
    url=f['sourceUrls'][0]
    patch={'foodId':fid,'compositionId':f['compositionId'],'reviewStatus':'partial',
      'scopeNoteKo':'묶음 재료 표현에 해당하는 원문 문단만 대조했다. 음식의 모든 문장이나 전체 레시피를 새로 검수한 것은 아니다.',
      'userScopeNoteKo':'표시된 재료는 출처에 설명된 조리형의 일부입니다. 지역·조리법에 따라 다르고, 대안 재료는 함께 쓰일 수도 있습니다.',
      'sourceIds':[sid],'assertions':[],'alternativeGroups':[],
      'uncertainties':['일반 범주의 구체 종·제품 배합과 출처에 없는 성분은 확인되지 않음.','목록에 없는 성분이 없다는 뜻이 아니며 실제 식당의 배합은 별도 확인 필요.']}
    foodcases=[];readlocs=[]
    for n,old in enumerate(f['ingredients'],1):
        key=fid+'/'+str(n);d=bykey[key];mode=d['mode'];reason=d['reasonKo'];readlocs.append(d['locator'])
        status={'KEEP':'supported_no_change','REUSE':'supported_existing_split','PARTIAL':'scope_unresolved'}.get(mode,'split_source_supported')
        case={'id':f'R41_EXPR_B_CASE_{fid}_{n:02d}','foodId':fid,'compositionId':f['compositionId'],
              'assertionId':old['id'],'raw':old['raw'],'disposition':status,'semanticOperation':mode,
              'sourceReadStatus':'read','sourceUrls':[url],'sourceIds':[sid],
              'readDate':'2026-11-05','evidenceLocator':d['locator'],'reasonKo':reason,
              'fullRecipeReview':False,'newAssertionIds':[],'alternativeGroupIds':[]}
        foodcases.append(case)
        if mode=='KEEP':continue
        if mode=='REUSE':
            reused=[a for a in patch['assertions'] if 'WP_C1145_I002' in a.get('replacesAssertionIds',[])]
            assert len(reused)==2
            for a in reused:a['replacesAssertionIds'].append(old['id'])
            case['reusedAssertionIds']=[a['id'] for a in reused]
            continue
        parts=[x.split('~',1) for x in d['parts'].split(';')]
        assert all(len(x)==2 for x in parts)
        groupid=f'R41_EXPR_B_{fid}_G{n:02d}' if mode=='OR' else None
        ids=[]
        for k,(raw,ko) in enumerate(parts,1):
            aid=f'R41_EXPR_B_{fid}_{n:02d}_{k:02d}';ids.append(aid)
            a={'id':aid,'termId':None,'nameKo':ko,'nameEn':raw,'raw':raw,'language':'en',
              'presence':old['presence'] if d['presence']=='=' else d['presence'],
              'role':old.get('role') or 'component','sourceUrls':[url],'sourceIds':[sid],
              'status':'source_reviewed','evidenceKo':reason,'userEvidenceKo':reason,
              'form':old.get('form') or '',
              'sourceExpression':old['raw'],'evidenceLocator':d['locator'],
              'parentReviewedExpressionId':old['id'],
              'replacesAssertionIds':[] if mode=='PARTIAL' else [old['id']]}
            if groupid:a.update(choiceGroupId=groupid,choiceOperator='OR')
            if mode=='PARTIAL':a.update(unresolvedAlternatives=True,form='가능한 양념 재료. 필수 여부와 OR 묶음 범위는 미확정.')
            if mode=='EXAMPLES':a.update(exampleListId=f'R41_EXPR_B_{fid}_EX{n:02d}',form=(a['form']+'; 출처가 제시한 예시, 동시에 또는 다른 재료와 조합 가능').strip('; '))
            if mode in ['AND','AND_BRANCH']:
                a.update(componentSetId=f'R41_EXPR_B_{fid}_AND{n:02d}',componentSetOperator='AND')
            if fid=='WP_D575':a.update(parentIngredientId=old['id'],form='아르헨티나형 소시지에 직접 명시된 구성')
            if fid=='WP_D112' and n==2:a.update(parentIngredientId='WP_C112_I002',form='야지 양념에 직접 명시된 구성')
            if fid=='WP_D115':a['form']='조리 중 사용하고 먹기 전에 제거하는 수수 식물 부분'
            patch['assertions'].append(a)
        case['newAssertionIds']=ids
        if groupid:
            patch['alternativeGroups'].append({'id':groupid,'operator':'OR','required':None,'exhaustive':False,
              'exclusive':False,'assertionIds':ids,'sourceIds':[sid],'sourceUrls':[url],
              'scopeNoteKo':reason+' 이 기록은 가능한 구성의 구별이며 업소별 필수 선택지 전체를 확정하지 않는다.'})
            case['alternativeGroupIds'].append(groupid)
        if mode=='AND_BRANCH':
            # Explicit source structure: broth A OR broth B OR (water AND flavouring).
            gid='WP_C1356_OR01'
            branches=[{'id':gid+'_B1','ingredientIds':['WP_C1356_I005']},{'id':gid+'_B2','ingredientIds':['WP_C1356_I006']},{'id':gid+'_B3','ingredientIds':ids,'operator':'AND'}]
            patch['alternativeGroups'].append({'id':gid,'operator':'OR','required':None,'exhaustive':False,'exclusive':False,
              'assertionIds':['WP_C1356_I005','WP_C1356_I006']+ids,'branches':branches,'sourceIds':[sid],'sourceUrls':[url],'scopeNoteKo':reason})
            case['alternativeGroupIds'].append(gid)
            for a in patch['assertions'][-len(ids):]:a.update(choiceGroupId=gid,choiceOperator='OR',choiceBranchId=gid+'_B3')
        if mode=='PARTIAL':patch['uncertainties'].append(reason)
    sources.append({'id':sid,'url':url,'status':'read','readDate':'2026-11-05',
      'section':'Grouped ingredient expression contexts; saved source locators '+', '.join(readlocs),
      'paraphraseKo':' '.join(c['reasonKo'] for c in foodcases),
      'readScope':'원문에서 지정 묶음 표현이 나온 문단을 직접 판독. 문서 전체·인용 원자료·모든 조리 변형을 새로 검수한 것은 아님.',
      'localEvidenceFiles':sorted({'expression_b_web_'+x.split(':')[0]+'.txt' for loc in readlocs for x in loc.split(';')}),
      'wholeArticleReviewed':False})
    if not patch['assertions']:
        patch['scopeNoteKo']='해당 묶음 명칭을 원문과 대조하여 유지했다. 새로운 재료 구성은 추가하지 않았다.'
    foods.append(patch);cases.extend(foodcases)
# Verify all local evidence receipts exist; no network or source semantics inferred here.
for s in sources:
    for p in s['localEvidenceFiles']:assert (D/p).exists(),p
ids={a['id'] for f in foods for a in f['assertions']};assert len(ids)==sum(len(f['assertions']) for f in foods)
for f in foods:
    allowed={a['id'] for a in f['assertions']}|{a['id'] for a in original[f['foodId']]['ingredients']}
    for g in f['alternativeGroups']:assert all(i in allowed for i in g['assertionIds'])
    for a in f['assertions']:assert all(i in allowed for i in a['replacesAssertionIds'])
counts=dict(collections.Counter(c['disposition'] for c in cases))
meta={'foods':len(foods),'cases':len(cases),'newAssertions':len(ids),'alternativeGroups':sum(len(f['alternativeGroups']) for f in foods),
      'sourceReadReceipts':len(sources),'uniqueSourceUrls':len({s['url'] for s in sources}),'dispositions':counts,
      'sourcePolicy':'Wikipedia food-specific paragraphs only in this B pass; no inferred absence; no new food IDs.',
      'allAssignedCasesDispositioned':True,'allRecipesComplete':False}
write('expression_review_b.json',{'schemaVersion':1,'reviewedAt':'2026-11-05','sources':sources,'foods':foods,'meta':meta})
write('expression_review_b_cases.json',{'schemaVersion':1,'reviewedAt':'2026-11-05','partition':'sorted unique food IDs, last 107 of 214','meta':meta,'cases':cases})
print(json.dumps(meta,ensure_ascii=False,indent=2))
