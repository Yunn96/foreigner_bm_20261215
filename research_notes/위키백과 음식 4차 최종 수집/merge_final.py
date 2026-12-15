#!/usr/bin/env python3
"""Reproduce the fourth/final research package from immutable local inputs.

No network, app, deployment, or baseline writes. Run validate_final.py afterwards.
The original catalog is historical; audit overlays are separate and authoritative.
"""
from pathlib import Path
from collections import Counter, defaultdict
from copy import deepcopy
from urllib.parse import urlsplit, urlunsplit, unquote
import hashlib
import json
import re
import statistics

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
NOTES = ROOT / 'research_notes'
OLD = NOTES / '위키백과 음식 3차 다양성 확장'
AUDIT = NOTES / '위키백과 음식 정확성 재검토'
DESIGN = NOTES / '음식 룰렛 식이 규칙과 데이터'
DATE = '2026-10-30'
REGIONAL = ['asia_delta.json', 'europe_delta.json', 'other_regions_delta.json']

def read(path): return json.loads(path.read_text())
def write(name, obj):
    # Keep individual matrix rows readable without inflating a 162,197-row artifact.
    if name == 'dietary_evaluations.json':
        with (HERE / name).open('w') as out:
            out.write('{\n')
            for key, val in obj.items():
                if key != 'evaluations':
                    out.write(json.dumps(key) + ':' + json.dumps(val, ensure_ascii=False) + ',\n')
            out.write('"evaluations":[\n')
            out.write(',\n'.join(json.dumps(x, ensure_ascii=False, separators=(',', ':')) for x in obj['evaluations']))
            out.write('\n]}\n')
    else:
        (HERE / name).write_text(json.dumps(obj, ensure_ascii=False, indent=2) + '\n')
def sha(p): return hashlib.sha256(p.read_bytes()).hexdigest()
def objsha(v): return hashlib.sha256(json.dumps(v, ensure_ascii=False, sort_keys=True, separators=(',', ':')).encode()).hexdigest()
def unique(v): return list(dict.fromkeys(v))
def exact(s): return ' '.join(s.lower().split())
def urlkey(u):
    p = urlsplit(u)
    return urlunsplit((p.scheme.lower(), p.netloc.lower(), unquote(p.path).replace(' ', '_').rstrip('/'), p.query, ''))
def maxnum(rows, field, prefix):
    return max(int(x[field][len(prefix):]) for x in rows if re.fullmatch(re.escape(prefix) + r'\d+', x[field]))
def md(s): return str(s).replace('|', '\\|').replace('\n', ' ')

# The four prior folders include their existing cache files; no baseline import is run.
prior_names = ['위키백과 세계 음식 데이터 수집', '위키백과 나라별 음식 확장 수집', '위키백과 음식 3차 다양성 확장', '위키백과 음식 정확성 재검토']
prior_files = [f for name in prior_names for f in (NOTES / name).rglob('*') if f.is_file()]
prior_files += [ROOT / 'reports' / (name + '.md') for name in prior_names]
prior_files += [DESIGN / 'option_catalog.json', DESIGN / 'food_data_contract.json']
hashes = {str(p.relative_to(ROOT)): sha(p) for p in sorted(prior_files)}
integrity_path = HERE / 'baseline_integrity.json'
if integrity_path.exists():
    assert read(integrity_path)['sha256_by_project_relative_path'] == hashes, 'Immutable baseline changed'
else:
    write('baseline_integrity.json', {'date': DATE, 'capture_point': 'before first integration build; root independently checks task-start hashes', 'file_count': len(hashes), 'scope': 'Four prior note folders including two existing cache files, four reports, option_catalog.json and food_data_contract.json', 'sha256_by_project_relative_path': hashes})
regional_hashes = {n: sha(HERE / n) for n in REGIONAL}

base = read(OLD / 'food_catalog.json')
base_eval = read(OLD / 'dietary_evaluations.json')
audit = read(AUDIT / 'audit_catalog.json')
audit_eval = read(AUDIT / 'dietary_evaluation_audit.json')
base_terms = read(AUDIT / 'ingredient_catalog.json')
base_links = read(AUDIT / 'food_ingredient_links.json')
base_coverage = read(AUDIT / 'country_coverage_reviewed.json')
options = read(DESIGN / 'option_catalog.json')
regional = [read(HERE / n) for n in REGIONAL]
profiles = {x['reference_profile_id']: x for x in base_eval['reference_profiles']}
option_ids = [x['id'] for x in options['entries']]
selected = base['metadata']['selected_countries_regions']

sources = deepcopy(base['sources'])
evidence = deepcopy(base['evidence'])
foods = deepcopy(base['foods'])
relationships = deepcopy(base['identity_relationships'])
queue = deepcopy(base['discovery_queue'])
source_index = {urlkey(x.get('canonical_url_key') or x['url']): x['source_id'] for x in sources}
seq = {k: maxnum(rows, field, prefix) for k, rows, field, prefix in [
    ('food', foods, 'food_id', 'WP_D'), ('composition', foods, 'composition_id', 'WP_C'),
    ('source', sources, 'source_id', 'WP_S'), ('evidence', evidence, 'evidence_id', 'WP_E'),
    ('relationship', relationships, 'relationship_id', 'WP_REL'), ('queue', queue, 'queue_id', 'WP_Q')]}
starting_maxima = deepcopy(seq)
crosswalk = []
maps = []
newfoods, observations, newstaging, newchoices, newrelationships, newqueue = [], [], [], [], [], []

def allocate(mapping, filename, kind, local_id, global_id, pointer):
    assert local_id not in mapping
    mapping[local_id] = global_id
    crosswalk.append({'regional_input': filename, 'entity_type': kind, 'local_id': local_id, 'global_id': global_id, 'json_pointer': pointer})

