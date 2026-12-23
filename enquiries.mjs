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
const directDelivery=process.env.SITES_PRIVATE_PREVIEW==='1'||deliveryIsVerified;
const escape=text=>String(text).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
export { directDelivery };
export function enquiryForm({mode='other',compact=false,arrow='',label='Send message',heading='Tell me what you need'}={}){
 const [question,placeholder]=fields[mode],topic=mode==='agency'?'ai':mode;
 const section=compact?'hero-enquiry':'lab r-form v3-form';
 return `<section class="${section}" ${compact?'id="enquiry" aria-labelledby="enquiry-title"':'aria-label="Send a message"'}>
  ${compact?`<h2 id="enquiry-title">${heading}</h2>`:''}
  <form ${compact?'':'id="contact-form"'} ${directDelivery?'data-enquiry action="/api/contact" method="post" data-endpoint="/api/contact"':'data-email-draft'} ${compact?'data-fixed-topic':''}>
   <div class="v3-form-grid"><label>Your name<input name="name" type="text" required minlength="2" maxlength="100" autocomplete="name" placeholder="Name"></label>
   <label>Email address<input name="email" type="email" required maxlength="254" autocomplete="email" placeholder="Email"></label></div>
   ${compact?`<input type="hidden" name="topic" value="${topic}">`:`<label>What do you need help with?<select name="topic" required><option value="" selected>Select one</option>${options.map(([value,name])=>`<option value="${value}">${name}</option>`).join('')}</select></label>`}
   
   <label>${question}<textarea  name="message" required minlength="10" maxlength="2000" rows="4" placeholder="${escape(placeholder)}"></textarea></label>
   <div hidden aria-hidden="true"><label>Leave this field blank<input name="website" tabindex="-1" autocomplete="off"></label></div>
   <div class="enquiry-actions">${directDelivery?`<button type="submit" class="btn">${label}</button>`:`<button type="submit" class="btn" disabled hidden data-draft-start>Open email draft</button><button type="button" class="draft-copy" hidden data-draft-copy>Copy email text</button>
    <p class="v3-form-note email-draft-note">This opens a draft to <a href="mailto:${contactEmail}">${contactEmail}</a>. You send it from your email app.</p>`}<p class="v3-form-note">No passwords or customer data. <a href="/privacy">Privacy</a></p></div>
  </form>
  <p data-enquiry-status role="status" aria-live="polite" aria-atomic="true" tabindex="-1" ${compact?'':'id="contact-status"'}></p>
  ${directDelivery&&process.env.SITES_PRIVATE_PREVIEW!=='1'?`<p class="v3-form-note">You can also <a href="mailto:${contactEmail}">email me instead</a>.</p>`:''}
  ${directDelivery?'<noscript><p>You need JavaScript to send the form directly.</p></noscript>':'<noscript><p>Use the email link above and send your message from your email app.</p></noscript>'}
 </section>`;
}
const stories=JSON.parse(readFileSync(new URL('./portfolio/films/stories.json',import.meta.url),'utf8'));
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
export const film=(mode,label)=>`<div class="service-film">${player(mode,label)}${transcript(mode)}</div>`;
