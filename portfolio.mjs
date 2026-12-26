// Build with node portfolio.mjs from the repository root. No dependencies.
// Source assets live in portfolio/. The 2023 posts in posts/ are no longer published; vercel.json redirects their old addresses.
import fs from 'node:fs';
import path from 'node:path';
import {refreshedRoutes} from './conversion.mjs';
import {aiIntegration} from './ai-integration.mjs';
import {physioCase} from './physio-case.mjs';
import {seoGeneratorCase} from './seo-generator-case.mjs';
import {siteLinks} from './site-links.mjs';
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
const nav=[['Work','/work'],['Expertise','/#expertise'],['About','/about']];
const brand=`<a class="brand" href="/">${logo}Karan Sangoi</a>`;
const art=`<div class="figure"><div class="art" aria-hidden="true">${['back','core','front'].map(n=>`<img draggable="false" alt="" src="/static/${n}.webp" width="1000" height="1000" fetchpriority="high">`).join('')}</div>${[1,2,3].map(i=>`<span aria-hidden="true" class="cross c${i}">+</span>`).join('')}<button id="split" aria-pressed="false" class="controls">${stack}<span id="switchtext">Explode view</span></button></div>`;
const title=(label,h,lead,bar='')=>`<section class="sub"><div class="eyebrow">${label}</div><h1>${h}<i>.</i></h1><p class="lead">${lead}</p>${bar?'<div class="bar">'+bar+'</div>':''}</section>`;
const stripe=(h,p)=>`<section class="stripe"><h2>${h}</h2><div><p>${p}</p></div></section>`;
const tile=(tag,h,url)=>`<a class="tile" href="${url}"><div><div class="meta">${tag}</div><h2>${h}</h2></div>${arrow}</a>`;
const urls=[];
function page(url,heading,desc,body,revamp=true){
 const seo=esc(heading+' | Karan Sangoi');
 const isActive=(target)=>target===url||(target==='/work'&&url.startsWith('/work/'))||(target==='/#expertise'&&['/automation','/ads-ai-setup','/software','/websites','/ai-integration'].includes(url));
 if(url!='/404')urls.push(url);
 write((url==='/'?'index':url.slice(1))+'.html',`<!doctype html>
<html lang="en"${revamp?' class="revamp kinetic"':''}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${seo}</title><meta name="description" content="${esc(desc)}"><meta name="theme-color" content="${revamp?'#101011':'#0b0c0e'}">
${url==='/404'||process.env.VERCEL_ENV==='preview'?'<meta name="robots" content="noindex">':''}${url!=='/404'?'<link rel="canonical" href="'+base+url+'">':''}
<link rel="icon" href="/static/k.svg"><link rel="preload" as="font" type="font/woff2" href="/static/geist.woff2" crossorigin>
<link rel="stylesheet" href="/static/theme.css"><script defer src="/static/ui.js"></script>${revamp?'<link rel="stylesheet" href="/static/revamp.css"><link rel="stylesheet" href="/static/vivid.css"><link rel="stylesheet" href="/static/workflow.css"><link rel="stylesheet" href="/static/readable.css"><script defer src="/static/contact-bot.js"></script><script defer src="/static/revamp.js"></script><script defer src="/static/life.js"></script><script defer src="/static/workflow.js"></script>':''}
<meta property="og:title" content="${seo}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${base+url}"><meta property="og:type" content="${url.startsWith('/blog/')?'article':'website'}"><meta property="og:image" content="${base}/static/social.jpg"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Person',name:'Karan Sangoi',url:base,jobTitle:'Software engineer',sameAs:Object.values(networks)})}</script></head>
<body><a href="#main" class="skip">Skip to content</a><header class="wrap">${brand}
<nav id="nav" aria-label="Main" class="links">${nav.map(([label,u])=>`<a href="${u}"${isActive(u)?' aria-current="page"':''}>${revamp&&label==='Expertise'?'Services':label}</a>`).join('')}</nav>
${button('Get in touch','/contact','btn alt')}<button id="menu" aria-controls="nav" aria-expanded="false" aria-label="Open navigation"></button></header>
<main class="wrap" id="main">${body}</main>
<footer><div class="wrap footerin">${revamp||url==='/contact'?brand:`<div class="eyebrow">Get in touch</div><h2>Let’s talk<i>.</i></h2><div class="network">${button(email,'mailto:'+email,'btn')}${socials}</div>`}
<div class="foot"><span>© 2026 Karan Sangoi</span><a href="/automation">AI automation</a><a href="/ads-ai-setup">Ads</a><a href="/software">App launch</a><a href="/websites">Websites</a><a href="/ai-integration">For agencies</a><a href="/contact">Contact</a><a href="/privacy">Privacy &amp; analytics</a><a href="#main">Back to top ↑</a></div></div></footer></body></html>`)
}
const quote=`<figure class="quote"><blockquote>“He first took a complete brief of our requirements &amp; problems, studied the same and then offered the options available &amp; also guided us with the best possible one based on our priorities, urgency of delivery &amp; budget.”</blockquote><figcaption>Saloni &nbsp; / &nbsp; Happy Invites Video Invitation</figcaption></figure>`;
refreshedRoutes({page,button,arrow,down});
page('/work/seo-page-generator','SEO Page Generator','How I built an AI tool that turns one spreadsheet into written, checked and published WordPress location pages.',title('AI automation · My own build','SEO Page Generator','One spreadsheet in. A batch of location pages out, written, checked and published to WordPress.')+seoGeneratorCase({button,arrow}));
{
 const lead='How patients can find the right treatment, check the clinic location and request an appointment.';
 page('/work/physiosthanak','PhysioSthanak',lead,title('Clinic website · Google Ads','PhysioSthanak',lead,button('Visit website','https://physiosthanak.com/','btn'))
 +stripe('The problem','A patient may start with a symptom, a neighbourhood or a need for a home visit. Each starting point needs to lead to relevant information without a tour of the full clinic site.')
 +stripe('My approach','I organised the website around treatment and location pages. Visitors can check which services are available, find clinic details and choose how to contact the practice.')
 +`<div id="example">${stripe('Explore it','Try the journey from the back pain or home visit page. Check the service area and follow the contact options. The public site is the reference for current clinic details.')}<figure class="case-capture"><img src="/static/showcase/physiosthanak.webp" width="1328" height="670" alt="Public PhysioSthanak clinic website" loading="lazy" decoding="async"><figcaption>PhysioSthanak’s public website. This visual does not show advertising results.</figcaption></figure></div>${physioCase}${siteLinks('clinic',arrow)}`);
}
page('/about','About','Meet Karan Sangoi, an independent software engineer based in Mumbai, India.',`<section class="hero"><div class="intro"><div class="eyebrow">Mumbai, India</div><h1>I’m Karan Sangoi<i>.</i></h1><p class="lead">I work across interface design, software development and automation. My favourite part is sitting down with someone who knows a problem inside out and building the first version together.</p><div class="bar">${button('See my work','/work','btn')}${button('Tell me what you need','/contact')}</div></div>${art}</section>`+stripe('How I work','I start with a real example. Show me the spreadsheet, the booking process or the email that takes too long to write. I build a small version around that example so we can test the assumptions early.')+stripe('What I care about','A screen should work on a small phone. A workflow should explain what went wrong. And the next person who opens the code should be able to change it.')+quote+siteLinks('about',arrow));
page('/privacy','Privacy & analytics','How this site handles enquiries, hosting information and optional Google Analytics.',title('Site information','Privacy &amp; analytics','The demos run in your browser. The contact form sends the details you choose to provide.')+stripe('Contact','I use the name, email address and details you choose to send through the contact form to respond to your enquiry. Please leave out passwords and sensitive customer information. Social links take you to other sites with their own privacy settings.')+stripe('Hosting','The hosting provider may process network details such as your IP address and browser information to deliver and protect these pages. The contact form uses an invisible browser check to help prevent automated spam.')+stripe('Optional analytics','Google Analytics is off by default. Turning it on allows Google to process page visits, device information and interactions using cookies on this domain. Your choice stays in this browser. A privacy signal such as Do Not Track keeps measurement off.')+`<div class="section"><label><input id="stats" type="checkbox"> Allow Google Analytics</label></div>`);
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