for filename, raw in zip(REGIONAL, regional):
    mapping = {}
    for i, src in enumerate(raw['sources']):
        key = urlkey(src.get('canonical_url') or src['url'])
        if key not in source_index:
            seq['source'] += 1
            source_index[key] = f"WP_S{seq['source']:03d}"
            sources.append({'source_id': source_index[key], 'url': src.get('canonical_url') or src['url'], 'canonical_url_key': key, 'title': src.get('title'), 'language': src.get('language'), 'registration_batch': 4, 'status_policy': 'consult source_observations for each dated access and food use; registration is not direct reading', 'production_eligible': False})
        allocate(mapping, filename, 'source', src['source_id'], source_index[key], f'/sources/{i}')
    for i, obs in enumerate(raw['source_observations']):
        allocate(mapping, filename, 'source_observation', obs['observation_id'], f'WP4_OBS{len(observations) + i + 1:04d}', f'/source_observations/{i}')
    for i, e in enumerate(raw['evidence']):
        seq['evidence'] += 1
        allocate(mapping, filename, 'evidence', e['evidence_id'], f"WP_E{seq['evidence']:03d}", f'/evidence/{i}')
    for fi, f in enumerate(raw['foods']):
        seq['food'] += 1; seq['composition'] += 1
        did, cid = f"WP_D{seq['food']:03d}", f"WP_C{seq['composition']:03d}"
        allocate(mapping, filename, 'food', f['food_id'], did, f'/foods/{fi}')
        allocate(mapping, filename, 'composition', f['composition_id'], cid, f'/foods/{fi}/composition_id')
        for ii, ing in enumerate(f['ingredients']):
            allocate(mapping, filename, 'ingredient_assertion', ing['ingredient_assertion_id'], f'{cid}_I{ii+1:03d}', f'/foods/{fi}/ingredients/{ii}')
        for ci, choice in enumerate(f.get('choice_groups', [])):
            allocate(mapping, filename, 'choice_group', choice['choice_group_id'], f'{cid}_OR{ci+1:02d}', f'/foods/{fi}/choice_groups/{ci}')
        for ji, finding in enumerate(f.get('dietary_findings', [])):
            # Missing source finding IDs receive a stable, explicitly synthetic local key.
            local = finding.get('finding_id') or f"@{f['food_id']}/dietary_findings/{ji}"
            allocate(mapping, filename, 'finding', local, f'{cid}_F{ji+1:03d}', f'/foods/{fi}/dietary_findings/{ji}')
    for i, staging in enumerate(raw['ingredient_option_staging']):
        allocate(mapping, filename, 'ingredient_staging', staging['staging_id'], mapping[staging['ingredient_assertion_id']] + '_STG', f'/ingredient_option_staging/{i}')
    for key, kind, prefix in [('identity_relationships', 'relationship', 'WP_REL'), ('discovery_queue', 'queue', 'WP_Q')]:
        for i, row in enumerate(raw[key]):
            seq[kind] += 1
            allocate(mapping, filename, kind, row[kind + '_id'], f'{prefix}{seq[kind]:03d}', f'/{key}/{i}')
    def rekey(v):
        if isinstance(v, str): return mapping.get(v, v)
        if isinstance(v, list): return [rekey(x) for x in v]
        if isinstance(v, dict): return {k: rekey(val) for k, val in v.items()}
        return v
    used_sources = {sid for f in raw['foods'] for sid in f['source_ids']}
    source_raw = {s['source_id']: s for s in raw['sources']}
    obs_by_source = defaultdict(list)
    for orig in raw['source_observations']:
        local_sid = orig.get('source_id', orig.get('original_source_id'))
        src = source_raw[local_sid]
        obs = rekey(orig)
        obs.update(source_id=mapping[local_sid], regional_input=filename, original_observation_id=orig['observation_id'], original_source_id=local_sid,
                   observation_status=orig.get('status', orig.get('access_status')), used_for_admitted_food=local_sid in used_sources,
                   source_language=src.get('language'), raw_observation=deepcopy(orig), raw_source_record=deepcopy(src))
        observations.append(obs)
        obs_by_source[local_sid].append(obs['observation_id'])
    for e in raw['evidence']:
        ne = rekey(e)
        ne.update(regional_input=filename, original_evidence_id=e['evidence_id'])
        ne.setdefault('source_observation_ids', obs_by_source[e['source_id']])
        ne.setdefault('url', source_raw[e['source_id']]['url'])
        evidence.append(ne)
    for original in raw['foods']:
        f = rekey(original)
        f.update(original_food_ids=[original['food_id']], original_composition_id=original['composition_id'], source_batch='batch4/' + filename,
                 independent_roulette_ticket_approved=False, all_catalog_options_ref='../../research_notes/음식 룰렛 식이 규칙과 데이터/option_catalog.json')
        for ji, finding in enumerate(f.get('dietary_findings', [])):
            orig_finding = original['dietary_findings'][ji]
            local = orig_finding.get('finding_id') or f"@{original['food_id']}/dietary_findings/{ji}"
            finding['finding_id'] = mapping[local]
            finding['original_finding_pointer'] = f"{filename}#/foods/{raw['foods'].index(original)}/dietary_findings/{ji}"
        for choice in f.get('choice_groups', []):
            nc = deepcopy(choice)
            nc.update(food_id=f['food_id'], composition_id=f['composition_id'], source_batch=4, members_are_not_independent_mandatory_ingredients=True)
            newchoices.append(nc)
        foods.append(f); newfoods.append(f)
    newstaging.extend(rekey(raw['ingredient_option_staging']))
    for rel in raw['identity_relationships']:
        nr = rekey(rel)
        nr.update(regional_input=filename, original_relationship_id=rel['relationship_id'])
        relationships.append(nr); newrelationships.append(nr)
    for q in raw['discovery_queue']:
        nq = rekey(q)
        nq.update(regional_input=filename, original_queue_id=q['queue_id'], collection_closed=True, automatic_followup=False,
                  closure_note='Final requested collection complete; this is a recorded gap/path outcome, not a scheduled fifth collection')
        queue.append(nq); newqueue.append(nq)
    maps.append(mapping)

