#!/usr/bin/env python3
"""Export an audit-gated, evidence-linked discovery dataset. Research inputs are read-only."""
from __future__ import annotations

import hashlib
import json
from collections import Counter, defaultdict
from pathlib import Path

APP = Path(__file__).resolve().parents[1]
ROOT = APP.parents[1]
RESEARCH = ROOT / "research_notes" / "위키백과 음식 4차 최종 수집"
OPTIONS = ROOT / "research_notes" / "음식 룰렛 식이 규칙과 데이터" / "option_catalog.json"
OUT = APP / "public" / "data" / "catalog.json"
VERSION = "2026-11-02-mvp1"
SUPPORTED = {"supported", "new_source_supported_not_independently_reaudited"}

# These scope/name edits are already explicit in the saved audit, not newly inferred facts.
SCOPE_CORRECTIONS = {
    "WP_D031": ("Northern Thai khao soi", "북부 태국식 카오소이"),
    "WP_D047": ("Sri Lankan kottu roti", "스리랑카 코투 로티"),
    "WP_D072": ("Spanakopita (Greek spinach pie)", "스파나코피타 (그리스 시금치 파이)"),
    "WP_D138": ("Grilled provoleta (Argentina)", "구운 프로볼레타"),
    "WP_D192": ("Taiwanese red-braised beef noodle soup", "대만 홍소 우육면"),
    "WP_D444": ("Tangia stew (Marrakesh)", "탄지아 스튜 (마라케시)"),
    "WP_D445": ("Méchoui — Moroccan whole lamb/sheep roast", "메슈이 (모로코 통양 구이)"),
    "WP_D703": ("Nasi kuning (Indonesia)", "나시 꾸닝 (인도네시아)"),
    "WP_D718": ("Curry puff", "커리 퍼프"),
}
HELD_CORRECTED = {"WP_D029", "WP_D170", "WP_D731"}

# Conservative weighting groups, not asserted synonyms. Similar but distinct dishes stay distinct.
FAMILY_RELATIONS = {
    "parent_and_named_regional_preparation", "base_dish_and_serving_preparation",
    "named_regional_variant", "named_variant", "named_filled_variant",
    "regional_named_variant", "named_preparation_variant", "named_child_variant",
    "named_dessert_variant", "named_regional_composition",
}
COUNTRY_EN = {
    "KR": "South Korea", "JP": "Japan", "CN": "China", "TW": "Taiwan", "VN": "Vietnam",
    "TH": "Thailand", "ID": "Indonesia", "MY": "Malaysia", "IN": "India", "LK": "Sri Lanka",
    "IT": "Italy", "FR": "France", "ES": "Spain", "PT": "Portugal", "DE": "Germany",
    "GR": "Greece", "PL": "Poland", "UA": "Ukraine", "TR": "Türkiye", "GE": "Georgia",
    "LB": "Lebanon", "IR": "Iran", "MA": "Morocco", "ET": "Ethiopia", "NG": "Nigeria",
    "GH": "Ghana", "EG": "Egypt", "ZA": "South Africa", "MX": "Mexico", "BR": "Brazil",
    "PE": "Peru", "AR": "Argentina", "US": "United States", "AU": "Australia", "NZ": "New Zealand",
}
GROUP_EN = {
    "E": "Animal products & ethics", "R": "Religion & culture", "A": "Allergies & immune reactions",
    "D": "Gluten, digestion & intolerances", "M": "Medical & therapeutic needs",
    "F": "Life stages, eating & medication", "L": "Lifestyle & nutrition", "P": "Personal requirements",
}


def load(path):
    return json.loads(path.read_text(encoding="utf-8"))


def unique(values):
    return list(dict.fromkeys(x for x in values if x))


