"""Regenerate the searchable local dataset after audit.py, refit.py and transfer.py."""
import json, csv
from pathlib import Path
d=Path(__file__).resolve().parent
def rows(name):
 with (d/(name+'.csv')).open(encoding='utf-8-sig') as f:
  return list(csv.reader(f))[1:]
def build():
 stats={r[0]:[float(z) for z in r[2:]] for r in rows('same-length')}
 for n,a,b in rows('refit'):stats[n].extend([float(a),float(b)])
 items=[[n,float(v),*stats.get(n,[])] for v,n,_ in rows('transfer')]
 assert len({n[0] for n in items})==1392 and sum(len(n)==7 for n in items)==171
 assert len(rows('short'))==6138
 for i in range(1,7):
  assert min((r for r in items if len(r)>i),key=lambda r:r[i])[0]=='上海米哈游天命科技有限公司'
 return 'const fitRows='+json.dumps(items,ensure_ascii=False,separators=(',',':'))+';\n'
if __name__=='__main__':
 (d.parent.parent/'data/fit.js').write_bytes(build().encode())
