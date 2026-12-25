"""同版印刷数字与打码色块的匹配。运行 python price.py 原包目录，依赖 Pillow 和 numpy。"""
from pathlib import Path
import numpy as np
from PIL import Image
import sys,zipfile,io
with zipfile.ZipFile(Path(sys.argv[1])/'本页所有登记证明文件及相关附件 (2).zip') as src:
 a,c=[255-np.asarray(Image.open(io.BytesIO(src.read(f'50001631993400000159/租赁物清单{n}.jpg'))).convert('L'),float) for n in (1,2)]
def target(z,x,y,w,h):
 return np.array([[np.median(z[i+1:i+8,j+1:j+8]) for j in range(x,x+w*9,9)]for i in range(y,y+h*9,9)])
# 样本取自 YZS30001 到 YZS30010 最后一位数字，使用 10×15 像素的小窗。
glyph={str((i+1)%10):a[222+43*i:237+43*i,1091:1101] for i in range(10)}
def window(ch,x,y,cols):
 z=np.zeros((27,cols*9))
 for i in range(10):
  if 0<=x+i<cols*9:z[y:y+15,x+i]=glyph[ch][:,i]
 return z.reshape(3,9,cols,9).mean((1,3))
# 位置和字号固定，不针对每个价格重新优化。表格行距43，跨页分段重新校准。
# 用同排编号的起笔定位 y，优先采用完整覆盖数字、避开表线上缘的色块。
rows=[]
for m,start,k,mod in [(a,222,12,5),(a,766,7,5),(c,10,11,3),(c,531,2,3)]:
 for i in range(k):
  y=start+43*i
  y+=int(np.where(m[y-3:y+18,912:919].max(1)>120)[0][0])-3
  y0=y-(y-mod)%9
  j=y-y0
  rows.append((j,target(m,271,y0,12,3)))
def rmse(v):return float(np.mean(np.square(v))**.5)
def unit_test():
 out=[]
 for n in range(10,100):
  diffs=[]
  for j,t in rows:
   # 第一行色块偶有表格边框混入，底行偶有部分被截，按几何位置统一去除。
   p=window(str(n)[0],0,j,2)+window(str(n)[1],8,j,2)
   diffs.extend((p[(0 if j<=4 else 1):2]-t[(0 if j<=4 else 1):2,:2]).ravel())
  out.append((round(rmse(diffs),3),n))
 return sorted(out)
def total_test():
 # 合计行，前四列最末格含逗号，去除此格。其余七格作为第二项独立读数。
 t=target(c,262,615,4,2)
 out=[]
 for n in range(100,1000):
  p=sum(window(ch,x,2,4) for ch,x in zip(str(n),[4,13,22]))[:2]
  out.append((round(rmse((p-t).ravel()[:7]),3),n))
 return sorted(out)
def tail_test():
 # 两组三个数字，排除下排两个带千分位或小数点的角格。
 # 对每组的全部 000 到 999 作比较，位置按同页字距和分隔符手工标定。
 for pos,start in [([22,32,41],2),([55,65,74],6)]:
  out=[]
  for j,t in rows:
   keep=np.ones((2,4),bool)
   if j>4:keep[0]=False
   keep[1,0]=keep[1,-1]=False
   p=np.array([[window(ch,x,j,12)[:2,start:start+4][keep] for ch in '0123456789']for x in pos])
   cube=p[0,:,None,None,:]+p[1,None,:,None,:]+p[2,None,None,:,:]
   out.append((cube-t[:2,start:start+4][keep])**2)
  errors=np.sqrt(np.concatenate(out,axis=3).mean(3)).ravel()
  yield [(round(float(errors[i]),3),f'{i:03d}') for i in np.argsort(errors)[:4]]
if __name__=='__main__':
 print('Below: (RMSE, prefix or digits). Smaller is better. Pixel model, not a probability.')
 print('rows',len(rows))
 print('unit, first two digits',unit_test()[:5])
 print('unit, following two groups',list(tail_test()))
 print('total, first three digits',total_test()[:5])
 print('cross-check:',32*13000000,16*12000000+48*13000000)