# Old country assessments are copied intact; new direct associations do not release holds.
reviews = {f['food_id']: f for f in audit['food_reviews']}
country_links = []
for f in base['foods']:
    assessments = {a['country_code']: a for a in reviews[f['food_id']]['country_assessments']}
    for original in f['country_associations']:
        a = assessments[original['code']]
        if a['same_dish_direct_count_eligible']: category = 'supported_direct'
        elif a['derived_relation_class'] == 'related_variant': category = 'related_variant'
        else: category = a['status']
        country_links.append({'food_id': f['food_id'], 'composition_id': f['composition_id'], 'country_code': original['code'], 'effective_category': category,
                              'original_assertion': deepcopy(original), 'baseline_audit_assessment': deepcopy(a), 'assessment_ref': {'file': 'baseline_audit_catalog.json', 'food_id': f['food_id'], 'country_code': original['code']},
                              'source_batch': 'baseline_1_to_3', 'production_eligible': False})
for f in newfoods:
    for a in f['country_associations']:
        country_links.append({'food_id': f['food_id'], 'composition_id': f['composition_id'], 'country_code': a['code'], 'effective_category': 'supported_direct',
                              'new_direct_assertion': deepcopy(a), 'evidence_ids': a['evidence_ids'], 'source_batch': 4, 'origin_claim_verified': False, 'production_eligible': False})
coverage = deepcopy(base_coverage)
for c in coverage['countries']:
    additions = [x['food_id'] for x in country_links if x['country_code'] == c['country_code'] and x['source_batch'] == 4]
    c['baseline_reviewed_counts'] = deepcopy(c['reviewed_counts'])
    c['baseline_food_ids_by_review_category'] = deepcopy(c['food_ids_by_review_category'])
    c['added_direct_food_ids'] = additions
    c['before_direct'] = c['reviewed_counts']['supported_direct']
    c['added_direct'] = len(additions)
    c['after_direct'] = c['before_direct'] + c['added_direct']
    c['reviewed_counts']['supported_direct'] = c['after_direct']
    c['food_ids_by_review_category']['supported_direct'] += additions
    c['current_raw_count'] = c['original_count'] + len(additions)
    c['current_held_count'] = sum(c['reviewed_counts'][s] for s in ['unclear', 'unsupported', 'unavailable'])
    c['assessment_refs'] = [{'file': 'country_associations_reviewed.json', 'country_code': c['country_code'], 'food_id': x['food_id']} for x in country_links if x['country_code'] == c['country_code']]
coverage['baseline_statistics'] = deepcopy(base_coverage['statistics'])
for key in ['all_associated_73', 'selected_35', 'incidental_other_38']:
    cs = [x for x in coverage['countries'] if key == 'all_associated_73' or (x['country_code'] in selected if key == 'selected_35' else x['country_code'] not in selected)]
    coverage['statistics'][key] = {'country_count': len(cs), 'original_raw_links': sum(x['original_count'] for x in cs),
        'before_direct': sum(x['before_direct'] for x in cs), 'added_direct': sum(x['added_direct'] for x in cs), 'after_direct': sum(x['after_direct'] for x in cs),
        'related_variant': sum(x['reviewed_counts']['related_variant'] for x in cs), 'held': sum(x['current_held_count'] for x in cs),
        'current_raw_links': sum(x['current_raw_count'] for x in cs), 'direct_min': min(x['after_direct'] for x in cs),
        'direct_median': statistics.median(x['after_direct'] for x in cs), 'direct_max': max(x['after_direct'] for x in cs)}
coverage['metadata'].update(date=DATE, baseline_source='../위키백과 음식 정확성 재검토/country_coverage_reviewed.json', old_holds_released=0,
    authority='Use this audit-gated country view; raw cumulative food.country_associations retain historical assertions')

# Stable exact-label term IDs: preserve old keys; non-English labels use language-qualified keys.
terms = deepcopy(base_terms['terms'])
term_lookup = {x['term_key']: x for x in terms}
nextterm = maxnum(terms, 'term_id', 'QA_TERM_')
for t in terms:
    t['baseline_term'] = deepcopy(t)
    t['new_context_count'] = 0
    t['new_translation_review_pending_count'] = 0
    t['source_language_scope'] = ['en']
    t['raw_surface_forms_by_language'] = {'en': deepcopy(t['english_surface_forms'])}
