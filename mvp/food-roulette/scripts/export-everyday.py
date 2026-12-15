#!/usr/bin/env python3
"""Validate and package the fifth review without changing any research input."""
import hashlib
import json
from pathlib import Path
from urllib.parse import urlparse

APP = Path(__file__).resolve().parents[1]
ROOT = APP.parents[1]
NOTES = ROOT / 'research_notes' / '현지 일상식 5차 재조사'
PARTS = ('asia', 'europe', 'other', 'asia_expansion', 'europe_expansion', 'other_expansion')
OPTIONS = {'E001', 'E002', 'E003', 'E004', 'E005', 'P001', 'P002', 'P003', 'P008'}
PROFILES = {option: f'REF_{option}_v1' for option in OPTIONS}
# These already-reviewed profiles cover body ingredients, including offal;
# flesh-only references would not cover every ingredient in the new sample.
PROFILES.update(E005='REF2_005', P001='REF2_055', P002='REF2_049')


def check(condition, message):
    if not condition:
        raise ValueError(message)


def wiki(url):
    p = urlparse(url)
    return p.scheme == 'https' and (p.hostname == 'wikipedia.org' or (p.hostname or '').endswith('.wikipedia.org'))


def build(parts=PARTS, destination=None):
    base_path = APP / 'public/data/catalog.json'
    base = json.loads(base_path.read_text())
    result = dict(schemaVersion=1, countries=[], foods=[], terms=[], reviews=[], countryAssociationAdditions=[], sources=[], exactTermAliases={}, familyRelationships=[])
    hashes = {str(base_path.relative_to(ROOT)): hashlib.sha256(base_path.read_bytes()).hexdigest()}
    known_foods = {f['id']: f for f in base['foods']}
    held_ids = {f['id'] for f in base['meta']['heldFoods']}
    known_terms = {t['id']: t for t in base['terms']}
    exact_terms = {}
    for term in base['terms']:
        exact_terms.setdefault((term['raw'], term['language']), []).append(term['id'])
    known_countries = {c['code'] for c in base['countries']}
    source_ids = set()
    for part in parts:
        inputs = []
        for kind in ('review', 'additions'):
            path = NOTES / f'{part}_{kind}.json'
            check(path.exists(), f'Missing completed input: {path.name}')
            hashes[str(path.relative_to(ROOT))] = hashlib.sha256(path.read_bytes()).hexdigest()
            inputs.append(json.loads(path.read_text()))
        review, additions = inputs
        sources = review['sources']
        read_urls = {s['url'] for s in sources if s['status'] == 'read'}
        for source in sources:
            check(source['id'] not in source_ids, f'Duplicate source ID {source["id"]}')
            source_ids.add(source['id'])
        result['sources'].extend(sources)
        for relationship in review.get('familyRelationships', []):
            check(relationship['sourceUrls'] and all(wiki(url) and url in read_urls for url in relationship['sourceUrls']), 'Unread family relationship source')
            result['familyRelationships'].append(relationship)
        for c in review.get('newCountries', []):
            check(c['code'] not in known_countries, f'Duplicate country {c["code"]}')
            check(all(c.get(k) for k in ('code', 'nameKo', 'nameEn', 'flag')), 'Country labels missing')
            known_countries.add(c['code'])
            result['countries'].append(c)
        for term in additions['terms']:
            check(term['id'] not in known_terms, f'Duplicate term ID {term["id"]}')
            exact_key = (term['raw'], term['language'])
            exact_ids = exact_terms.get(exact_key, [])
            if len(exact_ids) == 1:
                # Only byte-identical original text in the same language is joined.
                # No translated label, synonym, ingredient group or singular/plural rule.
                result['exactTermAliases'][term['id']] = exact_ids[0]
                known_terms[term['id']] = known_terms[exact_ids[0]]
            else:
                known_terms[term['id']] = term
                exact_terms.setdefault(exact_key, []).append(term['id'])
                result['terms'].append(term)
        for food in additions['foods']:
            check(food['id'] not in known_foods and food['id'] not in held_ids, f'Duplicate or held food {food["id"]}')
            check(food['identityStatus'] == 'new_source_supported', f'Unsupported new identity {food["id"]}')
            check(food['sourceUrls'] and all(wiki(u) and u in read_urls for u in food['sourceUrls']), f'Unread food source {food["id"]}')
            check(not food.get('evaluations'), 'New evaluations must be generated from reviewed negative findings')
            ingredients = {i['id']: i for i in food['ingredients']}
            check(len(ingredients) == len(food['ingredients']), 'Duplicate ingredient ID within composition')
            for ingredient in ingredients.values():
                check(ingredient['termId'] in known_terms, f'Unknown term {ingredient["termId"]}')
                term = known_terms[ingredient['termId']]
                check((ingredient['raw'], ingredient['language']) == (term['raw'], term['language']), f'Term is not an exact language-qualified match: {ingredient["id"]}')
                if ingredient['termId'] in result['exactTermAliases']:
                    ingredient['researchTermId'] = ingredient['termId']
                    ingredient['termId'] = result['exactTermAliases'][ingredient['termId']]
                check(ingredient['sourceUrls'] and all(wiki(u) and u in read_urls for u in ingredient['sourceUrls']), f'Unread ingredient source {ingredient["id"]}')
            evaluations = {}
            for finding in food.get('negativeFindings', []):
                option = finding['optionId']
                check(option in OPTIONS and finding['ingredientIds'], 'Unsupported negative finding')
                evidence = []
                for identifier in finding['ingredientIds']:
                    item = ingredients.get(identifier)
                    check(item and item['presence'] == 'core' and not item.get('choiceGroupId') and item.get('choiceOperator') != 'OR' and not item.get('unresolvedAlternatives'), f'Negative depends on a non-core/alternative ingredient: {food["id"]}/{identifier}')
                    if option == 'E005' and item['raw'].casefold() in {'meat', 'ground meat', 'minced meat', 'meat cutlet', 'sausage', 'sausages', 'ham', 'bacon', 'steak'}:
                        check(finding.get('scopeEvidenceKo'), f'Generic animal ingredient needs land-origin evidence: {food["id"]}/{identifier}')
                    evidence += item['sourceUrls']
                value = evaluations.setdefault(option, dict(result='FALSE', profileId=PROFILES[option], ingredientIds=[], evidenceUrls=[], findingReasonsKo=[]))
                value['ingredientIds'] = sorted(set(value['ingredientIds'] + finding['ingredientIds']))
                value['evidenceUrls'] = sorted(set(value['evidenceUrls'] + evidence))
                value['findingReasonsKo'].append(finding['reasonKo'])
            food['evaluations'] = evaluations
            possible = {}
            for finding in food.get('unresolvedNegativeFindings', []):
                option = finding['optionId']
                check(option in OPTIONS and finding['ingredientIds'], 'Unsupported unresolved exclusion')
                check(all(identifier in ingredients for identifier in finding['ingredientIds']), 'Unknown unresolved ingredient')
                value = possible.setdefault(option, dict(ingredientIds=[], evidenceUrls=[], reasonKo=finding['reasonKo']))
                value['ingredientIds'] = sorted(set(value['ingredientIds'] + finding['ingredientIds']))
                value['evidenceUrls'] = sorted(set(value['evidenceUrls'] + [url for identifier in finding['ingredientIds'] for url in ingredients[identifier]['sourceUrls']]))
            food['possibleExclusions'] = possible
            known_foods[food['id']] = food
            result['foods'].append(food)
        for row in review.get('countryAssociationAdditions', []):
            check(row['url'] in read_urls and wiki(row['url']) and row.get('scopeCheckKo'), 'New country link needs read evidence and scope check')
            result['countryAssociationAdditions'].append(row)
        for row in review['reviews']:
            for evidence in row['usageEvidence']:
                check(evidence['url'] in read_urls and evidence['sourceId'] in {s['id'] for s in sources}, f'Unread usage evidence: {row["foodId"]}')
            if row['include']:
                check(row['tier'] == 'everyday_meal' and row['mealRoles'], f'Meal role missing: {row["foodId"]}')
                check(any(e['evidenceType'] in ('explicit_common', 'explicit_popular', 'staple') for e in row['usageEvidence']), f'Everyday evidence missing: {row["foodId"]}')
            result['reviews'].append(row)
    links = {(f['id'], c) for f in known_foods.values() for c in f['countries']}
    for row in result['countryAssociationAdditions']:
        check(row['foodId'] in known_foods and row['country'] in known_countries, 'Unresolved country addition')
        links.add((row['foodId'], row['country']))
    review_keys = set()
    for row in result['reviews']:
        key = (row['foodId'], row['country'])
        check(key not in review_keys, f'Duplicate meal review: {key}')
        review_keys.add(key)
        check(row['country'] in known_countries, f'Unknown country: {key}')
        check(key in links or (row['foodId'] in held_ids and not row['include']), f'Unsupported meal country: {key}')
    check(links <= review_keys, f'Missing meal reviews: {sorted(links - review_keys)[:10]}')
    for food in known_foods.values():
        check(food['familyId'] in known_foods, f'Unresolved family {food["familyId"]}')
        check(set(food['countries']) <= known_countries, f'Unresolved food country: {food["id"]}')
    for relationship in result['familyRelationships']:
        check(all(identifier in known_foods for identifier in relationship['foodIds']), 'Unresolved family member')
        check(all(known_foods[identifier]['familyId'] == relationship['familyId'] for identifier in relationship['foodIds']), 'Family links and draw groups disagree')
    counts = []
    for c in [*base['countries'], *result['countries']]:
        counts.append(dict(code=c['code'], nameKo=c['nameKo'], nameEn=c['nameEn'],
            all=sum(country == c['code'] for _, country in links),
            everyday=sum(r['country'] == c['code'] and r['include'] for r in result['reviews'])))
    result['meta'] = dict(reviewDate='2026-11-03', baselineFoodCount=len(base['foods']),
        newFoodCount=len(result['foods']), liveFoodCount=len(known_foods), countryCount=len(known_countries),
        newCountryCount=len(result['countries']), everydayFoodCount=len({r['foodId'] for r in result['reviews'] if r['include']}),
        everydayAssociationCount=sum(r['include'] for r in result['reviews']),
        addedNegativeCount=sum(len(f['evaluations']) for f in result['foods']), positiveCount=0,
        countryCounts=counts, inputSha256=hashes,
        scope='Wikipedia-supported local common/popular meals or staples; not a frequency census or exclusive origin claim',
        excludedMeaning='Outside the default meal scope or usage unverified; not proof of rarity',
        originalBaselinePreserved=True)
    destination = destination or APP / 'public/data/meal-scope.json'
    destination.write_text(json.dumps(result, ensure_ascii=False, separators=(',', ':')) + '\n')
    print(json.dumps({k: v for k, v in result['meta'].items() if k not in ('inputSha256', 'countryCounts')}, ensure_ascii=False, indent=2))
    return result


if __name__ == '__main__':
    build()
