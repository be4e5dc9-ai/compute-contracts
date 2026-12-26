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
if($('#matrix')){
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

const lots=all('#lots details'), fund=$('#fund'), serial=$('#serial');
function filterLots(){
 const q=serial.value.trim().toUpperCase().replace(/^YZS/,'');
 const num=/^[0-9]{1,5}$/.test(q)?Number(q):NaN;
 let count=0,total=0;
 for (const el of lots){
  const row=el.dataset;
  const matched=(!fund.value||fund.value===row.group)&&(!q||(num>=+row.start&&num<=+row.end)||(row.extra&&num===+row.extra));
  el.hidden=!matched; el.open=Boolean(q&&matched);
  if(matched){count++;total+=+row.count}
 }
 $('#lots').scrollTop=0;
 $('#hits').textContent=count?count+' 批，整批共 '+total.toLocaleString('en-US')+' 个编号':'未找到这一编号，请检查融资机构或重置。';
}
serial.oninput=filterLots;fund.onchange=filterLots;
$('#reset').onclick=()=>{serial.value=fund.value='';filterLots();serial.focus()};
const hashDoc=()=>{if(/^#D[0-9]{3}$/.test(location.hash)){
 $('#lookup').value=location.hash.slice(1);findDocs();$('#lookup').scrollIntoView({block:'center'})
}};
addEventListener('hashchange',hashDoc);addEventListener('load',hashDoc);
all('.ref').forEach(a=>a.addEventListener('click',e=>{
 if(!e.ctrlKey&&!e.metaKey&&a.hash===location.hash){e.preventDefault();hashDoc()}
}));
}
const dlg=$('#viewer');
all('.zoom').forEach(a=>a.onclick=e=>{
 if(e.ctrlKey||e.metaKey||!dlg.showModal)return;
 e.preventDefault();const img=$('#viewer img');
 img.src=a.href;img.alt=a.querySelector('img').alt;$('#viewer p').textContent=a.nextElementSibling.textContent;
 dlg.showModal();dlg.scrollTop=dlg.scrollLeft=0;
});
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
all('.filter input').forEach(field=>{
 const entries=all('#'+field.getAttribute('aria-controls')+' tbody tr');
 function applyFilter(){
  let shown=0;
  entries.forEach(tr=>{
   tr.hidden=!tr.textContent.toLowerCase().includes(field.value.trim().toLowerCase());
   if(!tr.hidden)shown++;
  });
  field.parentElement.nextElementSibling.textContent='显示 '+shown+' / '+entries.length+' 家';
 }
 field.oninput=applyFilter;applyFilter();
});
const sections=all('article > section'),links=all('nav a');
const openToc=element('button','目录','toc-toggle'),toc=element('dialog','','toc-dialog');
openToc.type='button';openToc.setAttribute('aria-haspopup','dialog');
toc.setAttribute('aria-label','章节导航');
const closeToc=element('button','关闭 ×');
toc.append(closeToc, $('nav').cloneNode(true));
const backTop=element('a','回到顶部 ↑');backTop.href='#top';toc.append(backTop);
document.body.append(openToc,toc);
openToc.onclick=()=>{
 toc.querySelectorAll('nav a').forEach((link,i)=>link.classList.toggle('active',links[i].classList.contains('active')));
 toc.showModal();
};
toc.onclick=e=>{if(e.target===toc||e.target.closest('a,button'))toc.close()};
function track(){
 openToc.hidden=$('article').getBoundingClientRect().top>0;
 $('#progress').style.width=100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%';
 const n=sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.32).length;
 links.forEach((a,i)=>{
  const current=i===Math.max(0,n-1);a.classList.toggle('active',current);
  if(current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
 });
}
addEventListener('scroll',track,{passive:true});addEventListener('resize',track);addEventListener('load',track);track();