links = deepcopy(base_links['links'])
staging = {x['ingredient_assertion_id']: x for x in newstaging}
translation_relations = []
for f in newfoods:
    for ing in f['ingredients']:
        stg = staging[ing['ingredient_assertion_id']]
        lang = ing.get('source_language', ing.get('raw_label_language'))
        rawlabel = ing.get('raw_name', ing.get('raw_label'))
        assert lang and rawlabel, (f['food_id'], ing)
        key = exact(rawlabel) if lang == 'en' else lang + '::' + exact(rawlabel)
        group = stg.get('proposed_group_id', stg.get('proposed_navigation_group'))
        concept = stg.get('concept_resolution_status', stg.get('concept_status', 'unreviewed_term_candidate'))
        if key not in term_lookup:
            nextterm += 1
            t = {'term_id': f'QA_TERM_{nextterm:04d}', 'term_key': key, 'term_kind': 'exact_label_candidate_not_resolved_ingredient_concept',
                 'english_surface_forms': [], 'korean_context_labels': [], 'aliases': [], 'proposed_labels': [], 'proposed_base_concepts': [],
                 'concept_resolution_status': 'contextual_proposals_pending_review', 'context_concept_status_counts': {}, 'broad_group_proposals': [],
                 'group_resolution_status': 'single_editorial_proposal_not_validated', 'translation_link_hold_count': 0,
                 'ingredient_assertion_ids': [], 'food_ids': [], 'audit_status_counts': {}, 'evidence_ids': [],
                 'context_proposals_ref': 'food_ingredient_links.json; use ingredient_assertion_ids, do not flatten context',
                 'rule_inheritance': False, 'production_eligible': False, 'new_context_count': 0, 'new_translation_review_pending_count': 0,
                 'source_language_scope': [lang], 'raw_surface_forms_by_language': {lang: []}, 'introduced_batch': 4}
            terms.append(t); term_lookup[key] = t
        t = term_lookup[key]
        if lang == 'en': t['english_surface_forms'] = unique(t['english_surface_forms'] + [rawlabel])
        t['raw_surface_forms_by_language'].setdefault(lang, [])
        t['raw_surface_forms_by_language'][lang] = unique(t['raw_surface_forms_by_language'][lang] + [rawlabel])
        t['korean_context_labels'] = unique(t['korean_context_labels'] + [ing['name_ko']])
        alias = {'label': rawlabel, 'language': lang, 'equivalence': 'case_whitespace_only'}
        if alias not in t['aliases']: t['aliases'].append(alias)
        t['proposed_labels'] = unique(t['proposed_labels'] + [stg.get('proposed_exact_term', rawlabel)])
        base_concept = stg.get('proposed_base_concept', stg.get('proposed_base_term'))
        if base_concept: t['proposed_base_concepts'] = unique(t['proposed_base_concepts'] + [base_concept])
        t['broad_group_proposals'] = unique(t['broad_group_proposals'] + [group])
        t['group_resolution_status'] = 'conflict_requires_context_review' if len(t['broad_group_proposals']) > 1 else 'single_editorial_proposal_not_validated'
        t['context_concept_status_counts'][concept] = t['context_concept_status_counts'].get(concept, 0) + 1
        t['audit_status_counts']['new_source_supported_not_independently_reaudited'] = t['audit_status_counts'].get('new_source_supported_not_independently_reaudited', 0) + 1
        t['ingredient_assertion_ids'].append(ing['ingredient_assertion_id'])
        t['food_ids'] = unique(t['food_ids'] + [f['food_id']])
        t['evidence_ids'] = unique(t['evidence_ids'] + ing['evidence_ids'])
        t['new_context_count'] += 1
        if lang != 'en': t['new_translation_review_pending_count'] += 1
        choice_ids = []
        for c in f.get('choice_groups', []):
            member_ids = c.get('member_assertion_ids', c.get('member_ingredient_assertion_ids', []))
            member_ids += [x for a in c.get('alternatives', []) for x in a.get('ingredient_assertion_ids', [])]
            if ing['ingredient_assertion_id'] in member_ids: choice_ids.append(c['choice_group_id'])
        link = {'ingredient_assertion_id': ing['ingredient_assertion_id'], 'food_id': f['food_id'], 'composition_id': f['composition_id'],
                'composition_scope': f['composition_scope'], 'term_id': t['term_id'], 'term_key': key, 'original_assertion': deepcopy(ing),
                'raw_name': rawlabel, 'source_language': lang, 'raw_name_en': ing['name_en'], 'raw_name_ko': ing['name_ko'],
                'english_label_status': ing.get('name_en_status', 'source_language_label' if lang == 'en' else 'editorial_translation_unreviewed'),
                'original_presence': ing['presence'], 'proposed_presence': None, 'proposed_presence_resolution': 'new_source_scope_preserved',
                'choice_group_ids': choice_ids, 'proposed_choice_group_id': choice_ids[0] if len(choice_ids) == 1 else None,
                'raw_or_expression_unresolved': bool(re.search(r'\bor\b', rawlabel, re.I)) and not choice_ids,
                'assessment_status': 'new_source_supported_not_independently_reaudited', 'evidence_ids': ing['evidence_ids'],
                'source_observation_ids': unique([oid for e in evidence if e['evidence_id'] in ing['evidence_ids'] for oid in e.get('source_observation_ids', [])]),
                'proposed_normalized_label': stg.get('proposed_exact_term', rawlabel), 'proposed_base_concept': base_concept,
                'form_proposal': {'original': ing['form'], 'staging': stg.get('proposed_form', stg.get('form'))}, 'role_proposal': ing['role'],
                'proposed_broad_group': group, 'concept_resolution_status': concept, 'translation_link_hold': False,
                'translation_review_pending': lang != 'en', 'translation_status': 'editorial_labels_unreviewed', 'raw_regional_staging': deepcopy(stg),
                'regional_input': f['source_batch'], 'source_batch': 4, 'synonym_merge_approved': False, 'compound_expansion': 'not_inferred',
                'rule_inheritance': False, 'production_eligible': False}
        links.append(link)
        if lang != 'en':
            translation_relations.append({'relation_id': f'WP4_TRANSLATION{len(translation_relations)+1:04d}', 'source_term_id': t['term_id'],
                'ingredient_assertion_id': ing['ingredient_assertion_id'], 'raw_name': rawlabel, 'source_language': lang, 'editorial_name_en': ing['name_en'],
                'name_ko': ing['name_ko'], 'candidate_english_term_id': term_lookup.get(exact(ing['name_en']), {}).get('term_id'),
                'relationship': 'editorial_translation_candidate_not_validated_synonym', 'merge_approved': False, 'rule_inheritance': False,
                'evidence_ids': ing['evidence_ids']})
choices = deepcopy(base_links['composition_choices']) + newchoices

# Audit gate: only the pre-existing retain decisions remain FALSE; original objects live in the baseline files.
eval_audit = {x['evaluation_id']: x for x in audit_eval['evaluations']}
rows = []
for original in base_eval['evaluations']:
    row = deepcopy(original)
    row['original_result'] = original['result']
    row['original_evaluation_ref'] = {'file': '../위키백과 음식 3차 다양성 확장/dietary_evaluations.json', 'evaluation_id': original['evaluation_id']}
    row['source_batch'] = 'baseline_1_to_3'
    row['audit_decision'] = 'original_unknown_preserved'
    if original['result'] == 'FALSE':
        a = eval_audit[row['evaluation_id']]
        row['audit_decision'] = a['decision']
        row['result'] = a['recommended_audit_gated_result']
        row['original_finding_ids'] = deepcopy(original['source_finding_ids'])
        row['original_accepted_finding_ids'] = deepcopy(original['accepted_finding_ids'])
        row['audit_evidence_ids'] = deepcopy(a['evidence_ids'])
        row['audit_supporting_ingredient_assertion_ids'] = deepcopy(a['supporting_ingredient_assertion_ids'])
        row['audit_ref'] = {'file': 'baseline_dietary_audit.json', 'evaluation_id': row['evaluation_id']}
        if row['result'] == 'UNKNOWN':
            row['accepted_finding_ids'] = []
            row['reason_codes'] = ['AUDIT_ACCESS_HOLD' if a['decision'] == 'not_reassessed' else 'AUDIT_SCOPE_INSUFFICIENT']
    rows.append(row)
