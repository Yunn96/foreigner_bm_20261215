"""Offline, reproducible research-overlay merge. Never writes baseline inputs.

Run from any directory: python3 '/absolute/path/to/merge_audit.py'.
Only the three named audit JSON files and design MD are regional inputs.
"""
import collections
import hashlib
import json
import pathlib
import re
import statistics

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent.parent
BASE = ROOT / 'research_notes/위키백과 음식 3차 다양성 확장'
DATE = '2026-10-30'
INPUTS = ['asia_audit.json', 'europe_audit.json', 'other_regions_audit.json']
GROUPS = dict(zip(
    'grains_and_starches legumes vegetables fruits nuts_and_seeds fungi meat poultry fish crustaceans molluscs eggs dairy fats_and_oils herbs_and_spices sweeteners beverages_and_alcohol composite_sauces_and_seasonings mixed_or_unspecified other'.split(),
    ['곡물·전분', '콩류', '채소', '과일', '견과·씨앗', '버섯', '고기', '가금', '어류', '갑각류', '연체동물', '달걀', '유제품', '지방·기름', '허브·향신료', '감미료', '음료·알코올', '복합 소스·조미료', '혼합·미지정', '기타']))
CLAIM_STATUS = {
    'supported': '현재 실제 읽은 관련 본문이 해당 범위의 주장을 뒷받침함. 현실 독립 검증 아님.',
    'corrected': '현재 읽은 본문에 맞춘 이름·포함범위·형태·번역·관계 교정 제안. 과거 오류 확정 아님.',
    'unclear': '읽은 본문만으로 정체성·범위·귀속을 충분히 결정하지 못함.',
    'unsupported': '현재 확인한 근거가 부족함. 사실이 거짓이거나 해당 재료가 없다는 뜻 아님.',
    'unavailable': '접근 또는 실질 본문 확보 실패로 의미 재확인 보류. 과거 오류 판정 아님.'}
def read(p): return json.loads(p.read_text())
def sha(p): return hashlib.sha256(p.read_bytes()).hexdigest()
def dump(name, data): (HERE / name).write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')
def unique(seq): return list(dict.fromkeys(seq))
def norm(s): return ' '.join(s.lower().split())
def counter(seq): return dict(sorted(collections.Counter(seq).items()))
def md(v): return str(v).replace('|', '\\|').replace('\n', ' ')
def exact(rows, key, expected):
    ids = [r[key] for r in rows]
    assert len(ids) == len(set(ids)), (key, 'duplicates')
    assert set(ids) == set(expected), (key, 'coverage mismatch')

baseline_names = ['위키백과 세계 음식 데이터 수집', '위키백과 나라별 음식 확장 수집', '위키백과 음식 3차 다양성 확장']
baseline_files = sorted([p for n in baseline_names for p in (ROOT/'research_notes'/n).rglob('*') if p.is_file()] + [ROOT/'reports'/f'{n}.md' for n in baseline_names])
assert len(baseline_files) == 56
baseline_hashes = {str(p.relative_to(ROOT)): sha(p) for p in baseline_files}
manifest_path = HERE/'baseline_integrity.json'
if manifest_path.exists():
    assert read(manifest_path)['sha256_by_project_relative_path'] == baseline_hashes, 'Baseline changed; stop instead of replacing manifest'
else:
    dump('baseline_integrity.json', {'date': DATE, 'scope': '53 files in three earlier collection folders plus three reports; 56 files', 'sha256_by_project_relative_path': baseline_hashes, 'capture_point': 'before first merge; root independently compares task-start hashes'})

