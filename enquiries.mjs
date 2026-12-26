import {existsSync,readFileSync} from 'node:fs';
import {verifiedSMTP} from './contact/smtp-config.mjs';
const fields={
 ai:['What work keeps coming back to you?','For example, I retype supplier orders even when they’re already in my inbox.'],
 ads:['What can’t you tell from your ads?','For example, I can see clicks, but I don’t know which ones became jobs.'],
 launch:['What’s blocking your launch?','For example, signup works in preview, but the first payment fails.'],
 web:['What should your site make easier?','For example, people ask where to book even after visiting the site.'],
 agency:['Where does follow-up get stuck?','For example, my plumbing client sends estimates but rarely follows up.'],
 other:['Tell me a little about it','What are you trying to change?']
};
const options=[['ai','AI integration'],['ads','Google or Meta Ads'],['launch','App or software launch'],['web','Business website'],['other','Something else']];
const contactEmail='hello@imkaransangoi.com';
const deliveryIsVerified=verifiedSMTP(process.env);
const syntheticPreview=process.env.VERCEL_ENV==='preview';
const directDelivery=syntheticPreview||process.env.SITES_PRIVATE_PREVIEW==='1'||deliveryIsVerified;
const escape=text=>String(text).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
export { directDelivery };
export function enquiryForm({mode='other',compact=false,arrow='',label='Send message'}={}){
 const [question,placeholder]=fields[mode],topic=mode==='agency'?'ai':mode;
 const section=compact?'hero-enquiry':'lab r-form v3-form';
 return `<section class="${section}" ${compact?'id="enquiry" aria-labelledby="enquiry-title"':'aria-label="Send a message"'}>
  ${compact?`<h2 id="enquiry-title">${mode==='agency'?'Tell me about the client':'Tell me what you need'}</h2>`:''}
  <form ${compact?'':'id="contact-form"'} ${directDelivery?'data-enquiry action="/api/contact" method="post" data-endpoint="/api/contact"':'data-email-draft'} ${compact?'data-fixed-topic':''} ${syntheticPreview?'data-synthetic-preview':''}>
   <div class="v3-form-grid"><label>Your name<input name="name" type="text" required minlength="2" maxlength="100" autocomplete="name" placeholder="Name"></label>
   <label>Email address<input name="email" type="email" required maxlength="254" autocomplete="email" placeholder="Email"></label></div>
   ${compact?`<input type="hidden" name="topic" value="${topic}">`:`<label>What do you need help with?<select name="topic" required><option value="" selected>Select one</option>${options.map(([value,name])=>`<option value="${value}">${name}</option>`).join('')}</select></label>`}
   ${compact&&mode==='ai'?'<p class="enquiry-next" id="enquiry-next">Tell me how you do it today. I’ll read it and suggest where to start.</p>':''}
   <label>${question}<textarea ${compact&&mode==='ai'?'aria-describedby="enquiry-next"':''} name="message" required minlength="10" maxlength="2000" rows="${compact?2:4}" placeholder="${escape(placeholder)}"></textarea></label>
   <div hidden aria-hidden="true"><label>Leave this field blank<input name="website" tabindex="-1" autocomplete="off"></label></div>
   <div class="enquiry-actions">${directDelivery?`<button type="submit" class="r-action">${label} ${arrow}</button>`:`<button type="submit" class="r-action" disabled hidden data-draft-start>Open email draft ${arrow}</button><button type="button" class="draft-copy" hidden data-draft-copy>Copy email text</button>
    <p class="v3-form-note email-draft-note">This opens a draft to <a href="mailto:${contactEmail}">${contactEmail}</a>. You send it from your email app.</p>`}<p class="v3-form-note">No passwords or customer data. <a href="/privacy">Privacy</a></p></div>
  </form>
  <p data-enquiry-status role="status" aria-live="polite" aria-atomic="true" tabindex="-1" ${compact?'':'id="contact-status"'}></p>
  ${directDelivery&&process.env.SITES_PRIVATE_PREVIEW!=='1'?`<p class="v3-form-note">You can also <a href="mailto:${contactEmail}">email me instead</a>.</p>`:''}
  ${directDelivery?'<noscript><p>You need JavaScript to send the form directly.</p></noscript>':'<noscript><p>Use the email link above and send your message from your email app.</p></noscript>'}
 </section>`;
}
const stories=JSON.parse(readFileSync(new URL('./portfolio/films/stories.json',import.meta.url),'utf8'));
const outcomes={
 ai:{id:'supplier-order',title:'From supplier email to an order you can review.',lead:'See one repeated job handed to AI, and what happens when a number is wrong. Then try the check yourself.',cases:[
 ['Get a reply ready without sending it','Draft a reply from your current price list and hours. When there’s no answer in your own material, leave it for a person.'],
 ['Follow up without chasing someone twice','Check open quotes against the inbox before preparing a reply. Skip replies, opt-outs and quotes the team marked closed.'],
 ['Pull bookings and sales into one view','Match enquiries, bookings and sales only where there’s a shared reference. Leave the unmatched records separate for review.'],
 ['Make receipts easier to review','Pull supplier, date and amount into a list. Flag unreadable amounts or repeats. Your team checks it before anything goes into the books.']
 ]},
 ads:{id:'ads-to-job',title:'Which ad led to a paying job?',lead:'Follow five paid jobs back to the ads that brought them in, including one that can’t be traced.',cases:[
 ['Separate enquiries from paying jobs','See which clicks resulted in a request and which tied to completed work. Those aren’t the same number.'],
 ['Compare Google and Meta on the same terms','Put spend, enquiries and matched jobs side by side for the same period.'],
 ['Spot where your tracking stops','Flag records without a shared reference instead of assigning the sale to an ad on a hunch.'],
 ['Keep budget decisions in your hands','Review what the numbers suggest. Nothing spends more or changes a budget without your approval.']
 ]},
 launch:{id:'first-customer',title:'Let a first customer sign in and pay.',lead:'See what goes wrong for a first customer, and what gets tested before the next one arrives.',cases:[
 ['Check who can see what','A customer should see their own account, not someone else’s. Test it with two separate accounts.'],
 ['Finish the task on a phone','Test the whole flow, including validation messages, rather than judging the first screen.'],
 ['Check that payment updates the order','Go beyond the payment screen: verify it saves the correct status and a repeat does not create a second order.'],
 ['Release with a way back','Agree what counts as ready and keep a route back if something unexpected happens after launch.']
 ]}
};
const plain={
 web:['Turn a phone visit into an enquiry.','The same visit twice: once on a site that loses people, once on a site that doesn’t.'],
 agency:['Follow up until they reply. Then stop.','See what the shop’s customer gets, and when the office takes over.'],
 seo:['From one spreadsheet to published pages.','See how it writes, checks and publishes a batch of location pages.']
};
// Seconds, rounded to match the player.
const length=mode=>stories[mode].at(-1).end;
const clock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
// Narrated films. Captions and transcript come from the same script as the voice, in portfolio/films/stories.json.
function player(mode,label){
 const story=stories[mode],base='/static/films/'+mode+'-story';
 if(!story?.length) throw new Error('Missing film script for '+mode);
 for(const kind of ['mp4','webp','vtt'])if(!existsSync(new URL('./portfolio/films/'+mode+'-story.'+kind,import.meta.url))) throw new Error('Missing film file: '+mode+'-story.'+kind);
 return `<div class="film-player">
   <video controls playsinline preload="none" width="1920" height="1080" poster="${base}.webp" aria-label="${label}">
    <source src="${base}.mp4" type="video/mp4"><track default kind="captions" srclang="en" label="English" src="${base}.vtt">
    This browser cannot play the video. The full script is on this page.
   </video>
   <button type="button" class="film-start" data-film-start hidden aria-label="Play video: ${label}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z"/></svg><span>Watch with sound, ${clock(length(mode))}</span></button>
  </div>
  <p class="film-note">Animated example with made-up data. Narrated by an AI voice.</p>`;
}
const transcript=mode=>`<details class="film-transcript"><summary>Read the script</summary><ol>${stories[mode].map(({start,text})=>`<li><span class="film-stamp"><span data-film-time>${clock(start)}</span><button type="button" hidden data-film-chapter="${start}" aria-label="Play from ${clock(start)}">${clock(start)}</button></span><p>${escape(text)}</p></li>`).join('')}</ol></details>`;
// The same film inside another page's section, without its own heading.
export const filmEmbed=mode=>`<div class="service-film film-embed">${player(mode,(outcomes[mode]?.title??plain[mode][0]))}${transcript(mode)}</div>`;
export function serviceFilm(mode){
 const outcome=outcomes[mode];
 const [heading,lead]=outcome?[outcome.title,outcome.lead]:plain[mode];
 return `<section class="service-film" id="example" aria-labelledby="film-title"><div class="service-film-copy"${outcome?` id="${outcome.id}"`:''}>
 <h2 id="film-title">${heading}</h2><p>${lead}</p></div>
  ${player(mode,heading)}${mode==='ai'?'<a class="r-action order-demo-link" href="#try">Try it yourself</a>':''}
  ${transcript(mode)}
  ${outcome?`<section class="related-outcomes" aria-labelledby="related-outcomes-title"><h3 id="related-outcomes-title">Four other things this can help with</h3>
  <ul>${outcome.cases.map(([h,p])=>`<li><strong>${h}</strong><p>${p}</p></li>`).join('')}</ul></section>`:''}
 </section>`;
}
