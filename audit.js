(() => {
 'use strict';
 const id=s=>document.getElementById(s);
 const mode=id('fit-mode'),query=id('fit-query'),prev=id('fit-prev'),next=id('fit-next');
 const limit=6;
 let page=0;
 function renderTable(){
  const col=Number(mode.value);
  const pool=fitRows.filter(row=>row[col]!=null).sort((a,b)=>a[col]-b[col]);
  const term=query.value.trim().toLowerCase();
  let rank=0;
  const found=pool.map((row,i)=>{
   if(!i||pool[i-1][col]!==row[col])rank=i+1;
   return {rank,name:row[0],error:row[col]};
  }).filter(r=>r.name.toLowerCase().includes(term));
  const pages=Math.ceil(found.length/limit);
  prev.disabled=page===0;next.disabled=page+1>=pages;
  id('fit-pages').textContent=pages?(page+1)+' / '+pages:'—';
  id('fit-count').textContent=pool.length.toLocaleString('zh-CN')+' 个对照中匹配 '+found.length+' 个'+
   (!found.length&&col!==1?'。可切换到上行明文校准，查其他字数。':'');
  const rows=found.slice(page*limit,page*limit+limit).map(r=>{
   const tr=document.createElement('tr');
   for(const item of [r.rank,r.name,r.error.toFixed(2)])tr.insertCell().textContent=item;
   return tr;
  });
  id('fit-table').replaceChildren(...rows);
 }
 mode.onchange=query.oninput=()=>{page=0;renderTable()};
 prev.onclick=()=>{page--;renderTable()};next.onclick=()=>{page++;renderTable()};
 renderTable();
 const count=id('batch-count'),rent=id('unit-rent'),opts=document.querySelectorAll('#rent-options button');
 const number=value=>value.toLocaleString('zh-CN',{maximumFractionDigits:0});
 const yi=value=>Number((value/1e8).toFixed(5))+' 亿';
 function batches(){
  const n=count.valueAsNumber;
  id('batch-value').firstChild.nodeValue=n;
  id('gpu-total').textContent=number(n*128*8);
  for(const [key,price] of [['early',1344000000],['late',1305600000]]){
   id(key+'-full').textContent=yi(price*n);
   id(key+'-pay').textContent=yi(price*n/10);
  }
  const delta=n*134400000-1075015503.19;
  id('batch-note').textContent=n+' 批共 '+number(n*128)+' 台、'+number(n*1024)+' 张卡。按初始金额试算的预付款比半年报预收服务款'+
    (delta<0?'低':'高')+Math.abs(delta/10000).toLocaleString('zh-CN',{maximumFractionDigits:2})+' 万元。';
  count.setAttribute('aria-valuetext',n+' 批');
 }
 function budget(){
  const rate=rent.valueAsNumber;
  id('rent-number').textContent=rate;
  id('rent-result').textContent='折合约 '+number(1e6/(60*rate)*8)+' 至 '+number(1.2e6/(60*rate)*8)+' 张卡，每卡每月约 '+number(rate*1250)+' 元。';
  rent.setAttribute('aria-valuetext',rate+' 万元');
  for(const btn of opts)btn.setAttribute('aria-pressed',String(+btn.dataset.rent===rate));
 }
 for(const btn of opts)btn.onclick=()=>{rent.value=btn.dataset.rent;budget()};
 count.oninput=batches;rent.oninput=budget;batches();budget();
})();
