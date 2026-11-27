// compare.js — compares the same product across stores.
//
// One job: find every deal that shares a "group" with the given deal and
// render a small comparison table. Deals without a group have no comparison.

import { money } from './dealcard.js';
import { deals, discountOf } from './data.js';

export function sameProduct(deal) {
  if (!deal.group) return [];
  return deals.filter((d) => d.group === deal.group);
}

export function compareTable(deal) {
  const peers = sameProduct(deal);
  if (peers.length < 2) return '';
  const rows = peers
    .slice()
    .sort((a, b) => a.price - b.price)
    .map((d, i) => {
      const best = i === 0 ? ' <span class="best">cheapest</span>' : '';
      return `<tr><td>${d.store}${best}</td><td>${money(d.price)}</td><td>${money(d.was)}</td><td>−${discountOf(d)}%</td><td><a href="${d.url}" target="_blank" rel="noopener">View ↗</a></td></tr>`;
    })
    .join('\n');
  return `<section class="compare">
  <h2>Same product at other stores</h2>
  <table>
    <thead><tr><th>Store</th><th>Sale</th><th>Usual</th><th>Off</th><th></th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
</section>`;
}
