(() => {
 const root=document.documentElement;
 const system=matchMedia('(prefers-reduced-motion: reduce)');
 const toggle=document.querySelector('.k-motion');
 let paused=false;
 try {paused=localStorage.getItem('karan-motion')==='paused';} catch {}
 function setMotion(){
  const disabled=paused||system.matches;
  root.classList.toggle('motion-paused',disabled);
  root.classList.toggle('motion-allowed',!disabled);
  if(toggle){
   toggle.hidden=system.matches;
   toggle.setAttribute('aria-pressed',String(paused));
   toggle.textContent=paused?'Play motion':'Pause motion';
  }
 }
 setMotion();
 if(toggle)toggle.addEventListener('click',()=>{
  paused=!paused;
  try{localStorage.setItem('karan-motion',paused?'paused':'enabled');}catch{}
  setMotion();
 });
 system.addEventListener('change',setMotion);
 if('IntersectionObserver' in window){
  const enter=new IntersectionObserver(entries=>{for(const e of entries){
   if(e.isIntersecting){e.target.classList.add('k-arrived');enter.unobserve(e.target);}
  }},{threshold:.13});
  for(const item of document.querySelectorAll('[data-motion-item]'))enter.observe(item);
 }
 for(const gallery of document.querySelectorAll('[data-gallery]')){
  const controls=gallery.querySelector('.k-gallery-controls');
  const counters=gallery.querySelector('.k-gallery-count');
  const filters=[...gallery.querySelectorAll('[data-work-filter]')];
  const cards=[...gallery.querySelectorAll('[data-work-category]')];
  controls.hidden=false;
  for(const option of filters)option.addEventListener('click',()=>{
   const filter=option.dataset.workFilter;
   gallery.dataset.currentFilter=filter;
   let count=0;
   for(const card of cards){
    const visible=filter==='all'||card.dataset.workCategory===filter;
    card.hidden=!visible;
    if(visible)count++;
   }
   filters.forEach(button=>button.setAttribute('aria-pressed',String(button===option)));
   counters.textContent=count+' project'+(count===1?'':'s');
  });
 }
 for(const demo of document.querySelectorAll('[data-examples]')){
  const flow=[...demo.querySelectorAll('.s-flow li')];
  const buttons=[...demo.querySelectorAll('button[data-case]')];
  const result=demo.querySelector('.s-response');
  function highlight(i){flow.forEach((item,j)=>item.dataset.highlight=String(j===Math.min(i+1,flow.length-1)));}
  highlight(0);
  buttons.forEach((button,i)=>button.addEventListener('click',()=>{
   demo.dataset.activeCase=String(i);highlight(i);
   result.classList.remove('k-updated');
   requestAnimationFrame(()=>requestAnimationFrame(()=>result.classList.add('k-updated')));
  }));
 }
})();
