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
 $('#count').textContent=data.length?'共 '+data.length+' 份，展开查看原图、编号和 SHA-256':'没有匹配的文件，试试 D112 或租赁物清单。';
 data.forEach(([id,reg,file,first,hash])=>{
  const d=element('details');
  d.append(element('summary',id+'　'+file),element('p',reg+'　/　包 '+id[1]+(first===id?'':'　/　内容与 '+first+' 相同')));
  // Do not fetch all the scans when the reader only wants one registration.
  d.addEventListener('toggle',()=>{
   if(!d.open||d.querySelector('figure'))return;
   const paths=previews[id];
   paths.forEach((src,i)=>{
    const fig=element('figure','','proof'),a=element('a','','zoom');
    const key=src.split('/').pop().split('.')[0];
    const labels={
     anchor:'A 公司与 0005 订单 2',first:'0005 订单 1',bridge:'组网与服务器的融资合同',
     rent:'0748 租期与租金总额',liquid:'0025 液冷订单 1',entrust:'委托购买协议编号',purchase:'0701 采购合同号',
     debtor:'应收账款债务人栏',network:'首批组网清单',switch:'交换机及配件',
     order:'订单 4 与补充协议',order4:'订单 4 与 32 台设备',customer:'下游客户采购合同',
     agreement:'框架补充协议',pledge:'基础合同与债务人',fleet64:'64 台及采购编号',
     split:'第 17 行改列 PX',total:'末行与合计数量',sum:'末行与资产合计',price:'资产原值栏',
     supply:'供应商与采购号',pledged:'主合同与质押金额',kh:'KH 采购号及合计金额',
     'doc-173':'合同号页眉，省略账户栏'
    };
    const desc=labels[key]||(key.startsWith('value-')?'合同号与登记金额':file.replace(/\.[^.]+$/,''));
    const caption=id+'　'+desc+(paths.length>1?' · '+(i+1)+' / '+paths.length:'');
    const img=element('img');img.alt=caption;img.src=src;
    a.href=src;a.setAttribute('aria-label','放大查看 '+caption);
    a.append(img);fig.append(a,element('figcaption',caption));d.append(fig);
   });
   d.append(element('code',hash));
  });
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
 $('#hits').textContent=count?(q?(count>1?'同号命中 '+count+' 批，请分别核对设备身份':'命中 1 批'):!fund.value?'30 批，2,289 行，按编号去重后 1,761 个':count+' 批，共 '+total.toLocaleString('en-US')+' 行'):'未找到这一编号，请检查融资机构或重置。';
}
all('[data-code]').forEach(b=>b.onclick=()=>{fund.value=''; serial.value='YZS'+b.dataset.code; filterLots();});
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
all('.evidence-set').forEach((deck,n)=>{
 const cards=Array.from(deck.children);
 const picker=element('div','','picker');
 picker.setAttribute('role','group');picker.setAttribute('aria-label',deck.dataset.label);
 const buttons=cards.map((card,i)=>{
  const btn=element('button',card.dataset.pick);btn.type='button';
  card.id='evidence-'+n+'-'+i;
  btn.setAttribute('aria-controls',card.id);
  btn.onclick=()=>choose(i);picker.append(btn);return btn;
 });
 function choose(i){
  cards.forEach((card,j)=>{
   card.hidden=i!==j;buttons[j].setAttribute('aria-pressed',String(i===j));
  });
 }
 deck.prepend(picker);choose(0);
});
const dlg=$('#viewer'),pane=$('#viewer .pan'),photo=$('#viewer img'),scale=$('#scale');
function setScale(full){
 pane.classList.toggle('full',full);
 scale.textContent=full?'适应窗口':'原始大小';
 pane.scrollTop=pane.scrollLeft=0;
}
scale.onclick=photo.onclick=()=>setScale(!pane.classList.contains('full'));
document.addEventListener('click',e=>{
 const a=e.target.closest('a.zoom');
 if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||!dlg.showModal)return;
 e.preventDefault();
 photo.src=a.href;photo.alt=a.querySelector('img').alt;
 $('#viewer p').textContent=a.nextElementSibling.textContent;
 dlg.showModal();setScale(false);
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
