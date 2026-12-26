// Reveal supporting material when following a saved deep link.
(()=>{
 function reveal(){
  const el=document.getElementById(location.hash.slice(1));
  if(!el)return;
  let moved=false;
  for(let parent=el.parentElement;parent;parent=parent.parentElement){
   if(parent.tagName==='DETAILS'&&!parent.open){parent.open=true;moved=true}
  }
  if(moved)el.scrollIntoView({block:'start'});
 }
 window.addEventListener('hashchange',reveal);
 reveal();
})();

// Keep the reading hint available alongside the unmarked original.
document.addEventListener('click',event=>{
 const figure=event.target.closest('figure.guided');
 if(!figure||!event.target.closest('.zoom,.img'))return;
 const cue=figure.querySelector('.cue');
 const viewer=document.querySelector('#viewer, .revisit ~ dialog');
 if(!viewer||!cue)return;
 let caption=viewer.querySelector('p');
 if(!caption){
  caption=document.createElement('p');
  caption.className='enlarged-cue';
  viewer.querySelector('img').before(caption);
 }
 caption.textContent=cue.innerText.replace(/\s+/g,' ');
});

// Keep the floating contents button off the documents while reading down.
(()=>{
 const button=document.querySelector('.toc-toggle');
 if(!button)return;
 const map=document.querySelector('#relations');
 let last=window.scrollY;
 const update=()=>{
  const y=window.scrollY;
  if(Math.abs(y-last)>8){
   button.classList.toggle('reading-down',y>last);
   last=y;
  }
  if(map)button.classList.toggle('over-map',map.getBoundingClientRect().top<innerHeight);
 };
 addEventListener('scroll',update,{passive:true});
 update();
})();
