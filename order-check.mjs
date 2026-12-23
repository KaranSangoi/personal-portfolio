// Two small demos on the AI automation page. Both run in the visitor's browser with sample data.
export const tryDemos=`
<link rel="stylesheet" href="/static/order-check.css">
<script defer src="/static/order-check.js"></script>
<section class="order-demo" id="try" aria-labelledby="try-title">
 <div class="order-intro"><h2 id="try-title">Try it yourself.</h2><p>Two small demos with sample data. Nothing is sent or saved.</p></div>
 <h3 class="try-name" id="try-order">Check a supplier order</h3><p class="try-lead">Change a quantity and see which line needs a second look.</p>
 <div class="order-board">
 <section class="order-review" aria-labelledby="review-title">
  <header><div><span class="order-kicker">REVIEW QUEUE</span><h4 id="review-title">Order check</h4></div><span class="order-count" data-order-count>1 needs review</span></header>
  <p class="order-ref" data-order-ref>Order #18 · 2 lines</p>
  <div class="order-rows" data-order-rows aria-label="Checked order lines">
    <article class="order-row is-difference"><div><strong>Brackets</strong><span class="order-row-state">4 more invoiced</span></div><dl><div><dt>Ordered</dt><dd>14</dd></div><div><dt>Invoiced</dt><dd>18</dd></div></dl></article>
    <article class="order-row"><div><strong>Washers</strong><span class="order-row-state">Matches</span></div><dl><div><dt>Ordered</dt><dd>6</dd></div><div><dt>Invoiced</dt><dd>6</dd></div></dl></article>
  </div>
  <div class="order-actions"><button type="button" data-order-export class="order-export" disabled>Download review CSV</button><p>No order is posted or sent.</p></div>
 </section>
 <section class="order-input" aria-labelledby="order-input-title">
  <header><span class="order-kicker">SUPPLIER EMAIL</span><h4 id="order-input-title">Try another order</h4></header>
  <form data-order-form>
   <label for="order-source">Paste sample email text</label>
   <textarea id="order-source" rows="6" maxlength="6000" required aria-describedby="order-format">Subject: Order #18
Item,Ordered,Invoiced
Brackets,14,18
Washers,6,6</textarea>
   <p id="order-format">Use the shown CSV or tab-separated columns. Edit a quantity, then run the check again.</p>
   <div class="order-input-buttons"><button type="submit">Run order check</button><button type="button" data-order-reset>Restore sample</button></div>
  </form>
 </section>
 </div>
 <p data-order-status role="status" aria-live="polite" class="order-status" tabindex="-1"></p>
 <noscript><p>The results above are an example. Turn on JavaScript to run your own sample check.</p></noscript>
 <h3 class="try-name" id="try-enquiry">Catch a duplicate enquiry</h3><p class="try-lead">Pick an example and see where it goes. A duplicate or incomplete enquiry goes to a person.</p>
 <div class="lab"><label for="demo" class="eyebrow">Sample enquiry</label><select id="demo"><option value="0">New request</option><option value="1">Duplicate request</option><option value="2">Email missing</option></select><ol id="steps" aria-live="polite"></ol></div>
</section>`;
