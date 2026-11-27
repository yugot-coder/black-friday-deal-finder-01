// main.js — Friday Scout's wiring: routes, controls and rendering.
//
// Routes: #/ is the deal list, #/deal/<id> is one deal's page.
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { CHECKED_AT, categories, deals, discountOf, savingOf, stores } from './data.js';
import { checkedLabel, dealCard, escapeHtml, money, SIGNAL_LABELS } from './dealcard.js';
import { filterAndSort } from './filters.js';
import { compareTable, sameProduct } from './compare.js';

const app = document.getElementById('app');

const state = {
  query: '',
  category: '',
  store: '',
  minDiscount: '0',
  sort: 'discount',
};

// Shareable presets: ?q=headphones&cat=Audio&store=Amazon&disc=40&sort=saving
{
  const params = new URLSearchParams(location.search);
  if (params.get('q')) state.query = params.get('q');
  if (params.get('cat') && categories.includes(params.get('cat'))) state.category = params.get('cat');
  if (params.get('store') && stores.includes(params.get('store'))) state.store = params.get('store');
  if (['0', '20', '40', '50'].includes(params.get('disc'))) state.minDiscount = params.get('disc');
  if (['discount', 'saving', 'price-low', 'price-high', 'name'].includes(params.get('sort'))) state.sort = params.get('sort');
}

function option(value, label, selected) {
  return `<option value="${escapeHtml(value)}"${value === selected ? ' selected' : ''}>${escapeHtml(label)}</option>`;
}

function controls() {
  return `<section class="controls" aria-label="Search and filters">
  <input id="q" type="search" placeholder="Search deals, stores, categories…" value="${escapeHtml(state.query)}" aria-label="Search deals">
  <select id="f-cat" aria-label="Filter by category">
    ${option('', 'All categories', state.category)}
    ${categories.map((c) => option(c, c, state.category)).join('')}
  </select>
  <select id="f-store" aria-label="Filter by store">
    ${option('', 'All stores', state.store)}
    ${stores.map((s) => option(s, s, state.store)).join('')}
  </select>
  <select id="f-disc" aria-label="Minimum discount">
    ${option('0', 'Any discount', state.minDiscount)}
    ${option('20', '20% off or more', state.minDiscount)}
    ${option('40', '40% off or more', state.minDiscount)}
    ${option('50', '50% off or more', state.minDiscount)}
  </select>
  <select id="f-sort" aria-label="Sort deals">
    ${option('discount', 'Biggest discount', state.sort)}
    ${option('saving', 'Biggest saving ($)', state.sort)}
    ${option('price-low', 'Lowest price', state.sort)}
    ${option('price-high', 'Highest price', state.sort)}
    ${option('name', 'Name A–Z', state.sort)}
  </select>
</section>`;
}

function statsBar(shown, total) {
  const newLows = deals.filter((d) => d.signal === 'new-low').length;
  return `<p class="stats"><strong>${shown}</strong> of ${total} deals · <strong>${stores.length}</strong> stores · <strong>${categories.length}</strong> categories · <strong>${newLows}</strong> new lows · all prices checked 27 Nov 2026</p>`;
}

function legend() {
  return `<p class="legend">How we rate each deal:
  <span class="tag signal-new-low">New low</span> lowest price ever seen ·
  <span class="tag signal-strong">Strong deal</span> a big genuine cut ·
  <span class="tag signal-routine">Routine sale</span> a small cut, or cheaper elsewhere ·
  <span class="tag signal-inflated">Inflated</span> the “was” price looks raised.</p>`;
}

function renderList() {
  const shown = filterAndSort(deals, state);
  document.title = 'Friday Scout — Real Black Friday Deals';
  app.innerHTML = `
  <section class="hero">
    <h1>Real Black Friday deals, checked today.</h1>
    <p>Every price below was read at the store or in a deals source that names the store on 27 Nov 2026, with an honest verdict on whether it is really a deal.</p>
  </section>
  ${controls()}
  ${statsBar(shown.length, deals.length)}
  ${legend()}
  ${shown.length ? `<div class="grid">${shown.map(dealCard).join('\n')}</div>` : '<p class="empty">No deals match those filters. Try clearing the search or lowering the discount.</p>'}
  <p class="footnote">Prices change fast — open the store link to confirm before you buy. Discounts are computed from the sale and usual prices shown.</p>`;
  bindControls();
}

function renderDeal(id) {
  const deal = deals.find((d) => d.id === id);
  if (!deal) {
    document.title = 'Deal not found | Friday Scout';
    app.innerHTML = '<p class="empty">That deal is not on the board. <a href="#/">Back to all deals</a></p>';
    return;
  }
  const pct = discountOf(deal);
  const save = savingOf(deal);
  const peers = sameProduct(deal);
  document.title = `${deal.title} | Friday Scout`;
  app.innerHTML = `
  <p class="back"><a href="#/">← All deals</a></p>
  <article class="detail signal-${deal.signal}">
    <div class="card-top"><span class="store">${escapeHtml(deal.store)}</span><span class="category">${escapeHtml(deal.category)}</span></div>
    <h1>${escapeHtml(deal.title)}</h1>
    <div class="prices big">
      <span class="price">${money(deal.price)}</span>
      <span class="was">${money(deal.was)}</span>
      <span class="pct">−${pct}%</span>
    </div>
    <p class="saving">You save ${money(save)} off the usual price.</p>
    <p class="signal"><span class="dot"></span><strong>${SIGNAL_LABELS[deal.signal]}</strong> — ${escapeHtml(deal.evidence)}</p>
    <p class="checked">Price checked ${checkedLabel(deal.checked)}.<br>Source: ${escapeHtml(deal.source)}</p>
    <div class="card-actions">
      <a class="btn-buy" href="${deal.url}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} ↗</a>
    </div>
    ${compareTable(deal)}
    ${peers.length < 2 ? '' : '<p class="footnote">Prices are as checked on 27 Nov 2026; the cheapest store can change.</p>'}
  </article>`;
}

function bindControls() {
  const q = document.getElementById('q');
  const cat = document.getElementById('f-cat');
  const store = document.getElementById('f-store');
  const disc = document.getElementById('f-disc');
  const sort = document.getElementById('f-sort');
  q.addEventListener('input', () => {
    state.query = q.value;
    rerenderGridOnly();
  });
  cat.addEventListener('change', () => { state.category = cat.value; renderList(); });
  store.addEventListener('change', () => { state.store = store.value; renderList(); });
  disc.addEventListener('change', () => { state.minDiscount = disc.value; renderList(); });
  sort.addEventListener('change', () => { state.sort = sort.value; renderList(); });
  q.focus();
  const len = q.value.length;
  q.setSelectionRange(len, len);
}

function rerenderGridOnly() {
  const shown = filterAndSort(deals, state);
  const grid = app.querySelector('.grid');
  const stats = app.querySelector('.stats');
  if (stats) stats.outerHTML = statsBar(shown.length, deals.length);
  if (grid) {
    grid.outerHTML = shown.length
      ? `<div class="grid">${shown.map(dealCard).join('\n')}</div>`
      : '<p class="empty">No deals match those filters. Try clearing the search or lowering the discount.</p>';
  } else if (shown.length) {
    const empty = app.querySelector('.empty');
    if (empty) empty.outerHTML = `<div class="grid">${shown.map(dealCard).join('\n')}</div>`;
  }
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) renderDeal(decodeURIComponent(match[1]));
  else renderList();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
