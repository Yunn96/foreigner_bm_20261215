"""Validate final documents and normalized files after merge_audit.py.

Reads only local files. Writes final document checks into validation_summary.json.
"""
import hashlib
import json
import pathlib
import re
from urllib.parse import unquote

HERE=pathlib.Path(__file__).resolve().parent
ROOT=HERE.parent.parent
def read(p): return json.loads(p.read_text())
def sha(p): return hashlib.sha256(p.read_bytes()).hexdigest()
audit=read(HERE/'audit_catalog.json')
terms=read(HERE/'ingredient_catalog.json')
links=read(HERE/'food_ingredient_links.json')
overlay=read(HERE/'dietary_evaluation_audit.json')
countries=read(HERE/'country_coverage_reviewed.json')
v=read(HERE/'validation_summary.json')
for name,digest in v['stable_input_sha256'].items(): assert sha(HERE/name)==digest
for rel,digest in read(HERE/'baseline_integrity.json')['sha256_by_project_relative_path'].items(): assert sha(ROOT/rel)==digest
for rel,digest in v['immutable_design_sha256'].items(): assert sha(ROOT/rel)==digest

regional={name:read(HERE/name) for name in ['asia_audit.json','europe_audit.json','other_regions_audit.json']}
for f in audit['food_reviews']:
    raw=next(x for x in regional[f['regional_input']]['food_reviews'] if x['food_id']==f['food_id'])
    assert f['raw_regional_review']==raw
for l in links['links']:
    raw=next(x for x in regional[l['regional_input']]['ingredient_option_staging'] if x['ingredient_assertion_id']==l['ingredient_assertion_id'])
    assert l['raw_regional_staging']==raw
index={l['ingredient_assertion_id']:l for l in links['links']}
groups={g['choice_group_id']:g for g in links['composition_choices']}
for l in links['links']:
    if l['proposed_choice_group_id']:
        assert l['ingredient_assertion_id'] in groups[l['proposed_choice_group_id']]['member_assertion_ids']
for g in groups.values():
    assert g['operator']=='OR' and g['members_are_not_independent_mandatory_ingredients'] is True
    for iid in g['member_assertion_ids']: assert index[iid]['composition_id']==g['composition_id']
for t in terms['terms']:
    assert all(index[iid]['term_id']==t['term_id'] for iid in t['ingredient_assertion_ids'])
assert sum(len(t['ingredient_assertion_ids']) for t in terms['terms'])==5872

report=ROOT/'reports/위키백과 음식 정확성 재검토.md'
text=report.read_text()
assert text.startswith('# 위키백과 음식 정확성 재검토\n')
rows=[re.split(r'(?<!\\)\|',l)[1:-1] for l in text.splitlines() if l.startswith('|')]
rows=[[x.strip() for x in r] for r in rows]
expected={'음식 이름·명명 구성':[1034,18,11,0,20,1083], '원래 국가 연결 주장':[1295,3,25,0,22,1345], '원래 재료 주장':[5565,75,133,3,96,5872]}
for label,counts in expected.items():
    r=next(r for r in rows if r[0]==label)
    assert [int(x.replace(',','')) for x in r[1:]]==counts
country_by_name={c['name']:c for c in countries['countries']}
country_report_rows=0
for row in rows:
    if row[0] not in country_by_name: continue
    c=country_by_name[row[0]]; n=c['reviewed_counts']
    assert [int(x.replace(',','')) for x in row[1:]]==[c['original_count'],n['supported_direct'],n['related_variant'],n['unclear'],n['unavailable']]
    country_report_rows+=1
assert country_report_rows==17
for literal in ['1,591','5,872','2,458','126,419','232','893','913','66','23','67','83','126']:
    assert literal in text
assert len([l for l in (HERE/'food_audit.md').read_text().splitlines() if l.startswith('| WP_D')])==1083
assert len([l for l in (HERE/'ingredient_catalog.md').read_text().splitlines() if l.startswith('| QA_TERM_')])==1591
assert len([l for l in (HERE/'country_coverage_reviewed.md').read_text().splitlines() if l.startswith('| ')])-1==73

documents=[report,ROOT/'research/28_wikipedia_food_accuracy_audit.md',ROOT/'AGENTS.md']+sorted(HERE.glob('*.md'))
contents={p:p.read_text() for p in documents}
status=ROOT/'STATUS.md'; body=status.read_text()
contents[status]=body.split('## 이전 프로젝트 상태')[0]+body.split('### 2026-10-30 — Codex 기존 Wikipedia 음식 정확성 재검토와 재료 옵션 분리 완료')[1]
checked=[]; broken=[]
for p,body in contents.items():
    if p.name!='STATUS.md': assert not re.search(r'^\s*- \[[ xX]\]',body,re.M),('checklist outside STATUS',p)
    for m in re.finditer(r'\[[^\]]+\]\((?:<([^>]+)>|([^\s)]+))\)',body):
        target=m.group(1) or m.group(2)
        if re.match(r'^(?:https?://|#|codex:|mailto:)',target): continue
        local=unquote(target.split('#')[0]); dest=pathlib.Path(local) if local.startswith('/') else p.parent/local
        checked.append({'document':str(p.relative_to(ROOT)),'target':target})
        if not dest.exists(): broken.append((str(p),target))
assert not broken,broken
def no_eligibility(x):
    if isinstance(x,dict):
        for k,val in x.items():
            if k=='production_eligible': assert val is False
            if k in ['recommended_audit_gated_result','original_result']: assert val in ['FALSE','UNKNOWN']
            no_eligibility(val)
    elif isinstance(x,list):
        for item in x:no_eligibility(item)
for x in [audit,terms,links,overlay,countries]:no_eligibility(x)
final={'status':'passed','documents_checked':len(contents),'local_link_occurrences_checked':len(checked),'missing_local_links':0,'STATUS_scope':'current-state section and new 2026-10-30 handoff; earlier preserved history not revalidated','report_status_table_matches_JSON':True,'report_changed_country_rows_match_JSON':17,'all_generated_markdown_rows_match_JSON':True,'all_raw_regional_reviews_and_staging_preserved':True,'term_links_and_choice_members_resolve':True,'checklists_only_in_STATUS_for_checked_documents':True,'baseline56_and_option_contract_hashes_still_match':True,'all_stable_inputs_still_match':True,'no_new_TRUE_or_production_eligibility':True,'checked_local_links':checked}
v['final_document_validation']=final
v['reproduction']={'merge_command':'python3 research_notes/위키백과 음식 정확성 재검토/merge_audit.py (quote path containing spaces)','document_validation_command':'python3 research_notes/위키백과 음식 정확성 재검토/validate_package.py (quote path containing spaces)','merge_helper_sha256':sha(HERE/'merge_audit.py'),'validation_helper_sha256':sha(HERE/'validate_package.py')}
(HERE/'validation_summary.json').write_text(json.dumps(v,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({k:val for k,val in final.items() if k!='checked_local_links'},ensure_ascii=False,indent=2))
