"""python audit.py <ZIP目录>   环境与 verify.py 相同。各图独立排名，低误差不等于身份确认。"""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from verify import *
import csv, sys
sys.excepthook=sys.__excepthook__
d=Path(__file__).resolve().parent
names=dict(csv.reader((d/'list.tsv').read_text('utf-8-sig').splitlines(),delimiter='\t'))
group=[n for n in names if len(n)==13]
def save(file,arr):
 with open(d/file,'w',encoding='utf-8-sig',newline='') as f:csv.writer(f).writerows(arr)
def fmt(v):return round(v,4)
def show(vals,m=6):
 for i in range(len(next(iter(vals.values())))):
  ranked=sorted(vals,key=lambda n: vals[n][i])
  print(i,[(n,fmt(vals[n][i])) for n in ranked[:m]],flush=True)
# 只在相同长度组使用完全一致的版式，D033 的第二行也参与，不截掉差异字。
obs=[np.r_[Z1.ravel(),Z2[:4].ravel()],R[:2].ravel(),np.r_[U.ravel(),V.ravel(),W.ravel()]]
values={}
for n in group:
 r,s,u,v,w=compare(n)[1]
 rr=match(n[7:],Z2,B2,params=q)
 values[n]=[rms(o,f) for o,f in zip(obs,[np.r_[r.ravel(),rr[:4].ravel()],s[:2].ravel(),np.r_[u.ravel(),v.ravel(),w.ravel()]])]
show(values)
save('same-length.csv',[['名称','对照来源','D033','D205','D207']]+[[n,names[n],*map(fmt,values[n])] for n in sorted(group,key=lambda n:values[n][2])])
# D205 以外不对异长度作排名。D205 居中模拟，取同一窗口。异长度前后截断或空白可能产生系统偏差。
shift={}
for n in names:
 xx=608.3+(13-len(n))*19.59/2
 shift[n]=[rms(R[:2],.96*render(n,xx,275.6,FA,604,266,28,2,19.59,20))]
show(shift)
save('center-test.csv',[['名称','字数','对照来源','D205居中敏感性']] + [[n,len(n),names[n],fmt(shift[n][0])] for n in sorted(names,key=lambda n:shift[n])])
