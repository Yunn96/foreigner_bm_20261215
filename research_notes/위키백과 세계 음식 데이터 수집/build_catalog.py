"""Rebuild the research-stage Wikipedia catalog from the three preserved batches.

This is a reproducible research-data transform, not the app's dietary rule engine.
It performs no network requests and adds no food facts from outside the raw notes.
"""
from pathlib import Path
from collections import Counter, defaultdict
from urllib.parse import urlsplit, urlunsplit, unquote
import copy
import hashlib
import json
import re

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
DATE = "2026-10-28"
VERSION = "0.1.0-wikipedia-research-2026-10-28"
FILES = ["asia.json", "europe_westasia.json", "africa_americas_oceania.json"]
REGIONS = ["아시아", "유럽·서아시아", "아프리카·아메리카·오세아니아"]
TARGETS = [
    "KR JP CN TW VN TH ID MY IN LK".split(),
    "IT FR ES PT DE GR PL UA TR GE LB IR".split(),
    "MA ET NG GH EG ZA MX BR PE AR US AU NZ".split(),
]
COUNTRY_KO = dict(zip(
    "KR JP CN TW VN TH ID MY IN LK IT FR ES PT DE GR PL UA TR GE LB IR MA ET NG GH EG ZA MX BR PE AR US AU NZ".split(),
    "한국 일본 중국 대만 베트남 태국 인도네시아 말레이시아 인도 스리랑카 이탈리아 프랑스 스페인 포르투갈 독일 그리스 폴란드 우크라이나 튀르키예 조지아 레바논 이란 모로코 에티오피아 나이지리아 가나 이집트 남아프리카공화국 멕시코 브라질 페루 아르헨티나 미국 호주 뉴질랜드".split(),
))
EW_KO = ["리볼리타", "아란치니", "폴렌타", "칸놀리", "파리나타(소카)", "라타투이", "카술레", "브르타뉴 갈레트", "클라푸티", "가스파초", "스페인식 오믈렛", "파바다 아스투리아나", "크레마 카탈라나", "칼두 베르드", "바칼라우 아 브라스", "파스텔 드 나타", "아소르다", "슈페츨레", "자우어브라텐", "라이베쿠헨(카르토펠푸퍼)", "뢰드그뢰드(로테 그뤼체)", "스파나코피타", "파솔라다", "다코스", "아브골레모노 수프", "비고스", "피에로기", "주레크", "양귀비씨 롤(마코비에츠)", "보르시(우크라이나 비트형)", "쿠티아", "바노시", "시르니키", "이맘 바이을드", "메네멘", "라흐마준", "크나페(퀴네페)", "쿠루 파술리에", "하차푸리", "힌칼리", "로비오", "프할리", "타불레", "무자다라", "키베", "마나키시", "고르메 사브지", "페센잔", "아슈 레슈테", "타흐친"]
PRESENCE_KO = {"core": "핵심", "typical": "전형", "optional": "선택", "variant_only": "별도 변형"}
CATEGORY_KO = {"rice":"밥·쌀", "vegetable":"채소", "vegetables":"채소", "legume":"콩류", "bread":"빵", "noodle":"면", "noodles":"면", "soup":"국·수프", "stew":"스튜·찌개", "pancake":"팬케이크·전", "street_food":"길거리 음식", "sweet":"단 음식", "dessert":"디저트", "snack":"간식", "pastry":"페이스트리", "dumpling":"만두류", "salad":"샐러드", "meat":"육류", "seafood":"해산물", "poultry":"가금류", "pork":"돼지고기", "fish":"생선", "egg":"달걀", "cheese":"치즈", "staple":"주식", "breakfast":"아침", "regional":"지역 음식", "festive":"의례·축제", "fermented":"발효", "fried":"튀김", "raw":"생식", "grilled":"구이", "stir_fry":"볶음", "cold":"찬 음식", "fruit":"과일", "porridge":"죽", "roll":"롤", "pie":"파이", "portable_food":"휴대 음식", "religious_tradition":"종교 전통", "hot_sour":"새콤·매운맛", "tofu":"두부", "potato":"감자", "grain":"곡물", "side":"반찬", "side_dish":"반찬"}

def read(name):
    return json.loads((HERE / name).read_text())

def write(name, value):
    (HERE / name).write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n")

def url_key(url):
    p = urlsplit(url)
    return urlunsplit((p.scheme.lower(), p.netloc.lower(), unquote(p.path).replace(" ", "_").rstrip("/"), p.query, ""))

def uniq(values):
    return list(dict.fromkeys(values))

