import {serviceFilm} from './enquiries.mjs';
import {siteLinks} from './site-links.mjs';
// Case study for the SEO Page Generator. Facts come from the app's own code: page types, supported builders and checks.
export const seoGeneratorCase=({button,arrow})=>`${serviceFilm('seo')}
 <section class="p-case" aria-labelledby="seo-numbers">
  <div class="r-kicker">In numbers</div>
  <h2 id="seo-numbers">Built from doing the job by hand.</h2>
  <ul class="p-case-metrics">
   <li><strong>80,000+</strong><span>local SEO pages I’ve built across my client work</span></li>
   <li><strong>5</strong><span>WordPress editors supported: Elementor, Divi, WPBakery, Avada and the classic editor</span></li>
   <li><strong>1</strong><span>spreadsheet to start a whole batch</span></li>
  </ul>
  <small>The 80,000+ figure covers my wider SEO page work, not pages made with this tool alone.</small>
 </section>
 <section class="p-case" aria-labelledby="seo-problem">
  <div class="r-kicker">01 / The problem</div>
  <h2 id="seo-problem">The same page, over and over.</h2>
  <p>A local business that works in many towns needs a useful page for each one. Every page needs its own heading, benefits, questions, map text, search title and place in the site. Doing that by hand means a lot of copying, and the mistakes hide in the repetition.</p>
 </section>
 <section class="p-case" aria-labelledby="seo-build">
  <div class="r-kicker">02 / What I built</div>
  <h2 id="seo-build">It checks its work before it publishes.</h2>
  <p>You upload a spreadsheet with the page type, service, location and parent page. AI writes each section. The app then checks length, repeated questions, keyword use and where the company name appears. If a section fails, it asks for that section again instead of redoing the whole page.</p>
  <p>Finished pages go to WordPress through the client’s own page template, so they match the rest of the site. On Elementor sites, new town pages are also linked from their county page.</p>
 </section>
 <section class="p-case" aria-labelledby="seo-person">
  <div class="r-kicker">03 / What stays with a person</div>
  <h2 id="seo-person">Someone still looks at the live page.</h2>
  <p>The tool does the repeated writing and publishing. A person chooses the towns and services, checks the live page and finishes the images. I don’t promise rankings from it.</p>
  <p><strong>Built with:</strong> Next.js, TypeScript, PostgreSQL, AI writing and the WordPress API.</p>
 </section>
 <section class="r-cta" aria-labelledby="r-cta"><div><h2 id="r-cta">What does your team rebuild every month?</h2><p>Tell me the job and how you do it now. No passwords or client data needed.</p></div>${button('Tell me about it','/contact?project=ai','r-action')}</section>
 ${siteLinks('seo',arrow)}`;
