import sys,json,subprocess,re,hashlib,time
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
ROOT=Path(__file__).parent
class Parse(HTMLParser):
 def __init__(self):super().__init__();self.parts=[];self.skip=0;self.active=False;self.depth=0;self.line=''
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag in ['script','style']:self.skip+=1
  if tag in ['p','li','tr','h2','h3','h4']:self.flush()
  if 'mw-parser-output' in a.get('class',''):self.active=True
 def handle_endtag(self,tag):
  if tag in ['script','style']:self.skip=max(0,self.skip-1)
  if tag in ['p','li','tr','h2','h3','h4']:self.flush()
 def handle_data(self,data):
  if self.active and not self.skip:self.line+=' '+data
 def flush(self):
  s=re.sub(r'\s+',' ',self.line).strip();self.line=''
  if s:self.parts.append(s)
def fetch(m):
 r=subprocess.run(['curl','-sS','-L','--max-time','30','-w','\n%{http_code}\n%{url_effective}',m['url']],capture_output=True,text=True)
 raw=r.stdout;ss=raw.rsplit('\n',2);html=ss[0];status=ss[1] if len(ss)>2 else None;url=ss[2] if len(ss)>2 else m['url'];p=Parse();p.feed(html);p.flush()
 rev=re.search(r'"wgRevisionId":(\d+)',html) or re.search(r'oldid=(\d+)',html)
 title=re.search(r'<title>(.*?)</title>',html,re.S)
 paras=[]
 for line in p.parts:
  if line in ['References','References [ edit ]','External links','External links [ edit ]','See also','See also [ edit ]']:break
  if not re.search(r'^(Jump to|From Wikipedia|Contents|Navigation|Retrieved from)',line):paras.append(line)
 ob={'observation_id':'QA_AO_S'+str(m['n']).zfill(3),'original_source_id':m['source_id'],'url':m['url'],'resolved_url':url,'date':'2026-10-30','status':'body_fetched_pending_read' if status=='200' and paras else 'unavailable','http_status':status,'observed_revision':rev.group(1) if rev else None,'title':title.group(1) if title else None,'locator':None,'paraphrase_ko':'공개 Wikipedia HTML 응답 수신. 아직 의미 검토 확인은 별도 식품별 기록에만 부여한다.','body_sha256':hashlib.sha256(html.encode()).hexdigest(),'error':r.stderr[:300] if r.stderr else None}
 return m,ob,paras
ms=json.loads((ROOT/'other_manifest.json').read_text());lo=int(sys.argv[1]);hi=int(sys.argv[2]);obs=json.loads((ROOT/'other_observations.json').read_text()) if (ROOT/'other_observations.json').exists() else []
obs={x['observation_id']:x for x in obs}
with ThreadPoolExecutor(max_workers=1) as pool:
 for m,ob,p in pool.map(fetch,[x for x in ms if lo<=x['n']<=hi]):
  obs[ob['observation_id']]=ob
  print('\n###',m['n'],m['url'],ob['http_status'],'REV',ob['observed_revision'])
  for f in m['foods']:print(f['food_id'],f['name_en'],','.join(c['code'] for c in f['country_associations']),' | '.join(str(i+1)+':'+a['name_en']+'='+a['presence'] for i,a in enumerate(f['ingredients'])))
  limit=int(sys.argv[3]) if len(sys.argv)>3 else 5000
  if len(m['foods'])>2:
   selected=[]
   for f in m['foods']:
    name=re.sub(r'\s*\(.*','',f['name_en']).split(' / ')[0].lower()
    words=name.split()
    matches=[(i,s) for i,s in enumerate(p) if name in s.lower()]
    if not matches:matches=[(i,s) for i,s in enumerate(p) if words and words[0] in s.lower()]
    selected+=matches[:3]
   selected=sorted(set(selected))
  else:
   # Display complete paragraphs; selection is retrieval scope, never verification.
   toks=set(re.findall(r'[a-z]{4,}', ' '.join(a['name_en'] for f in m['foods'] for a in f['ingredients'])))
   matches=[(i,s) for i,s in enumerate(p) if i<13 or sum(t in s.lower() for t in toks)>=2]
   selected=matches
  used=0; shown=[]
  for i,s in selected:
   if s=='[ edit ]' or 'template' in s.lower() or 'machine-translated' in s.lower() or 'Learn how and when' in s or 'translations' in s or s=='Part of a series on' or 'View a machine-' in s:continue
   if len(s)<30 and not re.search(r'^(Place of origin|Main ingredients|Type |Associated cuisine)',s):continue
   if used+len(s)>limit and used>300:continue
   print('P'+str(i+1)+':',s);used+=len(s);shown.append(i+1)
  ob['displayed_paragraph_indexes']=shown
  ob['source_read_scope_note']='출력된 문단만 의미 대조 범위. HTML 수신 전체가 전수 열람은 아님.'
  (ROOT/'other_observations.json').write_text(json.dumps(list(obs.values()),ensure_ascii=False,indent=2))
