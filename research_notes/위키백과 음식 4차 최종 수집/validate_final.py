#!/usr/bin/env python3
"""Independent structural/integrity verification; does not repeat online research."""
from pathlib import Path
from collections import Counter, defaultdict
from urllib.parse import unquote, urlsplit, urlunsplit
import hashlib
import json
import re
import statistics
import unicodedata

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OLD = ROOT / 'research_notes/위키백과 음식 3차 다양성 확장'
AUDIT = ROOT / 'research_notes/위키백과 음식 정확성 재검토'
DESIGN = ROOT / 'research_notes/음식 룰렛 식이 규칙과 데이터'
def read(p): return json.loads(p.read_text())
def sha(p): return hashlib.sha256(p.read_bytes()).hexdigest()
def urlkey(u):
    p = urlsplit(u)
    return urlunsplit((p.scheme.lower(), p.netloc.lower(), unquote(p.path).replace(' ', '_').rstrip('/'), p.query, ''))
checks = []
def check(label, condition, detail=None):
    checks.append({'check': label, 'passed': bool(condition), 'detail': detail})
    if not condition: print('FAIL', label, detail)
def ids(rows, key):
    result = {x[key] for x in rows}
    check(key + '_unique_' + str(len(rows)), len(result) == len(rows))
    return result

catalog = read(HERE / 'food_catalog.json')
matrix = read(HERE / 'dietary_evaluations.json')
ingredients = read(HERE / 'ingredient_catalog.json')
links = read(HERE / 'food_ingredient_links.json')
coverage = read(HERE / 'country_coverage_reviewed.json')
country = read(HERE / 'country_associations_reviewed.json')['associations']
crosswalk = read(HERE / 'id_crosswalk.json')
baseline = read(OLD / 'food_catalog.json')
oldmatrix = read(OLD / 'dietary_evaluations.json')
oldterms = read(AUDIT / 'ingredient_catalog.json')
oldlinks = read(AUDIT / 'food_ingredient_links.json')
oldcoverage = read(AUDIT / 'country_coverage_reviewed.json')
audit = read(HERE / 'baseline_audit_catalog.json')
audit_eval = read(HERE / 'baseline_dietary_audit.json')
summary = read(HERE / 'build_summary.json')
option_ids = {x['id'] for x in read(DESIGN / 'option_catalog.json')['entries']}
foods, rows = catalog['foods'], matrix['evaluations']
newfoods = foods[len(baseline['foods']):]
food_ids = ids(foods, 'food_id')
composition_ids = ids(foods, 'composition_id')
source_ids = ids(catalog['sources'], 'source_id')
evidence_ids = ids(catalog['evidence'], 'evidence_id')
audit_evidence_ids = ids(audit['evidence'], 'evidence_id')
all_evidence_ids = evidence_ids | audit_evidence_ids
observation_ids = ids(catalog['source_observations'], 'observation_id')
audit_observation_ids = ids(audit['source_observations'], 'observation_id')
all_observation_ids = observation_ids | audit_observation_ids
assertions = {i['ingredient_assertion_id']: (f, i) for f in foods for i in f['ingredients']}
assertion_ids = ids([i for f in foods for i in f['ingredients']], 'ingredient_assertion_id')
term_ids = ids(ingredients['terms'], 'term_id')
choice_ids = ids(links['composition_choices'], 'choice_group_id')
eval_ids = ids(rows, 'evaluation_id')
profile_ids = ids(matrix['reference_profiles'], 'reference_profile_id')
finding_ids = ids([v for f in foods for v in f['dietary_findings']], 'finding_id')
relationship_ids = ids(catalog['identity_relationships'], 'relationship_id')
queue_ids = ids(catalog['discovery_queue'], 'queue_id')
profile = {x['reference_profile_id']: x for x in matrix['reference_profiles']}
new_id = {x['food_id'] for x in newfoods}
check('expected_exact_food_ID_append', [f['food_id'] for f in newfoods] == [f'WP_D{i}' for i in range(1084, 1364)])
check('baseline_food_objects_unchanged', foods[:1083] == baseline['foods'])
check('baseline_profile_objects_unchanged', matrix['reference_profiles'] == oldmatrix['reference_profiles'])
check('baseline_links_unchanged', links['links'][:5872] == oldlinks['links'])
check('baseline_choices_unchanged', links['composition_choices'][:67] == oldlinks['composition_choices'])
check('baseline_term_ID_and_objects_preserved', [t['baseline_term'] for t in ingredients['terms'][:1591]] == oldterms['terms'])
check('baseline_audit_copy_exact', audit == read(AUDIT / 'audit_catalog.json'))
check('baseline_dietary_audit_copy_exact', audit_eval == read(AUDIT / 'dietary_evaluation_audit.json'))
manifest = read(HERE / 'baseline_integrity.json')
hash_bad = [name for name, digest in manifest['sha256_by_project_relative_path'].items() if sha(ROOT / name) != digest]
check('132_baseline_file_hashes_unchanged', not hash_bad and manifest['file_count'] == 132, hash_bad)
region_manifest_names = ['asia_build.py', 'asia_delta.json', 'asia_delta.md', 'asia_validation.json', 'europe_build.py', 'europe_delta.json', 'europe_delta.md',
    'other_build.py', 'other_fetch.py', 'other_manifest.json', 'other_observations.json', 'other_regions_delta.json', 'other_regions_delta.md', 'other_validation.json']