catalog = read(BASE/'food_catalog.json')
baseline_evals = read(BASE/'dietary_evaluations.json')
coverage = read(BASE/'country_coverage.json')
options_path = ROOT/'research_notes/음식 룰렛 식이 규칙과 데이터/option_catalog.json'
contract_path = ROOT/'research_notes/음식 룰렛 식이 규칙과 데이터/food_data_contract.json'
immutable_design_hashes = {str(p.relative_to(ROOT)): sha(p) for p in [options_path, contract_path]}
foods = {f['food_id']: f for f in catalog['foods']}
ingredients = {a['ingredient_assertion_id']: a for f in foods.values() for a in f['ingredients']}
original_evals = {e['evaluation_id']: e for e in baseline_evals['evaluations'] if e['result'] == 'FALSE'}
profiles = {p['reference_profile_id']: p for p in baseline_evals['reference_profiles']}
original_source_ids = {s['source_id'] for s in catalog['sources']}
original_evidence_ids = {e['evidence_id'] for e in catalog['evidence']}
regional = {n: read(HERE/n) for n in INPUTS}
assert regional['other_regions_audit.json']['metadata']['audit_complete'] is True
input_hashes = {n: sha(HERE/n) for n in INPUTS+['ingredient_option_design.md']}
sources, evidence, reviews, links, overlay, choices = [], [], [], [], [], {}
regional_counts = {}
for filename, d in regional.items():
    regional_counts[filename] = {'food_count': len(d['food_reviews']), 'country_count': sum(len(f['country_assessments']) for f in d['food_reviews']), 'ingredient_count': len(d['ingredient_option_staging']), 'false_count': sum(len(f['evaluation_assessments']) for f in d['food_reviews'])}
    for s in d['source_observations']:
        sid = s.get('observation_id', s.get('source_id'))
        access = {'opened_body': 'body_read_partial', 'read': 'body_read_partial', 'body_read_partial': 'body_read_partial', 'unavailable': 'unavailable', 'body_retrieved_no_substantive_text_read': 'response_only_no_semantic_confirmation'}[s['status']]
        sources.append({'observation_id': sid, 'url': s['url'], 'access_status': access, 'observed_revision': s.get('actual_observed_revision', s.get('observed_revision')), 'accessed_at': s.get('accessed_at', s.get('date')), 'actual_read_scope': s.get('actual_read_scope', s.get('read_scope', s.get('source_read_scope_note'))), 'locator': s.get('locator', s.get('locators_read')), 'original_source_id': s.get('original_source_id'), 'regional_input': filename, 'raw_observation': s})
    for e in d['evidence']:
        obs = e.get('source_observation_ids', [e['source_id']] if 'source_id' in e else [])
        evidence.append({'evidence_id': e['evidence_id'], 'source_observation_ids': obs, 'url': e['url'], 'locator': e.get('locator'), 'paraphrase_ko': e.get('paraphrase_ko'), 'claim_scope': e.get('claim_scope'), 'observed_revision': e.get('actual_observed_revision', e.get('observed_revision')), 'attribution': 'Wikipedia contributors; Korean paraphrase by regional Codex researcher', 'regional_input': filename, 'raw_evidence': e, 'production_eligible': False})
    staging = {a['ingredient_assertion_id']: a for a in d['ingredient_option_staging']}
    assert len(staging) == len(d['ingredient_option_staging'])
    for raw in d['food_reviews']:
        f = foods[raw['food_id']]
        ca = []
        for a in raw['country_assessments']:
            c = a.get('country_code', a.get('code'))
            rel = a.get('recommended_relation') or ''
            derived = 'related_variant' if rel.startswith('related_') else ('direct_culinary_association' if a['status'] in ['supported','corrected'] else 'held')
            ca.append({**a, 'country_code': c, 'derived_relation_class': derived, 'relation_class_basis': 'regional recommended_relation; no new source judgment', 'same_dish_direct_count_eligible': derived == 'direct_culinary_association', 'origin_inferred': False})
        assessments = {a['ingredient_assertion_id']: a for a in raw['ingredient_assessments']}
        state = [raw['identity_assessment']['status']] + [a['status'] for a in ca] + [a['status'] for a in assessments.values()]
        overall = 'unavailable' if raw['identity_assessment']['status'] == 'unavailable' else ('has_unresolved_claims' if set(state) & {'unclear','unsupported','unavailable'} else ('has_correction_proposals' if 'corrected' in state or any(a['derived_relation_class']=='related_variant' for a in ca) else 'supported_within_recorded_scope'))
        reviews.append({'food_id': f['food_id'], 'composition_id': f['composition_id'], 'name_en': f['name_en'], 'name_ko': f['name_ko'], 'primary_collection_region': f['primary_collection_region'], 'original_composition_scope': f['composition_scope'], 'canonical_article_url': f['canonical_article_url'], 'identity_assessment': raw['identity_assessment'], 'country_assessments': ca, 'ingredient_assessments': raw['ingredient_assessments'], 'evaluation_audit_ids': [a['evaluation_id'] for a in raw['evaluation_assessments']], 'derived_overall_status': overall, 'regional_overall_status': raw['overall_status'], 'issues': raw['issues'], 'raw_regional_review': raw, 'regional_input': filename, 'baseline_record_ref': {'file': '../위키백과 음식 3차 다양성 확장/food_catalog.json', 'food_id': f['food_id']}, 'composition_completeness': 'partial', 'production_eligible': False})
        for a in raw['ingredient_assessments']:
            iid = a['ingredient_assertion_id']; original = ingredients[iid]; s = staging[iid]
            group = s.get('proposed_broad_group', s.get('proposed_group'))
            assert group in GROUPS
            choice = a.get('proposed_choice_group') or s.get('proposed_choice_group')
            if choice:
                cid = choice['choice_group_id']
                if cid not in choices:
                    choices[cid] = {**choice, 'food_id': f['food_id'], 'composition_id': f['composition_id'], 'member_assertion_ids': [], 'member_expressions': [], 'evidence_ids': [], 'members_are_not_independent_mandatory_ingredients': True}
                choices[cid]['member_assertion_ids'].append(iid)
                choices[cid]['member_expressions'].append({'ingredient_assertion_id': iid, 'raw_expression': original['name_en'], 'decomposition_status': 'not_split_into_independent_required_ingredients'})
                choices[cid]['evidence_ids'] = unique(choices[cid]['evidence_ids'] + a.get('evidence_ids',[]))
            elif s.get('alternative_group'):
                cid = iid+'_QA_OR_expression'
                choices[cid] = {'choice_group_id': cid, 'food_id': f['food_id'], 'composition_id': f['composition_id'], 'operator': 'OR', 'requiredness': 'unresolved_editorial_candidate', 'scope': f['composition_scope'], 'application_status': 'proposal_only', 'member_assertion_ids': [iid], 'member_expressions': [{'ingredient_assertion_id': iid, 'raw_expression': s['alternative_group'], 'decomposition_status': 'not_split_into_independent_required_ingredients'}], 'evidence_ids': a.get('evidence_ids', []), 'members_are_not_independent_mandatory_ingredients': True, 'original_staging_alternative_group': s['alternative_group']}
            else: cid = None
            pp = a.get('proposed_presence')
            assert pp in [None, 'core','typical','optional','variant_only','unresolved']
            links.append({'ingredient_assertion_id': iid, 'food_id': f['food_id'], 'composition_id': f['composition_id'], 'composition_scope': f['composition_scope'], 'term_key': norm(original['name_en']), 'original_assertion': original, 'raw_name_en': original['name_en'], 'raw_name_ko': original['name_ko'], 'original_presence': original['presence'], 'proposed_presence': pp if pp in ['core','typical','optional','variant_only'] else None, 'proposed_presence_resolution': 'unresolved' if pp=='unresolved' else ('proposal' if pp else 'unchanged_scoped_presence'), 'proposed_choice_group_id': cid, 'raw_or_expression_unresolved': bool(re.search(r'\bor\b', original['name_en'])) and cid is None, 'assessment_status': a['status'], 'evidence_ids': a.get('evidence_ids', []), 'source_observation_ids': a.get('source_observation_ids', []), 'proposed_normalized_label': s.get('proposed_normalized_label'), 'proposed_name_en': a.get('proposed_name_en',a.get('proposed_name')), 'proposed_name_ko': a.get('proposed_name_ko',s.get('proposed_name_ko')), 'proposed_base_concept': s.get('proposed_base_concept',s.get('base_concept')), 'form_proposal': {'assessment': a.get('proposed_form'), 'staging': s.get('proposed_form',s.get('preparation_or_form',s.get('preparation_form'))), 'part': s.get('proposed_part'), 'preparation': s.get('proposed_preparation'), 'original': original.get('form')}, 'role_proposal': a.get('proposed_role',s.get('proposed_role',s.get('role'))), 'proposed_broad_group': group, 'concept_resolution_status': s['concept_resolution_status'], 'translation_link_hold': a.get('translation_link_hold',False), 'raw_regional_assessment': a, 'raw_regional_staging': s, 'regional_input': filename, 'rule_inheritance': False, 'production_eligible': False})
        for a in raw['evaluation_assessments']:
            old = original_evals[a['evaluation_id']]
            assert a['reference_profile_id'] == old['reference_profile_id'] and a['option_id'] == old['option_id']
            basis = a.get('retained_supporting_ingredient_assertion_ids', a.get('matched_ingredient_assertion_ids', []))
            if a['decision'] == 'retain':
                assert basis, ('empty retained basis', a['evaluation_id'])
                for iid in basis:
                    assert iid in assessments and assessments[iid]['status'] in ['supported','corrected']
                    assert (assessments[iid].get('proposed_presence') or ingredients[iid]['presence']) == 'core'
                    assert assessments[iid]['evidence_ids']
            overlay.append({'evaluation_id': a['evaluation_id'], 'food_id': f['food_id'], 'composition_id': f['composition_id'], 'original_result': 'FALSE', 'option_id': old['option_id'], 'reference_profile_id': old['reference_profile_id'], 'decision': a['decision'], 'recommended_audit_gated_result': 'FALSE' if a['decision']=='retain' else 'UNKNOWN', 'supporting_ingredient_assertion_ids': basis, 'basis_is_editorial_group': False, 'evidence_ids': a.get('evidence_ids', []), 'reason_ko': a['reason_ko'], 'original_evaluation': old, 'raw_regional_assessment': a, 'production_eligible': False})

