"""Source-specific post-collection accuracy corrections, not a runtime classifier.
Run after other_build.py and other_finalize.py. Food/country selection is frozen.
"""
import json
from pathlib import Path
P=Path(__file__).parent
path=P/'other_additions.json'
a=json.loads(path.read_text())
by={f['id']:f for f in a['foods']}
# These passages qualify the aromatics as usual/example ingredients rather than fixed core.
DOWN={
 'WP7_OT_006':({'spinach','tomatoes','onions','peppers'},'Nigerian cuisine: mostly combined vegetable group; core 확정 대신 typical.'),
 'WP7_OT_048':({'red onion','cilantro','culantro','oregano'},'Dominican Republic cuisine: usually cooked with; typical 향미 재료.'),
 'WP7_OT_076':({'tomato','onions','bell peppers'},'Rabada: como로 열거한 야채 예시이며 필수 재료 확정 아님.'),
 'WP7_OT_079':({'onion'},'Costa Rican cuisine: entre los que se pueden citar 조미료 예시.'),
 'WP7_OT_080':({'onion','garlic','celery','bay leaf','oregano'},'Costa Rican cuisine: como로 열거한 향신채 예시.'),
 'WP7_OT_104':({'onion','garlic'},'Lūʻau Fiji 절: commonly used aromatics; 모든 구성 필수 아님.')
}
for fid,(terms,reason) in DOWN.items():
 f=by[fid]
 for i in f['ingredients']:
  if i['raw'] in terms:
   i['presence']='typical';i['presenceReviewNoteKo']=reason
 if reason not in f['uncertainties']:f['uncertainties'].append(reason)
# Explicit per-food ingredient references verified in the original Wikipedia passages.
ALLIUM={
 'WP7_OT_014':['garlic'],'WP7_OT_017':['onions'],'WP7_OT_023':['onions'],
 'WP7_OT_029':['onions','garlic'],'WP7_OT_030':['onion','garlic'],'WP7_OT_034':['onions'],
 'WP7_OT_055':['garlic'],'WP7_OT_059':['garlic'],'WP7_OT_086':['onion','garlic'],
 'WP7_OT_087':['onion'],'WP7_OT_089':['onion'],'WP7_OT_090':['onion'],
 'WP7_OT_094':['onion'],'WP7_OT_102':['garlic','onion'],'WP7_OT_112':['onion'],
 'WP7_OT_114':['onion'],'WP7_OT_115':['onion'],'WP7_OT_123':['onion'],
 'WP7_OT_124':['onions'],'WP7_OT_125':['onion'],'WP7_OT_132':['onion'],
 'WP7_OT_134':['scallion'],'WP7_OT_136':['garlic'],'WP7_OT_137':['scallion'],
 'WP7_OT_142':['onion','garlic']
}
for fid,terms in ALLIUM.items():
 f=by[fid];ids=[i['id'] for i in f['ingredients'] if i['raw'] in terms and i['presence']=='core']
 assert len(ids)==len(terms),(fid,terms,ids)
 f['negativeFindings']=[n for n in f['negativeFindings'] if n['optionId']!='P008']
 f['negativeFindings'].append({'optionId':'P008','ingredientIds':ids,'reasonKo':'Wikipedia 해당 음식의 명시 부분 구성에 기록한 allium과 REF2_044 제외 범위 충돌. 다른 조리법·업소 적합성은 미확인.'})
# A named compound stock does not establish its component fish/derivative predicate.
f=by['WP7_OT_083'];ids=[i['id'] for i in f['ingredients'] if i['raw']=='fish stock'];assert len(ids)==1
for n in f['negativeFindings']:n['ingredientIds']=[x for x in n['ingredientIds'] if x not in ids]
f['negativeFindings']=[n for n in f['negativeFindings'] if n['ingredientIds']]
f['unresolvedNegativeFindings']=[n for n in f.get('unresolvedNegativeFindings',[]) if n.get('auditCode')!='OT7_STOCK_COMPONENT_UNKNOWN']
for opt in ['E001','E002','E003','E004','P003']:
 f['unresolvedNegativeFindings'].append({'optionId':opt,'ingredientIds':ids,'reasonKo':'fish stock은 복합 육수명이며 상세 동물 구성·제조 원문 미확인. 이 재료만으로 FALSE를 만들지 않음. 별도 seafood core 근거는 독립 유지.','auditCode':'OT7_STOCK_COMPONENT_UNKNOWN'})
# Generic seafood can include animals outside the app's fish/crustacean/mollusc profile.
for fid in ['WP7_OT_105','WP7_OT_106','WP7_OT_107']:
 f=by[fid];ids=[i['id'] for i in f['ingredients'] if i['raw']=='seafood']
 for n in f['negativeFindings']:
  if n['optionId']=='P003':n['ingredientIds']=[x for x in n['ingredientIds'] if x not in ids]
 f['negativeFindings']=[n for n in f['negativeFindings'] if n['ingredientIds']]
 f['unresolvedNegativeFindings']=[n for n in f.get('unresolvedNegativeFindings',[]) if n.get('auditCode')!='OT7_SEAFOOD_TAXON_UNRESOLVED']
 f['unresolvedNegativeFindings'].append({'optionId':'P003','ingredientIds':ids,'reasonKo':'일반 seafood 명칭만으로 fish/crustacean/mollusc 세 분류 전부와 일치한다고 추론하지 않음. 별도 명시 fish/squid core는 독립 유지.','auditCode':'OT7_SEAFOOD_TAXON_UNRESOLVED'})
f=by['WP7_OT_083']
for i in f['ingredients']:
 if i['raw']=='seafood':i['scopeReviewNoteKo']='Costa Rican cuisine Puntarenas 절의 이 밥·수프 설명이 새우·오징어·문어·홍합·조개·굴을 직접 열거. 기록된 seafood는 이 갑각류·연체동물 범위이며 다른 수생동물 전체로 확장하지 않음.'
for n in f['negativeFindings']:
 if n['optionId']=='P003':n['reasonKo']='해당 코스타리카 원문의 쌀·수프 절에 명시한 갑각류·연체동물 구성과 P003 충돌. 복합 fish stock은 근거에서 제외.'
# Check only existing static annotations; no inferred absence or positive evaluation.
for f in a['foods']:
 im={i['id']:i for i in f['ingredients']}
 for n in f['negativeFindings']:
  assert all(im[x]['presence']=='core' for x in n['ingredientIds']),(f['id'],n)
path.write_text(json.dumps(a,ensure_ascii=False,indent=2)+'\n')
print('OT corrections:',len(ALLIUM),'P008 food rows;',len(DOWN),'qualified-aromatic foods; fish-stock ingredient removed from 5 FALSE supports')
