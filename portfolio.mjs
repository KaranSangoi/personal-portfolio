// Build with node portfolio.mjs from the repository root. No dependencies.
// Source assets live in portfolio/. Source posts remain in posts/.
import fs from 'node:fs';
import path from 'node:path';
import {aiIntegration} from './ai-integration.mjs';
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
const icons=[glyph('<rect x="2" y="4" width="20" height="16" rx="2.5"/><path d="M2 9h20M6 6.5h.1m2.4 0h.1M13 14l4-1-1 4-1-2z"/>'),glyph('<path d="m12 1.5 9.4 5.25v10.5L12 22.5l-9.4-5.25V6.75zM2.7 6.75l9.3 5.3 9.3-5.3M12 12v10.5M7.2 4.2l9.4 5.3v5"/>'),glyph('<path d="M12 2c0 6 4 10 10 10-6 0-10 4-10 10 0-6-4-10-10-10C8 12 12 8 12 2ZM19 2v5m-2.5-2.5h5M5 17v4m-2-2h4"/>')];
const button=(title,url,type='text',icon=arrow)=>`<a class="${type}" href="${url}">${title}${icon}</a>`;
const socials=Object.entries(networks).map(([k,v])=>button(k,v)).join('');
const nav=[['Work','/work'],['Expertise','/#expertise'],['About','/about'],['Writing','/blog']];
const brand=`<a class="brand" href="/">${logo}Karan Sangoi</a>`;
const art=`<div class="figure"><div class="art" aria-hidden="true">${['back','core','front'].map(n=>`<img draggable="false" alt="" src="/static/${n}.webp" width="1000" height="1000" fetchpriority="high">`).join('')}</div>${[1,2,3].map(i=>`<span aria-hidden="true" class="cross c${i}">+</span>`).join('')}<button id="split" aria-pressed="false" class="controls">${stack}<span id="switchtext">Explode view</span></button></div>`;
const title=(label,h,lead,bar='')=>`<section class="sub"><div class="eyebrow">${label}</div><h1>${h}<i>.</i></h1><p class="lead">${lead}</p>${bar?'<div class="bar">'+bar+'</div>':''}</section>`;
const stripe=(h,p)=>`<section class="stripe"><h2>${h}</h2><div><p>${p}</p></div></section>`;
const tile=(tag,h,url)=>`<a class="tile" href="${url}"><div><div class="meta">${tag}</div><h2>${h}</h2></div>${arrow}</a>`;
const urls=[];
function page(url,heading,desc,body){
 const seo=esc(heading+' | Karan Sangoi');
 if(url!='/404')urls.push(url);
 write((url==='/'?'index':url.slice(1))+'.html',`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${seo}</title><meta name="description" content="${esc(desc)}"><meta name="theme-color" content="#0b0c0e">
${url==='/404'?'<meta name="robots" content="noindex">':'<link rel="canonical" href="'+base+url+'">'}
<link rel="icon" href="/static/k.svg"><link rel="preload" as="font" type="font/woff2" href="/static/geist.woff2" crossorigin>
<link rel="stylesheet" href="/static/theme.css"><script defer src="/static/ui.js"></script>
<meta property="og:title" content="${seo}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${base+url}"><meta property="og:type" content="${url.startsWith('/blog/')?'article':'website'}"><meta property="og:image" content="${base}/static/social.jpg"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Person',name:'Karan Sangoi',url:base,jobTitle:'Software engineer',sameAs:Object.values(networks)})}</script></head>
<body><a href="#main" class="skip">Skip to content</a><header class="wrap">${brand}
<nav id="nav" aria-label="Main" class="links">${nav.map(([label,u])=>`<a href="${u}"${url===u?' aria-current="page"':''}>${label}</a>`).join('')}</nav>
${button('Get in touch','/contact','btn alt')}<button id="menu" aria-controls="nav" aria-expanded="false" aria-label="Open navigation"></button></header>
<main class="wrap" id="main">${body}</main>
<footer><div class="wrap footerin">${url==='/contact'?brand:`<div class="eyebrow">Get in touch</div><h2>Let’s talk<i>.</i></h2><div class="network">${button(email,'mailto:'+email,'btn')}${socials}</div>`}
<div class="foot"><span>© 2026 Karan Sangoi</span><a href="/privacy">Privacy &amp; analytics</a><a href="#main">Back to top ↑</a></div></div></footer></body></html>`)
}
const tracks=[
 ['websites','Websites','Enquiries & bookings','From first visit to booking','I map the questions a visitor needs answered, then build pages around the order they ask them in.','Can someone arriving from search tell what’s offered, where it’s available and how to get in touch? I start with that journey on a small screen.','Page structure, responsive design, accessible navigation and a direct route to a booking or enquiry. I check the trip from search result to contact on a real browser.'],
 ['software','Web apps &amp; MVPs','New products & client portals','From an idea to a working app','I build the smallest useful part of an idea first. A working screen makes it easier to agree on what comes next.','For a client portal, I start with one decision. Can a reviewer find a document, approve it and undo a mistake? That tells us more than a list of dashboard features.','For a first release, I build one complete task from sign-in to confirmation. The review queue prototype shows the part a client uses to approve work, change a decision and see what’s left.'],
 ['automation','AI & automation','Follow-ups & reporting','Fewer manual follow-ups','I trace the steps between a new request and a finished task, then automate the repeatable steps and give exceptions a clear owner.','I look for the copy-and-paste work, the decisions that need judgement and the places where a missing detail could stop everything.','Rules can check for missing fields or duplicates. A model can help draft a summary. I keep review, retries and a record of changes in the workflow.']
];
const caps=`<section class="caps" id="expertise" aria-label="Expertise">${tracks.map(([u,h,d],i)=>`<a class="cap" href="/${u}">${icons[i]}<div><strong>${h}</strong><small>${d}</small></div>${arrow}</a>`).join('')}</section>`;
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
 ['physiosthanak','PhysioSthanak','Clinic website','How patients can find the right treatment, check the clinic location and request an appointment.','A patient may start with a symptom, a neighbourhood or a need for a home visit. Each starting point needs to lead to relevant information without a tour of the full clinic site.','I organised the website around treatment and location pages. Visitors can check which services are available, find clinic details and choose how to contact the practice.','Try the journey from the back pain or home visit page. Check the service area and follow the contact options. The public site is the reference for current clinic details.'],
 ['review-queue','Review queue','Interactive prototype','Try approving a project handoff without chasing decisions across email threads.','A list of files tells a project owner very little about what’s still waiting on them. This experiment puts the decision on the same line as the item.','I kept the model to two states and made each approval reversible. The counter derives from the list, so it stays in sync when an approval changes.','Try approving the remaining items, then undo one. Everything resets on reload. The sample runs only in this tab.'],
 ['intake','Enquiry routing','Interactive prototype','See how a team can catch duplicate enquiries before two people reply to the same customer.','A second enquiry can start another follow-up sequence by mistake. A missing address can stop a reply entirely. Both cases need a visible path.','I modelled three inputs and routed each through explicit checks. Only a complete, new request reaches the draft stage. This demo uses fixed rules and sample data.','Switch between the three examples. Each shows what reaches a person for review. No live inbox, AI API or customer data is connected.']
];
const cards=`<div class="grid">${work.map(([slug,h,label,d],i)=>`<a class="project" href="/work/${slug}">${cover(i)}<div class="meta">${label}</div><h3>${h}${arrow}</h3><p>${d}</p></a>`).join('')}</div>`;
const quote=`<figure class="quote"><blockquote>“He first took a complete brief of our requirements &amp; problems, studied the same and then offered the options available &amp; also guided us with the best possible one based on our priorities, urgency of delivery &amp; budget.”</blockquote><figcaption>Saloni &nbsp; / &nbsp; Happy Invites Video Invitation</figcaption></figure>`;
page('/','Websites, web apps & AI automation','Karan Sangoi is an independent software engineer in Mumbai. Explore his websites, web applications and interactive automation demos.',`
<section class="hero"><div class="intro"><div class="eyebrow">Independent software engineer</div>
<h1><span>Websites, apps</span><span>&amp; AI automation<i>.</i></span></h1>
<p class="lead">I’m Karan Sangoi. I build websites that make booking easy, turn founders’ ideas into working apps and automate follow-ups for busy teams.</p>
<div class="bar">${button('View my work','#work','btn',down)}${button('Get in touch','/contact')}</div></div>${art}</section>
${caps}<section id="work" class="section"><div class="titleline"><h2>Selected work<i>.</i></h2>${button('All work','/work')}</div>${cards}</section>${quote}`);
page('/work','Work','Selected websites and interactive software prototypes by Karan Sangoi.',title('Portfolio','Selected work','One live website and two small prototypes you can try here. Explore a patient’s path to booking, approve a sample project or see what happens when an enquiry arrives twice.')+`<section class="section"><h2 class="sr-only">Projects</h2>${cards}</section>`);
tracks.forEach(([slug,h,d,heading,lead,first,second],i)=>{
 page('/'+slug,h.replace('&amp;','&'),lead,'<div class="topic">'+title('Expertise / 0'+(i+1)+' &nbsp; '+h,heading,lead,button(['Read the clinic case study','Try the approval screen','Try the workflow'][i],'/work/'+work[i][0],'btn'))+cover(i)+'</div>'+stripe('Where I start',first)+stripe('What I build',second)+`<div class="section">${tile('Next area',tracks[(i+1)%3][1],'/'+tracks[(i+1)%3][0])}</div>`)
});
work.forEach(([slug,h,label,lead,first,second,final],i)=>{
 const demo=[`<div class="project">${cover(0)}</div>`,`<div class="lab"><div class="eyebrow">Example · Client review</div><ul id="queue"></ul><div id="count" role="status"></div></div>`,`<div class="lab"><label for="demo" class="eyebrow">Sample enquiry</label><select id="demo"><option value="0">New request</option><option value="1">Duplicate request</option><option value="2">Email missing</option></select><ol id="steps" aria-live="polite"></ol></div>`][i];
 page('/work/'+slug,h,lead,title(label,h,lead,i===0?button('Visit website','https://physiosthanak.com/','btn'):button('Try the demo','#example','btn',down))+stripe('The problem',first)+stripe('My approach',second)+`<div id="example">${stripe('Explore it',final)}${demo}</div><div class="section">${tile('Next project',work[(i+1)%3][1],'/work/'+work[(i+1)%3][0])}</div>`)
});
page('/about','About','Meet Karan Sangoi, an independent software engineer based in Mumbai, India.',`<section class="hero"><div class="intro"><div class="eyebrow">Mumbai, India</div><h1>I’m Karan Sangoi<i>.</i></h1><p class="lead">I work across interface design, software development and automation. My favourite part is sitting down with someone who knows a problem inside out and building the first version together.</p><div class="bar">${button('See my work','/work','btn')}${button('Get in touch','/contact')}</div></div>${art}</section>`+stripe('How I work','I start with a real example. Show me the spreadsheet, the booking process or the email that takes too long to write. I build a small version around that example so we can test the assumptions early.')+stripe('What I care about','A screen should work on a small phone. A workflow should explain what went wrong. And the next person who opens the code should be able to change it.')+quote);
page('/contact','Contact','Contact Karan Sangoi by email, LinkedIn or X.',title('Contact','Get in touch','What are you trying to build or improve? Tell me how it works today and where you’re getting stuck. A few lines are enough.',button(email,'mailto:'+email,'btn')+'<button class="text" id="copy">Copy email</button>')+`<section class="lab"><h2>Write an email</h2><p>Prepare a draft here, then review and send it in your email app.</p><form id="draft"><label>Subject<input required name="topic" maxlength="100" placeholder="What’s on your mind?"></label><label>Message<textarea required name="body" maxlength="1000" rows="5" placeholder="A little context helps."></textarea></label><button type="submit">Open email app ${arrow}</button><p id="status" role="status"></p></form></section><div class="network section">${socials}</div>`);
page('/privacy','Privacy & analytics','How this site handles drafts and optional Google Analytics.',title('Site information','Privacy &amp; analytics','The demos run in your browser. The contact page opens your email app, where you decide whether to send the message.')+stripe('Contact','This site does not submit or store your draft. If you send an email, I use the information you share to respond. Social links take you to other sites with their own privacy settings.')+stripe('Hosting','Vercel serves these pages and may process network details such as your IP address and browser information to deliver and protect the site.')+stripe('Optional analytics','Google Analytics is off by default. Turning it on allows Google to process page visits, device information and interactions using cookies on this domain. Your choice stays in this browser. A privacy signal such as Do Not Track keeps measurement off.')+`<div class="section"><label><input id="stats" type="checkbox"> Allow Google Analytics</label></div>`);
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
page('/ai-integration','AI integration for agencies','White-label follow-up automations for agencies with HVAC and plumbing clients: unsold-estimate follow-up and past-customer campaigns, built by Karan Sangoi at a fixed price.',aiIntegration({button,arrow,down}));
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
