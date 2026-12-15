import json,hashlib,copy
from pathlib import Path
P=Path(__file__).parent
p=P/'gap_review_additions.json'; before=p.read_bytes(); d=json.loads(before)
backup=P/'gap_review_before_peer_qc.json'
if not backup.exists(): backup.write_bytes(before)
original=json.loads(backup.read_bytes());fmap={f['foodId']:f for f in d['foods']};prior={a['id']:a for f in original['foods'] for a in f['assertions']}
receipts=[]
def change(a,fields,reason,urls):
 a.update(fields);receipts.append(dict(assertionId=a['id'],before={k:prior[a['id']].get(k) for k in fields},after=fields,reasonKo=reason,sourceUrls=urls,readDate='2026-11-05',reviewer='ingredient_components independent peer review; ingredient_gap_review direct reread'))
f=fmap['WP7_EU_174'];gid='R41_WP7_EU_174_OR02'
for a in f['assertions']:
 if a['id'] in [f'R41_WP7_EU_174_I{n:03}' for n in range(10,14)]:
  fields=dict(presence='variant_only',form='영국식 코르마 / UK curry-house korma')
  if a['raw']!='coconut':fields.update(choiceGroupId=gid,choiceOperator='OR')
  change(a,fields,'In the United Kingdom 절의 견과·코코넛을 세계 공통 typical로 보이지 않도록 조리형과 대안을 명시한다.',['https://en.wikipedia.org/wiki/Korma#In_the_United_Kingdom'])
if not any(g['id']==gid for g in f.get('alternativeGroups',[])):
 f.setdefault('alternativeGroups',[]).append(dict(id=gid,operator='OR',required=False,exhaustive=False,assertionIds=[f'R41_WP7_EU_174_I{n:03}' for n in range(10,13)],sourceIds=f['sourceIds'],scopeNoteKo='영국 커리하우스형에서 흔한 아몬드·캐슈·기타 견과 대안. 전체 코르마에 필수 아님.'))
f=fmap['WP9_OT_019'];gid='R41_WP9_OT_019_OR01'
for a in f['assertions']:
 if a['id'] in ['R41_WP9_OT_019_I025','R41_WP9_OT_019_I026']:
  change(a,dict(presence='variant_only',choiceGroupId=gid,choiceOperator='OR',form='Scotch bonnet 또는 cayenne pepper 조리 대안'),'Preparation은 고추 두 가지를 괄호 속 or로 설명한다. 둘의 동시 typical로 표시하지 않는다.',['https://en.wikipedia.org/wiki/Jamaican_pepperpot_soup#Preparation'])
if not any(g['id']==gid for g in f.get('alternativeGroups',[])):
 f.setdefault('alternativeGroups',[]).append(dict(id=gid,operator='OR',required=False,exhaustive=False,assertionIds=['R41_WP9_OT_019_I025','R41_WP9_OT_019_I026'],sourceIds=f['sourceIds'],scopeNoteKo='현행 조리 설명의 Scotch bonnet 또는 cayenne pepper. 모든 자메이카 페퍼팟에 어느 하나가 필수라는 보장은 아님.'))
translations=[('R41_WP7_EU_295_I006','루제(생선, 세부 종 미확인)','rouget (fish; species unresolved)','https://fr.wikipedia.org/wiki/Rouget','Rouget는 여러 분류군에 적용되는 모호한 통칭이어서 붉은 숭어라는 특정 번역을 제거함.'),('R41_WP7_EU_295_I009','비브(생선, Trachinidae)','weever fish (Trachinidae)','https://fr.wikipedia.org/wiki/Trachinidae','Vive는 Trachinidae 바닷물고기 과의 통칭임을 직접 확인. 다른 독가시치류라는 이름으로 잘못 연결하지 않음.'),('R41_WP7_EU_295_I015','에트리유 게(Necora puber)','velvet crab (Necora puber)','https://fr.wikipedia.org/wiki/%C3%89trille','Étrille는 Necora puber로 명시됨. 한국 꽃게류로 번역해 종·분류군을 잘못 확정하지 않음.')]
f=fmap['WP7_EU_295']
for n,(aid,ko,en,url,note) in enumerate(translations,1):
 a=next(a for a in f['assertions'] if a['id']==aid);sid=f'R41_GAP_PEER_TRANSLATION_{n:02}'
 change(a,dict(nameKo=ko,nameEn=en),note,[url])
 if sid not in a['sourceIds']:a['sourceIds'].append(sid)
 if url not in a['sourceUrls']:a['sourceUrls'].append(url)
 if sid not in f['sourceIds']:f['sourceIds'].append(sid)
 if not any(s['id']==sid for s in d['sources']):d['sources'].append(dict(id=sid,url=url,status='read',readDate='2026-11-05',section='Lead / taxonomic name',paraphraseKo=note,readScope='재료 명칭 번역·분류 확인만. 해당 음식에 들어간다는 근거는 기존 Ttoro 문단을 보존.',sourceRole='ingredient_translation_definition'))
