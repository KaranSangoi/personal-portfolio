export const orderDemo=`
<link rel="stylesheet" href="/static/order-check.css">
<script defer src="/static/order-check.js"></script>
<section class="order-demo" aria-labelledby="order-title">
 <div class="order-intro"><a href="/automation#supplier-order" class="order-back">← AI integration</a><span class="order-badge">Sample data only</span>
 <h1 id="order-title">Check a supplier order.</h1><p>See what was ordered, what was invoiced, and exactly which line needs a second look.</p></div>
 <div class="order-board">
 <section class="order-review" aria-labelledby="review-title">
  <header><div><span class="order-kicker">REVIEW QUEUE</span><h2 id="review-title">Order check</h2></div><span class="order-count" data-order-count>1 needs review</span></header>
  <p class="order-ref" data-order-ref>Order #18 · 2 lines</p>
  <div class="order-rows" data-order-rows aria-label="Checked order lines">
    <article class="order-row is-difference"><div><strong>Brackets</strong><span class="order-row-state">4 more invoiced</span></div><dl><div><dt>Ordered</dt><dd>14</dd></div><div><dt>Invoiced</dt><dd>18</dd></div></dl></article>
    <article class="order-row"><div><strong>Washers</strong><span class="order-row-state">Matches</span></div><dl><div><dt>Ordered</dt><dd>6</dd></div><div><dt>Invoiced</dt><dd>6</dd></div></dl></article>
  </div>
  <div class="order-actions"><button type="button" data-order-export class="order-export" disabled>Download review CSV</button><p>No order is posted or sent.</p></div>
 </section>
 <section class="order-input" aria-labelledby="order-input-title">
  <header><span class="order-kicker">SUPPLIER EMAIL</span><h2 id="order-input-title">Try another order</h2></header>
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
</section>`;