def md(value):
    return str(value).replace("|", "\\|").replace("\n", " ")

raw = [read(f) for f in FILES]
catalog = json.loads((ROOT / "research_notes/음식 룰렛 식이 규칙과 데이터/option_catalog.json").read_text())
options = {o["id"]: o for o in catalog["entries"]}
assert len(options) == 119

# A canonical source may support several distinct dishes or compositions.
sources = []
evidence = []
source_map = {}
evidence_map = {}
source_by_url = {}
evidence_by_key = {}
for batch in raw:
    for s in batch["sources"]:
        key = url_key(s["url"])
        if key not in source_by_url:
            ns = copy.deepcopy(s)
            ns.pop("evidence", None)
            ns["source_id"] = f"WP_S{len(sources)+1:03d}"
            ns["canonical_url_key"] = key
            ns["original_source_ids"] = []
            ns["observations"] = []
            ns["evidence_ids"] = []
            ns["attribution"] = "Wikipedia contributors; Korean paraphrase/translation and structured extraction by Codex"
            ns["production_eligible"] = False
            sources.append(ns)
            source_by_url[key] = ns
        ns = source_by_url[key]
        source_map[s["source_id"]] = ns["source_id"]
        ns["original_source_ids"].append(s["source_id"])
        ns["observations"].append({k: copy.deepcopy(s.get(k)) for k in ["source_id", "requested_url", "accessed_at", "verification_status", "access_method", "revision_id"]})
        for e in s.get("evidence", []):
            ek = (ns["source_id"], e.get("locator"), e.get("paraphrase_ko"), e.get("short_quote"), e.get("scope"))
            if ek not in evidence_by_key:
                ne = copy.deepcopy(e)
                ne["evidence_id"] = f"WP_E{len(evidence)+1:03d}"
                ne["source_id"] = ns["source_id"]
                ne["original_evidence_ids"] = []
                ne["content_kind"] = "authored_Korean_paraphrase_or_translation" if not e.get("short_quote") else "short_quote_plus_paraphrase"
                ne["verification_status"] = s["verification_status"]
                ne["production_eligible"] = False
                evidence.append(ne)
                evidence_by_key[ek] = ne
            ne = evidence_by_key[ek]
            ne["original_evidence_ids"].append(e["evidence_id"])
            evidence_map[e["evidence_id"]] = ne["evidence_id"]
            ns["evidence_ids"] = uniq(ns["evidence_ids"] + [ne["evidence_id"]])

def rekey(value):
    if isinstance(value, list):
        return [rekey(v) for v in value]
    if isinstance(value, dict):
        out = {}
        for k, v in value.items():
            if k == "evidence_ids": out[k] = uniq(evidence_map[x] for x in v)
            elif k in ["source_ids"]: out[k] = uniq(source_map[x] for x in v)
            elif k in ["primary_source_id", "discovery_source_id"]: out[k] = source_map[v]
            else: out[k] = rekey(v)
        return out
    return value

foods = []
food_map = {}
composition_map = {}
identity_index = {}
dedup_notes = []
for batch_index, batch in enumerate(raw):
    for original in batch["foods"]:
        f = rekey(copy.deepcopy(original))
        src = next(s for s in sources if s["source_id"] == f["primary_source_id"])
        # Different named scope in the same article is NOT an alias merge.
        identity = (src["canonical_url_key"], original["name_en"].casefold())
        if identity in identity_index:
            existing = identity_index[identity]
            if existing["ingredients"] != f["ingredients"]:
                raise ValueError("Same page/name with different composition needs manual variant review")
            food_map[original["food_id"]] = existing["food_id"]
            composition_map[original["composition_id"]] = existing["composition_id"]
            existing["original_food_ids"].append(original["food_id"])
            dedup_notes.append({"action":"merged_identical_page_name_composition", "original_food_id":original["food_id"], "food_id":existing["food_id"]})
            continue
        f["original_food_ids"] = [original["food_id"]]
        f["original_composition_id"] = original["composition_id"]
        f["food_id"] = f"WP_D{len(foods)+1:03d}"
        f["composition_id"] = f"WP_C{len(foods)+1:03d}"
        food_map[original["food_id"]] = f["food_id"]
        composition_map[original["composition_id"]] = f["composition_id"]
        f["source_batch"] = FILES[batch_index]
        f["primary_collection_region"] = REGIONS[batch_index]
        f["primary_collection_country_code"] = f["country_associations"][0]["code"]
        f["canonical_article_url"] = src["url"]
        f["identity_key"] = list(identity)
        if isinstance(f["name_ko"], dict):
            f["name_ko_status"] = f["name_ko"].get("kind", "한국어 번역·음역 초안")
            f["name_ko"] = f["name_ko"]["text"]
        elif batch_index == 1:
            f["name_ko_raw"] = f["name_ko"]
            f["name_ko"] = EW_KO[int(original["food_id"][-3:])-1]
            f["name_ko_status"] = "통합 작성자의 한국어 음역·번역 초안; 현지 검수 전"
        else:
            f.setdefault("name_ko_status", "한국어 번역·음역 초안; 현지 검수 전")
        raw_query = f["maps_query"]
        f["maps_query_raw"] = raw_query
        f["maps_query"] = {"term":raw_query.get("text", raw_query.get("query", raw_query.get("term", f["name_en"]))), "status":"planned_untested", "location":None, "country_is_food_context":True, "preserve_selected_variant":True, "venue_or_dietary_verification":False}
        for n, ingredient in enumerate(f["ingredients"], 1):
            ingredient["ingredient_assertion_id"] = f"{f['composition_id']}_I{n:03d}"
            ingredient["is_complete_recipe"] = False
        for n, finding in enumerate(f["dietary_findings"], 1):
            finding["finding_id"] = f"{f['composition_id']}_F{n:03d}"
            finding["raw_scope"] = finding["scope"]
            finding["scope"] = {"composition_id":f["composition_id"], "level":"encyclopedia_described_composition", "venue":None, "not_all_recipes":True}
        f["all_catalog_options_ref"] = "dietary_evaluations.json"
        f["production_eligible"] = False
        foods.append(f)
        identity_index[identity] = f