d['meta']['alternativeGroups']=sum(len(f.get('alternativeGroups',[])) for f in d['foods'])
d['meta']['requiredAlternativeGroups']=sum(g['required'] for f in d['foods'] for g in f.get('alternativeGroups',[]))
d['meta']['readSourceRecords']=sum(s['status']=='read' for s in d['sources'])
d['meta']['peerQcUpdatedAssertions']=len(receipts)
d['meta']['peerQcUpdatedFoods']=3
split_receipts=[]
split_specs=[('WP7_EU_274','R41_WP7_EU_274_I003',[('R41_WP7_EU_274_I009','red peppers','red peppers','붉은 고추','typical'),('R41_WP7_EU_274_I010','green peppers','green peppers','초록 고추','typical')],None,'Spice bag 도입부가 붉은 고추와 초록 고추를 함께 열거한다. 색상별 성분으로 분리하되 다른 고추 품종이나 각 소스 성분은 추정하지 않는다.','https://en.wikipedia.org/wiki/Spice_bag'),('WP7_EU_300','R41_WP7_EU_300_I001',[('R41_WP7_EU_300_I002','rabo de vaca','cow tail','암소 꼬리','variant_only'),('R41_WP7_EU_300_I003','rabo de toro','bull tail','수소 꼬리','variant_only')],'R41_WP7_EU_300_OR01','도입부는 암소 또는 수소 꼬리 스튜를 뜻한다. 같은 종의 성별 대안이며 둘 다 동시 필수로 표시하지 않는다.','https://es.wikipedia.org/wiki/Rabo_de_toro')]
for n,(fid,oldid,parts,gid,note,url) in enumerate(split_specs,1):
 f=fmap[fid]; old=prior[oldid];sid=f'R41_GAP_PEER_EXPRESSION_{n:02}';new=[]
 for aid,raw,en,ko,presence in parts:
  a=copy.deepcopy(old);a.update(id=aid,raw=raw,nameEn=en,nameKo=ko,presence=presence,evidenceKo=note,sourceIds=[sid],sourceUrls=[url],form='원문 도입부에서 명시한 색상/성별 구분',supersedesNewAssertionId=oldid)
  if gid:a.update(choiceGroupId=gid,choiceOperator='OR')
  new.append(a)
 f['assertions']=[a for a in f['assertions'] if a['id'] not in [oldid]+[x[0] for x in parts]]+new
 if sid not in f['sourceIds']:f['sourceIds'].append(sid)
 if not any(s['id']==sid for s in d['sources']):d['sources'].append(dict(id=sid,url=url,status='read',readDate='2026-11-05',section='Lead',paraphraseKo=note,readScope='동료 구조 후보를 해당 음식 원문 도입부에 직접 대조'))
 if gid and not any(g['id']==gid for g in f.get('alternativeGroups',[])):f.setdefault('alternativeGroups',[]).append(dict(id=gid,operator='OR',required=True,exhaustive=False,assertionIds=[x[0] for x in parts],sourceIds=[sid],scopeNoteKo=note))
 split_receipts.append(dict(foodId=fid,oldAssertionId=oldid,before=old,after=new,reasonKo=note,sourceUrl=url,readDate='2026-11-05',replacementScope='current new review layer only; unchanged historical baseline; prior reviewed raw preserved in before snapshot'))
d['meta']['newAssertions']=sum(len(f['assertions']) for f in d['foods'])
d['meta']['alternativeGroups']=sum(len(f.get('alternativeGroups',[])) for f in d['foods'])
d['meta']['requiredAlternativeGroups']=sum(g['required'] for f in d['foods'] for g in f.get('alternativeGroups',[]))
d['meta']['readSourceRecords']=sum(s['status']=='read' for s in d['sources'])
d['meta']['peerQcSplitOriginalRows']=2
d['meta']['peerQcSplitNewRows']=4
d['meta']['peerQcTotalTouchedFoods']=5
d['peerQcAppliedAt']='2026-11-05'
p.write_text(json.dumps(d,ensure_ascii=False,indent=2)+'\n')
receipt=dict(reviewedAt='2026-11-05',beforeFile=backup.name,beforeSha256=hashlib.sha256(backup.read_bytes()).hexdigest(),afterFile=p.name,afterSha256=hashlib.sha256(p.read_bytes()).hexdigest(),historicalInputMutations=0,priorNewLayerPreservedInSnapshot=True,changes=receipts,expressionSplits=split_receipts)
(P/'gap_review_peer_qc_receipt.json').write_text(json.dumps(receipt,ensure_ascii=False,indent=2)+'\n')
newids={x[0] for spec in split_specs for x in spec[2]}
assert all(a['id'] in newids or (a['raw']==prior[a['id']]['raw'] and a['termId']==prior[a['id']]['termId']) for f in d['foods'] for a in f['assertions'])
print({'updatedAssertions':len(receipts),'splitOldRows':2,'splitNewRows':4,'updatedFoods':5,'assertionCount':sum(len(f['assertions']) for f in d['foods']),'alternativeGroups':d['meta']['alternativeGroups']})
