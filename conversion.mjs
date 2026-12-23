import { buyerIntent, decisionBlock, casesBlock, routineBlock } from './buyer-intent.mjs';
import { enquiryForm, serviceFilm, filmEmbed, directDelivery } from './enquiries.mjs';
import {tryDemos} from './order-check.mjs';
import {siteLinks} from './site-links.mjs';
// Revamped customer journeys. The separate agency-partner route is intentionally untouched.
import {existsSync} from 'node:fs';
import {serviceDepth} from './service-depth.mjs';
const links = { ai: '/automation', ads: '/ads-ai-setup', launch: '/software', web: '/websites' };
const intake = {ai:'/contact?project=ai',ads:'/contact?project=ads',launch:'/contact?project=launch',web:'/contact?project=web'};
const offers = [
 { id:'ai', count:'01', action:'Connect my tools', name:'AI integration & consulting', pain:'Your team keeps typing the same thing twice.', desc:'Connect Claude or ChatGPT with your website, CRM and internal workflows. Keep the systems you trust.', icon:'<path d="M5 12h14M12 5v14"/><circle cx="12" cy="12" r="8"/>' },
 { id:'ads', count:'02', action:'Run my ads with AI', name:'One-time Google & Meta Ads setup', pain:'You want answers from your ad account, not another retainer.', desc:'Use your own Claude or ChatGPT to see what’s working and make supported changes. We set it up and show you how.', icon:'<path d="M4 19V5m0 14h16M7 15l4-4 3 2 5-6"/><path d="M16 7h3v3"/>' },
 { id:'launch', count:'03', action:'Get my app live', name:'Websites & SaaS development', pain:'It works in the preview. It breaks when people use it.', desc:'Fix the last mile of an AI-built website or app, from broken login to a real production release.', icon:'<path d="M8 6h8l4 4v8H4V10zM8 6v5h8V6M8 18v-3h8v3"/>' }
];
const projects = [
 {id:'seo-generator', height:640, group:'software', name:'SEO Page Generator', tag:'AI automation · My own build', note:'Turns one spreadsheet into written, checked and published WordPress location pages. In use on live client websites.', href:'/work/seo-page-generator', alt:'Illustration of the SEO Page Generator: spreadsheet rows on the left, published location pages on the right'},
 {id:'purista', height:778, name:'Purista Agro', tag:'Website · Meta Ads', note:'Animated strawberry storefront preview. Website and Meta Ads work.', href:'https://puristagro.com/', alt:'Purista Agro animated strawberry storefront preview, not the live checkout'},
 {id:'physiosthanak', height:670, name:'PhysioSthanak', tag:'Website · Google Ads', note:'Treatment pages and a clearer path to contact the clinic.', href:'/work/physiosthanak', alt:'Public PhysioSthanak clinic website'},
 {id:'btru', height:656, name:'btrU', tag:'Frontend development', note:'Frontend contribution as part of the product team.', href:'https://btru.ai/', alt:'Public btrU website'},
 {id:'occiai', height:710, name:'OcciAI', tag:'Project contribution', note:'Public product site for the patient pathway platform.', href:'https://www.occiai.com/', alt:'Public OcciAI product website'},
 {id:'stryke', height:584, name:'Stryke', tag:'Project contribution', note:'Public Stryke feature section from Stryker Digital.', href:'https://stryker-digital.com/#stryke', alt:'Public Stryke product section on Stryker Digital'}
];
function showcase({arrow,compact=false}){
 return `<div class="k-gallery" data-gallery>
  <div class="k-gallery-controls" hidden><div class="k-gallery-filter" aria-label="Filter selected work"><button type="button" data-work-filter="all" aria-pressed="true">All work</button><button type="button" data-work-filter="web" aria-pressed="false">Websites &amp; ads</button><button type="button" data-work-filter="software" aria-pressed="false">Software work</button></div><p class="k-gallery-count" aria-live="polite">${projects.length} projects</p></div>
  <div class="v-showcase ${compact?'v-showcase-compact':''}">
 ${projects.map((project,i)=>`<article class="v-project v-${project.id}" data-motion-item data-work-category="${project.group??(['purista','physiosthanak'].includes(project.id)?'web':'software')}" aria-labelledby="work-${project.id}">
  <figure class="v-art">
   ${existsSync('portfolio/showcase/'+project.id+'.webp')?`<img src="/static/showcase/${project.id}.webp" width="1328" height="${project.height}" alt="${project.alt}" ${i===0&&!compact?'fetchpriority="high"':'loading="lazy"'} decoding="async">`:`<div class="v-no-capture"><span>PROJECT CREDIT</span><strong>${project.name}</strong></div>`}
  </figure>
  <div class="v-project-info">
   <div class="v-project-tag">${project.tag}</div>
   <h3 id="work-${project.id}">${project.name}</h3>
   <p class="v-project-note">${project.note}</p>
   <a href="${project.href}" class="v-project-link" aria-label="View ${project.name} ${project.href.startsWith('/')?'case study':'public website'}">${project.href.startsWith('/')?'View case study':'View public site'}${arrow}</a>
  </div>
 </article>`).join('')}
 </div></div>`
}
const guides={
 ai:{title:'AI Integration Consulting for Businesses',description:'Connect Claude or ChatGPT to your website, CRM and workflows. Get a tested integration and handoff without replacing what works.'},
 ads:{title:'Connect Google Ads and Meta Ads to Claude or ChatGPT',description:'One-time setup for Google Ads and Meta Ads in your preferred AI. Connect ad data with website and CRM results. Managed service is optional.'},
 launch:{title:'Launch Your AI-Built Website or SaaS App',description:'Get hands-on help launching your vibe-coded website or SaaS. Fix login, Stripe, databases and deployment.'},
 web:{title:'Business Website Design and Development',description:'Responsive websites that help visitors find what they need and take the next step. Build a new site or prepare your existing site to launch.'}
};
export function refreshedRoutes({page,button,arrow,down}){
 const compactAction = (label,url)=>`<a href="${url}" class="r-action">${label}${arrow}</a>`;
 const minor = (label,url)=>`<a href="${url}" class="r-minor">${label}${down}</a>`;
 const feedback = (prompt,url,label='Show me what’s stuck')=>`<section class="r-cta" aria-labelledby="r-cta"><div><div class="r-kicker">Start with one problem</div><h2 id="r-cta">${prompt}</h2><p>A few lines are enough. No passwords, client data or calendar booking needed.</p></div>${compactAction(label,url)}</section>`;
 page('/','AI Integration, Ads Setup & Software Launch Services','Karan Sangoi helps businesses connect Claude or ChatGPT to the tools they already use, manage Google and Meta Ads, and launch websites and apps.',`
  <section class="buyer-home" id="expertise">
   <div class="buyer-hero enquiry-hero"><div class="buyer-home-copy">
    <h1>Use AI for the work that eats your day.</h1>
    <p class="r-lead">I set up Claude or ChatGPT to take repeat work off your plate, so you can spend more time running your business.</p>
    </div>${enquiryForm({mode:'ai',compact:true,arrow,label:'Tell me what eats up your time'})}</div>
   <nav class="home-paths" aria-label="Services">
    <a class="home-path-primary" href="/automation"><strong>Explore AI integration</strong>${arrow}</a>
    <div class="home-path-secondary"><a href="/ads-ai-setup">Understand my ads${arrow}</a><a href="/software">Get my app live${arrow}</a><a href="/websites">Fix my website${arrow}</a></div>
   </nav>
  </section>
  ${casesBlock('home')}
  <section id="work" class="r-section v-work v3-work k-work"><div class="r-section-head v-section-split"><div><div class="r-kicker">Proof of work</div><h2>See what I’ve worked on.</h2></div><p class="r-lead">What each project is, and my part in it.</p></div>
   ${showcase({arrow,compact:true})}
  </section>
  ${routineBlock('#enquiry',arrow)}
  <p class="home-about">I’m Karan, a software engineer in Mumbai. You’d work with me directly. <a href="/about">More about me</a></p>
 `,true);
 page('/work','Selected Software, Websites & AI Projects','Explore software, website and ads projects by Karan Sangoi, with his part in each one.',`
  <section class="v-work-intro r-section"><div class="r-kicker">Portfolio</div><h1>Selected software,<br>websites &amp; AI projects.</h1><p class="r-lead">What each project is, and my part in it. Want something to click? <a href="/automation#try">Try two small demos</a>.</p></section>
  <section class="r-section v-work k-work" aria-label="Featured projects">${showcase({arrow})}</section>
  ${feedback('Tell me what you’re building.','/contact')}
 `,true);
 Object.entries(guides).forEach(([id,o])=>{
  const e=serviceDepth[id],p=e.proof,b=buyerIntent[id];
  const proof=`<aside class="s-proof" aria-label="Relevant proof">
   ${p.film?filmEmbed(p.film):''}${p.image?`<img src="/static/showcase/${p.image}.webp" width="1328" height="${p.height}" alt="${p.alt}" loading="lazy" decoding="async">`:''}
   <div class="s-proof-copy"><div class="r-kicker">${p.kicker}</div><h3>${p.title}</h3><p>${p.body}</p>${button(p.label,p.href)}
    ${p.extra?`<div class="s-related"><p>${p.extra}</p>${button(p.extraLabel??'See the related project',p.extraHref)}</div>`:''}
   </div>
  </aside>`;
  page(links[id],o.title,o.description,`
   <article class="s-journey k-service" data-service="${id}">
    <section class="buyer-hero enquiry-hero">
     <div><h1>${b.heading}</h1><p class="r-lead">${b.lead}</p></div>
     ${enquiryForm({mode:id,compact:true,arrow,label:b.action})}
    </section>
    ${serviceFilm(id)}
    ${id==='ai'?tryDemos:''}
    ${decisionBlock(id)}
    <section class="buyer-proof" id="situations"><h2>See related work.</h2><div class="s-proof-pocket">${proof}</div></section>
    <section class="buyer-more buyer-decisions" id="questions"><h2>A closer look.</h2><div>
    <details id="included"><summary>What’s included and what isn’t?</summary><ul>${e.get.map(item=>`<li>${item}</li>`).join('')}</ul><p>${e.fit[1]}</p></details>
    <details id="process"><summary>What happens if I get in touch?</summary><ol>${e.steps.map(([h,t])=>`<li><strong>${h}.</strong> ${t}</li>`).join('')}</ol></details>
    ${e.faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}
    ${id==='launch'?`<p>Need a new business site? ${button('Website design and development','/websites')}</p>`:''}
    </div></section>
    ${id==='ai'?routineBlock('#enquiry',arrow):feedback('Let’s start with what you need.','#enquiry',b.action)}
    ${siteLinks(id,arrow)}
   </article>
  `,true)
 });
 page('/contact','Contact','Tell Karan Sangoi what you want to automate, which ads you need help with or what’s blocking your software launch.',`
  <section class="v3-contact r-section k-contact">
   <div class="v3-contact-intro"><div class="r-kicker">Get in touch</div><h1>Tell me what you need.</h1><p class="r-lead">A few lines are enough. Tell me what you want to change and where you’re stuck.</p><p class="v3-contact-sub">${directDelivery?'Your message goes to me. <br>No call booking or account needed.':'No call booking needed. Write a draft here or use the email address below.'}</p><a class="r-back" href="/#expertise">← Back to services</a></div>
   ${enquiryForm({arrow})}
  </section>`,true);
}