region_hashes = {n: sha(HERE / n) for n in region_manifest_names}
if (HERE / 'regional_integrity.json').exists():
    check('14_regional_inputs_unchanged', read(HERE / 'regional_integrity.json')['sha256'] == region_hashes)
else:
    (HERE / 'regional_integrity.json').write_text(json.dumps({'date': '2026-10-30', 'scope': 'Final regional files, treated immutable by integrator; root independently checks final researcher handoff hashes', 'sha256': region_hashes}, ensure_ascii=False, indent=2) + '\n')
    check('14_regional_inputs_captured', len(region_hashes) == 14)
check('build_input_hashes_match', all(region_hashes[n] == digest for n, digest in summary['regional_input_sha256'].items()))

def referenced_strings(obj, wanted):
    """Inspect effective structured fields, excluding retained raw provenance subobjects."""
    result = []
    if isinstance(obj, dict):
        for k, v in obj.items():
            if k.startswith(('raw_', 'original_', 'baseline_')) or k in {'reference_parameters', 'parameters', 'baseline_term'}: continue
            if k in wanted:
                if isinstance(v, str): result.append(v)
                elif isinstance(v, list): result.extend(x for x in v if isinstance(x, str))
            else: result.extend(referenced_strings(v, wanted))
    elif isinstance(obj, list):
        for v in obj: result.extend(referenced_strings(v, wanted))
    return result
historical_resolutions = read(HERE / 'historical_reference_resolutions.json')['resolutions']
historical_aliases = {r['historical_local_id']: r['resolved_global_id'] for r in historical_resolutions}
def refs(label, obj, keys, targets):
    values = referenced_strings(obj, set(keys))
    missing = sorted({historical_aliases.get(v, v) for v in values} - targets)
    check(label, not missing, missing[:30])