exact(reviews,'food_id',foods); exact(links,'ingredient_assertion_id',ingredients); exact(overlay,'evaluation_id',original_evals)
exact(sources,'observation_id',[s['observation_id'] for s in sources]); exact(evidence,'evidence_id',[e['evidence_id'] for e in evidence])
observation_ids = {s['observation_id'] for s in sources}; evidence_ids = {e['evidence_id'] for e in evidence}
regional_source_aliases = {s['original_source_id']: s['observation_id'] for s in sources if s['original_source_id'] and s['original_source_id'] not in original_source_ids}
for e in evidence:
    if e['evidence_id'] == 'QA_EW_E172':
        e['paraphrase_ko'] = '영문·터키어 본문은 오스만 음식권을 명시한다. 현대 TR 국가 연결은 이 검토에서 unclear로 보류한다. 구성 주장별 판정은 food_reviews를 따른다.'
        e['normalization_note'] = '원 지역 evidence의 포괄 요약은 튀르키예 연결을 단정하나 같은 지역 국가 감사 및 보조 관찰은 보류한다. 구체적인 주장 감사에 맞춰 표시 요약을 한정했다. 원 요약은 raw_evidence에 그대로 보존.'
def refs(x):
    if isinstance(x,dict):
        for k,v in x.items():
            if k == 'evidence_ids': assert set(v) <= evidence_ids | original_evidence_ids, (k,v)
            if k == 'source_observation_ids': assert set(v) <= observation_ids, (k,v)
            if k == 'source_ids': assert set(v) <= original_source_ids | observation_ids | set(regional_source_aliases), (k,v)
            if k == 'original_source_id' and v: assert v in original_source_ids | set(regional_source_aliases)
            if k == 'reference_profile_id': assert v in profiles
            refs(v)
    elif isinstance(x,list):
        for v in x: refs(v)
