import json
import hashlib
from pathlib import Path
from collections import Counter

ROOT = Path(__file__).resolve().parent
OLD = ROOT.parent / '음식 데이터 독립 표본 검수'
runtime = json.loads((OLD / 'runtime_before.json').read_text())
foods = {f['id']: f for f in runtime['foods']}
adjudication = json.loads((OLD / 'adjudication.json').read_text())
baseline = {f['foodId']: f['options'] for f in json.loads((OLD / 'baseline_private.json').read_text())['allFoodSingleOptionOutputs']}
held = {c['foodId']: [d['optionId'] for d in c['decisions'] if d['decisionStatus'] != 'resolved'] for c in adjudication['cases']}
held = {f: opts for f, opts in held.items() if opts}
case_ids = {c['foodId']: c['caseId'] for c in adjudication['cases']}

urls = {
    'patachi_list': 'https://en.wikipedia.org/wiki/List_of_Peruvian_dishes',
    'patachi': 'https://es.wikipedia.org/wiki/Patachi',
    'goi': 'https://en.wikipedia.org/wiki/G%E1%BB%8Fi_cu%E1%BB%91n',
    'porkolt': 'https://en.wikipedia.org/wiki/P%C3%B6rk%C3%B6lt',
    'hungarian': 'https://en.wikipedia.org/wiki/Hungarian_cuisine',
    'bansh': 'https://en.wikipedia.org/wiki/Bansh',
    'swiss': 'https://en.wikipedia.org/wiki/Swiss_cuisine',
    'alpler': 'https://en.wikipedia.org/wiki/%C3%84lplermagronen',
    'golabki': 'https://en.wikipedia.org/wiki/Go%C5%82%C4%85bki',
    'knafeh': 'https://en.wikipedia.org/wiki/Knafeh',
    'moussaka': 'https://en.wikipedia.org/wiki/Moussaka',
    'serbian': 'https://en.wikipedia.org/wiki/Serbian_cuisine',
    'bacon': 'https://en.wikipedia.org/wiki/Bacon',
}
source_descriptions = {
    'patachi_list': ('Traditional dishes / Patachi, line 209', '목록의 해당 배합은 밀·콩·베이컨·쇠고기·민트다.'),
    'patachi': ('Infobox/lead 111–114; Preparación 124; Variantes 129–135', '일반 음식군에는 소·양·돼지 등 고기 선택과 지역 변형이 있다.'),
    'goi': ('Lead 135–144; Preparation 151–152; Variants 169–171', '전통 돼지·새우 구성, 마늘을 쓰는 선택 곁들임 소스, 다른 속 및 비건 변형을 구분한다.'),
    'porkolt': ('Infobox/lead 129–143', '고기 스튜의 기본 설명과 고기 대신 버섯을 쓰는 별도 gombapörkölt를 구분한다.'),
    'hungarian': ('Main courses / Pörkölt 310–311', '고기·파프리카·양파 스튜의 부분 배합을 명시한다.'),
    'bansh': ('Infobox 119; Preparation 129; Variations 149', '정보상자는 다진 고기를 적고 본문은 보통 그런 속을 쓴다고 한정한다. 일반 음식군 전체의 고기 필수성은 미확정이다.'),
    'swiss': ('Regional cuisine / Älplermagronen 226', '목록은 마카로니·감자·양파·베이컨·치즈 배합을 설명한다.'),
    'alpler': ('Lead 116; Recipe and variants 127–129', '일반형은 크림·치즈·양파를 포함하며 고기류는 일부 지역의 첨가형이다.'),
    'golabki': ('Infobox 131–132; lead 135–138', '양파는 정보상자 generally used이지만 본문의 돼지고기 또는 쇠고기 속 배합에는 직접 기재된다. 다른 속도 존재한다.'),
    'knafeh': ('Lead 188; Common variants 210–226; Preparation 262–264', '치즈·크림·견과 속 변형과 Hatay 치즈형이 구분된다. 공용 음식군 전체를 Hatay형으로 단정할 수 없다.'),
    'moussaka': ('Lead 180–186; Preparation 199–215', '고기는 흔한 재료이며 지역별 고기·유제품·양파·마늘 사용 및 비건형이 따로 기술된다.'),
    'serbian': ('Stews and casseroles / Moussaka 289–290', '세르비아 식문화의 무사카 행은 다진 고기와 채소의 캐서롤이다. 목적지 선택만으로 공용 레코드가 이 배합이 되지는 않는다.'),
    'bacon': ('Infobox/lead 200–211', '무수식 bacon은 염장 돼지고기로 정의하고 다른 동물·식물성 대체품은 별도로 구분한다.'),
}
sources = [{'sourceId': 'SCOPE_' + key.upper(), 'url': url, 'status': 'read', 'accessedDate': '2026-11-04', 'publisher': 'Wikipedia', 'section': source_descriptions[key][0], 'paraphraseKo': source_descriptions[key][1], 'readScope': '명시 절·행을 직접 열람. 페이지 전체나 외부 인용 문헌을 모두 읽었다는 뜻은 아님.', 'use': 'food_identity_composition_only'} for key, url in urls.items()]

