// Run with node portfolio.mjs && node portfolio-check.mjs
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {Script} from 'node:vm';
const read=file=>readFileSync('dist/'+file,'utf8');
const base='https://imkaransangoi.com';
const pages=Array.from(read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g),m=>new URL(m[1]).pathname);
const file=p=>p==='/'?'index.html':p.slice(1)+'.html';
assert.equal(pages.length,new Set(pages).size);
// Retired addresses must redirect to a page and section that exist, and must not be built.
for(const {source,destination} of JSON.parse(readFileSync('vercel.json','utf8')).redirects){
 const to=new URL(destination,base);
 assert(existsSync('dist/'+file(to.pathname)),source+' -> '+destination);
 if(to.hash)assert(read(file(to.pathname)).includes('id="'+to.hash.slice(1)+'"'),destination);
 if(!source.includes(':'))assert(!existsSync('dist/'+file(source)),source+' is still built');
}
// Every page except the legal one needs a link from another page's own content, not only the menu or footer.
{
 const body=p=>read(file(p)).match(/<main[\s\S]*<\/main>/)[0];
 for(const page of pages)if(page!=='/privacy'&&page!=='/')assert(pages.some(p=>p!==page&&new RegExp('href="'+page+'["#?]').test(body(p))),'No page links to '+page);
}
// Duplicate ids break links and labels.
for(const page of pages){const ids=[...read(file(page)).matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size,page+' repeats an id');}
let refs=0;
for(const page of [...pages,'/404']){
 const html=read(file(page));
 assert.equal(html.match(/<h1(?:\s[^>]*)?>/g)?.length,1,page);
 assert(html.includes('name="description"'),page);
 if(page!='/404')assert(html.includes('rel="canonical" href="'+base+page+'"'));
 for(const [,value] of html.matchAll(/(?:src|href)="([^"]+)"/g)){
  const url=new URL(value,base+page);
  if(url.origin!==base)continue;
  const target=url.pathname.startsWith('/static/')?url.pathname.slice(1):file(url.pathname);
  assert(existsSync('dist/'+target),page+' -> '+target);
  if(url.hash)assert(read(target).includes('id="'+url.hash.slice(1)+'"'),value);
  refs++;
 }
}
new Script(read('static/ui.js'));
new Script(read('static/revamp.js'));
new Script(read('static/contact-bot.js'));
new Script(read('static/life.js'));
new Script(read('static/workflow.js'));
assert(read('index.html').includes('class="revamp kinetic"'));
assert(existsSync('dist/static/showcase/home-hero-small.webp'));
const contact=read('contact.html');
assert(contact.includes('action="/api/contact"')||contact.includes('data-email-draft'));
if(contact.includes('data-email-draft')){
 assert(contact.includes('mailto:hello@imkaransangoi.com'));
 assert(!contact.includes('action="/api/contact"'));
}
for(const name of ['name','email','topic','message','website'])assert(read('contact.html').includes('name="'+name+'"'),name);
assert(read('static/theme.css').includes('prefers-reduced-motion'));
console.log(pages.length+' canonical pages, 404 and '+refs+' same-site references verified.');
