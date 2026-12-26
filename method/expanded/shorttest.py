import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from verify import *
import csv
base=Path(__file__).resolve().parent
terms=[t.split('\t')[0] for t in (base/'list.tsv').read_text('utf8').splitlines()]
# Compare contiguous 3-character fragments to both masked short references, using fixed previously published coordinates.
triples=sorted({n[i:i+3] for n in terms for i in range(len(n)-2)})
docs=[(a,703,689,711,695.7,FA,1),(b,93,628,99.8,634.4,S,1.09)]
sh=[]
for z,x,y,X,Y,font,k in docs:
 ob=target(z,x,y,6,2)
 @functools.lru_cache(None)
 def patch(c,i):
  return k*render(c,X+i*19.5,Y,font,x,y,6,2,19.5,20)
 errors={s:rms(ob,sum(patch(c,i) for i,c in enumerate(s))) for s in triples}
 sh.append(errors)
 print(len(triples),sorted(errors.items(),key=lambda t:t[1])[:5],flush=True)
with open(base/'short.csv','w',encoding='utf-8-sig',newline='') as f:
 wr=csv.writer(f);wr.writerow(['连续三字对照（非核定简称）','D205','D207'])
 for k0 in sorted(triples,key=sh[1].get):wr.writerow([k0]+[round(e[k0],4) for e in sh])
