#!/usr/bin/env python3
"""Publish the country census only after every destination passes the same coverage gate."""
import contextlib
import hashlib
import importlib.util
import io
import json
import tempfile
from collections import Counter
from pathlib import Path

APP = Path(__file__).resolve().parents[1]
ROOT = APP.parents[1]
NOTES = ROOT / 'research_notes' / '83개국 현지 식사 전수 점검'
AXES = ('everyday_local', 'regional_meals', 'adopted_international', 'localized_forms', 'prior_gaps')
spec = importlib.util.spec_from_file_location('dining_export', APP / 'scripts/export-dining.py')
dining = importlib.util.module_from_spec(spec)
spec.loader.exec_module(dining)
check = dining.check


def validate_coverage(result, previous):
    sources = {s['id']: s for s in result['sources']}
    old_source_ids = {s['id'] for s in previous['sources']}
    fresh = {key: s for key, s in sources.items() if key not in old_source_ids}
    country_codes = {c['code'] for c in result['meta']['countryCounts']}
    old_pairs = {(r['foodId'], r['country']) for r in previous['links']}
    new_pairs = {(r['foodId'], r['country']) for r in result['links']} - old_pairs
    decisions = result['candidateAudit']
    baseline = json.loads((APP / 'public/data/meal-scope-country.json').read_text())
    existing_pairs = old_pairs | {(r['foodId'], r['country']) for r in baseline['reviews'] if r['include']}
    for row in decisions:
        check(row['country'] in country_codes and row.get('name') and row.get('reasonKo'), 'Invalid candidate review')
        check(row['decision'] in ('included', 'already_included', 'held', 'out_of_scope'), 'Unknown candidate disposition')
        check(row.get('sourceIds') and all(i in fresh for i in row['sourceIds']), 'Candidate needs fresh source references')
        if row['decision'] in ('included', 'already_included'):
            check(all(fresh[i]['status'] == 'read' for i in row['sourceIds']), 'Accepted candidate cannot rely on an unread source')
        if row['decision'] == 'included':
            check((row.get('foodId'), row['country']) in new_pairs, 'Candidate inclusion does not match a new dining link')
        if row['decision'] == 'already_included':
            check((row.get('foodId'), row['country']) in existing_pairs, 'Existing candidate was not actually in the meal pool')
    included = {(r.get('foodId'), r['country']) for r in decisions if r['decision'] == 'included'}
    check(new_pairs <= included, 'New dining link missing a candidate review')
    audits = result['countryAudit']
    check(len(audits) == len(country_codes) and {r['country'] for r in audits} == country_codes, 'Country coverage incomplete')
    for row in audits:
        code = row['country']
        check(row['status'] == 'reviewed', f'Country not actually reviewed: {code}')
        check(set(row['axes']) == set(AXES), f'Missing common review axis: {code}')
        check(row.get('reviewedScopeKo') and row.get('gapKo'), 'Review needs scope and limitations')
        read = [fresh[i] for i in row['sourceIds'] if i in fresh and fresh[i]['status'] == 'read']
        check(len({s['url'] for s in read}) >= 2, f'Country needs context and focused source inspection: {code}')
        for axis in AXES:
            item = row['axes'][axis]
            check(item['status'] in ('reviewed', 'no_supported_candidate') and item.get('conclusionKo'), f'Axis unreviewed: {code}/{axis}')
            check(item.get('sourceIds') and all(i in fresh and fresh[i]['status'] == 'read' for i in item['sourceIds']), f'Axis missing directly read evidence: {code}/{axis}')
            check(isinstance(item.get('searches'), list), f'Axis needs an honest search log: {code}/{axis}')
        candidates = [r for r in decisions if r['country'] == code]
        check(candidates and row['candidateCount'] == len(candidates), f'Candidate count mismatch: {code}')
        check(row['acceptedNewCount'] == sum(c == code for _, c in new_pairs), f'Accepted count mismatch: {code}')
    return dict(reviewedCountries=len(audits), totalCountries=len(country_codes),
                axesPerCountry=len(AXES), reviewedAxes=len(audits)*len(AXES),
                candidateReviews=len(decisions), dispositions=dict(Counter(r['decision'] for r in decisions)),
                scope='All registered destinations checked under five common axes; not an exhaustive census of every food or consumption frequency.')


def build(destination=None):
    seed_path = APP / 'public/data/dining-scope.json'
    previous = json.loads(seed_path.read_text())
    with tempfile.TemporaryDirectory(prefix='bitetrip-census-') as folder:
        with contextlib.redirect_stdout(io.StringIO()):
            result = dining.build(Path(folder)/'candidate.json', notes=NOTES, seed_path=seed_path)
    result['meta']['coverage'] = validate_coverage(result, previous)
    check(not result.get('proposedRevisions'), 'Review proposed corrections before publishing the census')
    old_sources = {s['id'] for s in previous['sources']}
    stage_sources = [s for s in result['sources'] if s['id'] not in old_sources]
    result['meta']['stageSourceCoverage'] = dict(records=len(stage_sources),
        uniqueUrls=len({s['url'] for s in stage_sources}),
        statuses=dict(Counter(s['status'] for s in stage_sources)))
    result['meta']['scope'] = result['meta']['coverage']['scope']
    for filename in ['country_manifest.json', 'runtime_before.json']:
        path = NOTES / filename
        result['meta']['inputSha256'][str(path.relative_to(ROOT))] = hashlib.sha256(path.read_bytes()).hexdigest()
    destination = destination or APP / 'public/data/dining-scope-census.json'
    destination.write_text(json.dumps(result, ensure_ascii=False, sort_keys=True, separators=(',', ':'))+'\n')
    print(json.dumps({key: result['meta'][key] for key in ['liveFoodCount','everydayFoodCount','everydayAssociationCount','availableAssociationCount','targetReachedCountries','targetGapAssociations','stageDelta','coverage','stageSourceCoverage']}, ensure_ascii=False, indent=2))
    return result


if __name__ == '__main__':
    build()
