// Run with node portfolio.mjs && node portfolio-check.mjs
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {Script} from 'node:vm';
const read=file=>readFileSync('dist/'+file,'utf8');
const base='https://imkaransangoi.com';
const pages=Array.from(read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g),m=>new URL(m[1]).pathname);
const file=p=>p==='/'?'index.html':p.slice(1)+'.html';
assert.equal(pages.length,new Set(pages).size);
assert(pages.filter(p=>p.startsWith('/blog/')).length>=6);
let refs=0;
for(const page of [...pages,'/404']){
 const html=read(file(page));
 assert.equal(html.match(/<h1>/g)?.length,1,page);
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
assert(read('contact.html').includes('mailto:hello@imkaransangoi.com'));
assert(read('static/theme.css').includes('prefers-reduced-motion'));
console.log(pages.length+' canonical pages, 404 and '+refs+' same-site references verified.');
