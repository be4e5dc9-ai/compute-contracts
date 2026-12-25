"""东阳光云智算  |  复核指定公司名称与三个附件的色块是否匹配
在 Windows 下执行 python verify.py 原包目录。使用 Pillow、numpy、opencv-python、scipy
及 Windows 字体 simfang.ttf、STFANGSO.TTF、simsun.ttc。只读三个原件，无网络访问。
这项测试依赖指定的候选、字体、版式和采样方式，误差不代表身份概率。
"""
from pathlib import Path
import sys, io, zipfile, hashlib
import numpy as np
from PIL import Image, ImageFont, ImageDraw
import cv2, functools
from scipy.optimize import differential_evolution
root=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).resolve().parent
def original(pack,member):
    suffix='' if not pack else f' ({pack})'
    if len(sys.argv)!=2: raise SystemExit('python verify.py <ZIP folder>')
    with zipfile.ZipFile(root/('本页所有登记证明文件及相关附件'+suffix+'.zip')) as z:
        data=z.read(member)
    print(member,hashlib.sha256(data).hexdigest())
    return Image.open(io.BytesIO(data)).convert('L')
im=np.array(original(0,'50001034888900000159/质押物清单.jpg').crop((260,550,2810,1330)),float)
a=255.-np.array(original(2,'50001631993400000159/租赁物清单1.jpg'),float)
b=255.-np.array(original(2,'50001632097000000136/应收账款质押清单.jpg'),float)
@functools.lru_cache(None)
def gl(c,font):
 f=ImageFont.truetype('C:/Windows/fonts/'+font,200)
 im=Image.new('L',(240,240));ImageDraw.Draw(im).text((20,120),c,255,font=f,anchor="lm")
 return np.array(im)
F='simfang.ttf';S='simsun.ttc'

T='上海米哈游天命科技有限公司'
@functools.lru_cache(None)
def blur(c,f=F,sigma=4.5):return cv2.GaussianBlur(gl(c,f).astype('float32')/255,(0,0),sigma)
def dat(y,x,w):
 t=np.array([[np.median(im[j+3:j+17,i+3:i+17]) for i in range(x,x+20*w,20)]for j in range(y,y+5*20,20)])
 return np.clip(202-t,0,None)
Z1=dat(370,740,25);Z2=dat(490,740,20);Z2[4,17:]=0
def match(t,z,box,f=F,params=None):
 n=len(t)
 # x,y are first char center relative to block sample at first x,y grid point

 X=np.arange(z.shape[1])*20;Y=np.arange(z.shape[0])*20
 atlas=np.hstack([blur(c,f) for c in t])
 def loss(arg,show=False):
  x,y,adv,dy,w,h,skew=arg
  # nearest char
  idx=np.clip(np.floor((X-x)/adv+.5).astype(int),0,n-1)
  yy=Y[:,None]-y-dy*idx
  xx=X-x-idx*adv-skew*yy
  a=(xx*200/w+120+240*idx).astype('float32');b=(yy*200/h+120).astype('float32')
  pred=cv2.remap(atlas,a,b,cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT)*174
  if show: return pred
  return np.sqrt(np.sum((pred-z)**2)/np.sum(z**2))
 if params is not None: return loss(params,True)
 r=differential_evolution(loss,box,seed=42,popsize=13,tol=.0001,maxiter=320,polish=False)
 return r.x
B1=[(6,38),(20,46),(67,72),(-.6,.9),(65,71),(66,71),(-.02,.04)]
B2=[(6,38),(12,40),(65,70),(-.6,.9),(65,71),(66,71),(-.02,.04)]

def render(t,xx,y,f,x0,y0,w,h=3,adv=19.5,size=20):
 out=np.zeros((h,w))
 for i,c in enumerate(t):
  X=xx+i*adv-x0+.5;Y=y-y0+.5
  if X+12<0 or X-12>w*9:continue
  p=cv2.warpAffine(gl(c,f),np.array([[size/20,0,(X-size*.6)*10],[0,size/20,(Y-size*.6)*10]]),(w*90,h*90))
  out+=p.reshape(h,90,w,90).mean((1,3))
 return out
def target(z,x,y,w,h):
 return np.array([[np.median(z[i+1:i+8,j+1:j+8]) for j in range(x,x+w*9,9)]for i in range(y,y+h*9,9)])

def rms(x,y):
    return float(np.sqrt(np.mean((np.asarray(x)-y)**2)))