for r in [reviews,evidence,sources,links,overlay]: refs(r)
source_index = {s['observation_id']:s for s in sources}
evidence_index = {e['evidence_id']:e for e in evidence}
for f in reviews:
    assert {a['country_code'] for a in f['country_assessments']} == {c['code'] for c in foods[f['food_id']]['country_associations']}
    assert len(f['country_assessments']) == len(foods[f['food_id']]['country_associations'])
    assert {a['ingredient_assertion_id'] for a in f['ingredient_assessments']} == {a['ingredient_assertion_id'] for a in foods[f['food_id']]['ingredients']}
    for a in [f['identity_assessment']]+f['country_assessments']+f['ingredient_assessments']:
        if a['status'] in ['supported','corrected']:
            assert any(source_index[s]['access_status']=='body_read_partial' for eid in a['evidence_ids'] for s in evidence_index[eid]['source_observation_ids']), ('claim without read observation',f['food_id'])
assert len(links)==5872 and len(reviews)==1083 and len(overlay)==2580

term_keys = sorted({a['term_key'] for a in links}); terms=[]
assert len(term_keys)==1591 and len({a['raw_name_en'] for a in links})==1592
for n,key in enumerate(term_keys,1):
    tid=f'QA_TERM_{n:04d}'; members=[a for a in links if a['term_key']==key]
    groups = unique(a['proposed_broad_group'] for a in members)
    for a in members: a['term_id']=tid
    terms.append({'term_id': tid, 'term_key': key, 'term_kind': 'exact_label_candidate_not_resolved_ingredient_concept', 'english_surface_forms': unique(a['raw_name_en'] for a in members), 'korean_context_labels': unique(a['raw_name_ko'] for a in members), 'aliases': [{'label': x, 'language':'en', 'equivalence':'case_whitespace_only'} for x in unique(a['raw_name_en'] for a in members)], 'proposed_labels': unique(a['proposed_normalized_label'] for a in members), 'proposed_base_concepts': unique(a['proposed_base_concept'] for a in members), 'concept_resolution_status': 'contextual_proposals_pending_review', 'context_concept_status_counts': counter(a['concept_resolution_status'] for a in members), 'broad_group_proposals': groups, 'group_resolution_status': 'conflict_requires_context_review' if len(groups)>1 else 'single_editorial_proposal_not_validated', 'translation_link_hold_count': sum(a['translation_link_hold'] for a in members), 'ingredient_assertion_ids': [a['ingredient_assertion_id'] for a in members], 'food_ids': unique(a['food_id'] for a in members), 'audit_status_counts': counter(a['assessment_status'] for a in members), 'evidence_ids': unique(e for a in members for e in a['evidence_ids']), 'context_proposals_ref': 'food_ingredient_links.json; use ingredient_assertion_ids, do not flatten context', 'rule_inheritance': False, 'production_eligible': False})
