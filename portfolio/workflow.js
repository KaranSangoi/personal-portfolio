(() => {
 const preference=matchMedia('(prefers-reduced-motion: reduce)');
 for(const story of document.querySelectorAll('[data-story]')){
  const button=story.querySelector('[data-story-button]');
  if(!('IntersectionObserver' in window))continue;
  let visible=false, paused=false, played=false, active=false;
  const stop=()=>{story.dataset.play='complete';active=false;button.textContent='Replay';};
  function update(){
   const disabled=preference.matches||document.documentElement.classList.contains('motion-paused');
   button.hidden=disabled;
   if(disabled){stop();return;}
   if(!visible||document.hidden){
    if(active)story.style.setProperty('--play-state','paused');
    return;
   }
   if(!played){
    played=true;active=true;story.dataset.play='active';
   }
   if(active){
    story.style.setProperty('--play-state',paused?'paused':'running');
    button.textContent=paused?'Resume':'Pause';
   }
  }
  const observer=new IntersectionObserver(([e])=>{
   visible=e.isIntersecting&&e.intersectionRatio>=.45;update();
  },{threshold:[0,.45]});
  observer.observe(story.querySelector('.story-pair'));
  story.addEventListener('animationend', e=>{if(e.animationName==='story-arrive')stop();});
  button.addEventListener('click',()=>{
   if(active)paused=!paused;
   else {played=false;paused=false;story.removeAttribute('data-play');}
   update();
  });
  preference.addEventListener('change',update);
  document.addEventListener('visibilitychange',update);
  new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  update();
 }
})();