refs('food_source_refs', foods, ['source_id', 'source_ids', 'primary_source_id'], source_ids)
refs('food_evidence_refs', foods, ['evidence_ids', 'identity_evidence_ids'], all_evidence_ids)
refs('descriptive_evidence_source_refs', catalog['evidence'], ['source_id', 'source_ids'], source_ids)
refs('descriptive_evidence_observation_refs', catalog['evidence'], ['source_observation_ids'], observation_ids)
refs('audit_evidence_observation_refs', audit['evidence'], ['source_observation_ids'], audit_observation_ids)
refs('new_source_observations_source_refs', catalog['source_observations'], ['source_id'], source_ids)
refs('link_food_refs', links['links'], ['food_id'], food_ids)
refs('link_composition_refs', links['links'], ['composition_id'], composition_ids)
refs('link_term_refs', links['links'], ['term_id'], term_ids)
refs('link_evidence_refs', links['links'], ['evidence_ids'], all_evidence_ids)
refs('link_observation_refs', links['links'], ['source_observation_ids'], all_observation_ids)
refs('link_choice_refs', links['links'], ['choice_group_ids', 'proposed_choice_group_id'], choice_ids)
refs('choice_member_refs', links['composition_choices'], ['member_assertion_ids', 'member_ingredient_assertion_ids', 'ingredient_assertion_ids', 'ingredient_assertion_id'], assertion_ids)
refs('choice_food_refs', links['composition_choices'], ['food_id'], food_ids)
refs('choice_composition_refs', links['composition_choices'], ['composition_id'], composition_ids)
refs('choice_evidence_refs', links['composition_choices'], ['evidence_ids'], all_evidence_ids)
refs('term_assertion_refs', ingredients['terms'], ['ingredient_assertion_ids'], assertion_ids)
refs('term_food_refs', ingredients['terms'], ['food_ids'], food_ids)
refs('term_evidence_refs', ingredients['terms'], ['evidence_ids'], all_evidence_ids)
refs('translation_term_refs', links['translation_relations'], ['source_term_id', 'candidate_english_term_id'], term_ids)
refs('translation_assertion_refs', links['translation_relations'], ['ingredient_assertion_id'], assertion_ids)
refs('relationship_food_refs', catalog['identity_relationships'], ['food_id', 'food_ids', 'from_food_id', 'to_food_id', 'related_food_id', 'existing_food_id'], food_ids)
refs('relationship_evidence_refs', catalog['identity_relationships'], ['evidence_ids', 'identity_evidence_ids'], all_evidence_ids)
refs('queue_food_refs', catalog['discovery_queue'], ['food_id', 'food_ids', 'related_food_id', 'resolved_food_id', 'existing_food_id'], food_ids)
refs('queue_source_refs', catalog['discovery_queue'], ['source_id', 'source_ids', 'attempt_source_id', 'attempt_source_ids', 'discovery_source_id', 'alternate_source_id'], source_ids)
refs('queue_evidence_refs', catalog['discovery_queue'], ['evidence_id', 'evidence_ids'], all_evidence_ids)
refs('country_evidence_refs', country, ['evidence_ids'], all_evidence_ids)
refs('country_food_refs', country, ['food_id'], food_ids)
refs('evaluation_food_refs', rows, ['food_id'], food_ids)
refs('evaluation_composition_refs', rows, ['composition_id'], composition_ids)
refs('evaluation_profile_refs', rows, ['reference_profile_id'], profile_ids)
refs('evaluation_evidence_refs', rows, ['evidence_ids', 'audit_evidence_ids'], all_evidence_ids)
refs('evaluation_finding_refs', rows, ['accepted_finding_ids', 'conditional_example_finding_ids', 'source_finding_ids'], finding_ids)
refs('evaluation_core_refs', rows, ['supporting_ingredient_assertion_ids', 'audit_supporting_ingredient_assertion_ids'], assertion_ids)

check('one_link_per_exact_assertion', len(links['links']) == len(assertion_ids) and {x['ingredient_assertion_id'] for x in links['links']} == assertion_ids)
check('one_term_per_context', all(x['ingredient_assertion_id'] in next(t['ingredient_assertion_ids'] for t in ingredients['terms'] if t['term_id'] == x['term_id']) for x in links['links']))
check('source_URL_registry_unique', len({urlkey(s.get('canonical_url_key') or s['url']) for s in catalog['sources']}) == len(source_ids))
check('crosswalk_scoped_local_ID_unique', len({(x['regional_input'], x['local_id']) for x in crosswalk['mappings']}) == len(crosswalk['mappings']))
targets = {'source': source_ids, 'source_observation': observation_ids, 'evidence': evidence_ids, 'food': food_ids, 'composition': composition_ids,
    'ingredient_assertion': assertion_ids, 'choice_group': choice_ids, 'finding': finding_ids, 'ingredient_staging': {x['raw_regional_staging']['staging_id'] for x in links['links'][5872:]}, 'queue': queue_ids, 'relationship': relationship_ids}
check('crosswalk_global_refs', all(x['global_id'] in targets[x['entity_type']] for x in crosswalk['mappings']))
def pointer(root, path):
    for part in path.strip('/').split('/'):
        root = root[int(part)] if isinstance(root, list) else root[part]
    return root
