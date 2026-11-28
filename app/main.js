// Deal Check: hash routes, search and filters that work.
//
//   #/                all deals, with search and filters
//   #/deal/<id>       one deal, with more in its category
//   #/new-low         the new lows only
//   #/how             how a deal is checked
//
// window.__shotReady is false while a page renders and true once it is
// on screen, so a screenshot script knows when to capture.

import { DEALS } from './data.js';
import { listPage, dealPage, newLowPage, howPage, missing } from './views.js';

const app = document.getElementById('app');
const filters = { q: '', cat: '', store: '', off: '0', sort: 'off' };

function applyFilters() {
  let list = [...DEALS];
  if (filters.q) {
    const q = filters.q.toLowerCase();
    list = list.filter((d) => `${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q));
  }
  if (filters.cat) list = list.filter((d) => d.category === filters.cat);
  if (filters.store) list = list.filter((d) => d.store === filters.store);
  if (Number(filters.off) > 0) {
    list = list.filter((d) => (1 - d.price / d.was) * 100 >= Number(filters.off));
  }
  if (filters.sort === 'off') list.sort((a, b) => a.price / a.was - b.price / b.was);
  if (filters.sort === 'save') list.sort((a, b) => b.was - b.price - (a.was - a.price));
  if (filters.sort === 'price') list.sort((a, b) => a.price - b.price);
  return list;
}

function markActive() {
  const path = location.hash.split('?')[0];
  document.querySelectorAll('.top nav a').forEach((a) => {
    const href = a.getAttribute('href');
    a.classList.toggle('active', href === path || (path === '#/' && href === '#/'));
  });
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const path = hash.split('?')[0];
  let html;
  if (path === '#/' || path === '#') html = listPage(applyFilters(), filters);
  else if (path === '#/new-low') html = newLowPage();
  else if (path === '#/how') html = howPage();
  else if (path.startsWith('#/deal/')) {
    const found = DEALS.find((d) => d.id === decodeURIComponent(path.slice(7)));
    html = found ? dealPage(found) : missing();
    document.title = `${found ? found.title : 'Not found'} | Deal Check`;
  } else {
    html = missing();
  }
  if (path === '#/' || path === '#') document.title = 'Real Black Friday Deals, Checked 28 Nov 2026';
  if (path === '#/new-low') document.title = 'New lows | Deal Check';
  if (path === '#/how') document.title = 'How we check | Deal Check';
  app.innerHTML = html;
  markActive();
  wire();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function wire() {
  const q = document.getElementById('f-q');
  if (q) {
    q.addEventListener('input', () => {
      filters.q = q.value;
      const pos = q.selectionStart;
      render();
      const next = document.getElementById('f-q');
      next.focus();
      next.setSelectionRange(pos, pos);
    });
    document.getElementById('f-cat').addEventListener('change', (e) => { filters.cat = e.target.value; render(); });
    document.getElementById('f-store').addEventListener('change', (e) => { filters.store = e.target.value; render(); });
    document.getElementById('f-off').addEventListener('change', (e) => { filters.off = e.target.value; render(); });
    document.getElementById('f-sort').addEventListener('change', (e) => { filters.sort = e.target.value; render(); });
  }
}

window.addEventListener('hashchange', render);
render();
