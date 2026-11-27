// dealcard.js — turns one deal into its card HTML, and formats prices.
//
// One job: presentation of a single deal. Filtering, sorting and the
// comparison table live in filters.js and compare.js.

import { discountOf, savingOf } from './data.js';

export const SIGNAL_LABELS = {
  'new-low': 'New low',
  strong: 'Strong deal',
  routine: 'Routine sale',
  inflated: 'Inflated',
};

export function money(n) {
  return '$' + n.toFixed(2).replace(/\.00$/, '');
}

export function checkedLabel(iso) {
  const d = new Date(iso);
  return d.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'UTC',
    timeZoneName: 'short',
  });
}

export function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function dealCard(deal) {
  const pct = discountOf(deal);
  const save = savingOf(deal);
  return `<article class="card signal-${deal.signal}" data-id="${deal.id}">
  <div class="card-top">
    <span class="store">${escapeHtml(deal.store)}</span>
    <span class="category">${escapeHtml(deal.category)}</span>
  </div>
  <h3 class="card-title"><a href="#/deal/${deal.id}">${escapeHtml(deal.title)}</a></h3>
  <div class="prices">
    <span class="price">${money(deal.price)}</span>
    <span class="was">${money(deal.was)}</span>
    <span class="pct">−${pct}%</span>
  </div>
  <p class="saving">Save ${money(save)}</p>
  <p class="signal"><span class="dot"></span><strong>${SIGNAL_LABELS[deal.signal]}</strong> — ${escapeHtml(deal.evidence)}</p>
  <div class="card-actions">
    <a class="btn-buy" href="${deal.url}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} ↗</a>
    <a class="btn-detail" href="#/deal/${deal.id}">Details</a>
  </div>
  <p class="checked">Checked ${checkedLabel(deal.checked)} · ${escapeHtml(deal.source)}</p>
</article>`;
}

export function dealRows(dealList) {
  return dealList.map(dealCard).join('\n');
}