exact(terms,'term_id',[t['term_id'] for t in terms])
assert len({a['ingredient_assertion_id'] for t in terms for a in links if a['ingredient_assertion_id'] in t['ingredient_assertion_ids']})==5872

all_countries=collections.defaultdict(list)
for f in reviews:
    for c in f['country_assessments']: all_countries[c['country_code']].append((f,c))
selected_codes=[c['country_code'] for c in coverage['selected_countries']]
country_names={c['country_code']:c['name'] for c in coverage['selected_countries']}
for f in foods.values():
    for c in f['country_associations']: country_names.setdefault(c['code'], c.get('name',c['code']))
country_rows=[]
for code in selected_codes + sorted(set(all_countries)-set(selected_codes)):
    pairs=all_countries[code]
    buckets={'supported_direct':[], 'related_variant':[], 'unclear':[], 'unsupported':[], 'unavailable':[]}
    for f,c in pairs:
        k={'direct_culinary_association':'supported_direct','related_variant':'related_variant'}.get(c['derived_relation_class'],c['status'])
        buckets[k].append(f['food_id'])
    country_rows.append({'country_code': code,'name':country_names[code],'selection_scope':'selected_35' if code in selected_codes else 'incidental_association_only','original_count':len(pairs), 'reviewed_counts':{k:len(v) for k,v in buckets.items()}, 'food_ids_by_review_category':buckets,'original_claim_status_counts':counter(c['status'] for f,c in pairs),'nonexclusive':True})
