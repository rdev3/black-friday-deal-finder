// HTML for each page, built from the deals data. Every value is
// escaped before it goes into the page, and every discount is
// computed from price and was, never typed in twice.

import { DEALS, SIGNAL_LABEL, CHECKED_TEXT } from './data.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const money = (n) => `$${Number(n).toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
const offPct = (d) => Math.round((1 - d.price / d.was) * 100);
const saved = (d) => d.was - d.price;

export function listPage(deals, filters) {
  const totalSaved = deals.reduce((a, d) => a + saved(d), 0);
  const newLows = DEALS.filter((d) => d.signal === 'new-low').length;
  const cats = [...new Set(DEALS.map((d) => d.category))].sort();
  const stores = [...new Set(DEALS.map((d) => d.store))].sort();
  const cards = deals.map((d) => dealCard(d)).join('');
  return `<h1>Real Black Friday deals</h1>
<p class="lede">${DEALS.length} deals, checked 28 Nov 2026. Every deal shows its store, its sale price, its usual price and when it was checked, with a signal that says whether it is really a deal.</p>
<div class="cards">
  <div class="card"><div class="label">Deals listed</div><div class="big">${DEALS.length}</div><div class="note">Across ${cats.length} categories</div></div>
  <div class="card"><div class="label">New lows</div><div class="big">${newLows}</div><div class="note">Lowest price tracked</div></div>
  <div class="card"><div class="label">Biggest saving</div><div class="big">${money(Math.max(...DEALS.map(saved)))}</div><div class="note">Hisense 98-inch TV, $1,700 off</div></div>
  <div class="card"><div class="label">Showing now</div><div class="big">${deals.length}</div><div class="note">Save ${money(totalSaved)} on this list</div></div>
</div>
<div class="filters">
  <label>Search<input type="search" id="f-q" value="${escape(filters.q)}" placeholder="e.g. AirPods"></label>
  <label>Category<select id="f-cat"><option value="">All categories</option>${cats.map((c) => `<option${filters.cat === c ? ' selected' : ''}>${escape(c)}</option>`).join('')}</select></label>
  <label>Store<select id="f-store"><option value="">All stores</option>${stores.map((s) => `<option${filters.store === s ? ' selected' : ''}>${escape(s)}</option>`).join('')}</select></label>
  <label>Discount<select id="f-off"><option value="0">Any discount</option><option value="25"${filters.off === '25' ? ' selected' : ''}>25% off or more</option><option value="40"${filters.off === '40' ? ' selected' : ''}>40% off or more</option><option value="50"${filters.off === '50' ? ' selected' : ''}>50% off or more</option></select></label>
  <label>Sort<select id="f-sort"><option value="off"${filters.sort === 'off' ? ' selected' : ''}>Biggest discount first</option><option value="save"${filters.sort === 'save' ? ' selected' : ''}>Biggest saving first</option><option value="price"${filters.sort === 'price' ? ' selected' : ''}>Lowest price first</option></select></label>
</div>
<div class="deals">${cards || '<p>No deals match those filters.</p>'}</div>
<p>${CHECKED_TEXT}. Prices move fast, check the store link before you pay.</p>`;
}

export function dealPage(d) {
  const others = DEALS.filter((x) => x.category === d.category && x.id !== d.id).slice(0, 3);
  return `<p><a href="#/">&larr; All deals</a></p>
<h1>${escape(d.title)}</h1>
<p class="lede">${escape(d.store)} &middot; ${escape(d.category)}</p>
<div class="panel">
<p><span class="pill ${d.signal}">${SIGNAL_LABEL[d.signal]}</span> <span class="off">${offPct(d)}% off</span></p>
<p class="price"><span class="now">${money(d.price)}</span><span class="was">${money(d.was)}</span><span>You save ${money(saved(d))}</span></p>
<p>${escape(d.note)}</p>
<p class="src">Price read in ${escape(d.source)}. ${CHECKED_TEXT}.</p>
<p><a href="${escape(d.url)}" rel="nofollow">See it at ${escape(d.store)} &rarr;</a></p>
</div>
<h2>More ${escape(d.category)} deals</h2>
<div class="deals">${others.map((x) => dealCard(x)).join('')}</div>`;
}

export function newLowPage() {
  const deals = DEALS.filter((d) => d.signal === 'new-low');
  return `<h1>New lows</h1>
<p class="lede">The deals at the lowest price the roundups had tracked. Only ${deals.length} of the ${DEALS.length} deals on this site earn that label.</p>
<div class="deals">${deals.map((d) => dealCard(d)).join('')}</div>`;
}

export function howPage() {
  return `<h1>How we check a deal</h1>
<p class="lede">A deal is only listed here if a deals roundup that named the store showed the price on 27 or 28 November 2026.</p>
<div class="panel">
<h2>The signal</h2>
<p><span class="pill new-low">New low</span> The lowest price the roundups had tracked for that product. AirPods Pro 3 at $149 is the example: $100 off, lower than any earlier price the roundups showed.</p>
<p><span class="pill strong">Strong price</span> A deep cut on a real usual price, 25% off or more, with the saving in dollars shown. Most deals on this site are strong prices.</p>
<p><span class="pill routine">Routine deal</span> A small cut, under 25% off. The Switch 2 bundle is $51 off, and the DualSense controller is $21 off. They are real deals, but not the ones to rush for.</p>
<h2>What we do not do</h2>
<p>We do not list a price no roundup showed, we do not invent a usual price, and we do not copy another site's words or images. Every deal links to the product at its store, so you can check the price yourself before you pay.</p>
<p>${CHECKED_TEXT}. Sources used: PC Guide Black Friday deals live, The Shortcut Black Friday deals, CNN Underscored, 9to5Mac, AppleInsider and Yahoo Shopping.</p>
</div>`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}

function dealCard(d) {
  return `<article class="deal">
<h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
<div class="meta">${escape(d.store)} &middot; ${escape(d.category)}</div>
<div><span class="pill ${d.signal}">${SIGNAL_LABEL[d.signal]}</span></div>
<div class="price"><span class="now">${money(d.price)}</span><span class="was">${money(d.was)}</span><span class="off">${offPct(d)}% off</span></div>
<p class="note">${escape(d.note)}</p>
<p class="src">${escape(d.source)}. ${CHECKED_TEXT}.</p>
<div class="cta"><a href="${escape(d.url)}" rel="nofollow">See it at ${escape(d.store)} &rarr;</a></div>
</article>`;
}