def ingredient(food_id, suffix, raw, name_ko, term, presence, source, role='ingredient'):
    return {'id': foods[food_id]['compositionId'] + '_SCOPE_' + suffix, 'termId': term, 'nameKo': name_ko, 'nameEn': raw, 'raw': raw, 'language': 'en', 'presence': presence, 'role': role, 'form': 'Wikipedia가 명시한 해당 구성; 미기재 하위 성분은 추정하지 않음.', 'status': 'supported', 'sourceUrls': [urls[source]]}

patches = []
def patch(food_id, ko, en, mode, scope_ko, scope_en, source_keys, note):
    p = {'foodId': food_id, 'compositionId': foods[food_id]['compositionId'], 'caseId': case_ids[food_id], 'historicalAuditDisposition': 'held_unchanged', 'resolutionMode': mode, 'nameKo': ko, 'nameEn': en, 'scopeNoteKo': scope_ko, 'scopeNoteEn': scope_en, 'sourceUrls': [urls[s] for s in source_keys], 'addIngredients': [], 'ingredientPatches': [], 'decisions': [], 'nameReasonKo': note, 'mapQueryChange': None, 'mapSearchLimitationKo': '기존 음식명 검색을 유지한다. 지도 결과가 표시한 조리형과 같은 배합인지 또는 선택 조건에 맞는지는 검증하지 않았다.', 'countryChanges': [], 'mealUsageLimitationKo': '기존 현지 식사 근거는 음식군 이용에 관한 것일 수 있다. 이 세부 배합의 이용 빈도를 새로 입증한 것은 아니다.'}
    patches.append(p)
    return p

def decision(p, option, kind, ids, keys, reason, en):
    d = {'optionId': option, 'kind': kind, 'ingredientIds': ids, 'evidenceUrls': [urls[k] for k in keys], 'reasonKo': reason, 'reasonEn': en, 'hold': kind in ('possible', 'unknown'), 'historicalAuditDisposition': 'held_unchanged'}
    p['decisions'].append(d)

p = patch('WP_D1335', '파타치(베이컨·쇠고기 배합)', 'Patachi (bacon and beef)', 'explicit_existing_composition', 'Peruvian dishes 목록이 설명한 베이컨·쇠고기 배합만 판정한다. 일반 Patachi의 모든 고기 선택을 뜻하지 않는다.', 'Applies only to the bacon-and-beef composition described in the Peruvian dish list, not every Patachi filling or venue.', ['patachi_list', 'patachi'], '기존 재료 5개가 목록의 특정 배합과 일치하므로 이름에 배합 한정을 드러낸다.')
decision(p,'P001','core',['WP_C1335_I003'],['patachi_list','bacon'],'명시 배합의 베이컨이 돼지고기 제외와 충돌한다. 다른 고기형까지 일반화하지 않는다.','The declared bacon composition conflicts with pork exclusion; other Patachi variants are outside this scope.')
decision(p,'P002','core',['WP_C1335_I004'],['patachi_list'],'명시 배합의 쇠고기가 소고기 제외와 충돌한다.','Beef is explicit in the declared composition.')