check('historical_resolutions_exact_pointer_and_baseline_crosswalk', all(pointer(catalog, r['catalog_json_pointer']) == r['historical_local_id'] and catalog['baseline_crosswalk'][r['basis'].split('.')[-1]][r['historical_local_id']] == r['resolved_global_id'] for r in historical_resolutions))
check('historical_resolution_destinations_defined', all(r['resolved_global_id'] in food_ids | source_ids | evidence_ids | finding_ids | profile_ids for r in historical_resolutions))
check('original_queue_objects_preserved', catalog['discovery_queue'][:264] == baseline['discovery_queue'])

by_comp = defaultdict(list)
for row in rows: by_comp[row['composition_id']].append(row)
check('exact_119_original_options_per_composition', len(by_comp) == 1363 and all(len(rs) == 119 and {r['option_id'] for r in rs} == option_ids for rs in by_comp.values()))
check('expected_matrix_size', len(rows) == 162197)
check('expected_result_counts', Counter(x['result'] for x in rows) == {'FALSE': 2751, 'UNKNOWN': 159446})
check('no_TRUE', not any(x['result'] == 'TRUE' for x in rows))
check('all_new_findings_exact_profile_parameters', all(v['reference_profile_id'] in profile and v['reference_parameters'] == profile[v['reference_profile_id']]['parameters'] and v['option_id'] == profile[v['reference_profile_id']]['option_id'] for f in newfoods for v in f['dietary_findings']))
new_negatives = [v for f in newfoods for v in f['dietary_findings']]
check('293_new_scoped_core_negatives', len(new_negatives) == 293 and all(v['result'] == 'FALSE' and v['matched_core_ingredient_assertion_ids'] and all(assertions[i][1]['presence'] == 'core' and set(assertions[i][1]['evidence_ids']) & set(v['evidence_ids']) for i in v['matched_core_ingredient_assertion_ids']) for v in new_negatives))
check('europe_all_UNKNOWN', all(r['result'] == 'UNKNOWN' for r in rows if r['food_id'] in {f['food_id'] for f in newfoods if f['source_batch'] == 'batch4/europe_delta.json'}))
old_by_id = {r['evaluation_id']: r for r in oldmatrix['evaluations']}
audit_by_id = {r['evaluation_id']: r for r in audit_eval['evaluations']}
old_effective = rows[:128877]
check('original_UNKNOWNs_preserved', all(r['result'] == 'UNKNOWN' and all(r[k] == v for k, v in old_by_id[r['evaluation_id']].items()) for r in old_effective if r['original_result'] == 'UNKNOWN'))
check('old_FALSE_gate_exact', all(r['result'] == audit_by_id[r['evaluation_id']]['recommended_audit_gated_result'] and r['audit_decision'] == audit_by_id[r['evaluation_id']]['decision'] and r['source_finding_ids'] == old_by_id[r['evaluation_id']]['source_finding_ids'] for r in old_effective if r['original_result'] == 'FALSE'))
check('old_hold_not_effective_negative', all(not r['accepted_finding_ids'] and r['result'] == 'UNKNOWN' for r in old_effective if r['audit_decision'] in ['downgrade_to_unknown', 'not_reassessed']))

