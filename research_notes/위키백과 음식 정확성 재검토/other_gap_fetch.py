import json,sys,re
from pathlib import Path
ROOT=Path(__file__).parent
g={'__file__':str(ROOT/'other_fetch.py')}
exec((ROOT/'other_fetch.py').read_text().split('ms=json.loads')[0].replace("]:break", "]:continue"),g)
spec={13:['akara','ingredients'],17:['hawawshi is','main ingredients'],25:['tamale is','mexico','mexican'],78:['soup','nigeria','egusi'],94:['ghana','cocoyam'],144:['farofa','main ingredients'],165:['morada','peru'],173:['argentina','plata'],207:['australia'],219:['new zealand','fritter','egg'],253:['unripe','curau is'],254:['ingredientes','carne','cebola','alho','farinha'],255:['abará','feijão','camarão'],256:['farinha','sardinha','azeite','ingredientes']}
manifest=json.loads((ROOT/'other_manifest.json').read_text())
out=json.loads((ROOT/'other_observations_additional.json').read_text()) if (ROOT/'other_observations_additional.json').exists() else []
for n in map(int,sys.argv[1:]):
 m=manifest[n-1];_,ob,paras=g['fetch'](m)
 ob['observation_id']='QA_AO_S'+str(305+list(spec).index(n)).zfill(3)
 ob['initial_observation_id']='QA_AO_S'+str(n).zfill(3)
 print('\n###',n,ob['observation_id'],m['url'],ob['http_status'])
 for f in m['foods']:print(f['food_id'],f['name_en'],' | '.join(str(i+1)+':'+a['name_en']+'='+a['presence']for i,a in enumerate(f['ingredients'])))
 selected=set()
 for i,p in enumerate(paras):
  if any(w in p.lower()for w in spec[n]):selected.update([j for j in range(max(0,i-1),min(len(paras),i+2))])
 used=0;shown=[]
 for i in sorted(selected):
  p=paras[i]
  if any(w in p for w in ['Wikipedia:','template','Translation','red links','Archived','retrieved','Retrieved']):continue
  if used+len(p)>5000 and used>250:continue
  print('P'+str(i+1)+':',p);shown.append(i+1);used+=len(p)
 ob['displayed_paragraph_indexes']=shown
 ob['locator']='Supplementary paragraph read: '+','.join(map(str,shown))
 ob['source_read_scope_note']='첫 단일 음식 문서 출력에서 빠진 해당 음식·국가·재료 문단의 보충 열람. 공유 cuisine 문서 재호출 아님.'
 out=[x for x in out if x['observation_id']!=ob['observation_id']]+[ob]
 (ROOT/'other_observations_additional.json').write_text(json.dumps(out,ensure_ascii=False,indent=2))
