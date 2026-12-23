// Build with node portfolio.mjs from the repository root. No dependencies.
// Copy lives in copy.mjs and faq.mjs, pictures in scenes.mjs, styles in portfolio/site.css.
// The 2023 posts in posts/ are no longer published; vercel.json redirects their old addresses.
import fs from 'node:fs';
import path from 'node:path';
import {services,ticket,steps} from './copy.mjs';
import {faq} from './faq.mjs';
import {switcher,doors} from './scenes.mjs';
import {enquiryForm,film,directDelivery} from './enquiries.mjs';
import {tryDemos} from './order-check.mjs';
const write=(name,body)=>{const file=path.join('dist',name);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,body);};
fs.cpSync('portfolio','dist/static',{recursive:true});
if(fs.existsSync('public/samples'))fs.cpSync('public/samples','dist/samples',{recursive:true});
const base='https://imkaransangoi.com',email='hello@imkaransangoi.com',version='4';
const networks={LinkedIn:'https://www.linkedin.com/in/imkaransangoi',X:'https://x.com/imkaransangoi',GitHub:'https://github.com/KaranSangoi'};
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const logo='<svg aria-hidden="true" viewBox="0 0 36 36"><path d="M1 2h9.8v14L22.8 2h12L21.3 17.4 35.5 34H23L10.8 19.5V34H1Z"/></svg>';
write('static/k.svg',logo.replace('<svg ','<svg fill="#FF4A2E" xmlns="http://www.w3.org/2000/svg" '));
const btn=(t,u,c='')=>`<a class="btn ${c}" href="${u}">${t}</a>`;
const nav=[...['launch','ai','ads','web'].map(k=>[services[k].nav,services[k].url]),['Work','/work'],['About','/about']];
const urls=[];
function page(url,heading,desc,body,{tone='plain',cta='#enquiry'}={}){
 const seo=esc(url==='/'?heading:heading+' | Karan Sangoi');
 if(url!=='/404')urls.push(url);
 const active=u=>u===url||(u==='/work'&&url.startsWith('/work/'));
 const person={'@context':'https://schema.org','@type':'Person',name:'Karan Sangoi',url:base,jobTitle:'Software engineer',sameAs:Object.values(networks)};
 write((url==='/'?'index':url.slice(1))+'.html',`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${seo}</title><meta name="description" content="${esc(desc)}"><meta name="theme-color" content="#ffffff">
${url==='/404'||process.env.VERCEL_ENV==='preview'?'<meta name="robots" content="noindex">':''}${url!=='/404'?`<link rel="canonical" href="${base+url}">`:''}
<link rel="icon" href="/static/k.svg"><link rel="preload" as="font" type="font/woff2" href="/static/bricolage.woff2" crossorigin><link rel="preload" as="font" type="font/woff2" href="/static/schibsted.woff2" crossorigin>
<link rel="stylesheet" href="/static/site.css?v=${version}"><noscript><style>.fix-switch,.day-switch{display:none}.fix-view{display:block!important;margin-bottom:24px}.day .then{display:inline!important}</style></noscript>
<script defer src="/static/ui.js?v=${version}"></script><script defer src="/static/revamp.js?v=${version}"></script><script defer src="/static/site.js?v=${version}"></script>
<meta property="og:title" content="${seo}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${base+url}"><meta property="og:type" content="website"><meta property="og:image" content="${base}/static/social.jpg"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(person)}</script></head>
<body class="tone-${tone}"><a href="#main" class="skip">Skip to content</a>
<header><div class="wrap head"><a class="brand" href="/">${logo}Karan Sangoi</a>
<nav id="nav" aria-label="Main">${nav.map(([l,u])=>`<a href="${u}"${active(u)?' aria-current="page"':''}>${l}</a>`).join('')}</nav>
${btn('Get in touch',body.includes('id="enquiry"')?cta:'/contact','small')}<button id="menu" aria-controls="nav" aria-expanded="false" aria-label="Open navigation"><i></i><i></i></button></div></header>
<main id="main">${body}</main>
<footer><div class="wrap"><a class="foot-line" href="/contact">Something not working? Tell me.</a>
<div class="foot"><nav aria-label="Footer">${[...nav,[services.agency.nav,services.agency.url],['Contact','/contact'],['Privacy','/privacy']].map(([l,u])=>`<a href="${u}">${l}</a>`).join('')}</nav>
<nav aria-label="Social">${Object.entries(networks).map(([l,u])=>`<a href="${u}">${l}</a>`).join('')}<a href="mailto:${email}">${email}</a></nav><span>© 2026 Karan Sangoi, Mumbai</span></div></div></footer></body></html>`);
}
// ---- shared pieces
const contactBand=(mode,label,heading)=>`<section class="band ask"><div class="wrap ask-in"><div><p class="ask-big">${heading}</p><p>A few lines are enough. It comes straight to me, and I’ll tell you where I’d start.</p></div>${enquiryForm({mode,compact:true,label,heading:'Write it how you’d say it'})}</div></section>`;
const nextStrips=(ids)=>`<nav class="strips" aria-label="Related pages">${ids.map(id=>{const x={seo:['/work/seo-page-generator','cobalt','See the page generator I built','One spreadsheet in, published pages out'],clinic:['/work/physiosthanak','mint','See the clinic website and ads','PhysioSthanak, Mumbai'],...Object.fromEntries(Object.entries(services).map(([k,s])=>[k,[s.url,s.tone,s.h1,'']]))}[id];return `<a class="strip s-${x[1]}" href="${x[0]}"><b>${x[2]}</b>${x[3]?`<span>${x[3]}</span>`:''}</a>`;}).join('')}</nav>`;
const faqBand=(mode)=>`<section class="band faq"><div class="wrap split"><h2>Before you write to me</h2><div>${faq[mode].map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>`;
const quote=`<section class="band said"><figure class="wrap"><blockquote>“He first took a complete brief of our requirements &amp; problems, studied the same and then offered the options available &amp; also guided us with the best possible one based on our priorities, urgency of delivery &amp; budget.”</blockquote><figcaption>Saloni, Happy Invites Video Invitation</figcaption></figure></section>`;
const projects=[
 {id:'seo-generator',tone:'cobalt',name:'SEO Page Generator',mine:'I built it, start to finish',note:'One spreadsheet becomes a batch of written, checked and published WordPress pages.',href:'/work/seo-page-generator',link:'Read how it works',h:640,alt:'Illustration of the SEO Page Generator: spreadsheet rows on the left, published location pages on the right'},
 {id:'purista',tone:'tomato',name:'Purista Agro',mine:'Website and Meta Ads',note:'An animated storefront for a strawberry farm. The picture is a preview, not the live checkout.',href:'https://puristagro.com/',link:'Visit the site',h:778,alt:'Purista Agro animated strawberry storefront preview, not the live checkout'},
 {id:'physiosthanak',tone:'mint',name:'PhysioSthanak',mine:'Website and Google Ads',note:'Treatment pages and a clear way to contact the clinic.',href:'/work/physiosthanak',link:'Read the case study',h:670,alt:'Public PhysioSthanak clinic website'},
 {id:'btru',tone:'sky',name:'btrU',mine:'Frontend, as part of the product team',note:'A health search product.',href:'https://btru.ai/',link:'Visit the site',h:656,alt:'Public btrU website'},
 {id:'occiai',tone:'pink',name:'OcciAI',mine:'Contributed to the project',note:'The public site for a patient pathway platform.',href:'https://www.occiai.com/',link:'Visit the site',h:710,alt:'Public OcciAI product website'},
 {id:'stryke',tone:'sun',name:'Stryke',mine:'Contributed to the project',note:'Shown here: its feature section on Stryker Digital’s site.',href:'https://stryker-digital.com/#stryke',link:'Visit the site',h:584,alt:'Public Stryke product section on Stryker Digital'}
];
const shot=(p,lazy=true)=>`<img src="/static/showcase/${p.id}.webp" width="1328" height="${p.h}" alt="${p.alt}"${lazy?' loading="lazy"':''} decoding="async">`;
// ---- home
const door=(k,q,go)=>`<a class="door s-${services[k].tone}" href="${services[k].url}">${doors[k]}<q>${q}</q><span>${go}</span></a>`;
const day=[['08:00','Type up a supplier order','Approve one flagged line'],['10:30','Answer “how much is it?” again','Read the drafted reply, press send'],['13:00','Remember last week’s quote','The follow-up is already written'],['16:00','Open three apps for one report','Ask one question'],['21:00','Sort receipts at the kitchen table','Check the two it wasn’t sure about']];
page('/','AI Automation, App Fixes, Websites & Ads | Karan Sangoi','App keeps breaking? Ads not bringing calls? Buried in admin? Karan Sangoi, a software engineer in Mumbai, finds the cause and fixes it.',`
<section class="home-hero"><div class="wrap"><h1>App keeps breaking? Ads not paying? Buried in admin?</h1><div class="hero-side"><p>I’m <a href="/about">Karan</a>. I find out why, then fix it. Pick the one that sounds like you.</p></div></div></section>
<section class="doors" id="expertise" aria-label="What’s going wrong?">
${door('launch','It worked in the preview. Then a customer tried to pay.','Fix my app')}${door('ads','I’m paying for clicks and the phone isn’t ringing.','Check my ads')}${door('web','People visit my website, then leave.','Fix my website')}${door('ai','I spend my evenings typing up the day.','Cut my admin')}</section>
<section class="band day" data-day="now"><div class="wrap"><div class="day-top"><h2>A normal Tuesday, twice</h2><div class="day-switch" role="group" aria-label="Compare the day"><button type="button" aria-pressed="true" data-day-to="now">Without help</button><button type="button" aria-pressed="false" data-day-to="then">With AI doing the typing</button></div></div>
<ol>${day.map(([t,a,b])=>`<li><time>${t}</time><span class="now">${a}</span><span class="then">${b}</span></li>`).join('')}</ol>
<p class="source">US small business owners say 27% of their week goes on admin, in a <a href="https://www.xero.com/us/media-releases/spreadsheet-tax/">Xero survey of 1,000 owners, November 2026</a>.</p>${btn('Get my evenings back','/automation')}</div></section>
<section class="band proof s-cobalt"><div class="wrap"><div class="proof-top"><h2>I had this problem too. So I built the fix.</h2><p>Local businesses need a page for every town they serve. I’ve built more than <b>80,000</b> of those pages in my work, so I made a tool that writes, checks and publishes them. It’s in use on live client websites.</p></div>${film('seo','How the SEO Page Generator works')}${btn('Read how I built it','/work/seo-page-generator','light')}</div></section>
<section class="band rail-band"><div class="wrap rail-top"><h2>Real things I’ve worked on</h2>${btn('See all the work','/work','ghost')}</div><div class="rail" tabindex="0" role="region" aria-label="Projects, scroll sideways">${projects.slice(1).map(p=>`<a class="slide s-${p.tone}" href="${p.href}">${shot(p)}<b>${p.name}</b><span>${p.mine}</span></a>`).join('')}</div></section>
${quote}
${contactBand('other','Send it to Karan','What’s not working?')}
`);
// ---- services
const order={launch:['seo','web','ai'],ai:['seo','ads','agency'],ads:['web','ai','seo'],web:['clinic','ads','launch'],agency:['ai','seo']};
for(const [mode,s] of Object.entries(services)){
 const t=ticket[mode];
 const proof={
  launch:`<section class="band one-proof s-cobalt"><div class="wrap"><h2>I launch my own apps too</h2>${shot(projects[0])}<p>The SEO Page Generator has sign-in, a database, background jobs and publishing. Real people use it on live client websites, so I know what breaks after launch.</p>${btn('See the app I built','/work/seo-page-generator','light')}</div></section>`,
  ai:`<section class="band proof s-cobalt"><div class="wrap"><div class="proof-top"><h2>One I built for a real, boring job</h2><p>Writing a page for every town a business serves. A spreadsheet goes in, checked pages come out, and it’s in use on live client websites.</p></div>${film('seo','How the SEO Page Generator works')}${btn('Read the case study','/work/seo-page-generator','light')}</div></section>`,
  ads:`<section class="band one-proof s-mint"><div class="wrap"><h2>Clicks and patients aren’t the same thing</h2>${shot(projects[2])}<p>I built PhysioSthanak’s website and worked on its Google Ads. We treat a click, an enquiry, a booking and a visit as four different things.</p>${btn('Read the case study','/work/physiosthanak')}</div></section>`,
  web:`<section class="band one-proof s-sky"><div class="wrap"><h2>A clinic site built around the patient’s question</h2>${shot(projects[2])}<p>Someone with back pain doesn’t want a tour. PhysioSthanak’s site starts with the treatment, shows where the clinic is, and makes contact easy.</p>${btn('Read the case study','/work/physiosthanak')}</div></section>`,
  agency:`<section class="band one-proof s-cobalt"><div class="wrap"><h2>Be the customer. Try to break it.</h2><p>This is a working version for a made-up heating company. Press play, reply as any customer, opt out or book a visit. The offer is new, so there’s no client case study yet. The demo is real, working code.</p>${btn('Open the live demo','/ai-integration/demo','light')}<a class="demo-peek" href="/ai-integration/demo" tabindex="-1" aria-hidden="true"><span>Hi Dana, any questions about the quote?</span><span>STOP</span><span>Done. No more messages.</span></a></div></section>`
 }[mode];
 page(s.url,s.title,s.description,`
<section class="hero s-${s.tone}"><div class="wrap hero-in"><div><h1>${s.h1}</h1><p class="lead">${s.lead}</p><div class="actions">${btn(s.cta,'#enquiry')}${mode==='ai'?btn('Try it yourself','#try','ghost'):mode==='agency'?btn('Try the live demo','/ai-integration/demo','ghost'):btn('Watch it, under a minute','#example','ghost')}</div></div>${switcher(mode,s.switch)}</div></section>
<section class="band symptoms"><div class="wrap split"><h2>${s.familiar}</h2><div>${s.symptoms.map(([q,a],i)=>`<details name="symptom"${i===0?' open':''}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>
<section class="band theatre" id="example"><div class="wrap"><h2>${s.film}</h2>${film(mode,s.film)}</div></section>
${mode==='ai'?tryDemos:''}
<section class="band ticket-band s-${s.tone}"><div class="wrap ticket-in"><div><h2>${s.outcome}</h2><ol class="steps">${steps[mode].map(([h,p])=>`<li><b>${h}</b><span>${p}</span></li>`).join('')}</ol></div>
<div class="slot"><div class="ticket"><h3>Your job ticket</h3><ul>${t.got.map(x=>`<li>${x}</li>`).join('')}</ul><dl><dt>Not included</dt><dd>${t.not}</dd><dt>What you pay for</dt><dd>${t.pay}</dd><dt>What I need first</dt><dd>${t.need}</dd></dl></div></div></div></section>
${proof}
${faqBand(mode)}
${contactBand(mode,s.cta,s.formTitle)}
${nextStrips(order[mode])}`,{tone:s.tone});
}
// ---- work
page('/work','Websites, Apps & AI Tools I’ve Built','Websites, apps, ads and AI tools Karan Sangoi has built or worked on, with his exact part in each one.',`
<section class="plain-hero"><div class="wrap"><h1>Real projects, and exactly what I did on them</h1><p class="lead">Some I built alone. On others I was part of a team, and it says so.</p></div></section>
${projects.map((p,i)=>`<section class="work-row s-${p.tone}${i%2?' flip':''}" id="work-${p.id}"><div class="wrap"><div><h2>${p.name}</h2><p class="mine">${p.mine}</p><p>${p.note}</p>${btn(p.link,p.href,p.tone==='cobalt'?'light':'')}</div>${shot(p,i>0)}</div></section>`).join('')}
${nextStrips(['launch','ai','ads','web'])}`);
page('/work/seo-page-generator','WordPress Location Page Generator','A page for every town you serve, without writing each one by hand. How I built an AI tool that writes, checks and publishes WordPress location pages.',`
<section class="hero tall s-cobalt"><div class="wrap"><h1>40 towns to cover and no time to write 40 pages?</h1><p class="lead">I built a tool for that. One spreadsheet goes in. Written, checked pages come out, live on WordPress.</p>${film('seo','How the SEO Page Generator works')}</div></section>
<section class="band numbers"><div class="wrap"><p><b>80,000+</b> local pages built in my work so far. Doing it by hand taught me what to automate. That total is my wider work, not this tool’s alone.</p></div></section>
<section class="band checks s-pink"><div class="wrap split"><h2>It marks its own homework</h2><ul><li><b>Too short?</b> It writes that part again.</li><li><b>Same question as another page?</b> It asks for a new one.</li><li><b>Keyword stuffed in everywhere?</b> Back it goes.</li><li><b>Company name missing?</b> It writes that part again.</li></ul></div></section>
<section class="band"><div class="wrap split"><h2>Goes where your site already is</h2><div class="prose"><p class="editors"><span>Elementor</span><span>Divi</span><span>WPBakery</span><span>Avada</span><span>Classic editor</span></p><p>Pages use the client’s own template, so they match the rest of the site. On Elementor sites, each new town page is also linked from its county page.</p><p>A person still picks the towns, looks at the live page and finishes the images. I don’t promise rankings from it.</p><p>Built with Next.js, TypeScript, PostgreSQL and the WordPress API.</p></div></div></section>
${contactBand('ai','Tell me the job','What does your team rebuild every month?')}
${nextStrips(['ai','clinic'])}`);
page('/work/physiosthanak','Physiotherapy Clinic Website & Google Ads','How I built PhysioSthanak’s website around treatments and locations, and separated ad clicks from real enquiries, bookings and visits.',`
<section class="hero tall s-mint"><div class="wrap"><h1>Someone in pain won’t hunt through your menu</h1><p class="lead">So PhysioSthanak’s website starts with what hurts, then where the clinic is, then how to get in touch.</p><div class="actions">${btn('Visit the clinic’s website','https://physiosthanak.com/')}</div>${shot(projects[2],false)}</div></section>
<section class="band"><div class="wrap split"><h2>Every way in leads somewhere useful</h2><div class="prose"><p>One patient searches a symptom. Another searches their area, or needs a home visit. I built treatment and location pages so each of them lands on the right answer first.</p><p>From there they can check what the clinic treats, where it works, and how to ask for an appointment.</p></div></div></section>
<section class="band four s-pink"><div class="wrap"><h2>A click isn’t a patient</h2><ol><li><b>Click</b><span>They opened the site.</span></li><li><b>Enquiry</b><span>They got in touch.</span></li><li><b>Booking</b><span>They chose a time.</span></li><li><b>Visit</b><span>They walked in.</span></li></ol><p>I worked on the Google Ads so these four stay separate. If a visit can’t be traced to an ad, it stays unknown. I’m not showing ad results here.</p></div></section>
${contactBand('web','Tell me about your site','Where do your visitors get lost?')}
${nextStrips(['web','ai','seo'])}`);
page('/about','About Karan Sangoi, Software Engineer','Karan Sangoi is a software engineer in Mumbai who fixes apps, automates admin and builds websites. You work with him directly.',`
<section class="about-hero s-tomato"><div class="wrap"><div><h1>I’m Karan. When you write, I’m the one who answers.</h1><p class="lead">I’m a software engineer in Mumbai. I build websites and apps, and I use AI to take boring jobs off people’s hands.</p><div class="actions">${btn('Tell me what’s not working','/contact')}${btn('See my work','/work','ghost')}</div></div>
<div class="figure"><div class="art" aria-hidden="true">${['back','core','front'].map(n=>`<img draggable="false" alt="" src="/static/${n}.webp" width="1000" height="1000">`).join('')}</div><button id="split" aria-pressed="false" class="btn small light"><span id="switchtext">Explode view</span></button></div></div></section>
<section class="band"><div class="wrap split"><h2>Show me the messy version</h2><div class="prose"><p>The spreadsheet with six tabs. The email that takes too long to write. The app that works until someone else touches it.</p><p>I start with one real example, build a small fix around it, and test it before we make it bigger.</p></div></div></section>
<section class="band checks s-sky"><div class="wrap split"><h2>Three things I won’t skip</h2><ul><li><b>It works on a small phone.</b> That’s where your customers are.</li><li><b>It says what went wrong.</b> No silent failures.</li><li><b>Someone else can change it.</b> You’re never stuck with me.</li></ul></div></section>
${quote}
${nextStrips(['seo','clinic'])}`,{tone:'tomato'});
page('/contact','Contact','Tell Karan Sangoi what’s not working: your app, ads, website or admin. A few lines are enough.',`
<section class="band ask contact"><div class="wrap ask-in"><div><h1 class="ask-big">What’s not working?</h1><p>${directDelivery?'Your message comes straight to me. No call to book, no account to make.':'Write a draft here, or use the email address below.'}</p><p><a href="mailto:${email}">${email}</a></p></div>${enquiryForm({label:'Send it to Karan'})}</div></section>`);
page('/privacy','Privacy & Analytics','How this site handles enquiries, hosting information and optional Google Analytics.',`
<section class="plain-hero"><div class="wrap"><h1>Privacy and analytics</h1><p class="lead">The demos run in your browser. The contact form sends only what you choose to write.</p></div></section>
<section class="band"><div class="wrap prose"><h2>Contact</h2><p>I use the name, email address and details you choose to send through the contact form to respond to your enquiry. Please leave out passwords and sensitive customer information. Social links take you to other sites with their own privacy settings.</p><h2>Hosting</h2><p>The hosting provider may process network details such as your IP address and browser information to deliver and protect these pages.</p><h2>Optional analytics</h2><p>Google Analytics is off by default. Turning it on allows Google to process page visits, device information and interactions using cookies on this domain. Your choice stays in this browser. A privacy signal such as Do Not Track keeps measurement off.</p><label class="check"><input id="stats" type="checkbox"> Allow Google Analytics</label></div></section>`);
write('ai-integration/demo.html',fs.readFileSync('portfolio/hvac-demo/index.html','utf8')
 .replace(/(href|src)="(style\.css|engine\.js|data\.js|app\.js)"/g,'$1="/static/hvac-demo/$2?v=2"')
 .replace('</head>','<link rel="icon" href="/static/k.svg">\n</head>')
 .replace('<body>','<body><div class="credit"><span>A working demo by Karan Sangoi. The company and customers are made up.</span><a href="/ai-integration">Back to the partner page</a></div>'));
fs.rmSync('dist/static/hvac-demo/index.html');
page('/404','Page not found','This page could not be found.',`<section class="plain-hero"><div class="wrap"><h1>This page isn’t here</h1><p class="lead">The address may have changed. Start from the homepage and pick what’s going wrong.</p>${btn('Go to the homepage','/')}</div></section>`);
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(url=>'<url><loc>'+base+url+'</loc></url>').join('')+'</urlset>');
write('robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml\n');
console.log('Built '+urls.length+' portfolio pages and a custom 404.');
