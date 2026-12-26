"""Windows. python check.py E:/xc 比对原始附件，不写入原件。"""
from pathlib import Path
import sys,hashlib,csv,functools,cv2
import numpy as np
from PIL import Image
here=Path(__file__).resolve().parent
import zipfile,io
with (here.parents[1]/'data/manifest.csv').open(encoding='utf-8-sig') as f:
 records={r['ref']:r for r in csv.DictReader(f)}
def read(z,i):
 r=records[f'D{i}']
 buf=z.read(r['registration'][3:]+'/'+r['file'])
 assert hashlib.sha256(buf).hexdigest()==r['sha256']
 return 255.-np.array(Image.open(io.BytesIO(buf)).convert('L'),float)
with zipfile.ZipFile(Path(sys.argv[1])/'本页所有登记证明文件及相关附件 (2).zip') as z:
 a,c,b=[read(z,i) for i in (205,206,207)]

raw={str((i+1)%10):a[222+43*i:237+43*i,1091:1101] for i in range(10)}
bold={'2':c[213:229,722:732],'3':c[213:229,712:722],'4':c[171:187,836:846]}
def bands(q):
 return np.stack([p.sum(0) for p in np.split(q,[q.shape[0]-10,q.shape[0]-1])])/81
d={k:bands(q) for k,q in raw.items()}
r={k:bands(q) for k,q in bold.items()}
def scale(keys):
 h,j=[np.array([m[k].sum(1) for k in keys]) for m in (d,r)]
 return ((h*j).sum(0)/(h*h).sum(0))[:,None]

# 每个色块只取未被边缘截断的中部像素，底排可见至 y=231。
def sample(z,x,ys):
 return np.array([[np.median(z[y:y+h,j+1:j+8]) for j in range(x,x+27,9)] for y,h in ys])
ref=sample(c,622,[(214,4),(220,7),(228,4)])
def sim(n,xx,adv,keys="234",exact=False):
 pred=np.zeros((3,100))
 for i,k in enumerate(str(n)):
  x=xx+adv*i-590
  pred[:,x:x+10]+=r[k] if exact and k in r else d[k]*scale(keys)
 return pred[:,32:59].reshape(3,3,9).sum(2)
def scores(n,keys="234",exact=False,rows=3,ob=ref):
 return min((round(float(np.mean((sim(n,x,adv,keys,exact)[:rows]-ob[:rows])**2)**.5),4),x,adv) for x in (range(621,626) if n<100 else range(616,624)) for adv in [9,10])
def out(name,head,rows):
 with (here/name).open('w',encoding='utf-8-sig',newline='') as f:
  w=csv.writer(f,lineterminator='\n');w.writerow(head);w.writerows(rows)
if __name__=='__main__':
 print('D206',ref,'scale',scale("234").ravel())
 rows=sorted([(*scores(n),n,scores(n,exact=True)[0],scores(n,rows=2)[0]) for n in range(10,1000)])
 print(rows[:6])
 out('D206.csv',['主模型RMSE','起点x','字距','候选台数','可用粗体替换RMSE','只看前两排RMSE'],rows)
 for k in ['2','3','4','23','24','34','234']:
  print(k,sorted((scores(n,k)[0],n) for n in range(10,100))[:2])
 hold=sim(32,623,10,exact=True)
 print('可见32重采样，用4校正',sorted((scores(n,'4',ob=hold)[0],n)for n in range(10,100))[:3])

import freetype as ft

@functools.lru_cache(None)
def face(font):
 return ft.Face('C:/Windows/Fonts/'+font)
def pr(d,sz,flag,font='simsun.ttc',wid=0):
 f=face(font)
 f.set_pixel_sizes(wid,sz)
 f.load_char(d,ft.FT_LOAD_RENDER|flag|ft.FT_LOAD_NO_BITMAP)
 g=f.glyph.bitmap
 q=np.array(g.buffer).reshape((g.rows,g.pitch))[:,:g.width]
 if flag&ft.FT_LOAD_TARGET_LCD==ft.FT_LOAD_TARGET_LCD:q=q.reshape(q.shape[0],-1,3).mean(2)
 return q
flags=[0,ft.FT_LOAD_TARGET_LIGHT,ft.FT_LOAD_TARGET_LCD,ft.FT_LOAD_NO_HINTING,ft.FT_LOAD_FORCE_AUTOHINT]

t=sample(b,813,[(152,7),(161,7)])

def grids(q,adv=11,xbase=816):
 ps=np.zeros((2,10,2,27))
 for di in range(10):
  a=q[str(di)]
  if a.shape[0]!=16:a=cv2.resize(a.astype(float),(a.shape[1],16),interpolation=cv2.INTER_LINEAR)
  for k in [0,1]:
   x=xbase-813+adv*k
   if x<0 or x+a.shape[1]>27:return np.full((100,2,3),np.inf)
   ps[k,di,0,x:x+a.shape[1]]=a[:9].sum(0)/81
   ps[k,di,1,x:x+a.shape[1]]=a[9:].sum(0)/81
 r=ps.reshape(2,10,2,3,9).sum(-1)
 return (r[0,:,None]+r[1,None,:]).reshape(100,2,3)

if __name__=='__main__':
 print('D207',t,'freetype',ft.version())
 sets=[]
 for flag in [2,65536,32,0,196608]:
  q={str(i):pr(str(i),23,flag) for i in range(10)}
  col=np.min([np.sqrt(np.mean((grids(q,11,x)-t)**2,axis=(1,2))) for x in [816,817,818,819]],axis=0)
  print(flag,[(i,round(float(col[i]),3))for i in sorted(range(10,100),key=lambda i:col[i])[:3]],[(j,round(float(col[j]),3))for j in (22,33,66)])
  sets.append(col)
 out('D207.csv',['候选月价万元','无提示','轻提示','自动提示','默认','LCD'],[[i,*[round(float(arr[i]),4)for arr in sets]]for i in sorted(range(10,100),key=lambda i:sets[0][i])])
