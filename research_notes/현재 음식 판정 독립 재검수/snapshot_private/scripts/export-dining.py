#!/usr/bin/env python3
"""Add verified dining destinations without rewriting culinary identity or recipes."""
import copy
import hashlib
import importlib.util
import json
from collections import Counter
from pathlib import Path
from urllib.parse import urlparse

APP = Path(__file__).resolve().parents[1]
ROOT = APP.parents[1]
NOTES = ROOT / 'research_notes' / '현지 식사 다양성 확장'
PARTS = ('asia', 'europe', 'other')
spec = importlib.util.spec_from_file_location('country_export', APP / 'scripts/export-country-meals.py')
shared = importlib.util.module_from_spec(spec)
spec.loader.exec_module(shared)
check, wiki = shared.delta.check, shared.delta.wiki
PROFILES = {**shared.delta.PROFILES, 'P008': 'REF2_044'}


def build(destination=None, *, notes=NOTES, seed_path=None):
    base_path = APP / 'public/data/catalog.json'
    previous_path = APP / 'public/data/meal-scope-country.json'
    base = json.loads(base_path.read_text())
    previous = json.loads(previous_path.read_text())
    seed = json.loads(seed_path.read_text()) if seed_path else None
    hashes = dict((seed or previous)['meta']['inputSha256'])
    for path, expected in hashes.items():
        check(hashlib.sha256((ROOT / path).read_bytes()).hexdigest() == expected, f'Preserved input changed: {path}')
    def read(path):
        hashes[str(path.relative_to(ROOT))] = hashlib.sha256(path.read_bytes()).hexdigest()
        return json.loads(path.read_text())
    read(base_path)
    read(previous_path)
    if seed_path:
        read(seed_path)
    inputs = [(read(notes / f'{part}_dining.json'), read(notes / f'{part}_additions.json') if (notes / f'{part}_additions.json').exists() else {'foods': [], 'terms': []}) for part in PARTS]
    result = copy.deepcopy(seed) if seed else dict(schemaVersion=1, foods=[], terms=[], sources=[], links=[], familyLinks=[], heldCandidates=[], countryAudit=[], exactTermAliases={})
    if seed:
        result['previousCountryAudit'] = result['countryAudit']
        result['countryAudit'] = []
        result['candidateAudit'] = []
        result['proposedRevisions'] = []
    sources = {s['id']: s for s in result['sources']}
    for review, _ in inputs:
        for source in review['sources']:
            check(source['id'] not in sources, 'Duplicate dining source')
            check(source['status'] in ('read', 'unavailable'), 'Unknown source status')
            if source['status'] == 'read':
                check(urlparse(source['url']).scheme == 'https', 'Unsafe source URL')
                if not wiki(source['url']):
                    check(source.get('sourcePurpose') == 'meal_usage_only' and source.get('publisher') and source.get('sourceType') and source.get('reliabilityNoteKo'), 'Supplementary evidence is usage-only and needs reliability grounds')
            sources[source['id']] = source
        result['heldCandidates'].extend(review.get('heldCandidates', []))
        result['countryAudit'].extend(review['countryAudit'])
        result['familyLinks'].extend(review.get('familyLinks', []))
        if seed:
            result['candidateAudit'].extend(review.get('candidateAudit', []))
            result['proposedRevisions'].extend(review.get('proposedRevisions', []))
    result['sources'] = list(sources.values())
    wiki_urls = {s['url'] for s in sources.values() if s['status'] == 'read' and wiki(s['url'])}
    def evidence_ok(evidence):
        source = sources.get(evidence.get('sourceId'))
        return source and source['status'] == 'read' and source['url'] == evidence.get('url')
    foods = {f['id']: f for f in [*base['foods'], *previous['foods'], *result['foods']]}
    held = {f['id'] for f in base['meta']['heldFoods']}
    raw = json.loads((ROOT / 'research_notes/위키백과 음식 4차 최종 수집/food_catalog.json').read_text())
    identity = shared.delta.identity_name
    forbidden_names = {identity(f['name_en']) for f in raw['foods'] if f['food_id'] in held} | {identity(f['nameEn']) for f in foods.values()}
    countries = [*base['countries'], *previous['countries']]
    codes = {c['code'] for c in countries}
    check(len(result['countryAudit']) == len(codes) and {a['country'] for a in result['countryAudit']} == codes, 'Country audit must cover each destination once')
    terms = {t['id']: t for t in [*base['terms'], *previous['terms'], *result['terms']]}
    exact_terms = {}
    for term in terms.values():
        exact_terms.setdefault((term['raw'], term['language']), []).append(term['id'])
    for _, additions in inputs:
        for term in additions['terms']:
            check(term['id'] not in terms, 'Duplicate term ID')
            matches = exact_terms.get((term['raw'], term['language']), [])
            if len(matches) == 1:
                result['exactTermAliases'][term['id']] = matches[0]
                terms[term['id']] = terms[matches[0]]
            else:
                terms[term['id']] = term
                exact_terms.setdefault((term['raw'], term['language']), []).append(term['id'])
                result['terms'].append(copy.deepcopy(term))
        for original in additions['foods']:
            food = copy.deepcopy(original)
            check(food['id'] not in foods and food['id'] not in held and identity(food['nameEn']) not in forbidden_names, 'Duplicate or held food identity')
            check(food['identityStatus'] == 'new_source_supported' and food['countries'] and set(food['countries']) <= codes, 'Unreviewed food identity')
            check(food['sourceUrls'] and set(food['sourceUrls']) <= wiki_urls, 'Food facts need read Wikipedia sources')
            check(not food.get('evaluations'), 'Unexpected prior dietary verdict')
            ingredients = {i['id']: i for i in food['ingredients']}
            check(len(ingredients) == len(food['ingredients']), 'Duplicate ingredient IDs')
            check(food.get('uncertainties'), 'Partial recipe needs uncertainty')
            if not ingredients:
                check(food.get('ingredientEvidenceStatus') == 'not_documented' and not food.get('negativeFindings') and not food.get('unresolvedNegativeFindings'), 'Empty ingredient evidence must stay unknown')
            for item in ingredients.values():
                term = terms.get(item['termId'])
                check(term and (term['raw'], term['language']) == (item['raw'], item['language']), 'Non-exact ingredient term')
                check(item['sourceUrls'] and set(item['sourceUrls']) <= wiki_urls, 'Ingredients need read Wikipedia sources')
                if item['termId'] in result['exactTermAliases']:
                    item['researchTermId'] = item['termId']
                    item['termId'] = result['exactTermAliases'][item['termId']]
            food['evaluations'] = {}
            for finding in food.get('negativeFindings', []):
                option = finding['optionId']
                check(option in PROFILES and finding['ingredientIds'], 'Unsupported dietary finding')
                evidence = []
                for identifier in finding['ingredientIds']:
                    item = ingredients.get(identifier)
                    check(item and item['presence'] == 'core' and not item.get('choiceGroupId') and item.get('choiceOperator') != 'OR' and not item.get('unresolvedAlternatives'), 'Exclusion needs definite core ingredient')
                    if option == 'E005' and item['raw'].casefold() in {'meat', 'ground meat', 'minced meat', 'sausage', 'sausages', 'ham', 'bacon', 'steak'}:
                        check(finding.get('scopeEvidenceKo'), 'Generic meat needs land-animal scope evidence')
                    evidence.extend(item['sourceUrls'])
                value = food['evaluations'].setdefault(option, dict(result='FALSE', profileId=PROFILES[option], ingredientIds=[], evidenceUrls=[], findingReasonsKo=[]))
                value['ingredientIds'] = sorted(set(value['ingredientIds'] + finding['ingredientIds']))
                value['evidenceUrls'] = sorted(set(value['evidenceUrls'] + evidence))
                value['findingReasonsKo'].append(finding['reasonKo'])
            food['possibleExclusions'] = {}
            for finding in food.get('unresolvedNegativeFindings', []):
                option = finding['optionId']
                check(option in PROFILES and finding['ingredientIds'] and all(i in ingredients for i in finding['ingredientIds']), 'Unknown unresolved finding')
                value = food['possibleExclusions'].setdefault(option, dict(ingredientIds=[], evidenceUrls=[], reasonKo=finding['reasonKo']))
                value['ingredientIds'] = sorted(set(value['ingredientIds'] + finding['ingredientIds']))
                value['evidenceUrls'] = sorted(set(value['evidenceUrls'] + [u for i in finding['ingredientIds'] for u in ingredients[i]['sourceUrls']]))
            foods[food['id']] = food
            forbidden_names.add(identity(food['nameEn']))
            result['foods'].append(food)
    culinary = {(f['id'], c) for f in foods.values() for c in f['countries']}
    culinary.update((r['foodId'], r['country']) for r in previous['countryAssociationAdditions'])
    meals = {(r['foodId'], r['country']) for r in previous['reviews'] if r['include']}
    meals.update((r['foodId'], r['country']) for r in result['links'])
    original_meals = set(meals)
    original_available = culinary | meals
    reviews = {(r['foodId'], r['country']): r for r in previous['reviews']}
    for review, _ in inputs:
        for row in review['links']:
            key = (row['foodId'], row['country'])
            check(row['foodId'] in foods and row['country'] in codes and key not in meals, f'Unknown/duplicate dining link: {key}')
            check(row['include'] is True and row['tier'] == 'everyday_meal' and row['mealRoles'], 'Dining link needs meal role')
            check(row['relationType'] in ('local_cuisine', 'adopted_international', 'localized_international'), 'Unknown dining relation')
            check(row.get('compositionMatchKo') and row.get('reasonKo') and row.get('reasonEn'), 'Dining link must explain scope match in both languages')
            check(row['usageEvidence'] and all(evidence_ok(e) for e in row['usageEvidence']), f'Unread dining evidence: {key}')
            types = {e['evidenceType'] for e in row['usageEvidence']}
            check(types & {'explicit_common', 'explicit_popular', 'staple', 'regional_familiar', 'contextual_common'}, 'No local familiarity evidence')
            if 'regional_familiar' in types:
                check(row.get('region') or row.get('countryLocality'), 'Missing regional locality')
            if 'contextual_common' in types:
                check(row.get('mealRoleBasisKo') and row.get('familiarityBasisKo'), 'Missing contextual grounds')
            if key in reviews:
                row = {**row, 'previousReview': reviews[key]}
            result['links'].append(row)
            meals.add(key)
    for link in result['familyLinks']:
        check(len(link['foodIds']) >= 2 and set(link['foodIds']) <= set(foods), 'Unknown family member')
        check(evidence_ok(link) and link['url'] in wiki_urls and link.get('reasonKo'), 'Unverified family relationship')
    check(all(f['familyId'] in foods for f in result['foods']), 'Unknown new food family')
    available = culinary | meals
    counts = [dict(code=c['code'], nameKo=c['nameKo'], nameEn=c['nameEn'],
                   all=sum(code == c['code'] for _, code in available),
                   everyday=sum(code == c['code'] for _, code in meals),
                   addedMeals=sum(r['country'] == c['code'] for r in result['links'])) for c in countries]
    previous_total = sum(c['all'] for c in (seed or previous)['meta']['countryCounts'])
    result['meta'] = dict(reviewDate='2026-11-03', reviewStage='local_dining_diversity', inputSha256=hashes,
        countryCount=len(codes), liveFoodCount=len(foods), addedFoodCount=len(result['foods']),
        everydayFoodCount=len({f for f, _ in meals}), everydayAssociationCount=len(meals),
        addedMealAssociations=len(meals-original_meals), addedDestinationAssociations=len(available-original_available),
        availableAssociationCount=len(available), addedAvailableAssociations=len(available)-previous_total,
        countryCounts=counts, countryMealTarget=50,
        targetReachedCountries=sum(c['everyday'] >= 50 for c in counts),
        targetGapAssociations=sum(max(0, 50-c['everyday']) for c in counts),
        newNegativeCount=sum(len(f['evaluations']) for f in result['foods']), positiveCount=0,
        stageDietaryProfiles=PROFILES, ingredientCoverage=dict(partial=sum(bool(f['ingredients']) for f in result['foods']), complete=0, undocumented=sum(not f['ingredients'] for f in result['foods'])),
        sourceCoverage=dict(records=len(sources), statuses=dict(Counter(s['status'] for s in sources.values()))),
        approvedMealUsageHosts=sorted({urlparse(s['url']).hostname for s in sources.values() if s['status'] == 'read' and not wiki(s['url'])}),
        scope='Culinary association and dining destination remain separate. Local meal use can include adopted and localized international dishes. Partial recipes never prove dietary suitability. Not an exhaustive census.')
    if seed:
        result['meta']['reviewStage'] = 'all_country_dining_census'
        result['meta']['previousStageCounts'] = {k: seed['meta'][k] for k in ['liveFoodCount', 'everydayFoodCount', 'everydayAssociationCount', 'availableAssociationCount', 'targetReachedCountries', 'targetGapAssociations']}
        result['meta']['stageDelta'] = dict(newFoods=len(result['foods'])-len(seed['foods']),
            addedMealAssociations=len(meals-original_meals),
            addedUniqueMeals=result['meta']['everydayFoodCount']-seed['meta']['everydayFoodCount'],
            addedAvailableAssociations=len(available)-previous_total,
            newNegativeCount=result['meta']['newNegativeCount']-seed['meta']['newNegativeCount'],
            newIngredientAssertions=sum(len(f['ingredients']) for f in result['foods'][len(seed['foods']):]))
    destination = destination or APP / 'public/data/dining-scope.json'
    destination.write_text(json.dumps(result, ensure_ascii=False, separators=(',', ':'))+'\n')
    print(json.dumps({k:v for k,v in result['meta'].items() if k not in ('inputSha256','countryCounts')}, ensure_ascii=False, indent=2))
    return result


if __name__ == '__main__':
    build()