def corr(x,y):
    return float(np.corrcoef(x.ravel(),y.ravel())[0,1])
# A 为 20 px 近似点采样。先仅在前 17 列拟合前五个字，最后 8 列留作比较。
p=match(T[:5],Z1[:,:17],B1)
q=match(T[7:],Z2,B2)
print('A 第一行前五字的参数',p,'第二行参数',q)
print('A 第二行 科技有限公司 相关系数',corr(Z2[:4],match(T[7:],Z2,B2,params=q)[:4]))
# 0025 为 9 px 方块均值。以下坐标（像素）、字号、步长和灰度系数来自页面版式和探索性拟合。
# 为避免只对某个对照调参，下面全部使用同一组固定参数。这是事后候选比较，并非盲测。
FA='STFANGSO.TTF'
R=target(a,604,266,28,3)
U=target(b,336,583,11,2)
V=target(b,336,610,11,3)
W=target(b,354,637,7,3)
actual=[Z1[:,17:],R[:2,10:15],V[:,:4]]
def compare(name):
    r=match(name[:7],Z1,B1,params=p)
    s=.96*render(name,608.3,275.6,FA,604,266,28,3,19.59,20)
    u=1.06*render(name[:5],344,591.25,S,336,583,11,2,19.4,20.3)
    v=1.10*render(name[5:10],343.4,620.3,S,336,610,11,3,19.45,20.3)
    w=1.05*render(name[10:],363.15,649.2,S,354,637,7,3,19.63,21)
    return [r[:,17:],s[:2,10:15],v[:,:4]], [r,s,u,v,w]
def results():
    print('候选全称 | 第6、7字附近 RMSE，依次为 A、0025租赁、0025质押 | 三图整行或整栏相关系数')
    for alt in ('天命','影铁','璃月'):
        name=T[:5]+alt+T[7:]
        tests,(r,s,u,v,w)=compare(name)
        errors=[round(rms(x,y),2) for x,y in zip(actual,tests)]
        coef=[corr(Z1,r),corr(R[:2],s[:2]),corr(np.r_[U.ravel(),V.ravel(),W.ravel()],np.r_[u.ravel(),v.ravel(),w.ravel()])]
        print(name,errors,np.round(coef,4))
    # 共用后缀校准。与上一行同位置明文相比，末两行可能被圆形笔刷截断，取前两行。
    observed=a[224:242,739:856].reshape(2,9,13,9).mean((1,3))
    print('0025 租赁 同页“科技有限公司”检验',corr(R[:2,15:],observed),rms(R[:2,15:],observed))
    for label,z,x,y,X,Y,f,k in [('租赁',a,703,689,711,695.7,FA,1),('质押',b,93,628,99.8,634.4,S,1.09)]:
        raw=target(z,x,y,6,2)
        print(label,'补充协议简称 米哈游 RMSE',rms(raw,k*render('米哈游',X,Y,f,x,y,6,2,19.5,20)))
if __name__=='__main__': results()

# 敏感性检验。允许每个候选各自调整参数。A 使用完整第一行，0025 只取含差异字的整行。
def sensitivity():
    from scipy.optimize import minimize
    for alt in ('天命','影铁','璃月'):
        name=T[:5]+alt+T[7:]
        fitted=match(name[:7],Z1,B1)
        scores=[rms(Z1,match(name[:7],Z1,B1,params=fitted))]
        for label,chars,f,x,y,obs,start in [
                ('租赁',name,FA,604,266,R[:2],[608.3,275.6,19.59,20.,.96]),
                ('质押',name[5:10],S,336,610,V,[343.4,620.3,19.45,20.3,1.1])]:
            def error(u):
                X,Y,adv,size,k=u
                return rms(obs,k*render(chars,X,Y,f,x,y,obs.shape[1],obs.shape[0],adv,size))
            bounds=[(start[0]-3,start[0]+3),(start[1]-3,start[1]+3),(19.2,19.9),(18,21.5),(.7,1.45)]
            fits=[minimize(error,np.array(start)+[dx,0,0,0,0],method='Powell',bounds=bounds,
                           options={'maxiter':10,'xtol':.01,'ftol':.001}).fun for dx in (0,-1,1)]
            scores.append(min([error(start)]+fits))
        print('按候选分别拟合的整行 RMSE',name,np.round(scores,2))
if __name__=='__main__': sensitivity()