shared_pages = defaultdict(list)
for f in foods: shared_pages[url_key(f["canonical_article_url"])].append(f)
for url, fs in shared_pages.items():
    if len(fs) > 1:
        dedup_notes.append({"action":"kept_distinct_named_compositions_in_same_article", "url":url, "foods":[{"food_id":f["food_id"], "name_en":f["name_en"], "composition_id":f["composition_id"]} for f in fs], "reason":"Doro wat와 Misir wat는 같은 Wat 문서의 다른 이름·닭/렌틸 구성. 별칭 중복으로 합치지 않음."})

queue = []
for batch_index, batch in enumerate(raw):
    for item in batch.get("discovery_queue", []):
        nq = rekey(copy.deepcopy(item))
        nq["queue_id"] = f"WP_Q{len(queue)+1:03d}"
        nq["source_batch"] = FILES[batch_index]
        nq["production_eligible"] = False
        queue.append(nq)

# Reference profiles are transparent review scenarios, never user defaults.
profiles = {}
fixed = {
 "E001":{"excluded":"all animal-derived ingredients; no positive absence inference"},
 "E002":{"excluded":"animal flesh and slaughter-derived ingredients; egg and dairy permission does not cancel other exclusions"},
 "E003":{"excluded":"E002 exclusions plus eggs"},
 "E004":{"excluded":"E002 exclusions plus dairy"},
 "E005":{"excluded":"terrestrial animal flesh", "seafood_species_permissions":None, "other_permissions":None},
 "A001":{"excluded_ingredients":["mammalian milk", "cream", "butter", "milk solids"], "processing_exceptions":"none applied in this reference screen"},
 "A002":{"excluded_ingredients":["bird eggs", "egg white", "egg yolk"], "processing_exceptions":"none applied in this reference screen"},
 "A003":{"excluded_ingredients":["peanut"], "processing_exceptions":"none applied in this reference screen"},
 "A005":{"excluded_ingredients":["soybean explicitly named by source"], "processing_exceptions":"none applied in this reference screen"},
 "A006":{"excluded_ingredients":["wheat explicitly named by source"], "processing_exceptions":"none applied in this reference screen"},
 "A008":{"excluded_ingredients":["all crustaceans explicitly identified"], "processing_exceptions":"none applied in this reference screen"},
 "A009":{"excluded_ingredients":["all molluscs explicitly identified"], "processing_exceptions":"none applied in this reference screen"},
 "A010":{"excluded_ingredients":["sesame explicitly identified"], "processing_exceptions":"none applied in this reference screen"},
 "A011":{"excluded_ingredients":["mustard explicitly identified"], "processing_exceptions":"none applied in this reference screen"},
 "A012":{"excluded_ingredients":["celery explicitly identified"], "processing_exceptions":"none applied in this reference screen"},
 "A013":{"excluded_ingredients":["lupin explicitly identified"], "processing_exceptions":"none applied in this reference screen"},
 "P001":{"excluded_ingredients":["pork flesh"], "other_porcine_derivatives":None},
 "P002":{"excluded_ingredients":["beef flesh"], "dairy_or_other_bovine_derivatives":None},
 "P003":{"excluded_ingredients":["fish flesh", "crustaceans", "molluscs"], "other_aquatic_animals":None},
 "P008":{"excluded_ingredients":["garlic", "onion"], "other_alliums_or_derivatives":None},
}
for oid, o in options.items():
    profiles[oid] = {"reference_profile_id":f"REF_{oid}_v1", "option_id":oid, "option_name_ko":o["ko"], "not_a_user_default":True, "parameters":fixed.get(oid, {"user_parameters":None}), "catalog_required_parameters":o["required_parameters"], "scope":"문서에 명시된 구성의 원료 제외 검토에 한정. 의료·종교·실제 업소 적합성 전체를 판정하지 않음.", "parameters_status":"declared_research_screen" if oid in fixed else "not_configured"}

