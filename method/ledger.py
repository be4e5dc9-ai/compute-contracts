"""Check original ZIPs against manifest, then extract only selected fields from certificates."""
from pathlib import Path
import sys, csv, zipfile, hashlib, re, json
import pymupdf
d=Path(__file__).resolve().parents[1]/'data'
rows=list(csv.DictReader((d/'manifest.csv').read_text('utf-8-sig').splitlines()))
books=[zipfile.ZipFile(Path(sys.argv[1])/('本页所有登记证明文件及相关附件'+x+'.zip')) for x in ('',' (1)',' (2)',' (3)',' (4)')]
assert len(rows)==sum(sum(not f.is_dir() for f in z.infolist()) for z in books)==205
cert=[]
for r in rows:
 ident=r['registration'][3:]
 data=books[int(r['zip'])].read(ident+'/'+r['file'])
 assert hashlib.sha256(data).hexdigest()==r['sha256'],r['ref']
 if r['type']!='登记证明':continue
 with pymupdf.open(stream=data,filetype='pdf') as doc:
  t=re.sub(r'\s+','',''.join(p.get_text() for p in doc))
 typ,val=re.search(r'(租赁财产价值|质押财产价值|抵押财产价值)([0-9,.]+)',t).groups()
 org=t.split('填表人名称')[1].split('填表人住所')[0].split('填表人')[0]
 assert org.endswith('公司') and len(org)<30,(r['ref'],len(org))
 refs=' / '.join(dict.fromkeys(re.findall(r'HT-20\d{6}-\d{4}|YZS[25]H-YZS-\d{8}|YZS-[A-Z]+-\d{8}(?:-001)?',re.sub(r'登记证明编号：\d{20}第\d+页（共\d+页）','',t))))
 cert.append([r['ref'],r['date'],r['registration'],org,typ,val.replace(',',''),refs])
assert len(cert)==84
with (d/'ledger.csv').open('w',encoding='utf-8-sig',newline='') as f:
 w=csv.writer(f,lineterminator='\n')
 w.writerow(['ref','登记日期','登记证明编号','填表人','字段','金额元','正文可检索的部分合同号'])
 w.writerows(cert)
(d/'registry.js').write_text('const registry='+json.dumps([[r[k] for k in ['ref','registration','file','first_identical','sha256']] for r in rows],ensure_ascii=False)+';\n',encoding='utf8',newline='\n')
print(len(cert),'certificates checked. Other files:',len(rows)-len(cert))