for f in newfoods:
    findings = {v['option_id']: v for v in f['dietary_findings']}
    assert len(findings) == len(f['dietary_findings']), f['food_id']
    f['reference_evaluation_ids'] = []
    for option in option_ids:
        finding = findings.get(option)
        pid = finding['reference_profile_id'] if finding else f'REF_{option}_v1'
        assert pid in profiles and profiles[pid]['option_id'] == option
        if finding: assert finding['reference_parameters'] == profiles[pid]['parameters'] and finding['result'] == 'FALSE'
        eid = f"{f['composition_id']}_{option}"
        row = {'evaluation_id': eid, 'food_id': f['food_id'], 'composition_id': f['composition_id'], 'option_id': option, 'reference_profile_id': pid,
               'result': 'FALSE' if finding else 'UNKNOWN', 'original_result': None, 'audit_decision': 'new_explicit_scoped_conflict' if finding else 'new_option_unassessed',
               'reason_codes': ['EXPLICIT_INGREDIENT_CONFLICT'] if finding else ['PARTIAL_COMPOSITION', 'REVIEW_NOT_RECORDED'],
               'accepted_finding_ids': [finding['finding_id']] if finding else [], 'conditional_example_finding_ids': [],
               'source_finding_ids': [finding['finding_id']] if finding else [], 'evidence_ids': finding['evidence_ids'] if finding else [],
               'supporting_ingredient_assertion_ids': finding['matched_core_ingredient_assertion_ids'] if finding else [],
               'source_batch': 4, 'production_eligible': False}
        rows.append(row); f['reference_evaluation_ids'].append(eid)
reason_dictionary = deepcopy(base_eval['reason_dictionary'])
reason_dictionary.update(AUDIT_ACCESS_HOLD='기존 FALSE의 원문 재접근 실패로 UNKNOWN 유지. 과거 오류 확정이 아님.', AUDIT_SCOPE_INSUFFICIENT='기존 FALSE의 명명 구성·core 원료 근거가 충분하지 않아 감사 적용 뷰에서 UNKNOWN으로 하향.')

# Explicit accounting separates source observations, candidate outcomes, and geographic connections.
regional_counts = []
for filename, d in zip(REGIONAL, regional):
    used = {s for f in d['foods'] for s in f['source_ids']}
    statuses = Counter(x.get('status', x.get('access_status')) for x in d['source_observations'])
    rc = {'regional_input': filename, 'foods': len(d['foods']), 'ingredient_assertions': sum(len(f['ingredients']) for f in d['foods']),
          'source_records': len(d['sources']), 'source_observations': len(d['source_observations']), 'observation_statuses': dict(statuses),
          'food_used_source_records': len(used), 'evidence_records': len(d['evidence']), 'country_associations': sum(len(f['country_associations']) for f in d['foods']),
          'choices': sum(len(f.get('choice_groups', [])) for f in d['foods']), 'new_false_findings': sum(len(f['dietary_findings']) for f in d['foods']),
          'queue_observations': len(d['discovery_queue']), 'identity_relationships': len(d['identity_relationships']), 'raw_feasibility': d['feasibility']}
    if filename == 'asia_delta.json':
        rc['candidate_accounting'] = {k: d['feasibility'][k] for k in ['discovered', 'attempted', 'admitted', 'duplicate_or_related_only', 'insufficient', 'blocked']}
        rc['source_accounting_note'] = '73 food-used directly read sources; the 14 failed candidate paths are in the queue, not manufactured source observations.'
    elif filename == 'europe_delta.json':
        rc['candidate_accounting'] = d['metadata']['candidate_accounting']
        rc['source_accounting_note'] = '47 dated source observations = 37 partial body reads + 10 unavailable paths. 26 source records support admitted foods. 124 candidates and 131 candidate-path assessments are different units.'
    else:
        outcomes = d['feasibility']['candidate_outcome_counts']
        rc['candidate_accounting'] = {'discovered': 127, 'attempted': 127, 'admitted': 103, 'duplicate_or_related_only': outcomes['duplicate_or_related_only'] + outcomes['related_only_not_admitted'],
            'insufficient': sum(outcomes[k] for k in ['ingredient_article_redirect', 'insufficient_named_scope', 'insufficient_composition_scope', 'insufficient_composition', 'generic_preparation_not_named']), 'unavailable': outcomes['unavailable']}
        rc['source_accounting_note'] = '58 source observations = 37 food-used body reads + 5 discovery-only body reads + 16 HTTP 404. 127 curated candidates and 26 queue/path records (24 not admitted + 2 resolved) are different units.'
    regional_counts.append(rc)
new_used_source_ids = {s for f in newfoods for s in f['source_ids']}
stats = {'baseline_foods': len(base['foods']), 'new_foods': len(newfoods), 'cumulative_foods': len(foods), 'compositions': len(foods),
         'new_ingredients': len(newstaging), 'cumulative_ingredient_assertions': len(links), 'baseline_terms': len(base_terms['terms']), 'new_terms': len(terms) - len(base_terms['terms']), 'cumulative_term_candidates': len(terms),
         'navigation_groups': len(base_terms['navigation_groups']), 'baseline_group_conflicts': sum(len(t['broad_group_proposals']) > 1 for t in base_terms['terms']),
         'cumulative_group_conflicts': sum(len(t['broad_group_proposals']) > 1 for t in terms), 'baseline_translation_holds': sum(x['translation_link_hold'] for x in base_links['links']),
         'new_foreign_language_translation_pending_contexts': len(translation_relations), 'new_foreign_language_term_candidates': sum(t.get('introduced_batch') == 4 and t['source_language_scope'] != ['en'] for t in terms),
         'baseline_choices': len(base_links['composition_choices']), 'new_choices': len(newchoices), 'cumulative_choices': len(choices),
         'baseline_unresolved_raw_or_assertions': sum(x['raw_or_expression_unresolved'] for x in base_links['links']), 'new_unresolved_raw_or_assertions': sum(x['raw_or_expression_unresolved'] for x in links[len(base_links['links']):]),
         'new_country_associations': sum(len(f['country_associations']) for f in newfoods), 'country_coverage': coverage['statistics'],
         'canonical_source_registry_size': len(sources), 'new_canonical_source_urls': len(sources) - len(base['sources']), 'new_source_observations': len(observations),
         'new_observed_unique_source_ids': len({x['source_id'] for x in observations}), 'new_food_used_source_ids': len(new_used_source_ids),
         'new_food_used_source_languages': dict(Counter(next(x.get('language') for x in sources if x['source_id'] == sid) for sid in sorted(new_used_source_ids))),
         'new_evidence': len(evidence) - len(base['evidence']), 'cumulative_descriptive_evidence': len(evidence), 'preserved_audit_evidence': len(audit['evidence']),
         'new_relationships': len(newrelationships), 'cumulative_relationships': len(relationships), 'new_queue_path_records': len(newqueue), 'cumulative_queue_path_records': len(queue),
         'options': len(option_ids), 'reference_profiles': len(profiles), 'matrix_rows': len(rows), 'results': {k: sum(x['result'] == k for x in rows) for k in ['FALSE', 'UNKNOWN', 'TRUE']},
         'new_results': {k: sum(x['result'] == k for x in rows if x['source_batch'] == 4) for k in ['FALSE', 'UNKNOWN', 'TRUE']}, 'old_audit_decisions': dict(Counter(x['decision'] for x in audit_eval['evaluations'])),
         'all_foods_partial': all(x['composition_completeness'] == 'partial' for x in foods), 'production_eligible_foods': sum(x['production_eligible'] for x in foods)}

