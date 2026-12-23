import { buyerIntent, decisionBlock } from './buyer-intent.mjs';
import { enquiryForm, serviceFilm } from './enquiries.mjs';
import {siteLinks} from './site-links.mjs';
// The /ai-integration partner page for agencies. Built by portfolio.mjs with the site's own header and footer.
// Styles for the parts unique to this page live in portfolio/ai-integration.css.
export function aiIntegration({button, arrow, down}){
 const offer=[
  ['Core','Unsold-estimate follow-up','Texts, an email and a call reminder over three weeks, in the voice of the tech who visited. When a reply comes in, the sequence is designed to stop and flag the conversation for the office.'],
  ['Core','Past-customer campaigns','Seasonal tune-ups, “it’s been a while” and aging-equipment texts. Where scheduling access supports it, a YES can get available times and a selection can book one.'],
  ['Add-on','Membership renewals','Reminders before a maintenance plan runs out, with the renewal link.'],
  ['Add-on','Missed-call text-back and reviews','A text when an after-hours call is missed, and a review request after a finished job.']
 ];
 const tools=[
  ['Field software','Jobber, Housecall Pro, or a Google Sheet for shops with neither. A qualifying estimate can start a follow-up when your tool gives us the right trigger.'],
  ['Texts and email','Twilio on a registered business number, and email from the shop’s own domain. I include agreed sending hours and opt-out handling in the build.'],
  ['Under the hood','n8n or a small Node service, whichever suits your stack. You get the agreed code, documentation and handoff. Accounts stay in your control.']
 ];
 const steps=[
  ['Brief','You send the scope','Tell me what the shop sells, what its team already uses and what happens today when an estimate goes quiet.'],
  ['Build','I build and test','Messages written for that shop’s services and timing set to its hours. Every path is tested on a test number before anything touches real customers.'],
  ['Review','You review it under your brand','A short screen recording of how it works, with no mention of me, ready to show your client.'],
  ['Go-live','Texting starts once the number is approved','Required approvals and a working account must be in place before going live. I verify the available channels and timing with you.'],
  ['Optional','Ongoing help','If you prefer, we can agree a separate scope for monitoring, seasonal updates or support.']
 ];
 const why=[
  ['I start with the shop’s process','I look at the estimates, office handoff and service areas before choosing where a follow-up belongs.'],
  ['I test real decisions first','I use AI tools where they help and test exceptions: replies, opt-outs, missing details and a human taking over.'],
  ['You stay the client contact','I’m based in Mumbai. We agree how to hand off work and when to check in before the build.']
 ];
 const faq=[
  ['Will you talk to my client?','Only if you ask me to. By default I work through you, and everything the client sees carries your name.'],
  ['Who owns the accounts and the code?','The texting account, email and field software stay in your client’s name or yours. You receive the agreed source and handoff notes, and manage access through your own accounts.'],
  ['What about texting rules?','We agree business messaging access, sending hours and opt-out handling before launch. Check what rules and permissions apply to your setup.'],
  ['My client is on ServiceTitan. Does this fit?','Ask me first. If your current setup already covers this, I’ll say so. We’ll check any remaining gaps before choosing a custom build.'],
  ['Can the messages match my client’s brand voice?','Yes. Wording, timing and steps are all part of the build, and you approve them before go-live.']
 ];
 return `<link rel="stylesheet" href="/static/ai-integration.css?v=2">
<article class="buyer-agency">
<section class="buyer-hero enquiry-hero"><div><h1>${buyerIntent.agency.heading}</h1>
<p class="r-lead">${buyerIntent.agency.lead}</p></div>
${enquiryForm({mode:'agency',compact:true,arrow,label:buyerIntent.agency.action})}</section>
${serviceFilm('agency')}
${decisionBlock('agency')}

<section class="ai-band" id="what"><div class="eyebrow">What I build</div><h2>Follow up on open estimates and past work<i>.</i></h2>
<p class="lead">Where the shop has permission to contact its existing customers, build around the tools the office already uses.</p>
<div class="ai-cards four">${offer.map(([t,h,p])=>`<article class="ai-card"><span class="ai-tag">${t}</span><h3>${h}</h3><p>${p}</p></article>`).join('')}</div></section>

<section class="ai-demo" id="try"><div><div class="eyebrow">Live demo</div><h2>Watch three weeks of follow-up in a minute<i>.</i></h2>
<p>A working version for a made-up heating and air company. Press play and watch estimates get followed up, customers reply, opt out and book visits. A short guided tour walks you through it, and you can reply as any customer yourself.</p>
<div class="bar">${button('Open the demo','/ai-integration/demo','btn')}</div></div>
<p class="ai-cap">The working demo uses fictional customer data.</p></section>

<section class="ai-band"><div class="eyebrow">Works with</div><h2>The tools the shop already pays for<i>.</i></h2>
<div class="ai-cards three">${tools.map(([h,p])=>`<article class="ai-card"><h3>${h}</h3><p>${p}</p></article>`).join('')}</div></section>

<section class="ai-band" id="how"><div class="eyebrow">How a build goes</div><h2>From brief to review<i>.</i></h2>
<ol class="ai-steps">${steps.map(([d,h,p])=>`<li><span>${d}</span><div><h3>${h}</h3><p>${p}</p></div></li>`).join('')}</ol></section>


<section class="ai-band" id="about"><div class="eyebrow">Who builds it</div><h2>Karan Sangoi, full-stack developer in Mumbai<i>.</i></h2>
<p class="lead">I build websites, software and integrations. I check what the shop’s tools can actually do before proposing a workflow.</p>
<div class="ai-cards three">${why.map(([h,p])=>`<article class="ai-card"><h3>${h}</h3><p>${p}</p></article>`).join('')}</div>
<div class="ai-stack">${['React','TypeScript','Next.js','Node','n8n','Twilio','AWS','WordPress'].map(s=>`<span>${s}</span>`).join('')}</div>
<p class="ai-honest">This offer is new, so there’s no client case study yet. The demo is real, working code you can click through.</p></section>

<section class="ai-band" id="faq"><div class="eyebrow">Questions</div><h2>What agencies ask<i>.</i></h2>
<div class="ai-faq">${faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>

<section class="ai-close"><h2>Have a client in mind<i>?</i></h2><p>Send me the client’s trade and the tools they use, and I’ll reply with what I’d build.</p>
<div class="bar">${button('Tell me about your client','/contact?project=ai','btn')}${button('Try the demo first','/ai-integration/demo')}</div></section>
${siteLinks('agency',arrow)}</article>`;
}
