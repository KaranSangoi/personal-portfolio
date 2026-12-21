// The /ai-integration partner page for agencies. Built by portfolio.mjs with the site's own header and footer.
// Styles for the parts unique to this page live in portfolio/ai-integration.css.
export function aiIntegration({button, arrow, down}){
 const offer=[
  ['Core','Unsold-estimate follow-up','Texts, an email and a call reminder over three weeks, in the voice of the tech who visited. It stops the moment the customer replies.'],
  ['Core','Past-customer campaigns','Seasonal tune-ups, “it’s been a while” and aging-equipment texts. A YES gets two open times, and a 1 or 2 books it.'],
  ['Add-on','Membership renewals','Reminders before a maintenance plan runs out, with the renewal link.'],
  ['Add-on','Missed-call text-back and reviews','A text when an after-hours call is missed, and a review request after a finished job.']
 ];
 const tools=[
  ['Field software','Jobber, Housecall Pro, or a Google Sheet for shops with neither. A new estimate starts the follow-up by itself.'],
  ['Texts and email','Twilio on a registered business number, and email from the shop’s own domain. Quiet hours and STOP are handled.'],
  ['Under the hood','n8n or a small Node service, whichever suits your stack. You get the code and the logins.']
 ];
 const steps=[
  ['Day 1','You send the brief','A 20-minute call about the client’s tools and offers, then access to their field software and texting account.'],
  ['Days 2 to 6','I build and test','Messages written for that shop’s services and timing set to its hours. Every path is tested on a test number before anything touches real customers.'],
  ['Day 7','You review it under your brand','A short screen recording of how it works, with no mention of me, ready to show your client.'],
  ['Go-live','Texting starts once the number is approved','US carriers approve business texting separately, which can take a few weeks. Email and call reminders can start straight away.'],
  ['Monthly','Upkeep','I watch it, change messages for the season and fix anything that breaks when a tool updates.']
 ];
 const why=[
  ['I know the trade','I’ve built 80,000+ local SEO pages for US home-service businesses, so I know how these shops sell and how they talk to customers.'],
  ['Fast, because I build with AI','I use AI coding tools for the routine parts and spend my time on the logic, the messages and the testing.'],
  ['Your evening is my morning','I’m in Mumbai, so a change you send at the end of your day is often done by the time you start the next.']
 ];
 const faq=[
  ['Will you talk to my client?','Only if you ask me to. By default I work through you, and everything the client sees carries your name.'],
  ['Who owns the accounts and the code?','The texting account, email and field software stay in your client’s name or yours. You get the code and the logins at handover.'],
  ['What about texting rules?','The business number is registered for texting before launch, texts only go out in set hours, and STOP opts people out at once. Your client should still check their own state’s rules with their advisor.'],
  ['My client is on ServiceTitan. Does this fit?','Ask me first. ServiceTitan’s own Marketing Pro add-on already covers much of this, so the build is often better value for shops on Jobber, Housecall Pro or no field software.'],
  ['Can the messages match my client’s brand voice?','Yes. Wording, timing and steps are all part of the build, and you approve them before go-live.']
 ];
 const phone=`<div class="ai-stage" aria-label="Example from the demo: an estimate follow-up by text">
<div class="ai-phone"><div class="ai-top"><span>Kestrel Comfort</span><span>Text</span></div>
<div class="ai-msg o">Hi Amy, it’s Marcus from Kestrel Comfort. Thanks for having me out today. Here are the heat pump options we went over. Any questions, just reply here.<small>Day 0, 5 PM</small></div>
<div class="ai-msg o">Hi Amy, quick one: your $12,450 estimate is held at today’s price until Jan 29. Want me to pencil in an install date?<small>Day 10, noon</small></div>
<div class="ai-msg i">Yes, if the financing is still available let’s do the middle option. Can you come out next week?<small>Day 10, 2 PM</small></div>
<div class="ai-sys">Follow-up stopped · office notified · visit booked</div></div>
<div class="ai-float"><b>$65,780</b><span>in unsold estimates being followed up</span></div>
<p class="ai-cap">From the demo, for a made-up shop</p></div>`;
 return `<link rel="stylesheet" href="/static/ai-integration.css?v=2">
<section class="ai-hero"><div><div class="eyebrow">For AI &amp; marketing agencies</div>
<h1>Follow-up automations for your trade clients, under your brand<i>.</i></h1>
<p class="lead">You sell it and keep the client. I build the estimate follow-up and past-customer campaigns for HVAC and plumbing shops, test them and keep them running. Your client never hears my name unless you want them to.</p>
<div class="bar">${button('Try the live demo','/ai-integration/demo','btn')}${button('See the price','#price','text',down)}</div>
<dl class="ai-facts"><div><dt>$900</dt><dd>per build, fixed</dd></div><div><dt>7 working days</dt><dd>to build and test</dd></div><div><dt>8+ years</dt><dd>as a full-stack developer</dd></div></dl></div>${phone}</section>

<section class="ai-band" id="what"><div class="eyebrow">What I build</div><h2>Follow-up on money the shop has already earned<i>.</i></h2>
<p class="lead">It reuses the shop’s own customer list, so it’s cheap to run, and owners see bookings on the calendar instead of a new tool to learn.</p>
<div class="ai-cards four">${offer.map(([t,h,p])=>`<article class="ai-card"><span class="ai-tag">${t}</span><h3>${h}</h3><p>${p}</p></article>`).join('')}</div></section>

<section class="ai-demo" id="try"><div><div class="eyebrow">Live demo</div><h2>Watch three weeks of follow-up in a minute<i>.</i></h2>
<p>A working version for a made-up heating and air company. Press play and watch estimates get followed up, customers reply, opt out and book visits. A short guided tour walks you through it, and you can reply as any customer yourself.</p>
<div class="bar">${button('Open the demo','/ai-integration/demo','btn')}</div></div>
<div class="ai-mini" aria-hidden="true">${[['In follow-up',['Sam W. · $15,400','Nora F. · $7,100','Hector R. · $7,650']],['Replied',['Priya R. · $14,850','Tom O. · $13,900']],['Booked',['Amy L. · $12,450']]].map(([h,cs],i)=>`<div class="ai-lane l${i}"><b>${h}<em>${cs.length}</em></b>${cs.map(c=>`<span>${c}<i></i></span>`).join('')}</div>`).join('')}</div></section>

<section class="ai-band"><div class="eyebrow">Works with</div><h2>The tools the shop already pays for<i>.</i></h2>
<div class="ai-cards three">${tools.map(([h,p])=>`<article class="ai-card"><h3>${h}</h3><p>${p}</p></article>`).join('')}</div></section>

<section class="ai-band" id="how"><div class="eyebrow">How a build goes</div><h2>Seven working days from brief to review<i>.</i></h2>
<ol class="ai-steps">${steps.map(([d,h,p])=>`<li><span>${d}</span><div><h3>${h}</h3><p>${p}</p></div></li>`).join('')}</ol></section>

<section class="ai-band" id="price"><div class="eyebrow">Price</div><h2>One fixed price<i>.</i></h2><p class="lead">No hourly billing. You set your own price to the client. Prices are in US dollars.</p>
<div class="ai-price"><div class="ai-pbox main"><div class="ai-amt">$900 <small>per build</small></div><ul><li>Unsold-estimate follow-up and one past-customer campaign</li><li>Messages written for the shop’s trade and services</li><li>Connected to its field software, texting and email</li><li>Tested, with a white-label walkthrough video</li></ul></div>
<div class="ai-pbox"><div class="ai-amt">$150 <small>a month</small></div><ul><li>Monitoring and fixes</li><li>Seasonal message changes</li><li>Add-ons such as renewals or review requests, quoted per build</li></ul></div></div></section>

<section class="ai-band" id="about"><div class="eyebrow">Who builds it</div><h2>Karan Sangoi, full-stack developer in Mumbai<i>.</i></h2>
<p class="lead">I’ve been a full-stack developer for 8+ years and run KARPSAN TECH. I write the code myself, so when a field-software API is awkward, the build still gets done.</p>
<div class="ai-cards three">${why.map(([h,p])=>`<article class="ai-card"><h3>${h}</h3><p>${p}</p></article>`).join('')}</div>
<div class="ai-stack">${['React','TypeScript','Next.js','Node','n8n','Twilio','AWS','WordPress'].map(s=>`<span>${s}</span>`).join('')}</div>
<p class="ai-honest">This offer is new, so there’s no client case study yet. The demo is real, working code you can click through.</p></section>

<section class="ai-band" id="faq"><div class="eyebrow">Questions</div><h2>What agencies ask<i>.</i></h2>
<div class="ai-faq">${faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>

<section class="ai-close"><h2>Have a client in mind<i>?</i></h2><p>Send me the client’s trade and the tools they use, and I’ll reply with what I’d build.</p>
<div class="bar">${button('hello@imkaransangoi.com','mailto:hello@imkaransangoi.com','btn')}${button('Try the demo first','/ai-integration/demo')}</div></section>`;
}