oldcountry = {(x['food_id'], x['country_code']): x for x in country if x['source_batch'] != 4}
check('1345_old_country_assessments_preserved', len(oldcountry) == 1345 and all(oldcountry[(f['food_id'], a['country_code'])]['baseline_audit_assessment'] == a for f in audit['food_reviews'] for a in f['country_assessments']))
countcat = Counter(x['effective_category'] for x in country)
check('all_country_direct_related_held', countcat == {'supported_direct': 1583, 'related_variant': 6, 'unclear': 25, 'unavailable': 22})
newcountry = [x for x in country if x['source_batch'] == 4]
check('291_new_direct_associations_in_selected35', len(newcountry) == 291 and all(x['effective_category'] == 'supported_direct' and x['country_code'] in catalog['metadata']['selected_country_codes'] and x['evidence_ids'] for x in newcountry))
check('no_duplicate_food_country_pair', len({(x['food_id'], x['country_code']) for x in country}) == len(country))
selected = [c for c in coverage['countries'] if c['country_code'] in catalog['metadata']['selected_country_codes']]
check('selected35_expected_coverage', len(selected) == 35 and sum(x['after_direct'] for x in selected) == 1493 and (min(x['after_direct'] for x in selected), statistics.median(x['after_direct'] for x in selected), max(x['after_direct'] for x in selected)) == (27,43,56))
check('all73_country_contexts_preserved', {c['country_code'] for c in coverage['countries']} == {c['country_code'] for c in oldcoverage['countries']} and len(coverage['countries']) == 73)
check('coverage_categories_match_associations', all(Counter(x['effective_category'] for x in country if x['country_code'] == c['country_code']) == Counter({k:v for k,v in c['reviewed_counts'].items() if v}) for c in coverage['countries']))
check('baseline_66_group_conflicts_not_lost', all(len(t['broad_group_proposals']) > 1 for t in ingredients['terms'][:1591] if len(t['baseline_term']['broad_group_proposals']) > 1))
check('baseline_23_translation_holds_preserved', sum(x['translation_link_hold'] for x in links['links'][:5872]) == 23)
check('baseline_126_unresolved_OR_preserved', sum(x['raw_or_expression_unresolved'] for x in links['links'][:5872]) == 126)
check('new_language_exact_keys_and_pending_translations', all(x['term_key'].startswith(x['source_language'] + '::') for x in links['links'][5872:] if x['source_language'] != 'en') and len(links['translation_relations']) == 39 and all(not x['merge_approved'] for x in links['translation_relations']))
check('same20_navigation_groups', ingredients['navigation_groups'] == oldterms['navigation_groups'] and len(ingredients['navigation_groups']) == 20)
check('all_new_no_rule_inheritance', all(not x['rule_inheritance'] and not x['synonym_merge_approved'] for x in links['links'][5872:]))
check('all_partial_and_ineligible', all(f['composition_completeness'] == 'partial' and f['production_eligible'] is False for f in foods))
check('all_new_maps_planned_untested', all((f['maps_query'].get('status') if isinstance(f['maps_query'], dict) else f.get('maps_query_status')) == 'planned_untested' for f in newfoods))

# Check normalized names/labels independently of URL; shared cuisine articles are permitted.
def norm(v): return re.sub(r'[^\w]+', '', unicodedata.normalize('NFKC', v).casefold())
def names(f):
    out = [f['name_en'], f['name_ko']]
    for key in ['name_local', 'aliases']:
        val = f.get(key, [])
        for x in val:
            if isinstance(x, str): out.append(x)
            elif isinstance(x, dict): out.extend(v for k, v in x.items() if k in ['name', 'text', 'label', 'name_en', 'name_local', 'name_ko'] and isinstance(v, str))
    return {norm(x) for x in out if x}
oldnames = defaultdict(set)
for f in baseline['foods']:
    for n in names(f): oldnames[n].add(f['food_id'])
name_collisions = []
seen_new = defaultdict(set)
for f in newfoods:
    for n in names(f):
        if n in oldnames: name_collisions.append([f['food_id'], n, sorted(oldnames[n])])
        if n in seen_new: name_collisions.append([f['food_id'], n, sorted(seen_new[n])])
        seen_new[n].add(f['food_id'])
check('no_exact_normalized_new_name_alias_overlap', not name_collisions, name_collisions[:30])

for filename in ['asia_delta.json', 'europe_delta.json', 'other_regions_delta.json']:
    raw = read(HERE / filename)
    current = [o for o in catalog['source_observations'] if o['regional_input'] == filename]
    check(filename + '_observations_preserved_exactly', [o['raw_observation'] for o in current] == raw['source_observations'])
    sm = {s['source_id']: s for s in raw['sources']}
    check(filename + '_source_records_preserved_exactly', all(o['raw_source_record'] == sm[o['original_source_id']] for o in current))
    check(filename + '_used_source_count_exact', sum(o['used_for_admitted_food'] for o in current) == len({s for f in raw['foods'] for s in f['source_ids']}))
