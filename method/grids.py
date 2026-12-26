"""Generate cell comparisons. Run with the directory containing original ZIPs."""
from verify import *
import json, itertools
O=Path(__file__).resolve().parents[1]/'data'
samples=[Z1[:,17:],R[:2,10:15],V[:,:4]]
def cell(raw,models):
 return {'raw':raw.tolist(),'models':[v.round(5).tolist() for v in models]}
pools=[compare(T[:5]+alt+T[7:])[0] for alt in ('天命','影铁','璃月','秘法')]
grids=[cell(v,t) for v,t in zip(samples,zip(*pools))]
extra=[]
for g,x,y,w,h,X,Y,ad,sz,k in [
 ('湖北浦',496,311,7,2,503.65,317.59,19.97,19.6,.98),
 ('象科技发展有限',415,347,15,3,426.03,359.53,19.52,19.42,1.01),
 ('公司于',415,392,6,2,425.99,402.18,19.74,19.94,.98),
 ('米哈游',703,680,6,3,711.11,695.77,19.41,19.65,1),
 ('算力合作',604,761,8,3,609.01,772.58,19.14,19.88,.98)]:
 obs=target(a,x,y,w,h)
 sim=k*render(g,X,Y,FA,x,y,w,h,ad,sz)
 print(g,round(rms(obs,sim),2))
 extra.append(dict(label=g,**cell(obs,[sim])))
# Same five internal characters in 120 orders. Hold all geometric parameters fixed.
runs=[]
for chars in itertools.permutations('米哈游天命'):
 text='上海'+''.join(chars)+'科技有限公司'
 r,s,u,v,w=compare(text)[1]
 scores=[rms(Z1,r),rms(R[:2],s[:2]),rms(np.r_[U.ravel(),V.ravel(),W.ravel()],np.r_[u.ravel(),v.ravel(),w.ravel()])]
 runs.append([text[2:7]]+[round(t,5) for t in scores])
for i in (1,2,3):print(sorted(runs,key=lambda x:x[i])[:2])
(O/'permutations.csv').write_text('sequence,D033,D205,D207\n'+'\n'.join(','.join(map(str,v)) for v in runs)+'\n',encoding='utf-8-sig')
(O/'grids.js').write_text('const cells='+json.dumps([grids,extra],ensure_ascii=False)+';\n',encoding='utf8')

