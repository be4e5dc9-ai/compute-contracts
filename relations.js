// The two spellings represent disclosure records. They are deliberately separate.
(() => {
'use strict';
const root = document.querySelector('#relations');
const map = root.querySelector('.r-map');
const panel = root.querySelector('.r-panel');
const sheet = root.querySelector('.r-sheet');
const details = root.querySelector('.r-proof');
const svg = map.querySelector('svg');
const noGuesses = root.querySelector('#r-facts');
const small = matchMedia('(max-width: 1020px)');
const cn = 'https://static.cninfo.com.cn/finalpage/';
const hkex = 'https://www.hkexnews.hk/listedco/listconews/';
const cr = 'https://www.cr.gov.hk/docs/wrpt/wk_new%26changednamecoys_';
const sd = 'https://www.shuididp.cn/yp-';
const cite = (image,label,url) => ({image:'assets/'+image+'.png',label,url});
const documents = {
  director: cite('mo-director','2017 年报 · 毛杰简历，第 31 页',hkex+'SEHK/2018/0430/LTN20180430333.pdf#page=31'),
  shares: cite('mo-shares','2023 年通函 · 附录五注 7，第 93 页',hkex+'sehk/2023/0309/2023030901050_c.pdf#page=93'),
  old: cite('relations/old','江海股份 2012 年公告 · 第 3 页',cn+'2012-06-13/61129699.PDF#page=3'),
  who: cite('chang-address','江海股份 2014-034 · 第 1 页',cn+'2014-08-20/1200140304.PDF#page=1'),
  holder: cite('chang-holder','江海股份 2014-034 · 第 2 页',cn+'2014-08-20/1200140304.PDF#page=2'),
  brother: cite('brother-holder','东阳光科临 2014-52 · 第 3 页',cn+'2014-10-01/1200278830.PDF#page=3'),
  related: cite('brother-related','东阳光科临 2014-52 · 第 2 页',cn+'2014-10-01/1200278830.PDF#page=2'),
  sale: cite('brother-sale','东阳光 2025 年报 · 第 74 页',cn+'2026-04-10/1225090784.PDF#page=74'),
  wh: cite('relations/wh','香港公司注册处 · 第 114 页第 963 项',cr+'20250331.pdf#page=114'),
  inn: cite('relations/in','香港公司注册处 · 第 185 页第 1473 项',cr+'20250609.pdf#page=185'),
  blue: cite('relations/bl','香港公司注册处 · 第 35 页第 280 项',cr+'20260615.pdf#page=35'),
  cloud: cite('relations/cl','香港公司注册处 · 第 167 页第 1332 项',cr+'20260921.pdf#page=167'),
  kun: cite('relations/kh','水滴点评 · 湖北鲲和股东信息',sd+'f052ff2d973757a630662f67de06cb01.html#gudong'),
  pu: cite('relations/px','水滴点评 · 湖北浦象股东信息',sd+'a5e906c3ee23bdd7d86ac0f3b3eab901.html#gudong'),
  kh: cite('kh','D143 · KH 采购清单','index.html#D143'),
  px: cite('supply','D205 · PX 采购合同及供应商栏','index.html#D205'),
  ys: cite('ys','D031 · 首批 YS 清单','index.html#D031')
};
// Directory entries document a listed address only. Registration lists do not show ownership.
const directories = {
  int:['22093998','north-south-brother-international-investment-hk-co-limited'],
  chang:['32694164','tc/hong-kong-chang-neng-international-investment-limited'],
  wah:['77949528','han-wah-intelligent-technology-hong-kong-limited'],
  eng:['78276136','hong-kong-innovation-engineering-limited'],
  blue:['80667381','tc/bluematrix-ventures-limited'],
  cloud:['81297082','tc/hong-kong-cloud-compute-technology-co-limited']
};
const nodes = {};
function node(id,x,y,label,sub,title,note,refs,where=[]) {
  nodes[id]={id,x,y,label,sub,title,note,refs,where};
}
node('mo',0,0,'毛杰','Mo Kit','毛杰 · Mo Kit',
 '年报列出他在国际投资和药业投资的董事职务。另一份通函记录他在控股公司的持股。两份文件的披露时间不同，均未指明他是香港昌能的董事。',['director','shares']);
node('hold',1,0,'南北兄弟控股','Investment · 2023','North & South Brother Investment Holdings Limited',
 '2023 年通函的英文名称以 Investment 拼写。毛杰当时持有该公司全部股权，该公司全资持有药业投资。',['shares']);
node('pharma',2,0,'南北兄弟','药业投资','南北兄弟药业投资有限公司',
 '2023 年通函中的下属公司是药业投资。毛杰的简历把药业投资与国际投资列为两家不同的公司。',['shares','director']);
node('int',0,1,'南北兄弟','国际投资','香港南北兄弟国际投资有限公司',
 '2014 年公告披露其股东和关联交易，2017 年报记录毛杰任董事。2025 年东阳光又向它购买东莞必胜电子 26.03% 股权。',['brother','director','related','sale'],['int']);
node('bvi',1,1,'BVI 股东名','Tnvestment · 2014','NORTH & SOUTH BROTHER TNVESTMENT HOLDINGS LIMITED',
 '本节点汇集两份 2014 年公告里的同一拼写。两份文件还列出了同一间湾仔办公室。缺少 BVI 注册号，尚不能完成法人身份核对。',['holder','brother','who']);
node('chang',2,1,'香港昌能','国际投资','香港昌能国际投资有限公司',
 '2012 年公告列郭梅高 98%、吕正强 2%。2014 年同一公司编号的公告改列 BVI 股东，未给持股比例。2026 年目录出现撤销注册申请，不能按已注销处理。',['holder','who','old'],['chang']);
node('wah',0,2,'恒华智能','香港 · 2025','恒华智能科技（香港）有限公司',
 '2025 年 4 月 2 日成立。2026 年 1 月 13 日的 ND2B 与 NR1 编号为 22001952557、22001952558。变更详情及地址的目录没有披露股东或董事姓名。',['wh'],['wah']);
node('room',1,2,'半岛中心','1014 室','香港九龙尖沙咀东么地道 67 号',
 '六家企业的目录都列半岛中心 10 楼 1014 室。它是查册地址，也可能由秘书服务机构代办。2014 年公告中的湾仔越秀大厦是另一个地址。',[],Object.keys(directories));
node('eng',2,2,'香港创新工程','香港 · 2025','香港创新工程有限公司',
 '2025 年 6 月 9 日成立。2026 年 7 月 2 日的 ND2B 编号 24002169768，紧邻数界投资及蓝矩阵创投的文件。编号顺序不能证明同一董事。',['inn'],['eng']);
node('blue',0,3,'蓝矩阵创投','香港 · 2026','蓝矩阵创投有限公司',
 '2026 年 6 月 18 日成立。湖北鲲和的股东信息页列该公司持股 100%。香港的成立名录只确认名称、编号和日期。',['kun','blue'],['blue']);
node('cloud',2,3,'香港云算科技','香港 · 2026','香港云算科技有限公司',
 '2026 年 9 月 25 日成立，比湖北浦象成立日晚两天。浦象后期页面列它为全资股东，不能据此倒推成立时的股东。',['pu','cloud'],['cloud']);
node('kun',0,4,'湖北鲲和','宜都 · 2026','湖北鲲和信息科技有限公司',
 '2026 年 7 月 15 日成立。公开企业页列蓝矩阵创投持股 100%。名称首字母与 KH 相合，尚未取得实名采购合同。',['kun','kh']);
node('buyer',1,4,'东莞云智算','设备采购方','东莞东阳光云智算科技有限公司',
 '设备采购号有 YS、KH、PX。最早的 YS 登记在 5 月 22 日，早于鲲和与浦象成立。图中的两条虚线仅为设备供应商假设，实际进口人仍未知。',['ys','kh','px']);
node('pu',2,4,'湖北浦象','宜都 · 2026','湖北浦象科技发展有限公司',
 '2026 年 9 月 23 日成立。后期企业页列香港云算科技持股 100%。PX 缩写和遮挡拟合只能提供线索，无法确认卖方。',['pu','px']);
const edges=[];
function edge(a,b,label,type,title,note,refs,where=[]){
  edges.push({id:a+'-'+b,a,b,label,type,title,note,refs,where});
}
edge('mo','hold','100%','stake','毛杰持有控股公司 100% 股权','以 2023 年通函披露时点为准。注 7 同时说明了控股公司与药业投资的关系。',['shares']);
edge('hold','pharma','100%','stake','控股公司全资持有药业投资','通函披露的是药业投资的上层股东，未在这一段提及香港昌能。',['shares']);
edge('mo','int','董事','role','毛杰曾任国际投资董事','2017 年报记载，他自 1998 年 9 月起担任该职务。这是董事履历，不能据此判断其个人在国际投资的持股比例。',['director']);
edge('hold','bvi','同一法人？','guess','只差一个字母，是同一家公司吗？','两份 2014 年公告都写作 Tnvestment，2023 年通函写作 Investment。缺少注册号或名称变更证明，不能把三份披露直接合并。',['holder','brother','shares']);
edge('bvi','int','100%','stake','国际投资的 100% 属于谁？','东阳光科 2014 年公告第 2 页末介绍国际投资，第 3 页接着列明该 BVI 股东全资持有国际投资。',['brother','related']);
edge('bvi','chang','股东','stake','香港昌能的股东栏出现同一拼写','江海股份 2014 年公告列出该股东名称，未说明比例。28% 是昌能当时持有绵阳江海的比例。',['holder','who']);
for(const [id,doc] of Object.entries({int:'brother',chang:'who',wah:'wh',eng:'inn',blue:'blue',cloud:'cloud'})){
  const historic=['int','chang'].includes(id);
  edge(id,'room','同址','address',nodes[id].title+' · 1014 室',
   '地址来自恒诚查册目录。'+(historic?'所附公告是历史资料，列出的湾仔旧址与现目录地址不同。':'所附注册处名录仅供核对公司名称与登记号。')+' 这条线不表示持股或共同控制。',[doc],[id]);
}
edge('blue','kun','100%','stake','蓝矩阵创投 → 湖北鲲和','水滴点评的鲲和股东页列蓝矩阵创投持股 100%。该比例来自第三方企业信息页，未另取得工商内档。',['kun','blue']);
edge('cloud','pu','100%','stake','香港云算科技 → 湖北浦象','第三方股东页列 100%。香港公司晚于浦象成立，比例仅按后期页面展示，设立时股东待查。',['pu','cloud']);
edge('kun','buyer','KH ?','guess','KH 可能是湖北鲲和吗？','D143 的采购号有 KH，日期与公司成立时间相容，供应商栏被遮挡。公司全称、发票和验收序列号仍缺直接对应。',['kh','kun']);
edge('pu','buyer','PX ?','guess','PX 可能是湖北浦象吗？','D205 出现 YZS-PX-20261012，供应商一栏的字形拟合支持浦象这一候选。原件没有露出完整名称，尚不能确认交易。',['px','pu']);
const mk=(tag,cls,txt)=>{
 const el=document.createElement(tag);el.className=cls||'';
 if(txt)el.textContent=txt;
 return el;
};
function button(cls,title,fn){
 const el=mk('button',cls);el.type='button';el.setAttribute('aria-label',title);el.onclick=fn;
 return el;
}
function svgEl(tag,attrs){
 const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
 for(const [key,val] of Object.entries(attrs))el.setAttribute(key,val);
 return el;
}
function link(text,url,cls){
 const a=mk('a',cls,text);a.href=url;return a;
}
const allItems=[...Object.values(nodes),...edges];
const join=(e,id)=>e.a===id||e.b===id;
let selected=nodes.mo;
const shortName=n=>['int','pharma'].includes(n.id)?n.label+n.sub:n.label;
function evidence(item) {
 const label=item.type==='guess'?'推测 · 待核实':item.type==='address'?'目录记录 · 同址':item.type==='role'?'年报 · 任职':item.type==='stake'?'持股记录':'节点资料';
 details.replaceChildren(mk('div','r-tag',label),mk('h3','',item.title),mk('p','',item.note));
 const choices=mk('div','r-choices');
 const related=item.a?[nodes[item.a],nodes[item.b]]:edges.filter(e=>join(e,item.id)&&!(noGuesses.checked&&e.type==='guess'));
 for(const opt of related){
  const next=button('r-related',opt.title,()=>select(opt));
  next.textContent=opt.a?opt.label+' · '+shortName(nodes[opt.a===item.id?opt.b:opt.a]):shortName(opt);
  choices.append(next);
 }
 details.append(choices);
 const sources=mk('div','r-docs');
 function directory(){
  if(!item.where.length)return;
  const box=mk('div','r-directory');
  box.append(mk('b','','注册办事处 · 目录摘录'),mk('p','','香港九龙尖沙咀东么地道 67 号半岛中心 10 楼 1014 室'));
  item.where.forEach(key=>{
   const [id,path]=directories[key];
   box.append(link(nodes[key].label+' · '+id+' ↗','https://www.86hc.com/'+path));
  });
  box.append(mk('small','','第三方目录按简体转录，可点登记号核查。原站可能要求验证，未调取付费申报表。'));
  sources.append(box);
 }
 if(item.type==='address'||item.id==='room')directory();
 for(const key of item.refs){
  const doc=documents[key];
  const fig=mk('figure','proof'),a=link('',doc.image,'zoom'),img=mk('img');
  img.src=doc.image;img.alt=doc.label;
  a.setAttribute('aria-label','放大查看 '+doc.label);a.append(img);
  const cap=mk('figcaption');cap.append(link(doc.label+' ↗',doc.url));
  fig.append(a,cap);sources.append(fig);
 }
 if(item.type!=='address'&&item.id!=='room')directory();
 details.append(sources);
 details.scrollTop=0;
}
function update(){
 const ids=selected.a?[selected.a,selected.b]:[selected.id];
 for(const e of edges){
  const off=noGuesses.checked&&e.type==='guess';
  e.button.hidden=off;
  e.line.style.display=off?'none':'';
  const active=!off&&(selected===e||(!selected.a&&join(e,selected.id)));
  e.line.classList.toggle('linked',active);
  e.button.classList.toggle('linked',active);
  if(active)ids.push(e.a,e.b);
 }
 for(const it of allItems){
  it.button.setAttribute('aria-pressed',String(it===selected));
  if(!it.a)it.button.classList.toggle('linked',ids.includes(it.id));
 }
 evidence(selected);
}
function select(item){
 selected=item;update();
 if(small.matches&&!sheet.open)sheet.showModal();
 else if(!small.matches){
  const rect=panel.getBoundingClientRect();
  if(rect.top < -15||rect.top>innerHeight-215)panel.scrollIntoView({block:'nearest'});
 }
}
for(const n of Object.values(nodes)){
 const btn=button('r-node',n.title,()=>select(n));
 btn.dataset.node=n.id;btn.title=n.title;
 btn.append(mk('strong','',n.label),mk('span','',n.sub));
 map.append(btn);n.button=btn;
}
for(const e of edges){
 const btn=button('r-edge '+e.type,e.title,()=>select(e));
 btn.dataset.edge=e.id;btn.title=e.title;
 btn.textContent=e.label;map.append(btn);
 const g=svgEl('g',{class:e.type}),hit=svgEl('path',{class:'r-hit'}),line=svgEl('path',{class:'r-line'});
 if(e.type==='stake')line.setAttribute('marker-end','url(#r-arrow)');
 g.append(hit,line);svg.append(g);
 g.onclick=()=>select(e);
 g.onmouseenter=()=>btn.classList.add('hover');
 g.onmouseleave=()=>btn.classList.remove('hover');
 e.line=g;e.button=btn;
}
function place(el,x,y){
 el.style.left=x+'px';el.style.top=y+'px';
}
function arrange(){
 const w=map.clientWidth,h=map.clientHeight;
 if(!w)return;
 const bw=nodes.mo.button.offsetWidth,bh=nodes.mo.button.offsetHeight;
 const left=bw/2+(w<480?5:18),top=bh/2+22;
 for(const n of Object.values(nodes)){
  n.cx=[left,w/2,w-left][n.x];n.cy=top+(h-2*top)*n.y/4;
  place(n.button,n.cx,n.cy);
  if(n.id==='hold'||n.id==='bvi'){
   const sub=n.button.querySelector('span');
   const text=bw<148?n.sub.slice(0,1)+n.sub.slice(-7):n.sub;
   if(sub.textContent!==text)sub.textContent=text;
  }
 }
 for(const e of edges){
  const a=nodes[e.a],b=nodes[e.b],dx=Math.sign(b.cx-a.cx),dy=Math.sign(b.cy-a.cy);
  const tip=e.type==='stake'?4:0;
  let x=(a.cx+b.cx)/2,y=(a.cy+b.cy)/2,d;
  if(dy===0){
   d='M '+(a.cx+dx*bw/2)+' '+y+' H '+(b.cx-dx*(bw/2+tip));
   y-=17;
  }else if(dx===0){
   d='M '+x+' '+(a.cy+dy*bh/2)+' V '+(b.cy-dy*(bh/2+tip));
  }else{
   const end=b.cx-dx*bw*.27;
   x=(a.cx+end)/2;
   d='M '+a.cx+' '+(a.cy+dy*bh/2)+' V '+(y-8*dy)+' q 0 '+(8*dy)+' '+(8*dx)+' '+(8*dy)+' H '+(end-8*dx)+' q '+(8*dx)+' 0 '+(8*dx)+' '+(8*dy)+' V '+(b.cy-dy*bh/2);
  }
  place(e.button,x,y);
  for(const path of e.line.children)path.setAttribute('d',d);
 }
}
function mount(){
 if(sheet.open)sheet.close();
 (small.matches?sheet:panel).append(details);
 arrange();
}
small.addEventListener('change',mount);
sheet.onclick=e=>{if(e.target===sheet)sheet.close()};
noGuesses.onchange=()=>{
 if(noGuesses.checked&&selected.type==='guess')selected=nodes.mo;
 update();
};
root.querySelector('#r-pick').onchange=e=>{
 const item=nodes[e.target.value];
 if(item)select(item);
 e.target.value='';
};
for(const n of Object.values(nodes))root.querySelector('#r-pick').add(new Option(n.title,n.id));
root.querySelector('.r-start').onclick=()=>select(selected);
mount();update();
new ResizeObserver(arrange).observe(map);
})();
