"""python refit.py <ZIP目录>. Continuous ink area via bilinear interpolation of cumulative glyph rasters."""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from verify import *
import csv
from scipy.optimize import minimize
cv2.setNumThreads(1)
d=Path(__file__).resolve().parent
group=[s.split('\t')[0] for s in (d/'list.tsv').read_text('utf8').splitlines() if len(s.split('\t')[0])==13]
@functools.lru_cache(None)
def area(c,font):
    return cv2.integral(gl(c,font),sdepth=cv2.CV_32F)
@functools.lru_cache(None)
def line(chars,font,x,y,mode):
 ob,X,Y,adv,size,k=[(R[:2],608.3,275.6,19.59,20,.96),(U,344,591.25,19.4,20.3,1.06),(V,343.4,620.3,19.45,20.3,1.10),(W,363.15,649.2,19.63,21,1.05)][mode]
 h,w=ob.shape
 idx=np.arange(len(chars))[:,None]
 atlas=np.hstack([area(c,font) for c in chars])
 grid=(x-.5+np.arange(w+1)*9).astype(float)[None,:]
 rows=(y-.5+np.arange(h+1)*9).astype(float)[None,:]
 def err(z):
  xx,yy,step,sz,alpha=z
  scale=200/sz
  xs=np.clip(120+(grid-xx-step*idx)*scale,0,240)+idx*241
  ys=np.clip(120+(rows-yy)*scale,0,240)
  coords=[np.ascontiguousarray(m.reshape(-1,h+1),dtype=np.float32) for m in np.broadcast_arrays(xs[:,:,None],ys[None,:,:])]
  ink=cv2.remap(atlas,*coords,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE).reshape(len(chars),w+1,h+1).sum(0).T
  pred=(ink[1:,1:]-ink[:-1,1:]-ink[1:,:-1]+ink[:-1,:-1])*(alpha/(9*scale)**2)
  return rms(ob,pred)
 bounds=[(X-3,X+3),(Y-3,Y+3),(19.2,19.9),(18,21.5),(.7,1.45)]
 start=[X,Y,adv,size,k]
 return min([err(start)]+[minimize(err,[X+dx,Y,adv,size,k],method='Powell',bounds=bounds,options={'maxiter':7,'xtol':.015,'ftol':.001}).fun for dx in [-1,0,1]])
def optimize(n):
 e=[line(n,FA,604,266,0),line(n[:5],S,336,583,1),line(n[5:10],S,336,610,2),line(n[10:],S,354,637,3)]
 return [e[0],np.sqrt(np.average(np.square(e[1:]),weights=[U.size,V.size,W.size]))]
with open(d/'refit.csv','w',encoding='utf-8-sig',newline='') as out:
 w=csv.writer(out);w.writerow(['名称','D205整行重拟合','D207三行分别重拟合'])
 for j,n in enumerate(group):
  score=optimize(n);w.writerow([n,*[round(v,4) for v in score]]);out.flush()
  if j%20==0 or '米哈游' in n:print(j,n,score,flush=True)