adjustments = [
 {'decision': 'append_global_ids_without_baseline_renumbering', 'starting_maxima_discovered': starting_maxima, 'new_food_range': [newfoods[0]['food_id'], newfoods[-1]['food_id']], 'new_raw_foods': 280, 'admitted_after_integration': 280},
 {'decision': 'canonical_URL_reuse_is_source_dedup_only', 'note': 'Same cuisine/list article may support separately named compositions. No food or source observation is dropped because its URL was already registered. Prior source records retain historical status; consult new dated observations.'},
 {'decision': 'new_missing_finding_IDs_assigned', 'count': sum(len(f['dietary_findings']) for f in newfoods), 'note': 'Explicit JSON pointers in id_crosswalk.json identify each originally unnumbered regional finding.'},
 {'decision': 'stable_old_term_IDs_and_language_qualified_new_raw_labels', 'note': 'English exact case/whitespace label grouping reuses old IDs; ko/id/pt/uk/es labels receive language::raw keys. Editorial English labels are pending translation relations, not approved synonyms.'},
 {'decision': 'old_audit_gate_applied_only_in_new_effective_matrix', 'old_FALSE_retained': 2458, 'old_FALSE_to_UNKNOWN': 122, 'note': '91 insufficient + 31 not reassessed remain distinct. Old foods, original findings and original matrix remain unchanged in their source files.'},
 {'decision': 'regional_method_denominators_preserved', 'note': 'Europe 124 candidates/131 candidate paths/47 source observations; Other 127 candidates/26 queue paths/58 source observations. They are not added as one attempt count.'},
 {'decision': 'final_wave_closed', 'note': 'No automatic fifth collection. Parent/variant relationships and remaining research gaps do not approve independent roulette tickets.'}]

catalog = {'metadata': {'dataset_version': '0.4.0-final-research-2026-10-30', 'date': DATE, 'source_policy': 'Wikipedia only; regional notes provide direct reading provenance',
           'authority': 'CUMULATIVE DESCRIPTIVE/HISTORICAL CATALOG, NOT A FULLY CORRECTED OR PRODUCTION-READY VIEW',
           'mandatory_audit_join': {'identity_and_old_assertions': 'baseline_audit_catalog.json', 'country': 'country_associations_reviewed.json', 'ingredient': 'food_ingredient_links.json', 'dietary': 'dietary_evaluations.json'},
           'warning': 'Old raw country_associations and dietary_findings are retained as history: 47 old country holds, 6 related variants and 122 old FALSE holds/downgrades must not be reactivated. Raw findings are not effective evaluations.',
           'scope': '1363 named composition records including parent families, variants, sides and condiments; not 1363 independent cuisines or roulette tickets',
           'selected_country_codes': selected, 'composition_completeness': 'partial', 'production_eligible': False, 'maps_query_status': 'planned_untested',
           'attribution': 'Wikipedia contributors; researcher Korean paraphrases, editorial translations and structured extractions. Full text and images not copied.',
           'reuse_limit': 'Exact page/revision reuse terms and native-language labels are not fully reviewed for publication.', 'statistics': stats},
           'foods': foods, 'sources': sources, 'source_observations': observations, 'evidence': evidence, 'identity_relationships': relationships,
           'discovery_queue': queue, 'baseline_crosswalk': deepcopy(base['crosswalk']), 'fourth_batch_crosswalk_ref': 'id_crosswalk.json',
           'baseline_deduplication_decisions': deepcopy(base['deduplication_decisions']), 'integration_adjustments': adjustments,
           'historical_reference_resolution_ref': 'historical_reference_resolutions.json'}
# Some original queue fields retain AO2 local IDs. Preserve those objects exactly and
# resolve each concrete pointer via the pre-existing crosswalk, without new facts.
historical_resolutions = []
old_ref_fields = {'food_id': 'food_ids', 'food_ids': 'food_ids', 'resolved_food_id': 'food_ids', 'existing_food_id': 'food_ids', 'related_food_id': 'food_ids',
    'source_id': 'source_ids', 'source_ids': 'source_ids', 'alternate_source_id': 'source_ids', 'attempt_source_id': 'source_ids', 'attempt_source_ids': 'source_ids',
    'discovery_source_id': 'source_ids', 'evidence_id': 'evidence_ids', 'evidence_ids': 'evidence_ids', 'finding_id': 'finding_ids', 'finding_ids': 'finding_ids',
    'accepted_finding_ids': 'finding_ids', 'source_finding_ids': 'finding_ids', 'reference_profile_id': 'profile_ids'}
