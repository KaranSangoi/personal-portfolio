// Links between pages. Keep the wording short: page name, then the reason to open it.
const pages={
 ai:['/automation','AI automation','Hand a repeated job to Claude or ChatGPT, with a person checking.'],
 ads:['/ads-ai-setup','Google and Meta Ads','See which ads led to paying jobs.'],
 launch:['/software','App launch','Get an AI-built app ready for its first customer.'],
 web:['/websites','Business websites','Help visitors find the right service and get in touch.'],
 agency:['/ai-integration','For agencies','Follow-up automation built under your agency’s name.'],
 seo:['/work/seo-page-generator','Case study: SEO Page Generator','One spreadsheet in, published pages out.'],
 clinic:['/work/physiosthanak','Case study: PhysioSthanak','A clinic website and Google Ads, measured past the click.']
};
const linked={
 ai:['seo','ads','agency'],ads:['clinic','ai','web'],launch:['seo','web','ai'],web:['clinic','ads','ai'],
 agency:['ai','seo'],seo:['ai','clinic'],clinic:['ads','web','seo'],about:['seo','clinic']
};
export const siteLinks=(from,arrow)=>`<nav class="site-links" aria-labelledby="site-links-title"><h2 id="site-links-title">${from==='about'?'Two projects to start with':'Where to go next'}</h2><ul>${linked[from].map(id=>{const [url,name,why]=pages[id];return `<li><a href="${url}"><strong>${name}${arrow}</strong><span>${why}</span></a></li>`;}).join('')}</ul></nav>`;