check('178_new_observations_preserved', len(catalog['source_observations']) == 178)
check('closed_new_queue', all(x['collection_closed'] and not x['automatic_followup'] for x in catalog['discovery_queue'][264:]))

docnames = ['food_catalog.md', 'fourth_batch_foods.md', 'ingredient_catalog.md', 'country_coverage_reviewed.md', 'data_dictionary.md', 'ingredient_option_design.md']
document_paths = [HERE / x for x in docnames] + [ROOT / 'reports/위키백과 음식 4차 최종 수집.md', ROOT / 'research/29_wikipedia_fourth_final_food_collection.md']
# The manifest is a validator output. Create its declared entry before link QA on
# a fresh rebuild; the completed manifest with hashes is written below.
if not (HERE / 'package_manifest.json').exists():
    (HERE / 'package_manifest.json').write_text(json.dumps({'validation_status': 'in_progress', 'writer': 'validate_final.py'}) + '\n')
missing_files = [str(p.relative_to(ROOT)) for p in document_paths if not p.exists()]
check('final_documents_exist', not missing_files, missing_files)
badlinks = []
for path in document_paths:
    if not path.exists(): continue
    for m in re.finditer(r'\]\((?:<([^>]+)>|([^\s]+?))\)', path.read_text()):
        target = (m.group(1) or m.group(2)).split('#', 1)[0]
        if not target or urlsplit(target).scheme: continue
        if not (path.parent / unquote(target)).exists(): badlinks.append([str(path.relative_to(ROOT)), target])
check('new_document_local_links_resolve', not badlinks, badlinks)
check('checklists_only_STATUS', not any(re.search(r'^\s*[-*]\s+\[[ xX]\]', p.read_text(), re.M) for p in document_paths if p.exists()))
check('current_STATUS_points_to29', '29_wikipedia_fourth_final_food_collection.md' in (ROOT / 'STATUS.md').read_text().split('## 이전 프로젝트')[0])
check('AGENTS_next30', '다음 조사 문서는 30' in (ROOT / 'AGENTS.md').read_text())
report_path = ROOT / 'reports/위키백과 음식 4차 최종 수집.md'
if report_path.exists():
    table = {}
    for line in report_path.read_text().splitlines():
        if not line.startswith('|'): continue
        cells = [x.strip() for x in line.strip().strip('|').split('|')]
        if len(cells) == 7 and all(re.fullmatch(r'[\d,]+', x) for x in cells[1:]):
            table[cells[0]] = [int(x.replace(',', '')) for x in cells[1:]]
    check('report_35country_table_matches_JSON', all(table.get(c['name']) == [c['original_count'], c['before_direct'], c['added_direct'], c['after_direct'], c['reviewed_counts']['related_variant'], c['current_held_count']] for c in selected))
    check('report_country_total_matches_JSON', table.get('선정 35개국 합계') == [1254, 1202, 291, 1493, 5, 47])
    check('report_matrix_values', all(s in report_path.read_text() for s in ['162,197', '2,751', '159,446', '33,320', '33,027']))
for filename, expected in [('fourth_batch_foods.md', 280), ('food_catalog.md', 1363)]:
    check(filename + '_exact_food_row_count', len(re.findall(r'^\| WP_D\d+ /', (HERE / filename).read_text(), re.M)) == expected)
check('ingredient_markdown_all1939_terms', len(re.findall(r'^\| QA_TERM_\d+ \|', (HERE / 'ingredient_catalog.md').read_text(), re.M)) == 1939)
check('coverage_markdown_all73_contexts', len(re.findall(r'^\| (?:selected_35|incidental_association_only) \|', (HERE / 'country_coverage_reviewed.md').read_text(), re.M)) == 73)
result = {'date': '2026-10-30', 'status': 'passed' if all(x['passed'] for x in checks) else 'failed', 'checks': checks,
    'counts': summary['statistics'], 'baseline_preserved_file_count': manifest['file_count'], 'regional_preserved_file_count': len(region_hashes),
    'semantic_limit': 'These are structural, preservation, exact-profile and declared-scope checks. Direct semantic reading is evidenced by immutable regional notes; no new independent online re-review, clinical/venue validation, or complete food_data_contract conformance is claimed.',
    'not_validated': ['all real-world recipes and ingredient absence', 'clinical/religious/venue suitability and cross-contact', 'native translation or pronunciation', 'Maps queries/mobile results', 'independent roulette-family weights', 'entire Wikipedia articles, footnotes or every language', 'production app or deployment'],
    'reproduction': ['python3 research_notes/위키백과 음식 4차 최종 수집/merge_final.py', 'python3 research_notes/위키백과 음식 4차 최종 수집/validate_final.py']}
