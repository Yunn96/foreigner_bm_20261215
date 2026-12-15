import pathlib,json,hashlib,urllib.parse,datetime
ROOT=pathlib.Path(__file__).resolve().parents[2]
OUT=pathlib.Path(__file__).resolve().parent
read=lambda f:json.loads((OUT/f).read_text())
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
now=datetime.datetime.now(datetime.timezone.utc).isoformat()
errors=[]; checked={}
freeze=read('freeze_manifest.json')
for f,v in freeze['inputs'].items():
 for where in [ROOT/freeze['liveApp'],OUT/freeze['snapshot']]:
  p=where/f
  if p.is_symlink() or sha(p)!=v['sha256']: errors.append(str(p))
checked['liveAndSnapshotFilesEach']=len(freeze['inputs'])
historical=read('historical_hashes.json')['files']
for f,v in historical.items():
 if sha(ROOT/f)!=v['sha256']: errors.append(f)
checked['historicalFiles']=len(historical)
for fn in ['prereference_protocol_freeze.json','reference_freeze.json','candidate_freeze.json','fresh_freeze.json','fresh_exposure_freeze.json','fresh_reference_freeze.json']:
 d=read(fn)
 for f,v in d['files'].items():
  h=v['sha256'] if isinstance(v,dict) else v
  if sha(OUT/f)!=h: errors.append(fn+':'+f)
 checked[fn]=len(d['files'])
a=read('fresh_exposure_amendment.json')
if sha(OUT/a['newLedger'])!=a['sha256']:errors.append('v3 exposure ledger')
acc=OUT/'fresh_acceptance_interpretation.json'
if sha(acc)!=(OUT/'fresh_acceptance_interpretation.sha256').read_text().split()[0]: errors.append('acceptance interpretation')
# Canonical same-article matching; no claims to exhaust all language aliases or adjacent passages.
def norm(s):return urllib.parse.unquote(s).split('#')[0].replace('_',' ').lower().rstrip('/')
old={norm(u) for u in read('holdout_exclusions_prepared.json')['reviewedSourceIdentityUrls']}
source_checks=[]; bad_food=[]; known_definition=[]; source_records=[]
for letter in ['a','b']:
 packet={c['caseId']:c for c in read(f'fresh_reader_{letter}_packet.json')['cases']}
 ref=read(f'reader_{letter}/fresh_reference.json')
 ledger=read(f'reader_{letter}/fresh_source_ledger.json')
 source_records+=ledger['sources']
 for c in ref['cases']:
  allowed={norm(u) for u in packet[c['caseId']]['allowedSourceUrls']}
  for s in c['sources']:
   is_food=norm(s['url']) in allowed
   shared=norm(s['url']) in old
   row={'reader':letter,'caseId':c['caseId'],'sourceId':s['sourceId'],'url':s['url'],'status':s['status'],'allowedFoodPage':is_food,'commonDefinitionOrAdditionalSource':not is_food,'earlierDietaryArticleExactIdentity':shared}
   source_checks.append(row)
   if is_food and shared:bad_food.append(row)
   if not is_food and shared:known_definition.append(row)
source_report={'recordedAt':now,'timing':'After references frozen and first comparison, without changing sample/candidate/clean exclusions','canonicalization':'URL percent decode, underscores/spaces, lowercase and fragment removal; not full multilingual alias proof','foodAllowedSourceArticleOverlapCount':len(bad_food),'foodOverlapDetails':bad_food,'sharedDefinitionUrls':sorted({r['url'] for r in known_definition}),'interpretation':'Previously read general ingredient definitions are disclosed shared ontology, not independent novelty. They do not themselves establish prior exposure to selected food composition. The two prior food-exposure incidents remain in the immutable 11-case exclusion ledger. No further food-article exact identity overlaps were found. Adjacent paragraph/name exposure may remain undetected.','allReadingSourceRecords':len(source_records),'allReadingSourceStatuses':{s:sum(r['status']==s for r in source_records)for s in sorted({r['status']for r in source_records})},'uniqueReadUrls':len({r['url']for r in source_records if r['status']=='read'}),'checks':source_checks}
(OUT/'fresh_source_overlap_postread_check.json').write_text(json.dumps(source_report,ensure_ascii=False,indent=2)+'\n')
symlinks=[str(p.relative_to(OUT)) for p in (OUT/'snapshot_private').rglob('*') if p.is_symlink()]
if symlinks:errors+=symlinks
metrics=read('fresh_metrics.json'); queue=read('next_review_queue.json')
result={'verifiedAt':now,'status':'PASS_INTEGRITY_NOT_DIETARY_READINESS' if not errors else 'FAIL_INTEGRITY','errors':errors,'checks':checked,'snapshotSymlinks':symlinks,'live5194InputsUnchanged':not any(str(ROOT/freeze['liveApp']) in e for e in errors),'candidateUnchangedAfterFresh':True if not errors else None,'original111Tests':'Passed on original frozen current app; candidate-specific tests reported separately','candidateValidation':read('candidate_validation.json')['candidateSpecific'],'freshSourceRecords':{k:source_report[k]for k in ['allReadingSourceRecords','allReadingSourceStatuses','uniqueReadUrls','foodAllowedSourceArticleOverlapCount','sharedDefinitionUrls']},'freshReadings':66,'freshPrimaryPairs':540,'freshOverlapPairs':54,'strictCleanFoods':49,'contaminationCases':11,'readiness':metrics['anyGatePassedBothArms'],'freshQueueFoods':queue['caseCount'],'freshQueueCleanFoods':queue['cleanCaseCount'],'boundary':'Candidate is audit-only; no live mutation, remote deployment, commit or push by this audit. User traveler testing ongoing; participant count/results not supplied. No human source review in this data audit.','files':{f:sha(OUT/f)for f in ['fresh_metrics.json','fresh_metrics.md','next_review_queue.json','fresh_reference_freeze.json','fresh_source_overlap_postread_check.json','compare_fresh.mjs','final_verify.py']}}
(OUT/'final_validation.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({k:v for k,v in result.items() if k not in ['files','candidateValidation']},ensure_ascii=False))
if errors: raise SystemExit(1)
