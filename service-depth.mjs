// Customer-facing service journeys. Examples are hand-written simulations, not live client data.
export const serviceDepth = {
 ai:{
  question:'Why am I copying the same lead between three tools?',
  benefit:'Keep the tools your team knows. Connect the repeatable steps and let your team review the calls that still need judgment.',
  action:'Show me the workflow',
  after:'See if this works with my tools',
  flow:['Website form','CRM','Claude or ChatGPT','Team review'],
  trials:[
   ['Same form twice','One customer record stays open','The matching rules flag a duplicate and stop it entering the follow-up queue twice.'],
   ['A required detail is missing','The record goes to review','Instead of inventing the missing field, the workflow labels the gap and shows the source submission.'],
   ['One of the tools is offline','The job pauses for retry','Your team can see what failed. A retry does not open a second customer record.']
  ],
  proof:{kicker:'In use on live client websites',title:'SEO Page Generator',body:'I built this to take a repeated job off a team’s plate. It turns spreadsheet rows into location pages, checks its own writing and publishes to WordPress.',href:'/work/seo-page-generator',label:'Read the case study',image:'seo-generator',height:640,alt:'Illustration of the SEO Page Generator: spreadsheet rows on the left, published location pages on the right',extra:'Want something to click? The enquiry-routing prototype sends duplicate and incomplete enquiries to a person. It uses fixed rules and sample data.',extraHref:'/work/intake',extraLabel:'Try the prototype'},
  situations:[
   ['You copy form enquiries into a CRM','Map the right fields, check for duplicates, and keep the original source available for staff.'],
   ['Your weekly report takes several exports','Pull the signals you actually need into one view. If a source is missing, flag it instead of filling the gap with a guess.'],
   ['Nobody knows where to find the latest procedure','Give staff a way to find the approved answer, with the source attached and unclear cases sent to a human.']
  ],
  get:['A workflow map with the steps you’re replacing', 'A scoped connector, dashboard or missing endpoint as agreed', 'Tests for a normal case, a duplicate and a failure', 'A handoff with access, documentation and a way to pause'],
  own:'Your accounts, records and access stay with you. Any model, connector or hosting costs are separate and explained before the build.',
  fit:['There is a repeatable task someone can show me, and an owner for each system.','Your current tools already solve it reliably, or there’s no permission to connect the systems.'],
  steps:[
   ['Show me a real example','Use a redacted screenshot or describe the task and an exception. Don’t send logins or customer data.'],
   ['Agree on the boundary','Decide what AI can read, what it can write and what a person approves.'],
   ['Test and hand it over','Run agreed checks, explain what happens on failure and leave your team in control.']
  ],
  faq:[
   ['Can I keep my current tools?','Usually. I start by checking which tools have the right permissions and ways to pass data.'],
   ['What if there is no connector?','If the platform offers the access we need, I can scope a small custom integration. If not, I’ll tell you what has to stay manual.'],
   ['Can the AI make changes without asking?','Only within the permissions and rules we agree on. High-impact steps can stay read-only or go to an approval queue.'],
   ['What do I pay for after the build?','You keep your own subscriptions. I’ll confirm any model, hosting or connector costs separately before you decide.']
  ]
 },
 ads:{
  question:'Which ads turned into bookings, not just clicks?',
  benefit:'Bring the ad performance and follow-through into the same conversation. Use your own Claude or ChatGPT without a required monthly agency retainer.',
  action:'Tell me which ads you run',
  after:'Ask about this ads setup',
  flow:['Google or Meta Ads','Website enquiry','CRM booking','Claude or ChatGPT'],
  trials:[
   ['Which ads led to bookings?','Keep bookings and clicks separate','Match campaign identifiers from your website and CRM. Show the spend and the attributable bookings side by side.'],
   ['One booking has no campaign ID','Mark it as unknown','Count the booking as a booking, not an ad result. An answer is only as complete as the tracking and records it can see.'],
   ['Can we raise the daily budget?','Show the proposal before touching spend','Check whether the connector can change that setting. Review the current budget, proposed change and reason first.']
  ],
  proof:{kicker:'Website and Google Ads work',title:'PhysioSthanak',body:'I worked on the clinic website and Google Ads. The case study explains how I separated ad clicks from enquiries and appointments, and why that distinction matters.',href:'/work/physiosthanak',label:'Explore the case study',image:'physiosthanak',height:670,alt:'Public PhysioSthanak clinic website',extra:'Purista Agro combines animated storefront work and Meta Ads. The screenshot is a storefront preview, not live checkout or campaign results.',extraHref:'/work#work-purista'},
  situations:[
   ['You want a straight answer on spend','Ask what each campaign spent and how conversions are defined. Start read-only and know which figures come from which platform.'],
   ['You want bookings, not just form fills','Where campaign or lead IDs exist, connect website and CRM records. Missing attribution stays visible instead of being assigned to the wrong ad.'],
   ['You want to act from your own AI','Check supported edits account by account. Meta supports campaign edits with its official connector; Google supports reporting and selected controls.']
  ],
  get:['One-time setup in your supported Claude or ChatGPT account','A reporting view and practical questions to ask','A tracking check, including what cannot currently be attributed','Approved actions and a handoff checklist'],
  own:'Your ad accounts, budgets and billing stay yours. A one-time setup has no required agency retainer. Ad spend and any AI, hosting or connector costs that apply are separate.',
  fit:['You have Google or Meta Ads, or a plan to launch them, and want to understand or manage supported actions yourself.','You expect the AI to prove every booking came from an ad despite missing tracking, or expect all platform controls to be available.'],
  steps:[
   ['Check your accounts','Confirm the ad platforms, AI plan, permissions, and where leads or sales are recorded.'],
   ['Connect and verify','Compare the reporting with the source accounts. Trace a sample enquiry if the necessary fields exist.'],
   ['Review what you can change','Test permitted actions, agree when to approve spend and learn how to turn off the connection.']
  ],
  faq:[
   ['What does the one-time setup include?','We agree which accounts and reporting questions are in scope. It includes connection, testing and walkthrough. Tracking repairs can be scoped if needed.'],
   ['Can the AI change a budget?','Only if your setup supports that action and it is permitted. Spend changes require review and approval.'],
   ['Do I need another subscription?','There is no required agency retainer. We check your AI plan and any tool or hosting costs before you commit.'],
   ['Can you manage the ads instead?','Yes, as a separately scoped service. We’ll agree who manages campaigns and who approves changes.']
  ]
 },
 launch:{
  question:'It works in the demo. Why does it break in production?',
  benefit:'Get the working parts of your AI-built project across the finish line. Start with the blocker, not a rewrite.',
  action:'Show me what’s blocking launch',
  after:'Check my launch blocker',
  flow:['Working demo','Staging check','Production','Rollback plan'],
  trials:[
   ['Sign-in works only in preview','Check production configuration','Verify the production callback, session and permissions on the actual domain before opening the service to users.'],
   ['Stripe checkout opens but payment status is wrong','Test the complete payment path','Check test versus live settings, confirmations and webhooks. Avoid handling real card details in a troubleshooting brief.'],
   ['Deployment fails or exposes the wrong data','Check environment and access rules','Identify the release failure, test the agreed user permissions and keep a rollback path before going live.']
  ],
  proof:{kicker:'Interactive app prototype',title:'Try the review queue',body:'Approve a sample item, check that the queue updates and reverse the decision. This is a working browser prototype, not a client deployment.',href:'/work/review-queue',label:'Try the prototype',image:'btru',height:656,alt:'Public btrU website',extra:'btrU is shown as credited frontend work, not as a product I built end to end.',extraHref:'/work#work-btru'},
  situations:[
   ['You built in Lovable, Bolt or Replit','I check the plan, source or export access and where the app can run before suggesting a move or rebuild.'],
   ['Something breaks at sign-in or checkout','Trace the broken route in test first. Check production credentials, access rules and Stripe event handling where the project uses it.'],
   ['You need a release you can take back','Agree what must work at the public URL, who owns the domain and deployment, and how to roll back safely.']
  ],
  get:['A clear list of release blockers and their priority','The agreed fixes in your repo or platform','An end-to-end check of the flows we agreed','A deployment and rollback handoff when in scope'],
  own:'Hourly troubleshooting, a scoped fixed launch or monthly dev capacity are available. Monthly support has defined capacity and priorities, not unlimited changes.',
  fit:['You can show a prototype, a broken flow or source you have the right to share.','You cannot access the required source or account, or the plan is too locked down for the desired launch.'],
  steps:[
   ['Show me where it stops','Send the preview link or describe what fails. No passwords, API keys or payment details.'],
   ['Decide what live means','Agree the routes, payments, roles or other user flows that must work.'],
   ['Test the release','Verify those flows on a staging site or the intended domain as agreed, plus how to roll back.']
  ],
  faq:[
   ['Will you rewrite my code?','Not by default. I inspect what you have and preserve what works. A rewrite is a separate recommendation only when there’s a reason.'],
   ['Can you help with Lovable, Bolt or Replit?','Yes when the plan, code access or export and deployment controls support the changes needed. I check that first.'],
   ['What does “live” mean?','An accessible URL with the agreed flows tested. Third-party review or platform approvals are not guaranteed.'],
   ['How do I pay for help?','Hourly is useful for diagnosis. A known launch scope can be fixed-price. Ongoing development has a defined monthly capacity.']
  ]
 },
 web:{
  question:'Can visitors tell what you do and how to book?',
  benefit:'Build around the path from a first visit to a clear next step, especially on mobile.',
  action:'Share your current website',
  after:'Ask about my website',
  flow:['Search or referral','Service page','Contact choice','Team response'],
  trials:[
   ['A visitor lands on the wrong page','Give them a clear next route','Show the service, who it’s for and a clear way to reach the right page without starting over.'],
   ['A mobile visitor wants an appointment','Make contact easy to reach','Test a booking or contact path on a phone, including the empty state, error and confirmation.'],
   ['The business wants to measure enquiries','Track an action that matters','Agree what to measure and check that the action fires. Search indexing and rankings are separate from having a working site.']
  ],
  proof:{kicker:'Live clinic website',title:'PhysioSthanak',body:'The clinic site groups treatment pages and local service information so patients can find the right service and see how to request an appointment.',href:'/work/physiosthanak',label:'Explore the case study',image:'physiosthanak',height:670,alt:'Public PhysioSthanak clinic website',extra:'The Purista work shows the animated storefront design as a preview, without suggesting the checkout is live.',extraHref:'/work#work-purista'},
  situations:[
   ['People ask questions your site could answer','Put services, locations and how to make contact where people can find them without a tour.'],
   ['The contact path disappears on mobile','Fix forms, links and layout. Check the message can reach the intended team and shows a clear confirmation.'],
   ['You want to change your existing site','Keep pages and domains that already work. Agree which parts need fixing and which parts are best left alone.']
  ],
  get:['Agreed pages, clear copy and a responsive layout','A verified form, booking link or contact path','Metadata and core indexing setup where in scope','Access and handoff instructions; optional ongoing updates'],
  own:'You keep your domain and hosting accounts. Ads, new integrations and ongoing maintenance can be scoped separately.',
  fit:['You know who you serve and what a good contact or booking looks like.','You need a ranking or lead-volume guarantee, or the site cannot be changed without the current owner’s permission.'],
  steps:[
   ['Look at a real visit','Pick a common entry page. I check where visitors might lose the path to contact.'],
   ['Agree what to keep','Choose the pages, content and integrations you want to improve or preserve.'],
   ['Check before handoff','Try the main contact path and mobile layout and review the content and indexing setup before launch.']
  ],
  faq:[
   ['Do I own the domain and hosting?','Yes. We work in accounts you control and document which services are in use.'],
   ['Do I need a full rebuild?','Not necessarily. I’ll recommend a targeted fix when the existing pages and platform can do the job.'],
   ['Will the site rank in Google?','I can scope metadata, crawl and indexing checks. I don’t promise a ranking or lead volume.'],
   ['Are Google or Meta Ads included?','No. They can be scoped separately if you want an ads setup after launch.']
  ]
 }
};
