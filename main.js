'use strict';
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
function element(tag,txt='',cls=''){
 const el=document.createElement(tag); el.className=cls; el.textContent=txt; return el;
}
function mosaic(arr,k){
 const el=element('div','','mosaic'),n=arr[0].length;
 el.style.gridTemplateColumns='repeat('+n+',1fr)';
 el.style.setProperty('--wide',n*19+'px');
 arr.flat().forEach(v=>{
  const x=element('i'),c=Math.max(0,Math.round(255-k*v));
  x.style.background='rgb('+[c,c,c].join(',')+')';x.title=v.toFixed(2);el.append(x);
 });return el;
}
function grid(dest,rows,idx=0){
 const box=$(dest);box.replaceChildren();
 const head=element('div','','matrixrow');
 for(const text of [dest==='#matrix'?'文件':'候选','原图采样','模拟色块','误差'])head.append(element('span',text));
 box.append(head);
 rows.forEach(({raw,models,label},i)=>{
  const sim=models[idx],args=raw.flat(),s=sim.flat(),k=dest==='#matrix'&&!i?1.4:2.4;
  const err=Math.sqrt(args.reduce((a,v,j)=>a+(v-s[j])**2,0)/s.length);
  const row=element('div','','matrixrow');
  row.append(element('span',label||['D033','D205','D207'][i]),mosaic(raw,k),mosaic(sim,k),element('b',err.toFixed(2)));
  box.append(row);
 });
}
const tabs=all('#tabs button');
tabs.forEach((b,i)=>b.onclick=()=>{tabs.forEach(t=>t.setAttribute('aria-pressed',String(t===b)));$('#choice').textContent=b.textContent;grid('#matrix',cells[0],i)});
grid('#matrix',cells[0]);grid('#px',cells[1].slice(0,3));grid('#short',cells[1].slice(3));
function findDocs(){
 const q=$('#lookup').value.trim().toLowerCase();
 const data=registry.filter(row=>row.slice(0,3).join(' ').toLowerCase().includes(q)||row[4].startsWith(q));
 const box=$('#matches');box.replaceChildren();box.scrollTop=0;
 $('#count').textContent=data.length?'共 '+data.length+' 份，展开查看编号和 SHA-256':'没有匹配的文件，试试 D112 或租赁物清单。';
 data.forEach(([id,reg,file,first,hash])=>{
  const d=element('details');
  d.append(element('summary',id+'　'+file),element('p',reg+'　/　包 '+id[1]+(first===id?'':'　/　内容与 '+first+' 相同')),element('code',hash));
  box.append(d);
 });
 if(q&&data.length===1)box.firstChild.open=true;
}
$('#lookup').oninput=findDocs;findDocs();
all('.ref').forEach(a=>a.onclick=()=>{$('#lookup').value=a.textContent;findDocs();$('#lookup').focus({preventScroll:true})});
const dlg=$('#viewer');
all('.zoom').forEach(a=>a.onclick=e=>{
 if(e.ctrlKey||e.metaKey||!dlg.showModal)return;
 e.preventDefault();const img=$('#viewer img');
 img.src=a.href;img.alt=a.firstChild.alt;$('#viewer p').textContent=a.nextElementSibling.textContent;
 dlg.showModal();dlg.scrollTop=dlg.scrollLeft=0;
});
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
const sections=all('section'),links=all('nav a');
function track(){
 $('#progress').style.width=100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%';
 const n=sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.32).length;
 links.forEach((a,i)=>a.classList.toggle('active',i===Math.max(0,n-1)));
}
addEventListener('scroll',track,{passive:true});addEventListener('resize',track);addEventListener('load',track);track();
