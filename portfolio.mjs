import {orderDemo} from './order-check.mjs';
// Build with node portfolio.mjs from the repository root. No dependencies.
// Source assets live in portfolio/. Source posts remain in posts/.
import fs from 'node:fs';
import path from 'node:path';
import {refreshedRoutes} from './conversion.mjs';
import {aiIntegration} from './ai-integration.mjs';
import {physioCase} from './physio-case.mjs';
import {seoGeneratorCase} from './seo-generator-case.mjs';
const write=(name,body)=>{
 const file=path.join('dist',name);
 fs.mkdirSync(path.dirname(file),{recursive:true});
 fs.writeFileSync(file,body);
};
fs.cpSync('portfolio','dist/static',{recursive:true});
if(fs.existsSync('public/samples'))fs.cpSync('public/samples','dist/samples',{recursive:true});
const base='https://imkaransangoi.com', email='hello@imkaransangoi.com';
const networks={LinkedIn:'https://www.linkedin.com/in/imkaransangoi',X:'https://x.com/imkaransangoi',GitHub:'https://github.com/KaranSangoi'};
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const logo='<svg aria-hidden="true" viewBox="0 0 36 36"><path d="M1 2h9.8v14L22.8 2h12L21.3 17.4 35.5 34H23L10.8 19.5V34H1Z"/></svg>';
write('static/k.svg',logo.replace('<svg ','<svg fill="#ff682f" xmlns="http://www.w3.org/2000/svg" '));
const glyph=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.65" aria-hidden="true">${d}</svg>`;
const arrow=glyph('<path d="M5 19 19 5M5.5 5H19v13.5"/>');
const down=glyph('<path d="M12 3v17m-7-7 7 7 7-7"/>');
const stack=glyph('<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>');
const button=(title,url,type='text',icon=arrow)=>`<a class="${type}" href="${url}">${title}${icon}</a>`;
const socials=Object.entries(networks).map(([k,v])=>button(k,v)).join('');
const nav=[['Work','/work'],['Expertise','/#expertise'],['About','/about'],['Writing','/blog']];
const brand=`<a class="brand" href="/">${logo}Karan Sangoi</a>`;
const art=`<div class="figure"><div class="art" aria-hidden="true">${['back','core','front'].map(n=>`<img draggable="false" alt="" src="/static/${n}.webp" width="1000" height="1000" fetchpriority="high">`).join('')}</div>${[1,2,3].map(i=>`<span aria-hidden="true" class="cross c${i}">+</span>`).join('')}<button id="split" aria-pressed="false" class="controls">${stack}<span id="switchtext">Explode view</span></button></div>`;
const title=(label,h,lead,bar='')=>`<section class="sub"><div class="eyebrow">${label}</div><h1>${h}<i>.</i></h1><p class="lead">${lead}</p>${bar?'<div class="bar">'+bar+'</div>':''}</section>`;
const stripe=(h,p)=>`<section class="stripe"><h2>${h}</h2><div><p>${p}</p></div></section>`;
const tile=(tag,h,url)=>`<a class="tile" href="${url}"><div><div class="meta">${tag}</div><h2>${h}</h2></div>${arrow}</a>`;
const urls=[];
function page(url,heading,desc,body,revamp=true){
 const seo=esc(heading+' | Karan Sangoi');
 const isActive=(target)=>target===url||(target==='/work'&&url.startsWith('/work/'))||(target==='/blog'&&url.startsWith('/blog/'))||(target==='/#expertise'&&['/automation','/ads-ai-setup','/software','/websites','/ai-integration'].includes(url));
 if(url!='/404')urls.push(url);
 write((url==='/'?'index':url.slice(1))+'.html',`<!doctype html>
<html lang="en"${revamp?' class="revamp kinetic"':''}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${seo}</title><meta name="description" content="${esc(desc)}"><meta name="theme-color" content="${revamp?'#101011':'#0b0c0e'}">
${url==='/404'||process.env.VERCEL_ENV==='preview'?'<meta name="robots" content="noindex">':''}${url!=='/404'?'<link rel="canonical" href="'+base+url+'">':''}
<link rel="icon" href="/static/k.svg"><link rel="preload" as="font" type="font/woff2" href="/static/geist.woff2" crossorigin>
<link rel="stylesheet" href="/static/theme.css"><script defer src="/static/ui.js"></script>${revamp?'<link rel="stylesheet" href="/static/revamp.css"><link rel="stylesheet" href="/static/vivid.css"><link rel="stylesheet" href="/static/workflow.css"><link rel="stylesheet" href="/static/readable.css"><script defer src="/static/revamp.js"></script><script defer src="/static/life.js"></script><script defer src="/static/workflow.js"></script>':''}
<meta property="og:title" content="${seo}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${base+url}"><meta property="og:type" content="${url.startsWith('/blog/')?'article':'website'}"><meta property="og:image" content="${base}/static/social.jpg"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Person',name:'Karan Sangoi',url:base,jobTitle:'Software engineer',sameAs:Object.values(networks)})}</script></head>
<body><a href="#main" class="skip">Skip to content</a><header class="wrap">${brand}
<nav id="nav" aria-label="Main" class="links">${nav.map(([label,u])=>`<a href="${u}"${isActive(u)?' aria-current="page"':''}>${revamp&&label==='Expertise'?'Services':label}</a>`).join('')}</nav>
${button('Get in touch','/contact','btn alt')}<button id="menu" aria-controls="nav" aria-expanded="false" aria-label="Open navigation"></button></header>
<main class="wrap" id="main">${body}</main>
<footer><div class="wrap footerin">${revamp||url==='/contact'?brand:`<div class="eyebrow">Get in touch</div><h2>Let’s talk<i>.</i></h2><div class="network">${button(email,'mailto:'+email,'btn')}${socials}</div>`}
<div class="foot"><span>© 2026 Karan Sangoi</span><a href="/privacy">Privacy &amp; analytics</a><a href="/#expertise">Services</a><a href="/contact">Contact</a><a href="#main">Back to top ↑</a></div></div></footer></body></html>`)
}
// Project illustrations. Each uses its own visual language, without simulated client results.
function cover(n){
 const colors=['#c2dce8','#e0dace','#261a16'];
 const lines=Array.from({length:44},(_,i)=>`<path d="M${i*11-210} 720Q${i*7+20} ${i*4-20} 490 ${350-i*3}T${1000+i*9} -50" fill="none" stroke="#14507c" stroke-width="1.4"/>`).join('');
 const rings=Array.from({length:17},(_,i)=>`<ellipse rx="${128+i*9}" ry="99" transform="rotate(${11*i})" fill="none" stroke="#ff723c" stroke-width="2.5"/>`).join('');
 const shapes=[
 `<g transform="translate(-80 30) rotate(14 500 350)">${lines}</g><circle cx="500" cy="350" r="140" fill="#14507c"/><path d="M465 260h70v55h55v70h-55v55h-70v-55h-55v-70h55Z" fill="#f4f4f4"/><circle cx="545" cy="303" r="28" fill="#e8899c"/>`,
 `<g transform="translate(500 350) rotate(-13)">${[0,1,2].map(i=>`<g transform="translate(${(i-1)*115} ${(i-1)*75})"><rect x="-215" y="-140" width="430" height="280" rx="21" fill="${['#232320','#929b80','#f6f4eb'][i]}" stroke="#232320" stroke-width="3"/><circle cx="135" cy="-65" r="36" fill="none" stroke="#232320" stroke-width="4"/><path d="M116-64l13 14 26-29" stroke="#222" stroke-width="6" fill="none"/><path stroke="#222" stroke-width="7" d="M-165 35h156m-156 26H91m-256 26H34"/></g>`).join('')}</g>`,
 `<g transform="translate(500 350)">${rings}<circle r="35" fill="#ff682f"/></g>`];
 return `<div class="cover" style="background:${colors[n]}"><svg aria-hidden="true" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid slice">${shapes[n]}</svg></div>`;
}
const work=[
 ['physiosthanak','PhysioSthanak','Clinic website · Google Ads','How patients can find the right treatment, check the clinic location and request an appointment.','A patient may start with a symptom, a neighbourhood or a need for a home visit. Each starting point needs to lead to relevant information without a tour of the full clinic site.','I organised the website around treatment and location pages. Visitors can check which services are available, find clinic details and choose how to contact the practice.','Try the journey from the back pain or home visit page. Check the service area and follow the contact options. The public site is the reference for current clinic details.'],
 ['review-queue','Review queue','Interactive prototype','Try approving a project handoff without chasing decisions across email threads.','A list of files tells a project owner very little about what’s still waiting on them. This experiment puts the decision on the same line as the item.','I kept the model to two states and made each approval reversible. The counter derives from the list, so it stays in sync when an approval changes.','Try approving the remaining items, then undo one. Everything resets on reload. The sample runs only in this tab.'],
 ['intake','Enquiry routing','Interactive prototype','See how a team can catch duplicate enquiries before two people reply to the same customer.','A second enquiry can start another follow-up sequence by mistake. A missing address can stop a reply entirely. Both cases need a visible path.','I modelled three inputs and routed each through explicit checks. Only a complete, new request reaches the draft stage. This demo uses fixed rules and sample data.','Switch between the three examples. Each shows what reaches a person for review. No live inbox, AI API or customer data is connected.']
];
const cards=`<div class="grid">${work.map(([slug,h,label,d],i)=>`<a class="project" href="/work/${slug}">${cover(i)}<div class="meta">${label}</div><h3>${h}${arrow}</h3><p>${d}</p></a>`).join('')}</div>`;
const quote=`<figure class="quote"><blockquote>“He first took a complete brief of our requirements &amp; problems, studied the same and then offered the options available &amp; also guided us with the best possible one based on our priorities, urgency of delivery &amp; budget.”</blockquote><figcaption>Saloni &nbsp; / &nbsp; Happy Invites Video Invitation</figcaption></figure>`;
refreshedRoutes({page,button,arrow,down,cards,quote});
page('/work/order-check','Supplier order check demo','Try checking a sample supplier order against invoiced quantities and download a review CSV. Nothing is sent.',orderDemo);
page('/work/seo-page-generator','SEO Page Generator','How I built an AI tool that turns one spreadsheet into written, checked and published WordPress location pages.',title('AI automation · My own build','SEO Page Generator','One spreadsheet in. A batch of location pages out, written, checked and published to WordPress.')+seoGeneratorCase({button}));
work.forEach(([slug,h,label,lead,first,second,final],i)=>{
 const demo=[(fs.existsSync('portfolio/showcase/physiosthanak.webp')?`<figure class="case-capture"><img src="/static/showcase/physiosthanak.webp" width="1328" height="670" alt="Public PhysioSthanak clinic website" loading="lazy" decoding="async"><figcaption>PhysioSthanak’s public website. This visual does not show advertising results.</figcaption></figure>`:`<div class="project">${cover(0)}</div>`),`<div class="lab"><div class="eyebrow">Example · Client review</div><ul id="queue"></ul><div id="count" role="status"></div></div>`,`<div class="lab"><label for="demo" class="eyebrow">Sample enquiry</label><select id="demo"><option value="0">New request</option><option value="1">Duplicate request</option><option value="2">Email missing</option></select><ol id="steps" aria-live="polite"></ol></div>`][i];
 page('/work/'+slug,h,lead,title(label,h,lead,i===0?button('Visit website','https://physiosthanak.com/','btn'):button('Try the demo','#example','btn',down))+stripe('The problem',first)+stripe('My approach',second)+`<div id="example">${stripe('Explore it',final)}${demo}</div>${i===0?physioCase:''}<div class="section">${tile('Next project',work[(i+1)%3][1],'/work/'+work[(i+1)%3][0])}</div>`)
});
page('/about','About','Meet Karan Sangoi, an independent software engineer based in Mumbai, India.',`<section class="hero"><div class="intro"><div class="eyebrow">Mumbai, India</div><h1>I’m Karan Sangoi<i>.</i></h1><p class="lead">I work across interface design, software development and automation. My favourite part is sitting down with someone who knows a problem inside out and building the first version together.</p><div class="bar">${button('See my work','/work','btn')}${button('Tell me what you need','/contact')}</div></div>${art}</section>`+stripe('How I work','I start with a real example. Show me the spreadsheet, the booking process or the email that takes too long to write. I build a small version around that example so we can test the assumptions early.')+stripe('What I care about','A screen should work on a small phone. A workflow should explain what went wrong. And the next person who opens the code should be able to change it.')+quote);
page('/privacy','Privacy & analytics','How this site handles enquiries, hosting information and optional Google Analytics.',title('Site information','Privacy &amp; analytics','The demos run in your browser. The contact form sends the details you choose to provide.')+stripe('Contact','I use the name, email address and details you choose to send through the contact form to respond to your enquiry. Please leave out passwords and sensitive customer information. Social links take you to other sites with their own privacy settings.')+stripe('Hosting','The hosting provider may process network details such as your IP address and browser information to deliver and protect these pages.')+stripe('Optional analytics','Google Analytics is off by default. Turning it on allows Google to process page visits, device information and interactions using cookies on this domain. Your choice stays in this browser. A privacy signal such as Do Not Track keeps measurement off.')+`<div class="section"><label><input id="stats" type="checkbox"> Allow Google Analytics</label></div>`);
const posts=fs.readdirSync('posts').filter(f=>/\.mdx?$/.test(f)&&!/^readme/i.test(f)).map(file=>{
 const data=fs.readFileSync(path.join('posts',file),'utf8').replaceAll('\r','');
 const [,front,content]=data.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
 const meta=Object.fromEntries(front.split('\n').map(l=>[l.split(':')[0],l.slice(l.indexOf(':')+1).trim().replace(/^['"]|['"]$/g,'')]));
 return {...meta,content,slug:file.replace(/\.mdx?$/,'')};
}).sort((a,b)=>b.date.localeCompare(a.date));
for(const post of posts){
 const article=post.content.trim().split(/\n\s*\n/).map(b=>{
  const s=esc(b.trim()).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');
  if(/^# /.test(s))return '';
  if(/^##+ /.test(s))return '<h2>'+s.replace(/^#+ /,'')+'</h2>';
  return '<p>'+s.replaceAll('\n','<br>')+'</p>'
 }).join('');
 page('/blog/'+post.slug,post.title,post.description,`<article class="article">${title('Writing / '+esc(post.date),esc(post.title).replace(/\.$/,''),esc(post.description))}${article}<div class="bar">${button('All writing','/blog')}</div></article>`)
}
page('/blog','Writing','Karan Sangoi’s archive of articles on software and automation for coaches.',title('Archive','Writing','Notes from my work on technology and automation for online coaches.')+'<div class="section">'+posts.map(p=>tile(esc(p.date),esc(p.title),'/blog/'+p.slug)).join('')+'</div>');
page('/ai-integration','AI integration for agencies','White-label follow-up automations for agencies with HVAC and plumbing clients: unsold-estimate follow-up and past-customer campaigns, built by Karan Sangoi.',aiIntegration({button,arrow,down}));
// The HVAC follow-up demo: its files are copied to /static/hvac-demo/ with the rest of portfolio/.
write('ai-integration/demo.html',fs.readFileSync('portfolio/hvac-demo/index.html','utf8')
 .replace(/(href|src)="(style\.css|engine\.js|data\.js|app\.js)"/g,'$1="/static/hvac-demo/$2?v=2"')
 .replace('</head>','<link rel="icon" href="/static/k.svg">\n</head>')
 .replace('<body>','<body><div class="credit"><span>A working demo by Karan Sangoi. The company and customers are made up.</span><a href="/ai-integration">Back to the partner page</a></div>'));
fs.rmSync('dist/static/hvac-demo/index.html');
page('/404','Page not found','This page could not be found.',title('404','Page not found','This address may have changed.',button('Back home','/','btn')));
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(url=>'<url><loc>'+base+url+'</loc></url>').join('')+'</urlset>');
write('robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml\n');
console.log('Built '+urls.length+' portfolio pages and a custom 404.');