p = patch('WP_D025', '고이꾸온(돼지고기·새우 배합)', 'Gỏi cuốn (pork and prawn)', 'explicit_existing_composition', '기존 scope에 명시된 전통 돼지고기·새우 배합이다. 다른 속·비건형은 이 구성의 필수 재료로 합산하지 않는다. 곁들임 소스는 선택 요소다.', 'The recorded traditional pork-and-prawn composition. Other fillings and vegan variants are not merged into it; dipping sauces remain optional.', ['goi'], '기존 scope가 이미 돼지·새우형을 한정했으므로 표시 이름도 맞춘다.')
garlic = ingredient('WP_D025','GARLIC','garlic','마늘','QA_TERM_0609','optional','goi','optional dipping sauce')
# Use the existing exact term if present, never invent a verified term alias.
garlic['termId'] = next((i['termId'] for f in runtime['foods'] for i in f['ingredients'] if i.get('raw') == 'garlic'), 'SCOPE_TERM_GARLIC')
p['addIngredients'].append(garlic)
for o in ['E001','E002','E003','E004','E005','P001']:
    decision(p,o,'core',['WP_C025_I001'],['goi'],'표시한 전통 배합의 돼지고기와 제외 조건이 충돌한다.','Pork is explicit in the named composition.')
decision(p,'P003','core',['WP_C025_I002'],['goi'],'표시한 전통 배합의 새우와 해산물 제외가 충돌한다.','Prawn is explicit in the named composition.')
decision(p,'P002','unknown',[],['goi'],'선택 배합의 쇠고기 여부는 미확인이다. 다른 쇠고기 속 변형을 이 구성에 섞지 않으며 부재도 추정하지 않는다.','Beef is not assessed for this composition; a different beef-filled variant is not merged and absence is not inferred.')
decision(p,'P008','possible',[garlic['id']],['goi'],'선택 곁들임 소스에 마늘을 쓰므로 가능 충돌이다. 모든 롤의 필수 재료로 보지 않는다.','An optional dipping sauce includes garlic; this is a possible conflict, not a universal roll ingredient.')

p = patch('WP7_EU_154', '푀르쾰트(고기 배합)', 'Pörkölt (meat version)', 'explicit_existing_composition', 'Hungarian cuisine 목록의 고기·파프리카·양파 스튜 배합이다. 버섯으로 대체한 gombapörkölt는 이 배합에 포함하지 않는다.', 'The meat, paprika and onion stew in the Hungarian cuisine list; mushroom gombapörkölt is outside this composition.', ['hungarian','porkolt'], '고기 배합과 버섯 대체형을 화면에서 구분한다. 신규 음식은 만들지 않는다.')
for o in ['E001','E002','E003','E004']:
    decision(p,o,'core',['WP7_EU_154_I001'],['hungarian','porkolt'],'명시한 고기 배합과 충돌한다. 버섯 변형 때문에 이 배합의 고기를 선택 재료로 낮추지 않는다.','Meat is required in this declared version; the separate mushroom variant does not change that.')

p = patch('WP7_AS_127', '반시(다진 고기 속)', 'Bansh (minced-meat filling)', 'explicit_existing_composition', '문서 정보상자와 본문이 실제로 설명한 다진 고기 속 배합만 표시한다. 본문 usually 때문에 일반 Bansh 전체의 고기 필수성은 주장하지 않는다.', 'Only the minced-meat filling actually described by the infobox and preparation text. The text says usually; meat is not asserted for all Bansh.', ['bansh'], '일반형의 usually를 core로 오독하지 않도록 기존 고기 속 레코드의 범위를 표시한다. 과거 판단을 소급 확정하지 않는다.')
for o in ['E001','E002','E003','E004']:
    decision(p,o,'core',['WP7_AS_C127_I002'],['bansh'],'다진 고기 속으로 명시한 현재 구성에만 충돌한다. 음식군 전체의 필수성은 미확정이다.','The explicitly named minced-meat filling conflicts; necessity across the entire dish family is unresolved.')