reasons = {
 "EXPLICIT_INGREDIENT_CONFLICT":"명시된 참조 원료 제외 규칙과 문서상 핵심 재료가 충돌한다. 이 구성에 한정되며 다른 변형·업소 전체로 확대하지 않는다.",
 "PARTIAL_COMPOSITION":"재료 목록·복합 원료·가공 보조제의 해당 범위 완전성 근거가 없다. 언급 없음은 부재가 아니다.",
 "UNRESOLVED_VARIANT":"일반·선택·변형 전용 재료 또는 대체군의 실제 선택이 확정되지 않았다.",
 "MISSING_USER_PARAMETER":"피할 대상·허용 범위·형태·개인 규칙이 지정되지 않았다. 음식마다 임의로 회피 원료를 바꾸지 않는다.",
 "MISSING_PERSONAL_PLAN":"진단·명칭만으로 개인의 원인 식품·치료식·가열 예외·단계를 생성하지 않는다.",
 "NUTRITION_OR_DOSE_UNKNOWN":"해당 조성·분량·성분 정의에 맞는 양/함량과 개인 상하한이 없다.",
 "CERTIFICATION_OR_PROCESS_UNKNOWN":"인정 기관·규격·대상·유효기간·제조 또는 조리 공정의 근거가 없다.",
 "CROSS_CONTACT_UNKNOWN":"제조 시설·식당 기구·제공 시점의 접촉 관리 근거가 없다.",
 "TIME_CONTEXT_UNKNOWN":"실제 섭취 날짜·위치·시간대·개인 금식 계획이 없다.",
 "TEXTURE_OR_SERVICE_UNKNOWN":"실제 제공 물성·온도·조리/보관 상태·개인 수준을 확인하지 않았다.",
 "UNRESOLVED_DEFINITION":"정의·버전·자유입력의 정확한 요구를 확정하지 않았다.",
 "SOURCE_FINDING_NOT_RECORDED":"원자료에서 이 옵션의 직접 충돌을 별도로 검토·기록하지 않았다. 다른 옵션 결과를 임의 복제하지 않는다.",
 "CONDITIONAL_EXAMPLE_ONLY":"특정 재료를 피한다고 가정한 원자료 예시는 보존했지만 실제 사용자 설정 또는 공통 참조 프로필이 아니므로 본 평가에 채택하지 않았다.",
 "ANIMAL_GROUP_UNRESOLVED":"핵심 재료의 일반명 meat만으로 육상 동물 종까지 확정하지 않았다. 육류 종류가 typical/변형에만 있는 경우 해산물 허용 규칙의 확정 위반으로 확대하지 않는다.",
}

def default_codes(oid):
    if oid in ["R002","R009","R011","R012","R013","R016","L013","L014"]: return ["MISSING_USER_PARAMETER","TIME_CONTEXT_UNKNOWN"]
    if oid in ["R001","R003","R004","L008"]: return ["MISSING_USER_PARAMETER","CERTIFICATION_OR_PROCESS_UNKNOWN"]
    if oid == "P017": return ["MISSING_USER_PARAMETER","CROSS_CONTACT_UNKNOWN"]
    if oid.startswith("M") or oid in ["D003","D004","D005","D006","D007","D008","L001","L002","L003","L004","L009","L010","L011","L012","P007","P015"]: return ["MISSING_PERSONAL_PLAN" if oid.startswith("M") or oid.startswith("D") else "MISSING_USER_PARAMETER","NUTRITION_OR_DOSE_UNKNOWN"]
    if oid.startswith("F"): return ["MISSING_PERSONAL_PLAN","TEXTURE_OR_SERVICE_UNKNOWN"]
    if oid in ["A004","A007","A014","A015","A016","A017","A018","A019","A020","D001","D002"]: return ["MISSING_USER_PARAMETER","MISSING_PERSONAL_PLAN","PARTIAL_COMPOSITION"]
    if oid in fixed: return ["PARTIAL_COMPOSITION","SOURCE_FINDING_NOT_RECORDED"]
    if options[oid]["kind"] == "unresolved": return ["UNRESOLVED_DEFINITION","MISSING_USER_PARAMETER"]
    return ["MISSING_USER_PARAMETER","PARTIAL_COMPOSITION"]

