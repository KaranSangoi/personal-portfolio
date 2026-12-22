export const buyerIntent={
 ai:{heading:'Spend less of your day on admin.',lead:'I connect Claude or ChatGPT to the tools you already use. Start with the task that keeps pulling you away from your customers.',action:'Show me the task',decision:'Is this worth automating?',items:[
 ['When should I get help?','If someone copies the same request into a second tool every day, have them show me one ordinary example and one that went wrong. If it only happens occasionally, a quick checklist might be cheaper than a build.'],
 ['Can I just use Claude’s connector?','Yes, if it already does the whole job. Get help when work has to cross more than one tool, needs approval before sending, or has a missing step. I can test those situations on the tools you use.'],
 ['What do I get at the end?','One agreed workflow, connected and tested. You get the agreed code or setup, a handoff your team can use, and instructions for turning it off.'],
 ['What do I still pay for or do?','You keep your accounts and pay your existing providers. I flag anything new, like a higher plan or hosting, before you agree. Your team still approves sensitive replies and changes.'],
 ['What do you need from me?','A description or redacted screen recording, plus someone who owns each tool. No passwords or customer records in the first message.']
 ]},
 ads:{heading:'You paid for clicks. Which ones became jobs?',lead:'Ask Claude or ChatGPT what happened after someone clicked a Google or Meta ad. I connect the records so you can see what turned into an enquiry or a sale, and what we can’t trace.',action:'Tell me what ads you run',decision:'Can I run ads without an agency?',items:[
 ['I get clicks but can’t tell what turned into sales.','We start with where you record enquiries and paying customers. If the same reference links the ad and customer records, the report can show a match. If it can’t, it says unknown rather than guessing.'],
 ['What does the one-time setup include?','Connect the agreed accounts, check the tracking, build a view that answers the questions you use to make decisions, and show you how to use it. Ongoing management is optional.'],
 ['Can it change budgets or launch ads for me?','I start with reporting. Some edits are supported, depending on the platform and permissions. Any change that can spend money stays subject to your approval.'],
 ['What costs stay after setup?','You pay ad spend directly. You keep your ad and AI accounts. If a paid plan, connector or hosting is needed, I flag it before setup. No required agency retainer.'],
 ['What if I don’t have enough data yet?','If you’ve just started running ads, get the site enquiries and bookings recorded first. A dashboard won’t turn a handful of clicks into reliable evidence.']
 ]},
 launch:{heading:'Your app looks ready until somebody tries to pay.',lead:'I help you launch your AI-built app by fixing and testing the steps a first customer actually needs, from creating an account to checking out.',action:'Show me what’s blocking launch',decision:'Can my app be saved without a rewrite?',items:[
 ['It works on my laptop. What might break live?','Start with what a new customer has to do. Can they sign up, get into the right account and complete a test payment? We check those steps on the hosted version, not only on your machine.'],
 ['Do you work with Lovable, Bolt or Replit projects?','Yes where the code, export or platform access makes the fix possible. If a platform blocks a feature, I’ll explain what can stay and what would have to move before you commit.'],
 ['How do I pay for the work?','Choose hourly debugging for an unknown problem, a scoped price for a launch with clear checks, or monthly development time with agreed capacity. Hosting and payment-provider fees remain yours.'],
 ['What counts as ready?','A real link, the agreed customer actions tested, and a way to roll back. Platform approval and third-party account checks are not mine to promise.'],
 ['What should I send you first?','A preview link and the exact step that breaks, plus the builder or stack you used. Don’t send keys or credentials in the enquiry.']
 ]},
 web:{heading:'Good reviews. Still hard to book?',lead:'I build or fix your website so someone on their phone can find the right service and ask for an appointment without hunting for the right button.',action:'Share your website',decision:'Do I need a new site or just a better one?',items:[
 ['People visit my site but don’t contact me. Where do we start?','Pick one visitor and one task, like finding the right service and asking for an appointment. I check that on a phone before recommending a redesign.'],
 ['Can you improve the site I already have?','Yes, if I can edit it and the foundation is usable. Sometimes clearer pages and a working form are enough. I’ll tell you if rebuilding would be less work than repairing it.'],
 ['What’s included in a launch?','We agree on pages, content, the way people contact you, and what to measure. I test those flows before launch and show you what you can update. Search setup helps pages get found, but it doesn’t buy rankings.'],
 ['What do I still pay for?','You keep the domain and hosting in your name. Renewals and any paid tools stay with you. Upkeep and ad management are optional and separately scoped.'],
 ['What should I send first?','Send your current link if you have one, the main service you sell, and the action you wish more visitors took.']
 ]},
 agency:{heading:'Your tech sent the quote. Who’s chasing it?',lead:'I build estimate follow-up for your HVAC and plumbing clients under your brand. The shop doesn’t have to remember every reminder, and the office takes over when someone replies.',action:'Tell me about your client',decision:'Would this fit my client’s business?',items:[
 ['When would this help?','When a shop sends estimates but the office has no consistent way to follow up. Start with one recent estimate and ask who owns the next step today.'],
 ['What if they already use ServiceTitan or another field tool?','Check what the shop already pays for and can turn on. If reminders and stop rules already work, use them instead of buying a custom setup.'],
 ['What do we still pay for or manage?','The client or agency owns the accounts and any messaging fees. The office handles replies; the reminders stop. You stay the point of contact, and ongoing support is optional.'],
 ['What do you need before going live?','An approved sending number, permission to contact the customers in scope, approved wording, and a named person who will take replies. We agree opt-outs and sending hours first.']
 ]}
};
export const decisionBlock=(mode)=>{const b=buyerIntent[mode];return `<section class="buyer-decisions" id="decision"><h2>${b.decision}</h2><div>${b.items.map(([q,a],i)=>`<details${i===0?' open':''}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>`;};
const cases=[
 ['Answering the same enquiries','Get a reply drafted from your hours, prices and policies. You check it before it goes out.','Use your current price list and hours, and test a question that isn’t covered. When there’s no answer in your own material, leave it for a person.'],
 ['Chasing open quotes','See which quotes are waiting for an answer and get a follow-up ready. If the customer has replied, skip it.','Check the quote list against the inbox before drafting a follow-up. Skip replies, opt-outs and quotes the team marked closed.'],
 ['Pulling the same weekly report','Ask what came in, what booked and what sold without opening three different tools. See what couldn’t be matched.','Match enquiries, bookings and sales only where there is a shared reference. Put the unmatched records in a separate list for someone to check.'],
 ['Re-entering supplier orders','Turn an emailed order into a tidy list of products and quantities. Flag anything that doesn’t match instead of guessing.','Compare products and pack sizes against your catalogue. Leave ambiguous lines in review and keep the email attached so your team can check the original.'],
 ['Sorting receipts at month-end','Pull the date, supplier and amount into a review list. Keep the original receipt one click away.','Flag unreadable amounts and possible repeats. Your team checks the list before anything goes into the books.']
];
export const casesBlock=(mode)=>`<section class="buyer-cases${mode==='home'?' home-cases':''}" id="examples" aria-labelledby="case-ideas">
 <h2 id="case-ideas">${mode==='ai'?'Where I’d start in your business':'What would you stop doing by hand?'}</h2>
 <p>${mode==='ai'?'Five examples of what I’d connect, what I’d check, and what I’d leave for your team.':'Start with a job you do over and over. Here’s what taking it off your plate could look like.'}</p>
 <ol>${(mode==='home'?[cases[3],...cases.filter((_,i)=>i!==3)]:cases).map(([h,home,ai])=>`<li><h3>${h}</h3><p>${mode==='ai'?ai:home}</p>${mode==='home'&&h==='Re-entering supplier orders'?'<a class="home-example-link" href="/automation#supplier-order">See a supplier order go from inbox to review</a>':''}</li>`).join('')}</ol>
</section>`;
export const routineBlock=(path,arrow)=>`<section class="routine-wrap" aria-labelledby="routine-title">
 <h2 id="routine-title">Walk me through a normal day.</h2>
 <p>What do you copy, chase or double-check every week? Tell me how you do it now. I’ll help you pick the task that eats the most hours and show you what I’d automate first.</p>
 <a class="r-action" href="${path}">Tell me about your day${arrow}</a>
</section>`;