p = patch('WP7_EU_264', '알플러마그로넨(베이컨 배합)', 'Älplermagronen (with bacon)', 'explicit_existing_composition', 'Swiss cuisine 목록에 기재된 베이컨 포함 배합이다. 전용 문서가 설명하는 기본형과 다른 지역 첨가형을 함께 대표하지 않는다.', 'The bacon-containing composition in the Swiss cuisine list, not every basic or regional Älplermagronen version.', ['swiss','alpler'], '기존 레코드의 베이컨을 일반 음식군의 필수 성분이라고 보이지 않도록 배합을 한정한다.')
for o in ['E002','E003']:
    decision(p,o,'core',['WP7_EU_264_I004'],['swiss','alpler','bacon'],'명시한 베이컨 배합에 한해 고기 제외와 충돌한다.','Bacon conflicts in this explicitly identified composition.')

p = patch('WP_D360', '고웡프키(고기·양파 속)', 'Gołąbki (meat and onion filling)', 'explicit_existing_composition', '본문 첫 문장의 돼지고기 또는 쇠고기·양파 속 배합이다. 정보상자의 generally used를 음식군 전체의 필수 성분으로 바꾸지 않는다.', 'The meat-and-onion filling described in the opening paragraph; generally-used ingredients are not asserted for the entire dish family.', ['golabki'], '기존 기록과 맞는 고기·양파 속을 표시한다. 다른 속으로 바뀐다고 양파가 없다고 추정하지 않는다.')
decision(p,'P008','core',['WP_C360_I003'],['golabki'],'명시한 고기·양파 속 배합에서 양파가 제외 조건과 충돌한다.','Onion is explicit in this named meat-and-onion filling.')

p = patch('WP_D087', '크나페(여러 조리형)', 'Knafeh (multiple variants)', 'retain_broad_family', '치즈·크림·견과 속 등을 포괄하는 공용 음식군이다. 튀르키예 목적지나 künefe 별칭만으로 Hatay 치즈형을 자동 선택하지 않는다.', 'A shared family with cheese, cream or nut fillings. A Turkish destination or the künefe alias does not select the Hatay cheese recipe.', ['knafeh'], '괄호 künefe가 공용 레코드 전체를 Hatay 조리형처럼 보이게 할 수 있어 음식군 범위를 드러낸다.')
p['mapQueryEnglish'] = 'Knafeh'
p['mapQueryChange'] = {'from': foods['WP_D087']['mapQuery'], 'to': 'Knafeh', 'reasonKo': '공용 음식군 이름으로 검색하며 특정 Hatay 치즈형을 보장하지 않는다.'}
for o in ['E001','E004']:
    decision(p,o,'possible',['WP_C087_I003','WP_C087_I004'],['knafeh'],'치즈·크림 속은 가능한 조리형이므로 충돌 가능성만 확정한다.','Cheese and cream are documented variant fillings, so the broad family has a possible conflict.')

p = patch('WP_D345', '무사카(여러 조리형)', 'Moussaka (multiple variants)', 'retain_broad_family', '지역별 고기·소스·채소형을 포함한 음식군이다. 세르비아 목적지 선택만으로 세르비아 조리형을 적용하거나 다른 나라 재료를 모두 합산하지 않는다.', 'A family with regional meat, sauce and vegetable variants. Selecting Serbia does not impose a Serbian recipe or combine every regional ingredient.', ['moussaka','serbian'], '기존 typical·variant_only 구조를 유지하며 목적지와 배합을 분리한다.')
for raw,ko,term in [('pork','돼지고기','QA_TERM_1076'),('beef','쇠고기','QA_TERM_0081'),('onion','양파','QA_TERM_0949'),('garlic','마늘',garlic['termId'])]:
    p['addIngredients'].append(ingredient('WP_D345',raw.upper(),raw,ko,term,'variant_only','moussaka'))
ids = {i['raw']:i['id'] for i in p['addIngredients']}
for o in ['E001','E002','E003','E004']:
    decision(p,o,'possible',['WP_C345_I002'],['moussaka'],'공용 음식군에서 다진 고기는 typical이다. 고기형 충돌을 전체의 확정 충돌로 올리지 않는다.','Minced meat is typical in the shared family; meat variants do not establish universal exclusion.')
