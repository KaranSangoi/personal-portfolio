(() => {
 const calm=matchMedia('(prefers-reduced-motion: reduce)');
 // Broken / Fixed pictures. Shows the problem first, then flips once by itself so people notice the switch.
 for(const fix of document.querySelectorAll('[data-fix]')){
  const buttons=[...fix.querySelectorAll('[data-to]')],views=[...fix.querySelectorAll('[data-view]')];
  let touched=false;
  const show=i=>{fix.dataset.now=i;buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.to===i)));views.forEach(v=>{v.hidden=v.dataset.view!==i;});};
  show('0');
  buttons.forEach(b=>b.addEventListener('click',()=>{touched=true;show(b.dataset.to);}));
  if(!calm.matches&&'IntersectionObserver' in window){
   const seen=new IntersectionObserver(([e])=>{if(e.isIntersecting){seen.disconnect();setTimeout(()=>{if(!touched)show('1');},2600);}},{threshold:.6});
   seen.observe(fix);
  }
 }
 for(const day of document.querySelectorAll('.day')){
  const buttons=[...day.querySelectorAll('[data-day-to]')];
  buttons.forEach(b=>b.addEventListener('click',()=>{day.dataset.day=b.dataset.dayTo;buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));}));
 }
})();
