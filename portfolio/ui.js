const one=s=>document.querySelector(s);
const menu=one('#menu');
function expand(on){
  menu.setAttribute('aria-expanded',on);
  menu.setAttribute('aria-label',on?'Close navigation':'Open navigation');
  one('#nav').classList.toggle('open',on);
}
menu.onclick=()=>expand(menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){expand(false);menu.focus()}});
document.addEventListener('click',e=>{if(!menu.contains(e.target))expand(false)});
document.addEventListener('focusin',e=>{if(!one('header').contains(e.target))expand(false)});
const figure=one('.figure');
if(figure){
  const toggle=one('#split'),art=one('.art');
  toggle.onclick=()=>{
    const open=figure.classList.toggle('apart');
    toggle.setAttribute('aria-pressed',open);
    one('#switchtext').textContent=open?'Reassemble':'Explode view';
  };
  if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){
    figure.onpointermove=e=>{
      const rect=figure.getBoundingClientRect();
      art.style.transform='rotateX('+(4-8*(e.clientY-rect.top)/rect.height)+'deg) rotateY('+(-6+12*(e.clientX-rect.left)/rect.width)+'deg)';
    };
    figure.onpointerleave=()=>art.style.transform='';
  }
}
const demo=one('#demo');
if(demo){
  const flows=[
    ['A new enquiry arrives','Find a matching record','Prepare a reply for review','Review queue · 1 draft'],
    ['An enquiry arrives again','Match the previous reference','Attach the note to the original','Review queue · no duplicate'],
    ['An email address is missing','Check required fields','Flag the missing detail','Needs attention · no reply']
  ];
  function render(){
    const f=flows[Number(demo.value)];
    one('#steps').replaceChildren(...f.map(t=>Object.assign(document.createElement('li'),{textContent:t})));
  }
  demo.onchange=render;render();
}
const list=one('#queue');
if(list){
  const state=['To review','To review','Approved'];
  function paint(){
    list.innerHTML='';
    ['Homepage copy','Product photos','Launch checklist'].forEach((item,i)=>{
      const li=document.createElement('li'),b=document.createElement('button');
      b.textContent=state[i]==='Approved'?'Undo':'Approve';
      b.setAttribute('aria-label',b.textContent+' '+item);
      b.onclick=()=>{state[i]=state[i]==='Approved'?'To review':'Approved';paint();list.children[i].querySelector('button').focus()};
      li.append(item,b);list.append(li);
    });
    one('#count').textContent=state.filter(s=>s==='Approved').length+' of 3 approved';
  }paint()
}
const key='ks-stats';
function loadStats(){
  if(location.hostname!=='imkaransangoi.com'||navigator.globalPrivacyControl||navigator.doNotTrack==='1'||one('#analytics'))return;
  const g=document.createElement('script');
  g.id='analytics';g.async=true;g.src='https://www.googletagmanager.com/gtag/js?id=G-WQXZ7Z88TG';
  window.dataLayer=window.dataLayer||[];
  function gtag(){dataLayer.push(arguments)}
  gtag('js',new Date());gtag('config','G-WQXZ7Z88TG',{allow_google_signals:false,allow_ad_personalization_signals:false});
  document.head.append(g)
}
try{
  const stats=one('#stats');
  if(localStorage.getItem(key)==='on')loadStats();
  if(stats){
    stats.checked=localStorage.getItem(key)==='on';
    stats.onchange=()=>{
      localStorage.setItem(key,stats.checked?'on':'off');
      if(!stats.checked){
        document.cookie.split(';').map(c=>c.trim().split('=')[0]).filter(n=>/^_ga($|_)/.test(n)).forEach(n=>{for(const d of ['', '; domain=imkaransangoi.com'])document.cookie=n+'=; max-age=0; path=/'+d});
        location.reload()
      }else loadStats()
    }
  }
}catch{if(one('#stats'))one('#stats').disabled=true}
const draft=one('#draft');
if(draft){
  const status=one('#status'),address='hello@imkaransangoi.com';
  one('#copy').onclick=async()=>{
    try{await navigator.clipboard.writeText(address);one('#copy').textContent='Email copied'}
    catch{one('#copy').textContent='Select the address to copy'}
  };
  draft.onsubmit=e=>{
    e.preventDefault();
    const data=new FormData(draft),subject=data.get('topic').trim(),body=data.get('body').trim();
    if(!subject||!body){status.textContent='Please add a subject and a message.';return}
    status.textContent='Send the draft from your email app. If it didn’t open, copy your message and email '+address+'.';
    location.href='mailto:'+address+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
  }
}