def resolve_old_fields(value, pointer, field=None):
    if isinstance(value, dict):
        for k, v in value.items():
            if k.startswith(('raw_', 'original_')): continue
            resolve_old_fields(v, pointer + '/' + k, k)
    elif isinstance(value, list):
        for i, v in enumerate(value): resolve_old_fields(v, pointer + '/' + str(i), field)
    elif isinstance(value, str) and field in old_ref_fields:
        group = old_ref_fields[field]
        destination = base['crosswalk'].get(group, {}).get(value)
        if destination is not None and destination != value:
            historical_resolutions.append({'catalog_json_pointer': pointer, 'field': field, 'historical_local_id': value, 'resolved_global_id': destination,
                'basis': 'unchanged baseline_crosswalk.' + group, 'claim': 'identifier interpretation only; no new source or suitability assertion'})
for section in ['foods', 'discovery_queue', 'identity_relationships']:
    resolve_old_fields(base[section], '/' + section)
adjustments.append({'decision': 'historical_queue_and_other_local_reference_resolution', 'resolved_occurrences': len(historical_resolutions),
    'mapping_file': 'historical_reference_resolutions.json', 'note': 'Old records remain exact; each original local reference is resolved at its JSON pointer through the inherited crosswalk, without erasing access failures.'})
write('historical_reference_resolutions.json', {'date': DATE, 'policy': 'Derived identifier resolution at exact retained-catalog pointers; historical data unchanged', 'resolutions': historical_resolutions})
write('food_catalog.json', catalog)
write('baseline_audit_catalog.json', audit)
write('baseline_dietary_audit.json', audit_eval)
write('id_crosswalk.json', {'date': DATE, 'starting_maxima': starting_maxima, 'mapping_policy': 'local_id is scoped by regional_input; source IDs can map many-to-one only by canonical URL; missing finding IDs use a JSON-pointer local key', 'mappings': crosswalk})
write('integration_adjustments.json', {'date': DATE, 'adjustments': adjustments})
write('country_coverage_reviewed.json', coverage)
write('country_associations_reviewed.json', {'metadata': {'date': DATE, 'policy': 'Preserved old audit decisions plus new direct scoped evidence; no origin inference or automatic release of holds', 'production_eligible': False}, 'associations': country_links})
write('ingredient_catalog.json', {'metadata': {'date': DATE, 'normalization': 'Old English exact-label IDs stable; case/whitespace only. New non-English source labels keyed language::raw. No synonym equivalence, concept identity, dietary rule inheritance or medical rule.',
      'term_candidates': len(terms), 'statistics': {k: v for k, v in stats.items() if 'term' in k or 'translation' in k or 'conflict' in k}, 'production_eligible': False},
      'navigation_groups': deepcopy(base_terms['navigation_groups']), 'terms': terms})
write('food_ingredient_links.json', {'metadata': {'date': DATE, 'rows': len(links), 'baseline_rows_unchanged': len(base_links['links']), 'new_rows': len(newstaging),
      'application_status': 'option_preparation_proposal_only', 'baseline_known_translation_holds': 23, 'new_editorial_translation_pending_contexts': len(translation_relations), 'production_eligible': False},
      'links': links, 'composition_choices': choices, 'translation_relations': translation_relations})
write('dietary_evaluations.json', {'metadata': {'date': DATE, 'authority': 'Audit-gated effective research view; do not use raw food.dietary_findings as effective decisions',
      'row_count': len(rows), 'option_count': len(option_ids), 'results': stats['results'], 'original_matrix_preserved': '../위키백과 음식 3차 다양성 확장/dietary_evaluations.json',
      'scope': 'One research reference row per composition × original option. Not complete evaluation of actual user requirement instances.', 'production_eligible': False,
      'UNKNOWN_policy': 'Missing scoped evidence or missing parameters remains UNKNOWN; not absence, safety, or unavailable food. No TRUE.',
      'profile_policy': 'All 248 old profiles preserved exactly, including distinct semantics for the same option. Only exact existing parameters reused.'},
      'reason_dictionary': reason_dictionary, 'reference_profiles': deepcopy(base_eval['reference_profiles']), 'evaluations': rows})
write('dietary_evaluations_summary.json', {'metadata': {'date': DATE, 'production_eligible': False}, 'options': len(option_ids), 'profiles': len(profiles), 'rows': len(rows),
      'original_baseline_results': dict(Counter(x['result'] for x in base_eval['evaluations'])), 'old_audit_decisions': stats['old_audit_decisions'],
      'effective_baseline_results': dict(Counter(x['result'] for x in rows if x['source_batch'] != 4)), 'new_results': stats['new_results'], 'cumulative_results': stats['results'],
      'new_region_results': {n: dict(Counter(r['result'] for r in rows if r['food_id'] in {f['food_id'] for f in newfoods if f['source_batch'] == 'batch4/' + n})) for n in REGIONAL}})
write('feasibility_summary.json', {'date': DATE, 'collection_closed': True, 'automatic_fifth_collection': False, 'region_counts': regional_counts,
      'candidate_total_label': 'Sum of regional curated candidate records; not a deduplicated census of world foods or HTTP requests', 'curated_candidate_records_total': 354,
      'admitted_compositions_total': 280, 'not_admitted_candidate_records_total': 74, 'source_observation_total': len(observations),
      'raw_fetch_helpers_are_not_direct_read_claims': True, 'statistics': stats})

