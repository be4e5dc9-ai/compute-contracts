import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from verify import *
from scipy.optimize import minimize
import csv
d=Path(__file__).resolve().parent
names=[t.split('\t')[0] for t in (d/'list.tsv').read_text('utf8').splitlines()]
# The line 42 px above contains the 14-char Dongguan company. Average on same grid from position of second character.
clean=a[224:242,604:856].reshape(2,9,28,9).mean((1,3))
def sim(n,p):
 X,Y,ad,sz,k=p
 return k*render(n,X+(13-len(n))*ad/2,Y,FA,604,266,28,2,ad,sz)
def err(p):
 return rms(clean,sim('东莞东阳光云智算科技有限公司'[1:],p))
bounds=[(604,612),(272,280),(19,20.2),(18,22),(.75,1.3)]
fit=min([minimize(err,[x,276,19.5,20,1],method='Powell',bounds=bounds,options={'maxiter':18}) for x in [606,608,610]],key=lambda r:r.fun)
print('calibration',fit.x,fit.fun,flush=True)
# Masked line is displaced by one full-width character from the preceding line.
scores=sorted([(rms(R[:2],sim(n,fit.x)),n) for n in names])
print(scores[:6],flush=True)
with open(d/'transfer.csv','w',encoding='utf-8-sig',newline='') as f:
 wr=csv.writer(f);wr.writerow(['D205前行校准误差','对照公司','字数'])
 for e,n in scores:wr.writerow([round(e,5),n,len(n)])
