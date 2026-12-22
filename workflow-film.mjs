const stories={
 ai:['New enquiry','Reply ready to check','One enquiry arrives. A reply is drafted for you to check, not sent for you.','paper','reply','#d6c9fa','#ede6fb'],
 ads:['Ads are running','Jobs traced to ads','See which ads led to jobs where records can be matched. You decide what to change.','megaphone','receipt','#ffd3ae','#ffebd9'],
 launch:['Works on my laptop','Sign-in and payment tested','A test customer signs in and completes a test payment. You decide when to go live.','laptop','checkout','#c7e7a4','#e6f0d8'],
 web:['Finds the right service','Sends a request','A visitor finds what they need on a phone and sends a request.','service','envelope','#9edbe2','#dbf2f4'],
 agency:['Customer replies','Reminders stop','When a customer replies, reminders stop and the office takes over.','chat','handover','#ffbdab','#fae2d9']
};
const icons={
 paper:'<path d="M34 19h57l22 22v70H34zM91 19v23h22M49 61h47M49 75h34"/><circle cx="105" cy="101" r="17" class="story-pin"/><path d="M105 94v14m-7-7h14"/>',
 reply:'<path d="M22 32h105v59H81l-18 17V91H22zM41 53h63M41 67h44"/><circle cx="111" cy="93" r="18" class="story-pin"/><path d="m102 94 6 6 12-13"/>',
 megaphone:'<path d="m22 56 42-3 38-24v70L64 76l-42-3zM49 76l8 24h16l-7-24M117 44l14-8m-14 43 14 8m-11-24h15"/>',
 receipt:'<path d="M41 20h67v92l-9-6-8 6-8-6-9 6-8-6-8 6-8-6-9 6zM56 43h38M56 57h31M56 70h31"/><circle cx="106" cy="92" r="18" class="story-pin"/><path d="m97 92 6 6 12-13"/>',
 laptop:'<path d="M34 29h83v55H34zm-16 57h115l-7 14H25zM64 58l8 7 16-16"/>',
 checkout:'<path d="M25 33h103v64H25zM25 51h103M38 76h23"/><circle cx="112" cy="92" r="18" class="story-pin"/><path d="m103 92 6 6 12-13"/>',
 service:'<path d="M47 15h56v98H47zM55 44l17-14 25 21H55M57 63h36M57 75h27M69 102h12"/>',
 envelope:'<path d="M23 39h103v62H23zM26 43l48 36 49-36"/><circle cx="114" cy="99" r="17" class="story-pin"/><path d="m106 99 6 6 11-12"/>',
 chat:'<path d="M22 31h92v58H72l-16 13V89H22zM40 52h57M40 66h39"/><path d="M81 95h13l13 13V95h20V54h-8"/>',
 handover:'<circle cx="65" cy="46" r="17"/><path d="M31 96c0-16 13-27 34-27s34 11 34 27z"/><circle cx="107" cy="88" r="18" class="story-pin"/><path d="M103 81v14m8-14v14"/>'
};
function frame(type,label,part){return `<div class="story-beat story-${part}"><div class="story-art" aria-hidden="true"><svg width="150" height="122" viewBox="0 0 150 122" fill="none" focusable="false">${icons[type]}</svg></div><strong>${label}</strong></div>`;}
export function workflowFilm(mode){
 const [from,to,description,begin,end,tint,ground]=stories[mode];
 return `<figure class="workflow-story story-${mode}" data-story style="--tint:${tint};--ground:${ground}"><div class="story-pair">${frame(begin,from,'before')}<span class="story-arrow" aria-hidden="true">→</span>${frame(end,to,'after')}</div><figcaption><span>Example: ${description}</span><button type="button" data-story-button hidden>Replay</button></figcaption></figure>`;
}