assert len(country_rows)==73 and sum(c['original_count'] for c in country_rows)==1345
for c in country_rows:
    assert sum(c['reviewed_counts'].values()) == c['original_count']
for c in coverage['selected_countries']:
    row=next(x for x in country_rows if x['country_code']==c['country_code'])
    assert row['original_count']==c['associated_unique_food_count']
country_stats={scope:{'country_count':len(rs),'original_links':sum(c['original_count'] for c in rs),'reviewed_links':{k:sum(c['reviewed_counts'][k] for c in rs) for k in ['supported_direct','related_variant','unclear','unsupported','unavailable']},'direct_min':min(c['reviewed_counts']['supported_direct'] for c in rs),'direct_median':statistics.median(c['reviewed_counts']['supported_direct'] for c in rs),'direct_max':max(c['reviewed_counts']['supported_direct'] for c in rs)} for scope,rs in [('all_associated_73',country_rows),('selected_35',[c for c in country_rows if c['selection_scope']=='selected_35']),('incidental_other_38',[c for c in country_rows if c['selection_scope']!='selected_35'])]}
summary={'foods':len(reviews),'country_links':sum(len(f['country_assessments']) for f in reviews),'ingredient_assertions':len(links),'existing_false_evaluations':len(overlay),'identity_statuses':counter(f['identity_assessment']['status'] for f in reviews),'country_claim_statuses':counter(c['status'] for f in reviews for c in f['country_assessments']),'country_relation_classes':counter(c['derived_relation_class'] for f in reviews for c in f['country_assessments']),'ingredient_statuses':counter(a['assessment_status'] for a in links),'derived_food_statuses':counter(f['derived_overall_status'] for f in reviews),'false_overlay_decisions':counter(e['decision'] for e in overlay),'raw_english_labels':1592,'normalized_term_candidates':len(terms),'term_group_conflicts':sum(t['group_resolution_status']=='conflict_requires_context_review' for t in terms),'translation_link_holds':sum(a['translation_link_hold'] for a in links),'choice_groups':len(choices),'choice_group_member_assertions':sum(len(c['member_assertion_ids']) for c in choices.values()),'raw_or_expression_without_materialized_group':sum(a['raw_or_expression_unresolved'] for a in links),'source_observations':len(sources),'distinct_observed_urls':len({s['url'] for s in sources}),'source_observation_statuses':counter(s['access_status'] for s in sources),'distinct_body_read_urls':len({s['url'] for s in sources if s['access_status']=='body_read_partial'}),'audit_evidence_records':len(evidence),'country_coverage':country_stats}
assert summary['false_overlay_decisions']=={'downgrade_to_unknown':91,'not_reassessed':31,'retain':2458}
meta={'date':DATE,'timezone':'Asia/Seoul','kind':'research_audit_overlay_not_production_catalogue','production_eligible':False,'new_foods':0,'new_true_evaluations':0,'all_compositions':'partial','baseline_catalog_ref':'../위키백과 음식 3차 다양성 확장/food_catalog.json','stable_input_sha256':input_hashes,'claim_status_dictionary':CLAIM_STATUS,'regional_metadata':{n:d['metadata'] for n,d in regional.items()},'counts':summary}
dump('audit_catalog.json',{'metadata':meta,'regional_source_aliases':regional_source_aliases,'source_observations':sources,'evidence':evidence,'food_reviews':reviews})
dump('ingredient_catalog.json',{'metadata':{'date':DATE,'normalization':'Unicode lower and whitespace collapse only; no synonym merging','raw_labels':1592,'term_candidates':1591,'group_rule_inheritance':False,'production_eligible':False},'navigation_groups':[{'group_id':k,'name_ko':v,'status':'editorial_proposal','rule_inheritance':False} for k,v in GROUPS.items()],'terms':terms})
dump('food_ingredient_links.json',{'metadata':{'date':DATE,'rows':len(links),'preserved_original_assertions':True,'application_status':'proposal_only','production_eligible':False},'links':links,'composition_choices':list(choices.values())})
dump('dietary_evaluation_audit.json',{'metadata':{'date':DATE,'kind':'existing_FALSE_only_overlay','baseline_matrix_rows':128877,'unchanged_original_UNKNOWN':126297,'original_FALSE':2580,'decisions':summary['false_overlay_decisions'],'recommended_audit_gated_policy':'retain -> FALSE; downgrade_to_unknown and not_reassessed -> UNKNOWN. Original baseline unchanged. Access failure is reassessment hold, not old factual error.','recommended_effective_counts_if_policy_applied':{'FALSE':2458,'UNKNOWN':126419,'TRUE':0},'production_eligible':False,'new_true_evaluations':0},'reference_profiles_preserved':baseline_evals['reference_profiles'],'evaluations':overlay})
dump('country_coverage_reviewed.json',{'metadata':{'date':DATE,'meaning':'Food ID–country associations; non-exclusive; 73 associated codes include selected35 and incidental other38, not73 completed country surveys. related_variant excluded from same-dish direct count. Claim statuses remain regional originals.','production_eligible':False},'statistics':country_stats,'countries':country_rows})