(HERE / 'validation_summary.json').write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n')
artifact_roles = {
    'food_catalog.json': 'cumulative historical descriptive catalog; mandatory joins to effective views',
    'food_catalog.md': 'human-readable cumulative historical index',
    'fourth_batch_foods.md': 'all 280 new named compositions',
    'baseline_audit_catalog.json': 'exact preserved baseline identity/country/ingredient audit',
    'baseline_dietary_audit.json': 'exact preserved baseline FALSE audit',
    'country_associations_reviewed.json': 'authoritative effective research country association view',
    'country_coverage_reviewed.json': 'effective country counts and IDs',
    'country_coverage_reviewed.md': 'human-readable 73-context country counts',
    'ingredient_catalog.json': 'stable exact-label term candidates; not synonym or rule authority',
    'ingredient_catalog.md': 'human-readable term candidate index',
    'food_ingredient_links.json': 'contextual assertions and audit statuses, choices, pending translations',
    'dietary_evaluations.json': 'authoritative audit-gated research matrix',
    'dietary_evaluations_summary.json': 'original/effective/new/cumulative result denominators',
    'feasibility_summary.json': 'regional candidate, observation and path accounting',
    'id_crosswalk.json': 'new regional to global ID mappings',
    'historical_reference_resolutions.json': 'exact pointer mappings for 26 old local-ID occurrences',
    'integration_adjustments.json': 'explicit integration decisions',
    'data_dictionary.md': 'authoritative-view joins, semantics and limits',
    'ingredient_option_design.md': 'proposal for ingredient exclude/require/prefer preparation',
    'merge_final.py': 'offline deterministic-value rebuild helper',
    'validate_final.py': 'structural, integrity and declared-scope validation helper',
    'build_summary.json': 'build statistics and input hashes',
    'baseline_integrity.json': '132 immutable prior file hashes',
    'regional_integrity.json': '14 immutable regional file hashes',
    'validation_summary.json': 'current validation results'}
manifest_outputs = [{'path': name, 'role': role, 'sha256': sha(HERE / name)} for name, role in artifact_roles.items() if (HERE / name).exists()]
for p, role in [(report_path, 'final Korean research report'), (ROOT / 'research/29_wikipedia_fourth_final_food_collection.md', 'repository research index')]:
    if p.exists(): manifest_outputs.append({'path': str(p.relative_to(ROOT)), 'path_base': 'project_root', 'role': role, 'sha256': sha(p)})
(HERE / 'package_manifest.json').write_text(json.dumps({'date': '2026-10-30', 'stage': 'final_research_sample_not_production', 'production_eligible': False,
    'collection_closed': True, 'automatic_fifth_collection': False, 'validation_status': result['status'],
    'original_options': {'path_from_package': '../음식 룰렛 식이 규칙과 데이터/option_catalog.json', 'sha256': sha(DESIGN / 'option_catalog.json'), 'count': 119},
    'original_contract': {'path_from_package': '../음식 룰렛 식이 규칙과 데이터/food_data_contract.json', 'sha256': sha(DESIGN / 'food_data_contract.json')},
    'outputs': manifest_outputs, 'immutable_regional_inputs': region_hashes, 'baseline_integrity': 'baseline_integrity.json'}, ensure_ascii=False, indent=2) + '\n')
print(json.dumps({'status': result['status'], 'passed': sum(x['passed'] for x in checks), 'checks': len(checks), 'failed': [x['check'] for x in checks if not x['passed']]}, ensure_ascii=False))
raise SystemExit(0 if result['status'] == 'passed' else 1)
