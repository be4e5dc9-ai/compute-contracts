"""Offline checks. Requires only Python 3 and the published repository."""
import csv, math, json
from pathlib import Path
from decimal import Decimal
d=Path(__file__).resolve().parents[1]/'data'
def read(name):
 with (d/(name+'.csv')).open(encoding='utf-8-sig') as stream:
  return list(csv.reader(stream))[1:]
m,l,s,n,perms=map(read,['manifest','ledger','servers','network','permutations'])
assert [len(x) for x in [m,l,s,n,perms]]==[141,63,21,54,120]
previews=json.loads((d/'previews.js').read_text('utf8').split('=',1)[1].strip().rstrip(';'))
assert set(previews)=={r[0] for r in m}
for ident,_,_,_,_,first,*rest in m:
 images=previews[ident]
 assert images and images[0]==previews[first][0]
 assert all(f.startswith('assets/') and (d.parent/f).is_file() for f in images)
print('Image excerpts checked for',len(previews),'documents')
assert len(set(row[4] for row in m))==123
assert all(min(perms,key=lambda r:float(r[i]))[0]=='米哈游天命' for i in (1,2,3))
assert len([row for row in l if 'HT-20260430-0005' in row[6]])==20
assert sum(row[5]=='5829600000.00' for row in l)==8
codes=set()
for i,row in enumerate(s):
 key=row[2]
 assert any(t[2]==key and Decimal(t[5])==Decimal(row[9]) for t in l)
 part=set(range(int(row[6][3:]),int(row[7][3:])+1))
 if i==18:part.add(11001)
 assert len(part)==int(row[8]) and not (codes & part)
 codes.update(part)
assert len(codes)==1713
assert sum(int(r[8]) for r in s[:12])==1024
assert sum(Decimal(r[9]) for r in s[:12])==Decimal('6761600000')
assert sum(int(r[7]) for r in n if '9867-128DH' in r[4])==928
assert 16*12000000+48*13000000==816000000
arr=json.loads((d/'grids.js').read_text('utf8').split('=',1)[1].strip().rstrip(';'))
def flat(rows):return [v for row in rows for v in row]
def score(a,b):return round(math.sqrt(sum((i-j)**2 for i,j in zip(flat(a),flat(b)))/len(flat(a))),2)
out=[[score(cell['raw'],g) for g in cell['models']] for cell in arr[0]]
assert out==[[14.36,31.56,32.86,31.46],[3.62,10.33,11.54,9.26],[2.76,20.12,22.85,18.79]]
print('Rows D033, D205, D207. Columns Tianming, Yingtie, Liyue, Mifa.',out)
# Use the pledge amount, not the separate equipment valuation. D046 splits
# D016 into 0024 and 0025. Count only the YZS10xxx range in the latter.
pledges={r[0]:Decimal(r[5]) for r in l if r[4]=='质押财产价值'}
checks=read('pledge-check')
assert [r[0] for r in checks]==['D016','D030','D107','D003']
def span(r):
 return int(r[7][3:])-int(r[6][3:])+1
for row,count,exclude in zip(checks,[span(s[18]),span(s[19]),1024,1024],[111000000,0,0,0]):
 gross=pledges[row[0]]
 net=gross-exclude
 assert list(map(Decimal,row[2:]))==[gross,exclude,net,count,net/count,net/count/60]
assert [int(r[-1]) for r in checks]==[170000,170000,160000,131000]
assert sum(int(r[4]) for r in checks[:2])==1305600000
assert [sum(int(r[8]) for r in s[:10] if Decimal(r[10])==v) for v in (580,600,680)]==[256,184,472]
assert span(s[18])+span(s[19])+sum(int(r[8]) for r in s[12:14])==312
assert sum(int(r[8]) for r in s[14:16])==192
assert sum(int(r[8]) for r in s[12:18])==528
assert len(set(r[4] for r in read('hk-filings')))==11
print('Conditional monthly amounts in CNY per asset ID:',[r[-1] for r in checks])
from expanded.build import build
assert build()==(d/'fit.js').read_text('utf8')
assert pledges['D029']*8/10-Decimal('1075015503.19')==Decimal('184496.81')
assert pledges['D203']/60/32==660000
print('All internal checks passed. They do not establish real-world identities.')
