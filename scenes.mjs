// The Broken / Fixed pictures at the top of each service page, built in HTML so they stay sharp and readable.
const ok='<svg class="tick" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12"/><path d="M6.5 12.5l3.6 3.6 7.4-8"/></svg>';
const no='<svg class="tick bad" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12"/><path d="M8 8l8 8M16 8l-8 8"/></svg>';
const row=(a,b,c='')=>`<li class="${c}"><span>${a}</span><b>${b}</b></li>`;
const phone=(cls,inner)=>`<div class="phone ${cls}"><div class="screen">${inner}</div></div>`;
const jobs=[['Boiler repair, Mr Shaw','Google'],['New radiator, Ms Khan','Google'],['Boiler repair, Mrs Lee','Google'],['Full service, Mr Obi','Meta'],['Leak repair, Ms Hart','Unknown']];
export const scenes={
 launch:[
  `<div class="browser"><div class="bar bad">localhost:3000/welcome</div><div class="page">${no}<p class="big">This site can’t be reached</p><p>Maya clicked the link in her sign-up email.</p></div></div><ul class="slip">${row('Maya paid','$49')}${row('Maya’s plan','Free','wrong')}</ul>`,
  `<div class="browser"><div class="bar">yourapp.com/welcome</div><div class="page">${ok}<p class="big">Welcome, Maya</p><p>Signed in on the live site.</p></div></div><ul class="slip">${row('Maya paid','$49')}${row('Maya’s plan','Pro','right')}</ul>`],
 ai:[
  `<div class="mail"><b>Order 18</b><span>14 brackets, 6 washers, 24 hinges</span></div><div class="sheet"><div class="typed"><span>Brackets</span><b>18</b></div><div class="typed"><span>Washers</span><b>6</b></div><div class="typed"><span>Hing<i></i></span><b></b></div><p>Typed in by you. One number is already wrong.</p></div>`,
  `<div class="mail"><b>Order 18</b><span>14 brackets, 6 washers, 24 hinges</span></div><div class="sheet"><div class="typed flag"><span>Brackets</span><b>14, invoiced 18</b></div><div class="typed"><span>Washers</span><b>6</b>${ok}</div><div class="typed"><span>Hinges</span><b>24</b>${ok}</div><p>Filled in by AI. One line needs you.</p></div>`],
 ads:[
  `<div class="counts"><div><b>312</b><span>clicks from Google</span></div><div><b>268</b><span>clicks from Meta</span></div></div><div class="mystery"><span>Paying customers</span><b>?</b></div>`,
  `<ul class="jobs">${jobs.map(([j,s])=>`<li><span>${j}</span><b class="src ${s.toLowerCase()}">${s}</b></li>`).join('')}</ul><p class="sum">Google brought in 3 paid jobs. Meta brought in 1.</p>`],
 web:[
  phone('messy',`<nav>${'Home About Team News Services Areas Gallery Careers Finance Reviews'.split(' ').map(x=>`<u>${x}</u>`).join(' ')}</nav><b>Welcome to our website</b><p>We are a family business with a passion for quality in everything we do.</p><div class="tiles"><i>Read more</i><i>Our story</i><i>Click here</i><i>Offers</i></div><div class="block"></div><p>Call us on 020 0000 0000 for more details.</p>`)+`<p class="verdict">Where’s the button? They’ve gone.</p>`,
  phone('clear',`<small>Smith Plumbing</small><b>Leaking pipe? Get it fixed.</b><p>Homes in Watford, WD17 to WD25</p><svg viewBox="0 0 300 130" aria-hidden="true"><rect width="300" height="130" rx="14" fill="#A9DCFF"/><path d="M0 48h170a26 26 0 0 1 26 26v56" fill="none" stroke="#FF4A2E" stroke-width="28"/><rect x="92" y="28" width="22" height="40" rx="4" fill="#17153B"/><path d="M103 78c-8 11-11 15-11 21a11 11 0 0 0 22 0c0-6-3-10-11-21z" fill="#2438E0"/></svg><span class="fakebtn">Request a visit</span>`)+`<p class="verdict">One tap, and it’s in your inbox.</p>`],
 agency:[
  `<div class="quote-slip"><span>Quote for Dana Miller</span><b>$6,200</b><em>New heating system</em></div><div class="days"><b>14</b><span>days since anyone called her</span></div>`,
  `<div class="chat"><p class="out">Hi Dana, any questions about the quote?</p><p class="in">Yes! Can you do next Thursday?</p><p class="done">${ok} Reminders stopped. The office has it.</p></div>`]
};
export const switcher=(mode,[a,b])=>`<div class="fix fix-${mode}" data-fix><div class="fix-switch" role="group" aria-label="Compare before and after"><button type="button" aria-pressed="true" data-to="0">${a}</button><button type="button" aria-pressed="false" data-to="1">${b}</button></div><div class="fix-stage">${scenes[mode].map((s,i)=>`<div class="fix-view" data-view="${i}">${s}</div>`).join('')}</div></div>`;
// Large pictures for the four problems on the homepage.
export const doors={
 launch:'<svg viewBox="0 0 200 200" aria-hidden="true"><rect x="18" y="46" width="164" height="112" rx="14" fill="#17153B"/><rect x="30" y="58" width="140" height="88" rx="6" fill="#fff"/><path d="M104 58l-16 34 22 10-18 44" stroke="#FF4A2E" stroke-width="9" fill="none" stroke-linejoin="round"/><path d="M4 164h192l-10 14H14z" fill="#17153B"/></svg>',
 ads:'<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M38 118c0-52 24-76 62-76s62 24 62 76v18H38z" fill="#17153B"/><path d="M26 136h148v26H26z" fill="#FF4A2E"/><circle cx="100" cy="100" r="25" fill="#fff"/><path d="M100 84v16l11 8" stroke="#17153B" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 40c14-6 26-6 40 0M146 40c14-6 26-6 40 0" stroke="#17153B" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="1 13"/></svg>',
 web:'<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M42 22h82v158H42z" fill="#17153B"/><path d="M124 22l44 20v158l-44-20z" fill="#fff"/><circle cx="136" cy="112" r="6" fill="#17153B"/><path d="M20 118h56m-18-18l18 18-18 18" transform="rotate(180 48 118)" stroke="#FF4A2E" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 ai:'<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M44 148h116v24H44z" fill="#17153B"/><path d="M36 120h118v22H36z" fill="#2438E0"/><path d="M50 92h116v22H50z" fill="#17153B"/><path d="M40 64h112v22H40z" fill="#FF4A2E"/><path d="M54 36h110v22H54z" fill="#17153B"/><circle cx="160" cy="44" r="29" fill="#fff" stroke="#17153B" stroke-width="7"/><path d="M160 28v17l11 7" stroke="#17153B" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};
