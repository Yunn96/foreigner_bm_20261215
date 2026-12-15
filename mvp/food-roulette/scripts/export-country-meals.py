#!/usr/bin/env python3
"""Package the country-by-country 50-meal research; do not invent target completion."""
import importlib.util
import json
from collections import Counter
from pathlib import Path

APP = Path(__file__).resolve().parents[1]
ROOT = APP.parents[1]
NOTES = ROOT / 'research_notes' / '나라별 한끼 50개 확장'
# Supplementary hosts reviewed for local meal use after the user's 2026-11-03 approval.
# Food identities, country associations and ingredients still require Wikipedia.
APPROVED_MEAL_USAGE_HOSTS = {
    'www.peru.travel',
    'www.argentina.travel',
    'www.australia.com',
    'www.visitmorocco.com',
    'vietnam.travel',
    'yucatan.travel',
    'www.france.fr',
    'www.visitczechia.com',
    'preapp.visitsarajevo.ba',
    'www.visit-croatia.co.uk',
    'www.goiania.go.gov.br',
    'www.turismo.pr.gov.br',
    'magicalkenya.com',
    'teara.govt.nz',
    'artsandculture.google.com',
    'consultasenlinea.mincetur.gob.pe',
    'www.myswitzerland.com',
    'www.austria.info',
    'www.visitflanders.com',
    'www.visitfinland.com',
    'www.visitnorway.com',
    'www.spain.info',
    'elcomercio.pe',
    'diariocorreo.pe',
    'bhutan.travel',
    'ntb.gov.np',
    'srilanka.travel',
    'www.visitgreece.gr',
    'goturkiye.com',
    'www.terredauge-tourisme.fr',
    'www.normandie-tourisme.fr',
    'www.baiedemorlaix.bzh',
    'www.en-pays-basque.fr',
    'www.esmadrid.com',
    'buenazo.pe',
    'mexicocity.cdmx.gob.mx',
    'www.unotv.com',
    'www.cuba.travel',
    'pese.municipios.gob.pa',
    'www.newzealand.com',
}
spec = importlib.util.spec_from_file_location('meal_delta', APP / 'scripts/export-final-meals.py')
delta = importlib.util.module_from_spec(spec)
spec.loader.exec_module(delta)


def build(destination=None):
    destination = destination or APP / 'public/data/meal-scope-country.json'
    seed_path = APP / 'public/data/meal-scope-final.json'
    previous = json.loads(seed_path.read_text())
    stage_profiles = {**delta.PROFILES, 'P008': 'REF2_044'}
    result = delta.build(destination=destination, seed_path=seed_path, notes=NOTES,
                         stage='country_fifty_meal_expansion', usage_hosts=APPROVED_MEAL_USAGE_HOSTS,
                         profiles=stage_profiles)
    target = 50
    counts = result['meta']['countryCounts']
    previous_counts = {c['code']: c for c in previous['meta']['countryCounts']}
    base = json.loads((APP / 'public/data/catalog.json').read_text())
    foods = {f['id']: f for f in [*base['foods'], *result['foods']]}
    meal_families = {c['code']: set() for c in counts}
    for row in result['reviews']:
        if row['include']:
            meal_families[row['country']].add(foods[row['foodId']]['familyId'])
    result['meta']['countryMealTarget'] = target
    result['meta']['countryTargetProgress'] = [dict(
        code=c['code'], nameKo=c['nameKo'], nameEn=c['nameEn'],
        before=previous_counts[c['code']]['everyday'], after=c['everyday'],
        foodFamilies=len(meal_families[c['code']]),
        target=target, gap=max(0, target-c['everyday']), reached=c['everyday'] >= target
    ) for c in counts]
    result['meta']['targetReachedCountries'] = sum(c['everyday'] >= target for c in counts)
    result['meta']['targetGapAssociations'] = sum(max(0, target-c['everyday']) for c in counts)
    result['meta']['stageDelta'] = dict(
        newFoods=len(result['foods'])-len(previous['foods']),
        addedMealAssociations=result['meta']['everydayAssociationCount']-previous['meta']['everydayAssociationCount'],
        addedUniqueMeals=result['meta']['everydayFoodCount']-previous['meta']['everydayFoodCount'],
        revisedAssociations=len(result['reviewRevisions']),
        newCountryAssociations=len(result['countryAssociationAdditions'])-len(previous['countryAssociationAdditions'])
    )
    result['meta']['previousStagePreserved'] = 'meal-scope-final.json'
    result['meta']['stageDietaryProfiles'] = stage_profiles
    result['meta']['scope'] = 'Wikipedia-supported food identities, country associations and partial ingredients; local meal use from Wikipedia and approved supplementary sources. Not a frequency census or exclusive-origin claim.'
    previous_ids = {f['id'] for f in previous['foods']}
    additions = [f for f in result['foods'] if f['id'] not in previous_ids]
    result['meta']['stageIngredientCoverage'] = dict(
        partial=sum(bool(f['ingredients']) for f in additions),
        undocumented=sum(not f['ingredients'] for f in additions),
        complete=0)
    previous_sources = {s['id'] for s in previous['sources']}
    stage_sources = [s for s in result['sources'] if s['id'] not in previous_sources]
    from urllib.parse import urlparse
    result['meta']['approvedMealUsageHosts'] = sorted({urlparse(s['url']).hostname for s in stage_sources
        if s['status'] == 'read' and not delta.wiki(s['url'])})
    result['meta']['stageSourceCoverage'] = dict(
        records=len(stage_sources), uniqueUrls=len({s['url'] for s in stage_sources}),
        statuses=dict(Counter(s['status'] for s in stage_sources)),
        readUniqueUrls=len({s['url'] for s in stage_sources if s['status'] == 'read'}))
    stage_source_ids = {s['id'] for s in stage_sources}
    result['meta']['stageSourceCoverage']['includedMealEvidenceUrls'] = len({
        e['url'] for r in result['reviews'] if r['include'] for e in r['usageEvidence']
        if e['sourceId'] in stage_source_ids})
    result['meta']['stageSourceCoverage']['supplementaryIncludedMealEvidenceUrls'] = len({
        e['url'] for r in result['reviews'] if r['include'] for e in r['usageEvidence']
        if e['sourceId'] in stage_source_ids and not delta.wiki(e['url'])})
    # Preserve the earlier stage's historical counters under their original names.
    # This stage's changes and target progress are separately named above.
    for key, value in previous['meta'].items():
        if key.startswith('final') or key.startswith('fifth'):
            result['meta'][key] = value
    destination.write_text(json.dumps(result, ensure_ascii=False, separators=(',', ':'))+'\n')
    print(json.dumps({k: result['meta'][k] for k in ['countryCount','liveFoodCount','everydayFoodCount','everydayAssociationCount','targetReachedCountries','targetGapAssociations','stageDelta']}, ensure_ascii=False, indent=2))
    return result


if __name__ == '__main__':
    build()