def build_catalog():
    inputs = [RESEARCH / x for x in [
        "food_catalog.json", "country_associations_reviewed.json", "country_coverage_reviewed.json",
        "baseline_audit_catalog.json", "food_ingredient_links.json", "ingredient_catalog.json",
        "dietary_evaluations.json",
    ]] + [OPTIONS]
    data, associations, coverage, audit, links, term_catalog, matrix, option_catalog = map(load, inputs)
    hashes = {str(p.relative_to(ROOT)): hashlib.sha256(p.read_bytes()).hexdigest() for p in inputs}
    selected = data["metadata"]["selected_country_codes"]
    reviews = {x["food_id"]: x for x in audit["food_reviews"]}
    source_urls = {x["source_id"]: x["url"] for x in data["sources"]}
    observations = {x["observation_id"]: x.get("url") for x in audit["source_observations"]}
    evidence = {x["evidence_id"]: x for x in data["evidence"] + audit["evidence"]}
    for x in data.get("source_observations", []):
        if x.get("observation_id"):
            observations[x["observation_id"]] = x.get("url")
    unresolved_evidence = set()

    def urls(ids):
        found = []
        for eid in unique(ids):
            ev = evidence.get(eid)
            if not ev:
                unresolved_evidence.add(eid)
                continue
            candidates = [ev.get("url"), source_urls.get(ev.get("source_id"))]
            candidates += [observations.get(oid) for oid in ev.get("source_observation_ids", [])]
            valid = [u for u in candidates if u and ".wikipedia.org/" in u]
            if not valid:
                unresolved_evidence.add(eid)
            found.extend(valid)
        return unique(found)

    by_country = defaultdict(list)
    for association in associations["associations"]:
        if association["effective_category"] == "supported_direct" and association["country_code"] in selected:
            by_country[association["food_id"]].append(association["country_code"])
    links_by_food = defaultdict(list)
    for link in links["links"]:
        links_by_food[link["food_id"]].append(link)
    choices_by_ingredient = defaultdict(list)
    for choice in links["composition_choices"]:
        for iid in choice.get("member_assertion_ids", []):
            choices_by_ingredient[iid].append(choice["choice_group_id"])
    term_map = {x["term_id"]: x for x in term_catalog["terms"]}
    held_foods, corrections, foods = [], [], []
    omitted_assertions = Counter()
    omitted_assertion_ids = []
    for raw in data["foods"]:
        fid = raw["food_id"]
        review = reviews.get(fid)
        identity = review["identity_assessment"] if review else {"status": "new_source_supported"}
        status = identity["status"]
        reason = None
        if status in {"unclear", "unavailable", "unsupported"}:
            reason = "identity_" + status
        elif fid in HELD_CORRECTED:
            reason = "identity_correction_needs_composition_split"
        elif not by_country[fid]:
            reason = "no_supported_selected_country"
        elif status == "corrected" and fid not in SCOPE_CORRECTIONS and not identity.get("local_name_correction"):
            reason = "unhandled_identity_correction"
        if reason:
            held_foods.append({"id": fid, "reason": reason})
            continue
        name_en, name_ko = SCOPE_CORRECTIONS.get(fid, (raw["name_en"], raw["name_ko"]))
        local_names = [{"text": n["text"], "language": n.get("language", "und")} if isinstance(n, dict)
                       else {"text": n, "language": "und"} for n in raw.get("name_local", [])]
        if identity.get("local_name_correction"):
            for n in local_names:
                n["language"] = identity["local_name_correction"]["proposed_language"]
        scope = raw["composition_scope"]
        if fid in SCOPE_CORRECTIONS:
            scope = identity["proposed_name_or_scope"] + "; " + scope
        if status == "corrected":
            corrections.append({"id": fid, "nameEn": name_en, "scope": identity["proposed_name_or_scope"]})
        ingredients, omitted = [], []
        for link in links_by_food[fid]:
            original = link["original_assertion"]
            iid = link["ingredient_assertion_id"]
            if link["assessment_status"] not in SUPPORTED:
                omitted_assertions[link["assessment_status"]] += 1
                omitted_assertion_ids.append(iid)
                omitted.append(iid)
                continue
            lang = link.get("source_language", original.get("source_language", "en"))
            raw_name = link.get("raw_name", original.get("raw_name", original.get("name_en", "")))
            evurls = urls(link.get("evidence_ids", []))
            if not evurls:
                raise ValueError(f"No source URL for active assertion {iid}")
            translation_pending = bool(link.get("translation_link_hold") or link.get("translation_review_pending"))
            item = {
                "id": iid, "termId": link["term_id"],
                "nameKo": "" if link.get("translation_link_hold") else original.get("name_ko", ""),
                "nameEn": original.get("name_en", raw_name), "raw": raw_name, "language": lang,
                "presence": original["presence"], "role": original.get("role", "unspecified"),
                "form": original.get("form", "unspecified"), "status": link["assessment_status"],
                "sourceUrls": evurls,
            }
            if translation_pending:
                item["translationPending"] = True
            choice_ids = unique(choices_by_ingredient[iid] + link.get("choice_group_ids", []) +
                                [link.get("proposed_choice_group_id"), original.get("choice_group_id")])
            if choice_ids:
                item["choiceGroupId"] = choice_ids[0]
                item["choiceGroupIds"] = choice_ids
                item["choiceOperator"] = "OR"
            if link.get("raw_or_expression_unresolved"):
                item["unresolvedAlternatives"] = True
            ingredients.append(item)
        uncertainty = list(raw.get("unresolved_components", []))
        if omitted:
            uncertainty.append(f"감사에서 교정·보류된 재료 진술 {len(omitted)}건은 이 화면의 재료 필터에 적용하지 않았습니다.")
        if status == "corrected":
            uncertainty.append("감사의 명칭·범위·현지명 언어 교정을 적용했습니다.")
        if any(x.get("translationPending") for x in ingredients):
            uncertainty.append("일부 재료의 편집 번역은 검토 중입니다. 원문 재료명을 함께 확인하세요.")
        if any(x.get("choiceGroupId") or x.get("unresolvedAlternatives") for x in ingredients):
            uncertainty.append("대체 재료가 있어 모든 재료가 동시에 들어간다고 볼 수 없습니다.")
        food_urls = unique([raw.get("canonical_article_url")] + urls(identity.get("evidence_ids", [])) +
                           [source_urls.get(sid) for sid in raw.get("source_ids", [])])
        # Historical descriptions can repeat assertions later corrected by the audit.
        # Compose a neutral overview only from the retained assertion labels instead.
        labels = [x["nameKo"] or x["raw"] for x in ingredients[:4]]
        description = "기록된 재료: " + " · ".join(labels) if labels else "재료 기록을 추가 확인해야 하는 음식입니다."
        raw_query = raw["maps_query"]
        query = raw_query.get("term", name_en) if isinstance(raw_query, dict) else raw_query
        foods.append({
            "id": fid, "compositionId": raw["composition_id"], "nameKo": name_ko, "nameEn": name_en,
            "localNames": local_names, "countries": unique(by_country[fid]),
            "descriptionKo": description, "descriptionScope": "audited_partial_ingredient_summary",
            "categories": raw.get("categories", []), "scope": scope, "ingredients": ingredients,
            "uncertainties": unique(uncertainty), "sourceUrls": food_urls,
            "mapQuery": name_en if fid in SCOPE_CORRECTIONS else query,
            "identityStatus": "corrected_scope_applied" if status == "corrected" else status,
            "familyId": fid, "relationshipIds": [], "evaluations": {},
        })
    food_map = {x["id"]: x for x in foods}
    false_holds = Counter()
    effective_negative_count = 0
    for row in matrix["evaluations"]:
        if row["result"] != "FALSE":
            continue
        food = food_map.get(row["food_id"])
        if not food:
            false_holds["food_held"] += 1
            continue
        ids = row.get("audit_supporting_ingredient_assertion_ids", row.get("supporting_ingredient_assertion_ids", []))
        ingredient_map = {x["id"]: x for x in food["ingredients"]}
        if not ids or any(iid not in ingredient_map or ingredient_map[iid]["presence"] != "core" for iid in ids):
            false_holds["supporting_assertion_not_active_core"] += 1
            continue
        evurls = urls(row.get("audit_evidence_ids", []) + row.get("evidence_ids", []))
        if not evurls:
            raise ValueError(f"No evidence URL for {row['evaluation_id']}")
        food["evaluations"][row["option_id"]] = {
            "result": "FALSE", "profileId": row["reference_profile_id"],
            "evidenceUrls": evurls, "ingredientIds": ids,
        }
        effective_negative_count += 1

    parent = {f["id"]: f["id"] for f in foods}

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    relationships = []
    for relation in data["identity_relationships"]:
        members = unique(relation.get("food_ids", []) + [relation.get(k) for k in
            ["from_food_id", "to_food_id", "food_id", "related_food_id", "existing_food_id"]])
        active = [fid for fid in members if fid in food_map]
        kind = relation.get("relationship", relation.get("relationship_type", relation.get("relation", "review_required")))
        group = kind in FAMILY_RELATIONS and len(active) > 1
        if group:
            root = min(active, key=lambda fid: int(fid[4:]))
            for fid in active:
                parent[find(fid)] = find(root)
        if active:
            rid = relation["relationship_id"]
            relationships.append({"id": rid, "foodIds": active, "type": kind, "groupedForWeighting": group,
                                  "status": "editorial_weighting_policy_not_synonym_equivalence"})
            for fid in active:
                food_map[fid]["relationshipIds"].append(rid)
    for food in foods:
        food["familyId"] = find(food["id"])
    used_terms = {i["termId"] for f in foods for i in f["ingredients"]}
    terms = []
    for t in term_catalog["terms"]:
        if t["term_id"] not in used_terms:
            continue
        langs = t.get("source_language_scope", ["en"])
        lang = langs[0]
        raws = t.get("raw_surface_forms_by_language", {}).get(lang) or t.get("english_surface_forms", [])
        raw = raws[0] if raws else t["term_key"].split("::", 1)[-1]
        ko = t.get("korean_context_labels", [])
        english = t.get("english_surface_forms", [])
        pending = bool(t.get("translation_link_hold_count") or t.get("new_translation_review_pending_count"))
        terms.append({"id": t["term_id"], "nameKo": ko[0] if ko and not t.get("translation_link_hold_count") else "",
                      "nameEn": english[0] if english else raw, "raw": raw, "language": lang,
                      "groupIds": t.get("broad_group_proposals", []),
                      "conflict": len(t.get("broad_group_proposals", [])) > 1, "translationPending": pending})
    option_rows = [{"id": x["id"], "nameKo": x["ko"], "nameEn": x["en"], "group": x["group"],
                    "kind": x["kind"], "requiredParameters": x["required_parameters"],
                    "notesKo": x["rule"].get("notes", []),
                    "rule": {k: x["rule"].get(k, []) for k in ["exclusions", "requirements", "notes"]},
                    "runtimeSupport": "reference_conflicts_and_unknown_only"}
                   for x in option_catalog["entries"]]
    profiles = [{"id": x["reference_profile_id"], "optionId": x["option_id"], "parameters": x["parameters"],
                 "status": x["parameters_status"], "scope": x["scope"], "notAUserDefault": True}
                for x in matrix["reference_profiles"]]
    country_counts = Counter(code for food in foods for code in food["countries"])
    country_names = {x["country_code"]: x["name"] for x in coverage["countries"]}
    countries = [{"code": code, "nameKo": country_names[code], "nameEn": COUNTRY_EN[code],
                  "flag": "".join(chr(127397 + ord(c)) for c in code), "count": country_counts[code]}
                 for code in selected]
    if unresolved_evidence:
        raise ValueError(f"Unresolved active evidence: {sorted(unresolved_evidence)}")
    return {
        "version": VERSION,
        "meta": {
            "researchDate": "2026-10-30", "exportDate": "2026-11-02", "totalResearchFoods": len(data["foods"]),
            "liveFoodCount": len(foods), "countryCount": len(countries), "optionCount": len(option_rows),
            "ingredientAssertionCount": sum(len(f["ingredients"]) for f in foods), "termCount": len(terms),
            "knownNegativeCount": effective_negative_count, "positiveCount": 0,
            "heldFoodCount": len(held_foods), "heldFoodReasons": dict(Counter(x["reason"] for x in held_foods)),
            "heldFoods": held_foods, "identityCorrectionsApplied": corrections,
            "omittedIngredientAssertions": dict(omitted_assertions), "omittedIngredientAssertionIds": omitted_assertion_ids,
            "additionalFalseHolds": dict(false_holds), "defaultEvaluation": "UNKNOWN", "productionEligible": False,
            "compositionCompleteness": "partial", "mapsQueriesVerified": False,
            "countryRelation": "supported_direct_culinary_association_nonexclusive_not_origin",
            "ingredientMatching": "exact_language_qualified_term_only_no_synonym_or_group_inheritance",
            "familyWeighting": "explicit_parent_or_named_variant_connected_components; similarity_candidates_remain_separate",
            "profilePolicy": "Exact research profile IDs and parameters retained; never automatic personal or clinical defaults.",
            "auditInputsSha256": hashes,
            "attribution": {"name": "Wikipedia contributors", "license": "CC BY-SA 4.0",
                "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
                "termsUrl": "https://en.wikipedia.org/wiki/Wikipedia:Copyrights",
                "adaptations": "Korean editorial translations, short summaries, and structured research extraction; source URLs attached to each food/assertion.",
                "revisionStatus": "Exact revision IDs not recorded for every source; no Wikipedia images copied."},
        },
        "countries": countries, "options": option_rows,
        "groups": [{"id": x["id"], "nameKo": x["ko"], "nameEn": GROUP_EN[x["id"]]} for x in option_catalog["groups"]],
        "ingredientGroups": [{"id": x["group_id"], "nameKo": x["name_ko"],
                              "nameEn": x["group_id"].replace("_", " ").capitalize()}
                             for x in term_catalog["navigation_groups"]],
        "profiles": profiles, "terms": terms, "foods": foods, "relationships": relationships,
    }


def main():
    catalog = build_catalog()
    rendered = json.dumps(catalog, ensure_ascii=False, separators=(",", ":")) + "\n"
    size = len(rendered.encode("utf-8"))
    if size > 8_000_000:
        raise ValueError(f"Static catalog exceeds 8 MB budget: {size}")
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(rendered, encoding="utf-8")
    print(json.dumps({"path": str(OUT), "bytes": size, "foods": len(catalog["foods"]),
                      "ingredients": catalog["meta"]["ingredientAssertionCount"],
                      "negatives": catalog["meta"]["knownNegativeCount"],
                      "held": catalog["meta"]["heldFoodCount"]}, ensure_ascii=False))


if __name__ == "__main__":
    main()
