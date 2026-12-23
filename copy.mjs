// All page copy. Each headline is a complaint people type into Google; the lead says what changes.
export const services={
 launch:{url:'/software',nav:'Apps',tone:'sky',
  title:'Fix a Vibe-Coded App: Lovable, Bolt, Replit',
  description:'Vibe-coded app not working after launch? I fix sign-in, Stripe payments, blank pages and database access in Lovable, Bolt and Replit apps, then test it live.',
  h1:'Vibe-coded app not working? Let’s get it live.',
  lead:'It ran fine in the preview. Then a real customer tried to sign in or pay. I find what’s broken, fix it, and test the whole path on your live link.',
  cta:'Tell me what breaks',switch:['Broken','Fixed'],
  familiar:'Which one is yours?',
  symptoms:[
   ['“Login sends people to localhost.”','Your sign-in settings still point at your own computer. I set the live address, then test it with a brand new account.'],
   ['“Customers pay, but their account stays locked.”','Stripe took the money and your app never heard about it. I fix the message Stripe sends back, so access opens only when a payment is confirmed.'],
   ['“It’s a blank page after I deploy.”','Usually a setting or key that exists in the builder but not on the live host. I match them up and check the first error the live page shows.'],
   ['“Refreshing the page gives a 404.”','The host is looking for a file that doesn’t exist. One rule sends every address to your app.'],
   ['“One customer can see another customer’s data.”','The database rules are off or too loose. This gets fixed before anything else, and tested with two separate accounts.'],
   ['“Every time AI fixes one thing, it breaks another.”','I save a working version first, change one thing at a time, and recheck sign-up and payment after each change.']
  ],
  film:'Watch a first customer get stuck, then get through.',
  outcome:'You get a live link a stranger can use.',
  formTitle:'What breaks, and when?'},
 ai:{url:'/automation',nav:'Automation',tone:'pink',
  title:'AI Automation for Small Business Admin',
  description:'Still copying orders, enquiries and receipts between apps? I connect Claude or ChatGPT to your tools so repeat admin gets done, and you approve the result.',
  h1:'Still copying the same data into two systems?',
  lead:'Hand the typing to AI. I connect Claude or ChatGPT to the tools you already use, and you only look at what needs a decision.',
  cta:'Tell me what you keep retyping',switch:['By hand','With AI'],
  familiar:'Sound like your week?',
  symptoms:[
   ['“I type every order in twice.”','AI reads the email, fills in the products and quantities, and flags any line that doesn’t match. You approve it.'],
   ['“I answer the same price question ten times a week.”','A reply gets drafted from your own prices and hours. If the answer isn’t in there, it leaves the question for you.'],
   ['“I forget to chase quotes until it’s too late.”','You see which quotes are still waiting, with a follow-up ready to send. Anyone who already replied is skipped.'],
   ['“The weekly report eats my Monday morning.”','Enquiries, bookings and sales land in one view. Anything that can’t be matched is listed separately, not guessed.'],
   ['“I use ChatGPT, but I still copy and paste everything.”','That’s because it can’t see your tools. I make the connection, so the work moves without you carrying it.']
  ],
  film:'See one order go from inbox to approved.',
  outcome:'You get one job off your plate, properly.',
  formTitle:'What do you keep retyping?'},
 ads:{url:'/ads-ai-setup',nav:'Ads',tone:'sun',
  title:'Google Ads: Clicks but No Calls or Leads?',
  description:'Paying for Google or Meta Ads clicks but the phone isn’t ringing? I trace each paid job back to the ad behind it, so you know what to keep and what to stop.',
  h1:'Getting clicks from Google Ads but no calls?',
  lead:'Before you spend more, find out where people disappear. I trace your paying jobs back to the ads behind them, so you know what to keep and what to stop.',
  cta:'Tell me what ads you run',switch:['What you see now','What you need'],
  familiar:'What’s bothering you about your ads?',
  symptoms:[
   ['“Lots of clicks. The phone isn’t ringing.”','It’s usually the wrong searches, a page that doesn’t match the ad, or calls nobody is recording. I check the recording first, so you don’t fix the wrong thing.'],
   ['“Google and Meta both claim the same customer.”','Each one marks its own homework. I start from your list of paid jobs and work backwards.'],
   ['“My report shows clicks. I want customers.”','You get spend, enquiries and paid jobs side by side, for the same dates.'],
   ['“I don’t know which ad to switch off.”','Once jobs are matched to ads, the weak ones stand out. You decide what stops.'],
   ['“Can’t I just ask ChatGPT or Claude about my ads?”','You can, once it’s connected. I set that up in your own accounts, starting with reading only. Nothing spends money without your approval.']
  ],
  film:'Follow five paid jobs back to their ads.',
  outcome:'You get an answer, not another dashboard.',
  formTitle:'What can’t you tell from your ads?'},
 web:{url:'/websites',nav:'Websites',tone:'mint',
  title:'Website Gets Visitors but No Enquiries?',
  description:'People visit your website but don’t call or book? I fix the path on a phone: the right service first, proof, then one clear way to get in touch.',
  h1:'Website getting visitors but no enquiries?',
  lead:'They came looking for you, then left. I fix what happens in between, so someone on a phone can find the right service and ask for it.',
  cta:'Send me your website',switch:['They leave','They get in touch'],
  familiar:'Why do they leave?',
  symptoms:[
   ['“People visit, but nobody gets in touch.”','I pick one visitor with one job to do, and follow it on a phone until it goes wrong. That’s the first thing to fix.'],
   ['“It looks fine on my laptop.”','Your customers are probably on a phone. I check buttons, text size, the phone number and the form on a small screen.'],
   ['“I don’t think the contact form works.”','I send a real test, check that it lands in your inbox, and make sure the visitor sees it went through.'],
   ['“There’s so much on there, people get lost.”','The service they searched for goes first. Then your area, proof, and one button.'],
   ['“Do I need a whole new website?”','Often not. If a repair will do, I’ll say so before you pay for a rebuild.']
  ],
  film:'The same visit, on two different websites.',
  outcome:'You get a site that asks for the job.',
  formTitle:'What should your website do better?'},
 agency:{url:'/ai-integration',nav:'Agencies',tone:'tomato',
  title:'HVAC Estimate Follow-Up for Agencies',
  description:'Your HVAC and plumbing clients send quotes that nobody chases. I build white-label estimate follow-up that stops the moment a customer replies.',
  h1:'Your client’s quotes go cold. Who’s chasing them?',
  lead:'I build estimate follow-up for your heating and plumbing clients, under your name. It nudges politely, and stops the moment someone replies.',
  cta:'Tell me about your client',switch:['Nobody follows up','It follows up'],
  familiar:'Heard this from a client?',
  symptoms:[
   ['“We send the quote, then we get busy.”','A text, an email and a reminder to call go out on their own, spread over about three weeks.'],
   ['“I don’t want to annoy people.”','When a customer replies or opts out, it stops. Messages only go out in the hours you agree.'],
   ['“The leads you send us are bad.”','Some may just be quotes nobody chased. You’ll be able to see which ones were followed up.'],
   ['“We’d do this, but we don’t have a developer.”','You have one now. I build it, you put your name on it, and I stay in the background.']
  ],
  film:'Watch a quote get chased, then stop.',
  outcome:'You get something your client can use on Monday.',
  formTitle:'Tell me about the client'}
};
export const ticket={
 launch:{got:['A list of what’s blocking launch, worst first','The agreed fixes, in your own project','Sign-up, sign-in and payment tested on the live link','A way back to the last working version'],not:'A promise about app store or platform approval. Those decisions aren’t mine.',pay:'Hourly to find an unknown problem, a fixed price once it’s clear, or a monthly block of time. Hosting and Stripe fees stay yours.',need:'A preview link and the exact step that fails. No passwords or keys.'},
 ai:{got:['One repeated job, connected and tested','A test of the normal case, a duplicate and a failure','A person’s approval wherever it matters','Instructions, and an off switch'],not:'Anything your current tools already do well. If Claude’s own connector covers it, I’ll tell you.',pay:'You keep your own accounts. Any new cost, like a higher plan, comes up before you agree.',need:'One ordinary example, and one that went wrong. No customer records.'},
 ads:{got:['Your ad accounts connected to Claude or ChatGPT','A check of what’s recorded, and what isn’t','Spend, enquiries and paid jobs in one view','A walkthrough, so you can ask it yourself'],not:'A guess dressed up as an answer. If a job can’t be traced, it says unknown.',pay:'You pay Google and Meta directly. Setup is one-time, with no required monthly retainer.',need:'Which ads you run, and where you write down paid jobs.'},
 web:{got:['The agreed pages, clear on a phone','A form or booking link that’s been tested end to end','Page titles and search basics set up','A short guide to what you can change yourself'],not:'A promised Google ranking or number of leads. Nobody can honestly promise that.',pay:'The domain and hosting stay in your name. Upkeep and ads are optional extras.',need:'Your current link, your main service, and what you wish visitors did.'},
 agency:{got:['Follow-up built around the tools the shop already has','Messages written for that shop, approved by you','Stop, opt-out and handover rules, all tested','A short recording to show your client, without my name'],not:'Texting before the number is approved. That step can’t be skipped.',pay:'Texting fees and accounts stay with you or your client. Ongoing help is optional.',need:'The client’s trade, their tools, and what happens now when a quote goes quiet.'}
};
export const steps={
 launch:[['Show me where it stops','A link and a few lines is enough.'],['Agree what “live” means','Which steps must work for a first customer.'],['I fix, then test as a stranger','New account, test payment, on the real address.']],
 ai:[['Show me one real example','A screenshot with the private bits covered is fine.'],['Agree the limits','What AI can read, what it can write, what you approve.'],['Test it on a bad day','Duplicates, missing details, a tool that’s offline.']],
 ads:[['List your paid jobs','That’s where the truth is.'],['Connect and compare','The numbers must agree with Google and Meta’s own.'],['Decide what to change','You approve anything that spends money.']],
 web:[['Pick one visitor and one task','Say, someone with a leak who needs you today.'],['Fix the path they take','Keep what already works.'],['Test it on a phone','From first tap to your inbox.']],
 agency:[['Send me the brief','What the shop sells and what it uses.'],['I build and test it','Every path runs on a test number first.'],['You show it to your client','Your brand, your relationship.']]
};