food_lines=['# 음식 1,083개 정확성 대조표','',f'{DATE}. 1,083개 원래 ID를 한 번씩 표시한다. 원본 이름은 보존하고 교정안·근거는 [통합 감사 JSON](audit_catalog.json)에 있다. 재료 수는 주장 수다. 직접 연결도 독점 기원·같은 국가별 레시피를 뜻하지 않는다. 모든 구성은 partial·production_eligible=false다.','', '| 음식 ID · 이름 | 수집 지역 | 국가별 검토 | 재료 교정 / 보류 | 이름·구성·재료 쟁점 | 원문·감사 근거 |','|---|---|---|---:|---|---|']
for f in reviews:
    cs=', '.join(f"{c['country_code']}:{'related_variant' if c['derived_relation_class']=='related_variant' else c['status']}" for c in f['country_assessments'])
    counts=collections.Counter(a['status'] for a in f['ingredient_assessments'])
    issues=[]
    if f['identity_assessment']['status']!='supported':issues.append('이름/구성 '+f['identity_assessment']['status']+': '+f['identity_assessment']['reason_ko'])
    for a in f['ingredient_assessments']:
        if a['status']!='supported':issues.append(a['ingredient_assertion_id']+' '+a['status']+': '+a['reason_ko'])
    if not issues:issues=[str(x) for x in f['issues']] or ['기재 범위에서 대응; 부분 구성']
    eids=unique(e for a in [f['identity_assessment']]+f['country_assessments']+f['ingredient_assessments'] for e in a.get('evidence_ids',[]))
    food_lines.append('| '+ ' | '.join([md(f"{f['food_id']} · {f['name_ko']} / {f['name_en']}"),md(f['primary_collection_region']),md(cs),f"{counts['corrected']} / {counts['unclear']+counts['unsupported']+counts['unavailable']}",md(' / '.join(issues)),f"[Wikipedia]({f['canonical_article_url']}) · "+md(', '.join(eids) or '접근 관찰은 JSON 참조')])+' |')