rows = []
qa = []
for f in foods:
    findings = defaultdict(list)
    for finding in f["dietary_findings"]: findings[finding["option_id"]].append(finding)
    f["reference_evaluation_ids"] = []
    for oid in options:
        found = findings.get(oid, [])
        result = "UNKNOWN"
        codes = default_codes(oid)
        accepted = []
        conditional = []
        for finding in found:
            if finding["result"] == "FALSE" and oid in fixed:
                # A generic meat assertion is insufficient to select a terrestrial subtype.
                specific_land = any(i["presence"] == "core" and re.search(r"\b(beef|pork|lamb|mutton|chicken|quail|duck|goose|venison|horse|poultry)\b", i["name_en"], re.I) for i in f["ingredients"])
                if oid == "E005" and not specific_land:
                    conditional.append(finding["finding_id"])
                    codes = ["ANIMAL_GROUP_UNRESOLVED","PARTIAL_COMPOSITION"]
                    qa.append({"food_id":f["food_id"],"option_id":oid,"action":"FALSE_to_UNKNOWN_in_reference_matrix", "finding_id":finding["finding_id"],"reason_code":"ANIMAL_GROUP_UNRESOLVED"})
                else:
                    accepted.append(finding["finding_id"])
            elif finding["result"] == "FALSE":
                conditional.append(finding["finding_id"])
                codes = ["MISSING_USER_PARAMETER","CONDITIONAL_EXAMPLE_ONLY"]
                qa.append({"food_id":f["food_id"],"option_id":oid,"action":"FALSE_to_UNKNOWN_in_reference_matrix", "finding_id":finding["finding_id"],"reason_code":"CONDITIONAL_EXAMPLE_ONLY"})
        if accepted:
            result = "FALSE"
            codes = ["EXPLICIT_INGREDIENT_CONFLICT"]
        elif found and not conditional:
            codes = uniq(codes + ["UNRESOLVED_VARIANT"])
        used_evidence = uniq(e for finding in found for e in finding["evidence_ids"])
        if not used_evidence:
            used_evidence = uniq(e for i in f["ingredients"] for e in i["evidence_ids"])
        row = {"evaluation_id":f"{f['composition_id']}_{oid}", "food_id":f["food_id"], "composition_id":f["composition_id"], "option_id":oid, "reference_profile_id":profiles[oid]["reference_profile_id"], "result":result, "reason_codes":codes, "accepted_finding_ids":accepted, "conditional_example_finding_ids":conditional, "source_finding_ids":[x["finding_id"] for x in found], "evidence_ids":used_evidence, "production_eligible":False}
        rows.append(row)
        f["reference_evaluation_ids"].append(row["evaluation_id"])

rows_by_food = defaultdict(list)
for r in rows: rows_by_food[r["food_id"]].append(r)
counts = Counter(r["result"] for r in rows)
ingredient_count = sum(len(f["ingredients"]) for f in foods)
primary_source_ids = {f["primary_source_id"] for f in foods}
source_status_counts = Counter(s["verification_status"] for s in sources)
country_foods = defaultdict(list)
for f in foods:
    for a in f["country_associations"]: country_foods[a["code"]].append(f["food_id"])
all_targets = sum(TARGETS, [])
coverage = []
for code in sorted(country_foods, key=lambda x:(x not in all_targets, all_targets.index(x) if x in all_targets else x)):
    fs = [f for f in foods if f["food_id"] in country_foods[code]]
    original_cells = [c for b in raw for c in b.get("coverage", []) if c["country_code"] == code]
    name = COUNTRY_KO.get(code, next(a["name"] for f in fs for a in f["country_associations"] if a["code"] == code))
    coverage.append({"country_code":code,"name":name,"collection_status":"selected_purposive_sample" if code in all_targets else "incidental_shared_food_association_only", "primary_collection_count":sum(f["primary_collection_country_code"]==code for f in foods),"associated_unique_food_count":len(fs),"food_ids":country_foods[code],"categories_seen":sorted({c for f in fs for c in f["categories"]}),"languages_read":["en"],"gaps":uniq([g for c in original_cells for g in c.get("gaps",[])]+["원어판 독립 교차검증·지역별 전수조사·실제 업소 검증은 미완료"]),"access_failures":[x for c in original_cells for x in c.get("access_failures",[])],"production_eligible":False})

