#!/usr/bin/env python3
"""Apply the final evidence review on top of the immutable fifth sample."""
import copy
import hashlib
import importlib.util
import json
import unicodedata
from pathlib import Path

APP = Path(__file__).resolve().parents[1]
ROOT = APP.parents[1]
NOTES = ROOT / 'research_notes' / '현지 한끼 최종 보강'
PARTS = ('asia', 'europe', 'other')
spec = importlib.util.spec_from_file_location('meal_export', APP / 'scripts/export-everyday.py')
shared = importlib.util.module_from_spec(spec)
spec.loader.exec_module(shared)
check, wiki, PROFILES = shared.check, shared.wiki, shared.PROFILES


def identity_name(value):
    return ''.join(c for c in unicodedata.normalize('NFKD', value).casefold() if c.isalnum())


def build(destination=None, *, seed_path=None, notes=NOTES, parts=PARTS, stage='final_meal_enrichment', usage_hosts=(), profiles=None):
    finding_profiles = profiles or PROFILES
    baseline_path = APP / 'public/data/catalog.json'
    fifth_path = seed_path or APP / 'public/data/meal-scope.json'
    base = json.loads(baseline_path.read_text())
    fifth = json.loads(fifth_path.read_text())
    result = copy.deepcopy(fifth)
    hashes = dict(fifth['meta']['inputSha256'])
    for path, expected in hashes.items():
        check(hashlib.sha256((ROOT / path).read_bytes()).hexdigest() == expected,
              f'Fifth sample input changed: {path}')
    hashes[str(fifth_path.relative_to(ROOT))] = hashlib.sha256(fifth_path.read_bytes()).hexdigest()
    foods = {f['id']: f for f in [*base['foods'], *result['foods']]}
    held = {f['id'] for f in base['meta']['heldFoods']}
    original = json.loads((ROOT / 'research_notes/위키백과 음식 4차 최종 수집/food_catalog.json').read_text())
    held_names = {identity_name(f['name_en']): f['food_id'] for f in original['foods'] if f['food_id'] in held}
    countries = [*base['countries'], *result['countries']]
    country_codes = {c['code'] for c in countries}
    terms = {t['id']: t for t in [*base['terms'], *result['terms']]}
    exact_terms = {}
    for term in terms.values():
        exact_terms.setdefault((term['raw'], term['language']), []).append(term['id'])
    for alias, canonical in result['exactTermAliases'].items():
        terms[alias] = terms[canonical]
    source_ids = {s['id'] for s in result['sources']}
    reviews = {(r['foodId'], r['country']): r for r in result['reviews']}
    revised, new_reviews, audits = [], [], []
    for part in parts:
        inputs = []
        for kind in ('review', 'additions'):
            path = notes / f'{part}_{kind}.json'
            check(path.exists(), f'Final review incomplete: {path.name}')
            hashes[str(path.relative_to(ROOT))] = hashlib.sha256(path.read_bytes()).hexdigest()
            inputs.append(json.loads(path.read_text()))
        review, additions = inputs
        check(not review.get('newCountries'), 'Final review covers the existing 83 countries')
        sources = {s['id']: s for s in review['sources']}
        check(len(sources) == len(review['sources']), 'Duplicate final source ID')
        check(not source_ids.intersection(sources), 'Final source IDs must be new')
        source_ids.update(sources)
        usage_urls = {s['url'] for s in sources.values() if s['status'] == 'read'}
        read_urls = {url for url in usage_urls if wiki(url)}
        # Identity, country and ingredient claims always remain Wikipedia-only.
        # Additional hosts, if explicitly authorized, can support meal use only.
        from urllib.parse import urlparse
        check(all(wiki(url) or (urlparse(url).scheme == 'https' and urlparse(url).hostname in usage_hosts) for url in usage_urls), 'Unapproved meal-usage source host')
        for source in sources.values():
            if source['status'] == 'read' and not wiki(source['url']):
                check(source.get('sourcePurpose') == 'meal_usage_only'
                      and source.get('publisher') and source.get('sourceType')
                      and source.get('reliabilityNoteKo'),
                      f'Additional meal-usage source must identify its publisher and review grounds: {source["id"]}')
        result['sources'].extend(review['sources'])
        audits.extend(review.get('countryAudit', []))
        for term in additions['terms']:
            check(term['id'] not in terms, f'Duplicate term: {term["id"]}')
            key = (term['raw'], term['language'])
            matches = exact_terms.get(key, [])
            if len(matches) == 1:
                result['exactTermAliases'][term['id']] = matches[0]
                terms[term['id']] = terms[matches[0]]
            else:
                terms[term['id']] = term
                exact_terms.setdefault(key, []).append(term['id'])
                result['terms'].append(term)
        for food in additions['foods']:
            check(food['id'] not in foods and food['id'] not in held, f'Duplicate/held food: {food["id"]}')
            check(identity_name(food['nameEn']) not in held_names,
                  f'A new ID cannot restore a held food identity: {food["id"]} / {food["nameEn"]}')
            check(food['identityStatus'] == 'new_source_supported', 'Unreviewed food identity')
            check(food['sourceUrls'] and all(url in read_urls for url in food['sourceUrls']), 'Unread food source')
            check(not food.get('evaluations'), 'No unreviewed dietary evaluations')
            check(set(food['countries']) <= country_codes, 'Unknown food country')
            ingredients = {i['id']: i for i in food['ingredients']}
            check(len(ingredients) == len(food['ingredients']), 'Duplicate ingredient IDs')
            if not ingredients:
                check(food.get('ingredientEvidenceStatus') == 'not_documented'
                      and food.get('uncertainties')
                      and not food.get('negativeFindings')
                      and not food.get('unresolvedNegativeFindings'),
                      'An empty composition must explicitly remain undocumented with no dietary findings')
            for ingredient in ingredients.values():
                term = terms.get(ingredient['termId'])
                check(term and (ingredient['raw'], ingredient['language']) == (term['raw'], term['language']), 'Non-exact ingredient term')
                check(ingredient['sourceUrls'] and all(url in read_urls for url in ingredient['sourceUrls']), 'Unread ingredient source')
                if ingredient['termId'] in result['exactTermAliases']:
                    ingredient['researchTermId'] = ingredient['termId']
                    ingredient['termId'] = result['exactTermAliases'][ingredient['termId']]
            evaluations = {}
            for finding in food.get('negativeFindings', []):
                option = finding['optionId']
                check(option in finding_profiles and finding['ingredientIds'], 'Unsupported dietary finding')
                evidence = []
                for identifier in finding['ingredientIds']:
                    item = ingredients.get(identifier)
                    check(item and item['presence'] == 'core' and not item.get('choiceGroupId') and item.get('choiceOperator') != 'OR' and not item.get('unresolvedAlternatives'), 'Exclusion requires a core, non-alternative ingredient')
                    if option == 'E005' and item['raw'].casefold() in {'meat', 'ground meat', 'minced meat', 'meat cutlet', 'sausage', 'sausages', 'ham', 'bacon', 'steak'}:
                        check(finding.get('scopeEvidenceKo'), 'Generic meat requires explicit land-animal scope evidence')
                    evidence.extend(item['sourceUrls'])
                value = evaluations.setdefault(option, dict(result='FALSE', profileId=finding_profiles[option], ingredientIds=[], evidenceUrls=[], findingReasonsKo=[]))
                value['ingredientIds'] = sorted(set(value['ingredientIds'] + finding['ingredientIds']))
                value['evidenceUrls'] = sorted(set(value['evidenceUrls'] + evidence))
                value['findingReasonsKo'].append(finding['reasonKo'])
            food['evaluations'] = evaluations
            possible = {}
            for finding in food.get('unresolvedNegativeFindings', []):
                option = finding['optionId']
                check(option in finding_profiles and finding['ingredientIds'], 'Unsupported unresolved finding')
                check(all(i in ingredients for i in finding['ingredientIds']), 'Unknown unresolved ingredient')
                value = possible.setdefault(option, dict(ingredientIds=[], evidenceUrls=[], reasonKo=finding['reasonKo']))
                value['ingredientIds'] = sorted(set(value['ingredientIds'] + finding['ingredientIds']))
                value['evidenceUrls'] = sorted(set(value['evidenceUrls'] + [u for i in finding['ingredientIds'] for u in ingredients[i]['sourceUrls']]))
            food['possibleExclusions'] = possible
            foods[food['id']] = food
            result['foods'].append(food)
        for link in review.get('countryAssociationAdditions', []):
            check(link['foodId'] in foods and link['country'] in country_codes, 'Unknown country association')
            check(link['url'] in read_urls and link.get('scopeCheckKo'), 'Country association needs evidence and scope check')
            source = sources.get(link.get('sourceId'))
            check(source and source['status'] == 'read' and source['url'] == link['url'],
                  f'Country association source mismatch: {link["foodId"]}/{link["country"]}')
            result['countryAssociationAdditions'].append(link)
        for relationship in review.get('familyRelationships', []):
            check(relationship['sourceUrls'] and all(url in read_urls for url in relationship['sourceUrls']), 'Unread family relationship')
            result['familyRelationships'].append(relationship)
        part_keys = set()
        for row in review['reviews']:
            key = (row['foodId'], row['country'])
            check(row['tier'] in {'everyday_meal', 'usage_unverified', 'snack_dessert_breakfast', 'side_or_component', 'regional_specialty'}, 'Unknown meal classification')
            check(key not in part_keys, f'Duplicate final review: {key}')
            part_keys.add(key)
            check(key not in {tuple(r['key']) for r in revised} and key not in new_reviews, 'Overlapping regional reviews')
            for evidence in row['usageEvidence']:
                source = sources.get(evidence['sourceId'])
                check(source and source['status'] == 'read' and source['url'] == evidence['url'] and evidence['url'] in usage_urls, f'Usage source ID/URL mismatch: {key}')
            if row['include']:
                check(row['tier'] == 'everyday_meal' and row['mealRoles'], 'Missing meal role')
                check(any(e['evidenceType'] in ('explicit_common', 'explicit_popular', 'staple', 'regional_familiar', 'contextual_common') for e in row['usageEvidence']), f'Missing everyday evidence: {key}')
                if any(e['evidenceType'] == 'regional_familiar' for e in row['usageEvidence']):
                    check(row.get('region') or row.get('countryLocality'), 'Regional meal needs an explicit locality')
                if any(e['evidenceType'] == 'contextual_common' for e in row['usageEvidence']):
                    check(row.get('mealRoleBasisKo') and row.get('familiarityBasisKo'),
                          f'Contextual inclusion must explain both meal role and local familiarity: {key}')
            previous = reviews.get(key)
            if previous:
                check(row.get('previousInclude') == previous['include'] and row.get('previousTier') == previous['tier'], f'Final review based on stale state: {key}')
                revised.append(dict(key=list(key), previous=previous, current=row))
            else:
                new_reviews.append(key)
            reviews[key] = row
    links = {(food['id'], code) for food in foods.values() for code in food['countries']}
    links.update((r['foodId'], r['country']) for r in result['countryAssociationAdditions'])
    check(links <= set(reviews), 'Country-food links missing a meal review')
    for key, row in reviews.items():
        check(key in links or (key[0] in held and not row['include']), f'Meal review cannot revive/invent a country link: {key}')
    for food in foods.values():
        check(food['familyId'] in foods, 'Unresolved food family')
    for relationship in result['familyRelationships']:
        check(all(i in foods and foods[i]['familyId'] == relationship['familyId'] for i in relationship['foodIds']), 'Family relationship mismatch')
    result['reviews'] = list(reviews.values())
    if stage != 'final_meal_enrichment':
        result['previousReviewRevisions'] = fifth.get('reviewRevisions', [])
    result['reviewRevisions'] = revised
    check(len(audits) == len(country_codes) and {a['country'] for a in audits} == country_codes,
          'Final country audit must cover each of the 83 existing countries once')
    result['finalCountryAudit'] = audits
    counts = [dict(code=c['code'], nameKo=c['nameKo'], nameEn=c['nameEn'],
                   all=sum(code == c['code'] for _, code in links),
                   everyday=sum(r['country'] == c['code'] and r['include'] for r in reviews.values())) for c in countries]
    result['meta'].update(reviewDate='2026-11-03', reviewStage=stage,
        newFoodCount=len(result['foods']), liveFoodCount=len(foods),
        everydayFoodCount=len({r['foodId'] for r in reviews.values() if r['include']}),
        everydayAssociationCount=sum(r['include'] for r in reviews.values()),
        addedNegativeCount=sum(len(f['evaluations']) for f in result['foods']),
        countryCounts=counts, inputSha256=hashes,
        finalAddedFoodCount=len(result['foods']) - len(fifth['foods']),
        finalRevisedAssociationCount=len(revised), finalNewReviewCount=len(new_reviews),
        finalPromotedAssociationCount=sum(not r['previous']['include'] and r['current']['include'] for r in revised),
        finalDemotedAssociationCount=sum(r['previous']['include'] and not r['current']['include'] for r in revised),
        fifthEverydayFoodCount=fifth['meta']['everydayFoodCount'],
        fifthEverydayAssociationCount=fifth['meta']['everydayAssociationCount'],
        fifthSamplePreserved=True)
    destination = destination or APP / 'public/data/meal-scope-final.json'
    destination.write_text(json.dumps(result, ensure_ascii=False, separators=(',', ':')) + '\n')
    print(json.dumps({k: v for k, v in result['meta'].items() if k not in ('inputSha256', 'countryCounts')}, ensure_ascii=False, indent=2))
    return result


if __name__ == '__main__':
    build()