(HERE/'food_audit.md').write_text('\n'.join(food_lines)+'\n')
term_lines=['# 공통 재료 용어 후보 1,591개','',f'{DATE}. 원문 영어 라벨 1,592개를 대소문자·공백만 정리한 1,591개 **용어 후보**다. 고유 재료 개념 수가 아니다. 동의어·한국어 번역은 자동 병합하지 않았다. 분류가 여러 개인 용어는 충돌 그대로 남기며 어떤 분류도 알레르기·식이 규칙을 상속하지 않는다. [음식별 5,872개 연결](food_ingredient_links.json)에 형태·역할·교정·근거·선택군이 있다.','', '| 용어 ID | 영어 원 라벨 | 한국어 문맥 라벨 | 연결 수 | 분류 제안 | 분류 상태 · 번역 보류 |','|---|---|---|---:|---|---|']
for t in terms: term_lines.append('| '+' | '.join([t['term_id'],md(' / '.join(t['english_surface_forms'])),md(' / '.join(t['korean_context_labels'])),str(len(t['ingredient_assertion_ids'])),md(' / '.join(GROUPS[g] for g in t['broad_group_proposals'])),f"{t['group_resolution_status']} · {t['translation_link_hold_count']}"])+' |')
(HERE/'ingredient_catalog.md').write_text('\n'.join(term_lines)+'\n')
country_lines=['# 국가 연결의 현재 근거 범위','',f'{DATE}. 73개 연결 국가·지역은 선정35개와 부수 연결38개다. 73개국 조사완료가 아니다. 직접 연결은 명명 음식·음식군의 비독점 음식권/제공 관계이며 국가별 동일 구성·독점 기원 보증이 아니다. related_variant는 관련 명명 변형으로 별도 집계한다.','', '| 국가·지역 | 범위 | 원래 연결 | 현재 직접 뒷받침 | 관련 변형 | unclear | unsupported | unavailable |','|---|---|---:|---:|---:|---:|---:|---:|']
for c in country_rows:
    v=c['reviewed_counts']; country_lines.append(f"| {c['name']} ({c['country_code']}) | {c['selection_scope']} | {c['original_count']} | {v['supported_direct']} | {v['related_variant']} | {v['unclear']} | {v['unsupported']} | {v['unavailable']} |")
(HERE/'country_coverage_reviewed.md').write_text('\n'.join(country_lines)+'\n')
assert len(food_lines)-6==1083 and len(term_lines)-6==1591 and len(country_lines)-6==73
assert {str(p.relative_to(ROOT)):sha(p) for p in baseline_files}==baseline_hashes
assert {str(p.relative_to(ROOT)):sha(p) for p in [options_path,contract_path]}==immutable_design_hashes
assert {n:sha(HERE/n) for n in input_hashes}==input_hashes
assert baseline_evals['reference_profiles']==read(HERE/'dietary_evaluation_audit.json')['reference_profiles_preserved']
option_ids={e['option_id'] for e in baseline_evals['evaluations']}
assert len(option_ids)==119 and len(profiles)==248
assert {e['id'] for e in read(options_path)['entries']} == option_ids
for f in foods.values():
    ids=[e['option_id'] for e in baseline_evals['evaluations'] if e['food_id']==f['food_id']]
    assert len(ids)==119 and set(ids)==option_ids
validation={'date':DATE,'status':'passed','counts':summary,'regional_partition_counts':regional_counts,'stable_input_sha256':input_hashes,'baseline_integrity_manifest':'baseline_integrity.json','baseline_preserved_file_count':56,'immutable_design_sha256':immutable_design_hashes,'reference_profiles_preserved':248,'option_id_set_preserved':sorted(option_ids),'checks':{'exact_food_country_ingredient_FALSE_coverage':True,'no_duplicate_ids':True,'all_staging_assertions_mapped_exactly_once':True,'all_evidence_observation_baseline_source_refs_resolve':True,'every_retained_FALSE_has_supported_or_corrected_scoped_core_basis':True,'retained_basis_uses_no_staging_groups':True,'country_derived_relation_distinct_from_claim_status':True,'access_response_distinct_from_semantic_claim_status':True,'original_matrix_and_119_option_catalog_unchanged':True,'reference_profiles_exactly_preserved':True,'generated_markdown_row_counts_match_json':True,'no_new_TRUE_or_production_eligible':True,'baseline56_hashes_unchanged_during_build':True,'stable_inputs_unchanged_during_build':True},'semantic_limit':'Automated checks validate coverage, links, structure, and preservation. Semantic re-review is only what regional source/evidence records describe; inaccessible claims remain held. No independent Wikipedia truth, clinical, venue, cross-contact, certification, quantity, or map testing.'}
dump('validation_summary.json',validation)
print(json.dumps(summary,ensure_ascii=False,indent=2))