warning = '**사용 주의:** 누적 원본의 국가 연결·식이 finding은 역사 기록이다. 국가·재료·정체성은 감사층을, 식이 결과는 [감사 적용 평가표](dietary_evaluations.json)를 사용한다. 기존 국가 보류 47건·관련형 6건과 FALSE 하향/보류 122건은 되살리지 않았다. 모든 구성은 partial·production_eligible=false·지도 검색 planned_untested다.'
def food_table(path, fs, title):
    lines = ['# ' + title, '', DATE + ' · 명명 구성 단위이며 독립 음식군·별도 룰렛 추첨권 수가 아니다.', '', warning, '',
      'core=설명된 구성의 핵심, typical=통상, optional=선택, variant_only=특정형 한정. OR 선택군은 동시 필수 재료가 아니다. 복합 소스·육수·반죽의 미기재 내부는 미확인이다. 재료 원어·번역·근거는 [분리 연결표](food_ingredient_links.json)에 있다.', '',
      '| ID / 회차 | 음식명·구성 | 국가(원본/신규) | 재료 진술과 범위 | 상태·선택 관계 | Wikipedia |', '|---|---|---|---|---|---|']
    for f in fs:
        ingtext = '; '.join(f"{x['name_ko']} ({x.get('raw_name', x.get('raw_label', x['name_en']))}; {x['presence']})" for x in f['ingredients'])
        name = f"{f['name_en']} / {f['name_ko']} — {f['description_ko']}"
        if f['food_id'] in reviews:
            rv = reviews[f['food_id']]
            state = '기존 원본; 정체성 ' + rv['identity_assessment']['status'] + '; 재료 감사 ' + str(dict(Counter(x['status'] for x in rv['ingredient_assessments'])))
        else:
            state = '4차 직접 읽기·부분 구성; OR ' + str(len(f.get('choice_groups', []))) + '; 독립 추첨권 미승인'
        lines.append('| ' + ' | '.join([f['food_id'] + (' / 4차' if f['food_id'] not in reviews else ' / 1~3차'), md(name), ', '.join(x['code'] for x in f['country_associations']), md(ingtext), md(state), f"[본문](<{f['canonical_article_url']}>)"]) + ' |')
    (HERE / path).write_text('\n'.join(lines) + '\n')
food_table('fourth_batch_foods.md', newfoods, '4차 최종 추가 280개 전체 음식·구성표')
food_table('food_catalog.md', foods, '누적 1,363개 음식·명명 구성 전체 색인')

clines = ['# 국가 관계: 기존 감사를 유지한 4차 비교', '', DATE + ' · 직접 연결은 동일 명명 음식과 국가의 비독점 음식권 관계이며 기원·실제 판매·식이 적합성 승인이 아니다. 전체 73개 문맥 중 이번 선정 범위는 35개국, 나머지 38개는 기존 부수 연결이다.', '',
          '| 범위 | 기존 원본 | 기존 직접 | 신규 직접 | 누적 직접 | 관련형 유지 | 보류 유지 |', '|---|---:|---:|---:|---:|---:|---:|']
for k, label in [('selected_35', '선정 35개국'), ('incidental_other_38', '부수 38개 문맥'), ('all_associated_73', '전체 73개 문맥')]:
    s = coverage['statistics'][k]
    clines.append('| ' + label + ' | ' + ' | '.join(str(s[x]) for x in ['original_raw_links', 'before_direct', 'added_direct', 'after_direct', 'related_variant', 'held']) + ' |')
clines += ['', '| 범위 | 국가 | 기존 원본 | 이전 직접 | 추가 직접 | 현재 직접 | 관련형 | 보류 |', '|---|---|---:|---:|---:|---:|---:|---:|']
for c in coverage['countries']:
    clines.append('| ' + ' | '.join([c['selection_scope'], c['name'] + ' (' + c['country_code'] + ')'] + [str(c[x]) for x in ['original_count', 'before_direct', 'added_direct', 'after_direct']] + [str(c['reviewed_counts']['related_variant']), str(c['current_held_count'])]) + ' |')
clines += ['', '수치와 음식 ID는 [JSON](country_coverage_reviewed.json), 원래 판단·신규 근거는 [관계별 감사 연결](country_associations_reviewed.json)에 보존했다. raw 연결을 검증 완료 수로 재사용하지 않는다.']
(HERE / 'country_coverage_reviewed.md').write_text('\n'.join(clines) + '\n')

ilines = ['# 재료 용어 후보와 음식별 진술을 분리한다', '',
    f"2026-10-30 · 기존 1,591개 ID를 유지하고 {len(terms)-1591}개를 붙여 {len(terms):,}개 정확 표기 후보를 만들었다. 이는 독립 재료 개념·검증된 동의어·새 식이 옵션 수가 아니다. 음식별 진술은 {len(links):,}개다. 기존 번역 보류 23개, 분류 충돌 66개를 보존했으며 누적 분류 충돌은 {stats['cumulative_group_conflicts']}개다. 신규 비영어 원어 진술 {len(translation_relations)}개는 번역 연결 검토 대기이며 기존 알려진 번역 보류와 구별한다.", '',
    '20개 탐색 그룹은 편집 제안이며 의학·종교·알레르기 규칙을 상속하지 않는다. 같은 라벨의 기존 지원·교정·보류와 신규 미검토 개념 상태는 문맥별로 유지한다. `baseline_term`에는 기존 term 객체를 그대로 남겼다. 한국어·인도네시아어·포르투갈어·우크라이나어·스페인어는 원어 exact key로 분리하고 영문 연결은 pending이다.', '',
    '| 안정 ID | 원어 exact key | 한국어 문맥 라벨 | 탐색 그룹 제안 | 음식별 진술 수 | 분류·번역 상태 |', '|---|---|---|---|---:|---|']
for t in terms:
    ilines.append('| ' + ' | '.join([t['term_id'], md(t['term_key']), md('; '.join(t['korean_context_labels'])), md(', '.join(t['broad_group_proposals'])), str(len(t['ingredient_assertion_ids'])), md(f"{t['group_resolution_status']}; 기존 번역 hold {t['translation_link_hold_count']}; 신규 원어 번역 pending {t['new_translation_review_pending_count']}")]) + ' |')
ilines += ['', '[용어 JSON](ingredient_catalog.json) · [구성별 진술·선택군·번역 관계](food_ingredient_links.json) · [데이터 사전](data_dictionary.md)']
(HERE / 'ingredient_catalog.md').write_text('\n'.join(ilines) + '\n')

write('build_summary.json', {'date': DATE, 'statistics': stats, 'starting_maxima': starting_maxima, 'baseline_files': len(hashes),
    'baseline_object_sha256': {'foods': objsha(base['foods']), 'terms': objsha(base_terms['terms']), 'links': objsha(base_links['links']), 'profiles': objsha(base_eval['reference_profiles'])},
    'regional_input_sha256': regional_hashes, 'no_network_or_baseline_mutation': True})
print(json.dumps({'status': 'built', 'statistics': stats}, ensure_ascii=False, indent=2))