decision(p,'E005','possible',[ids['pork'],ids['beef']],['moussaka'],'돼지고기·쇠고기 지역형 때문에 가능 충돌이다.','Pork and beef regional versions establish a possible land-meat conflict.')
decision(p,'P001','possible',[ids['pork']],['moussaka'],'돼지고기 지역형이 있으나 모든 무사카의 필수 성분은 아니다.','Pork appears in regional versions, not necessarily every moussaka.')
decision(p,'P002','possible',[ids['beef']],['moussaka'],'쇠고기 지역형이 있으나 모든 무사카의 필수 성분은 아니다.','Beef appears in regional versions, not necessarily every moussaka.')
decision(p,'P003','unknown',[],['moussaka'],'읽은 배합에서 해산물 유무를 확정할 근거가 부족하다. 미기재를 부재나 통과로 바꾸지 않는다.','Seafood presence or absence is unassessed; omission is not absence or a pass.')
decision(p,'P008','possible',[ids['onion'],ids['garlic']],['moussaka'],'양파·마늘을 쓰는 지역형이 있어 가능 충돌이다.','Regional preparations include onion and garlic, establishing a possible conflict.')

matrix = []
for p in patches:
    assert set(held[p['foodId']]) == {d['optionId'] for d in p['decisions']}
    current_ingredients = {i['id']:i for i in foods[p['foodId']]['ingredients'] + p['addIngredients']}
    for d in p['decisions']:
        assert all(i in current_ingredients for i in d['ingredientIds'])
        if d['kind'] == 'core':
            assert d['ingredientIds'] and all(current_ingredients[i]['presence'] == 'core' and not current_ingredients[i].get('unresolvedAlternatives') for i in d['ingredientIds'])
        old = baseline[p['foodId']][d['optionId']]
        matrix.append({'caseId': p['caseId'], 'foodId': p['foodId'], 'compositionId': p['compositionId'], 'optionId': d['optionId'], 'oldAudit': 'held', 'oldAppStatus': old['status'], 'oldExplorationEligible': old['explorationEligible'], 'proposedKind': d['kind'], 'proposedAppStatus': 'fail' if d['kind'] == 'core' else 'unknown', 'proposedExplorationEligible': False, 'meaning': 'prospective_explicit_scope' if p['resolutionMode'] == 'explicit_existing_composition' else 'prospective_family_scope', 'historicalMetricsChanged': False})
assert len(matrix) == 33
payload = {'schemaVersion':'scope-repair-v1','date':'2026-11-04','stage':'proposed_for_parent_integration','readOnlyApp':True,'sourceWebCalls':6,'sourcePages':13,'scope':'Previous 33 held option pairs only; no new foods, countries, future holdout, or prior audit files modified.', 'historicalAuditDisposition':'All 33 historical held decisions and original accuracy denominators remain immutable. These are prospective composition-scoped application decisions, not proof of historic defect count.', 'summary':{'foods':len(patches),'heldPairsReviewed':len(matrix),'explicitCompositionFoods':6,'broadFamilyFoods':2,'proposedKinds':dict(Counter(r['proposedKind'] for r in matrix)), 'requiredAnyOfDecisions':0,'newIngredientRows':sum(len(p['addIngredients']) for p in patches),'unknownMeansSafe':False},'sources':sources,'foods':patches,'caseMatrix':matrix,'inputHashes':{name:hashlib.sha256((OLD/name).read_bytes()).hexdigest() for name in ['adjudication.json','runtime_before.json','baseline_private.json']}}
(ROOT / 'scope_patches.json').write_text(json.dumps(payload,ensure_ascii=False,indent=2)+'\n')
(ROOT / 'scope_sources.json').write_text(json.dumps(sources,ensure_ascii=False,indent=2)+'\n')
table = ['# 이전 보류 33쌍의 전향적 배합 범위 재검토','', '과거 감사의 보류와 지표는 그대로 둔다. 아래 after는 패치 제안의 기대값이며 실제 앱 테스트 결과가 아니다.','', '| 사례 | 음식 ID | 옵션 | 이전 앱 | 이전 탐색 | 제안 판정 | 제안 탐색 |','|---|---|---|---|---|---|---|']
for r in matrix:
    table.append(f"| {r['caseId']} | {r['foodId']} | {r['optionId']} | {r['oldAppStatus']} | {r['oldExplorationEligible']} | {r['proposedKind']} | 제외/보류 |")
(ROOT / 'scope_case_matrix.md').write_text('\n'.join(table)+'\n')
print(json.dumps(payload['summary'],ensure_ascii=False))