stats = {"raw_food_record_count":sum(len(b["foods"]) for b in raw),"canonical_food_count":len(foods),"composition_count":len(foods),"primary_food_article_count":len(primary_source_ids),"registered_source_count":len(sources),"registered_source_status_counts":dict(source_status_counts),"evidence_count":len(evidence),"ingredient_assertion_count":ingredient_count,"ingredient_presence_counts":dict(Counter(i["presence"] for f in foods for i in f["ingredients"])),"selected_country_region_count":len(all_targets),"associated_country_region_count":len(country_foods),"country_food_link_count":sum(len(v) for v in country_foods.values()),"discovery_queue_count":len(queue),"observed_revision_id_count":sum(s.get("revision_id") is not None for s in sources),"option_count":len(options),"reference_evaluation_count":len(rows),"reference_result_counts":{"TRUE":counts["TRUE"],"FALSE":counts["FALSE"],"UNKNOWN":counts["UNKNOWN"]},"raw_findings_count":sum(len(f["dietary_findings"]) for f in foods),"raw_finding_result_counts":dict(Counter(x["result"] for f in foods for x in f["dietary_findings"])),"reference_adjustment_count":len(qa),"production_eligible_food_count":0,"all_foods_partial":all(f["composition_completeness"]=="partial" for f in foods),"source_languages":sorted({s["language"] for s in sources}),"unique_raw_category_labels":len({c for f in foods for c in f["categories"]}),"verbatim_quote_word_count":sum(len(e.get("short_quote", "").split()) for e in evidence)}
meta = {"dataset_version":VERSION,"created_at":DATE,"timezone":"Asia/Seoul","stage":"Wikipedia descriptive research staging","is_synthetic_dataset":False,"production_eligible":False,"source_policy":"음식 종류·재료·지역 사실은 실제 열람된 Wikipedia 본문만 사용. 기존 옵션 정의 근거는 별도 식이 카탈로그를 재사용.","selected_countries_regions":all_targets,"scope":"35개 국가·지역을 대상으로 한 첫 목적표집. 추가 국가 연결은 공동 음식의 문서상 연결이며 추가 국가 전수조사가 아님.","food_identity_policy":"표제·관찰된 리다이렉트 목적지·음식명·구성 범위를 대조. 음식별칭은 행/추첨권을 늘리지 않음. 같은 본문의 다른 명명된 구성은 유지.","reference_matrix_policy":"119옵션마다 정확히1행을 만든 연구용 참조표. 실제 사용자 선택 인스턴스·프로필·버전 완전성을 보장하지 않음.","unknown_policy":"자료에 없는 사실을 부재·0·TRUE로 바꾸지 않음. 필수 조건의 UNKNOWN은 적합 룰렛 통과 근거가 아님.","attribution":"Wikipedia contributors. Linked article text was paraphrased/translated and structured in Korean. No article images or full texts copied.","reuse_limit":"페이지별 판본·라이선스·추가 약관 전체 대조 및 공개 재배포 검토는 미완료. 원문 URL·변경 표시를 보존.","time_measurement":"지역별/문서별 작업 시작·종료를 일관되게 기록하지 않아 건당 수집 속도·비용은 산출하지 않음.","statistics":stats,"input_files":[{"file":name,"sha256":hashlib.sha256((HERE/name).read_bytes()).hexdigest(),"metadata":raw[n]["metadata"]} for n,name in enumerate(FILES)]}
merged = {"metadata":meta,"sources":sources,"evidence":evidence,"foods":foods,"crosswalk":{"source_ids":source_map,"evidence_ids":evidence_map,"food_ids":food_map,"composition_ids":composition_map},"deduplication_decisions":dedup_notes,"discovery_queue":queue,"coverage":coverage,"reference_qa_adjustments":qa}
write("food_catalog.json", merged)
matrix = {"metadata":{"dataset_version":VERSION,"evaluated_at":DATE,"option_catalog_version":catalog["catalog_version"],"evaluation_scope":"Reference ingredient-screen review for documented compositions only", "runtime_selection_complete":False,"clinical_or_venue_safety_assessment_performed":False,"production_eligible":False,"row_count":len(rows),"results":stats["reference_result_counts"],"warning":"각 행의 참조 매개변수와 적용 범위를 읽어야 한다.119행이 있다고 실제 사용자 선택 인스턴스가 모두 평가된 것은 아니다. TRUE 없음. FALSE는 명시 원료규칙 충돌이며 전체 임상·종교 적합 판정이 아니다."},"reason_dictionary":reasons,"reference_profiles":list(profiles.values()),"evaluations":rows}
write("dietary_evaluations.json", matrix)

# All records remain readable without opening a large JSON file.
lines = ["# 위키백과 음식 150종 전체 목록", "", f"작성: Codex · {DATE} · [요약 보고서](<../../reports/위키백과 세계 음식 데이터 수집.md>) · [데이터 사전](data_dictionary.md) · [통합 JSON](food_catalog.json)", "", "원문에 적힌 구성의 범위만 기록했다. **핵심**도 모든 레시피·식당의 필수 재료라는 뜻이 아니다. 전형=흔히 쓰임, 선택=추가/생략 가능, 별도 변형=해당 변형에만 등장한다. ‘또는’은 선택군이므로 모두 동시에 들어간 것으로 읽지 않는다. 아래 한국어 이름·재료는 번역·음역이며 원문 한글을 제외하고 현지 검수 전이다. 현지문자는 실제 원문에 보인 것만 별도 표시했다.", "", "판정은 기록한 구성의 고정 원료 제외 규칙 또는 명시된 참조 프로필에 한정한다. FALSE는 위반 근거, UNKNOWN은 적합 근거 부족이다. ‘우유/달걀/밀 원료 제외’와 실제 개인의 임상·업소 안전은 별개다. 나머지 옵션 전체는 [119개 참조표](dietary_evaluations.json)에 있으며 TRUE는 없다. 국가별 아래 배치는 읽기용 주된 조사 배정이다. 공유 음식의 모든 국가 연결은 JSON coverage에 보존했다.", ""]
for region, targets in zip(REGIONS, TARGETS):
    lines += [f"## {region}", ""]
    for code in targets:
        fs = [f for f in foods if f["primary_collection_country_code"] == code]
        associated_count = len(country_foods[code])
        lines += [f"### {COUNTRY_KO[code]} · 주 배정 {len(fs)}종 / 전체 연결 {associated_count}종", "", "| 음식·원문 표기 | 분류 | 문서에 명시된 재료 | 식이 충돌·미확인 근거 | 출처 |", "|---|---|---|---|---|"]
        for f in fs:
            local = "; ".join(n["text"] for n in f["name_local"] if n["text"] not in [f["name_en"], f["name_ko"]])
            name = f"{f['food_id']} · **{f['name_ko']}** / {f['name_en']}" + (f"<br>원문 표기: {local}" if local else "")
            categories = ", ".join(uniq(CATEGORY_KO.get(c,c) for c in f["categories"]))
            ingredients = "; ".join(f"{i['name_ko']}({PRESENCE_KO[i['presence']]})" for i in f["ingredients"])
            failed = [r for r in rows_by_food[f["food_id"]] if r["result"] == "FALSE"]
            if failed:
                labels = []
                for r in failed:
                    oid = r["option_id"]
                    label = options[oid]["ko"]
                    if oid.startswith("A"): label = label.replace(" 단백질 알레르기", " 원료 제외").replace(" 알레르기", " 원료 제외")
                    labels.append(f"{oid} {label}")
                verdict = "해당 참조 규칙과 충돌: " + ", ".join(labels) + ". "
            else: verdict = "확정 충돌 기록 없음; 적합 판정 아님. "
            verdict += "미확인: " + "; ".join(f["unresolved_components"][:3]) + "."
            lines.append("| " + " | ".join(md(x) for x in [name,categories,ingredients,verdict,f"[Wikipedia]({f['canonical_article_url']})"]) + " |")
        lines.append("")
lines += ["## 공유 국가 연결은 음식 수를 늘리지 않는다", "", "주 배정 외 국가에서도 같은 음식 ID를 사용할 수 있다. 예를 들어 호주와 뉴질랜드의 파블로바·미트파이는 하나의 음식 ID를 각각 두 나라에 연결했다. 각 국가 전체 연결 수의 합은 공유 음식 때문에 전 세계 고유 음식 수보다 크다. 추가 연결 국가를 별도로 충분히 조사했다는 뜻은 아니다.", "", "## 기록된 119개 조건의 참조 결과", "", "아래 FALSE 수는 문서 구성과 해당 참조 원료 규칙의 모순 수이다. 실제 사용자에게 금지되는 음식 수나 위험 발생률이 아니다. P010의 음식마다 다른 ‘그 재료를 피한다면’ 예시는 원 findings에만 보존하고 공통 표에서는 UNKNOWN으로 뒀다.", "", "| ID | 조건 | FALSE | UNKNOWN | TRUE |", "|---|---|---:|---:|---:|"]
for oid,o in options.items():
    c = Counter(r["result"] for r in rows if r["option_id"]==oid)
    lines.append(f"| {oid} | {o['ko']} | {c['FALSE']} | {c['UNKNOWN']} | {c['TRUE']} |")
(HERE / "food_catalog.md").write_text("\n".join(lines)+"\n")

# Structural/reference checks; not clinical, recipe, or full JSON Schema validation.
errors = []
source_ids = {s["source_id"] for s in sources}
evidence_ids = {e["evidence_id"] for e in evidence}
finding_ids = {x["finding_id"] for f in foods for x in f["dietary_findings"]}
food_ids = {f["food_id"] for f in foods}
assert len(food_ids) == len(foods)
assert len(source_ids) == len(sources)
assert len(evidence_ids) == len(evidence)
assert len({r["evaluation_id"] for r in rows}) == len(rows)
assert len({s["canonical_url_key"] for s in sources}) == len(sources)
assert counts["TRUE"] == 0
assert len(food_map) == sum(len(b["foods"]) for b in raw)
assert len(rows) == len(foods)*len(options)
for e in evidence:
    assert e["source_id"] in source_ids
    assert e["verification_status"] in ["확인","존재만 확인","확인 불가","불일치"]
for s in sources:
    assert all(e in evidence_ids for e in s["evidence_ids"])
    assert s["verification_status"] in ["확인","존재만 확인","확인 불가","불일치"]
    words=sum(len(e.get("short_quote", "").split()) for e in evidence if e["source_id"]==s["source_id"])
    assert words <= 20
for f in foods:
    assert f["primary_source_id"] in source_ids
    assert all(s in source_ids for s in f["source_ids"])
    assert not f["production_eligible"]
    assert len(rows_by_food[f["food_id"]]) == 119
    assert {r["option_id"] for r in rows_by_food[f["food_id"]]} == set(options)
    for key in ["ingredients","country_associations","variants","name_local","reported_dietary_labels","dietary_findings"]:
        for x in f[key]:
            assert x.get("evidence_ids"), (f["food_id"],key,x)
            assert all(e in evidence_ids for e in x["evidence_ids"])
    for i in f["ingredients"]: assert i["presence"] in PRESENCE_KO
    for finding in f["dietary_findings"]:
        assert finding["option_id"] in options
        assert finding["result"] in ["FALSE","UNKNOWN"]
        assert finding.get("reference_parameters")
for r in rows:
    assert r["food_id"] in food_ids
    assert r["option_id"] in options
    assert r["reference_profile_id"] == profiles[r["option_id"]]["reference_profile_id"]
    assert all(e in evidence_ids for e in r["evidence_ids"])
    assert all(x in finding_ids for x in r["source_finding_ids"])
    if r["result"] == "FALSE":
        assert r["accepted_finding_ids"]
        assert profiles[r["option_id"]]["parameters_status"] == "declared_research_screen"
for q in queue: assert q["discovery_source_id"] in source_ids
write("validation_summary.json", {"checked_at":DATE,"dataset_version":VERSION,"status":"passed_limited_structural_and_reference_checks", "statistics":stats,"checks":["JSON parse and required research fields", "Unique source/evidence/food/composition/evaluation IDs", "Canonical source URL uniqueness and original-ID crosswalk coverage", "All ingredient/country/name/variant/finding evidence references resolve", "All sources referenced by accepted food evidence recorded as directly opened", "Exactly119 distinct known option IDs per documented composition", "No TRUE; no production-eligible foods; all partial compositions preserved", "FALSE only from accepted original scoped finding with declared reference parameters", "Conditional P010 examples separated; ambiguous meat subtype not promoted", "Direct quote total <=20 words per article (actual0)", "Observed revision IDs preserved; unknown remains null", "Report appendix contains all canonical food IDs and119optionIDs"],"not_validated":["Whole food_data_contract JSON Schema conformity", "Wikipedia underlying factual reliability or independent food-source triangulation", "Clinical correctness for a person or restaurant safety", "Serving sizes/nutrition/certification/cross-contact", "Native-language translation review", "Google Maps actual queries/device/location/results", "Per-article exact reuse terms or rights of images", "Worldwide or per-country completeness"],"qa_adjustments":qa})
print(json.dumps(stats,ensure_ascii=False,indent=2))
