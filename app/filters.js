// filters.js — search, filter and sort for the deal list.
//
// One job: take the full deal list plus the current control values and
// return the deals to show, in order. No DOM work happens here.

import { discountOf, savingOf } from './data.js';

export function applyFilters(dealList, opts) {
  const q = (opts.query || '').trim().toLowerCase();
  const minPct = Number(opts.minDiscount || 0);
  return dealList.filter((d) => {
    if (q && !(d.title + ' ' + d.store + ' ' + d.category).toLowerCase().includes(q)) return false;
    if (opts.category && d.category !== opts.category) return false;
    if (opts.store && d.store !== opts.store) return false;
    if (discountOf(d) < minPct) return false;
    return true;
  });
}

export function applySort(dealList, sort) {
  const list = [...dealList];
  switch (sort) {
    case 'discount':
      return list.sort((a, b) => discountOf(b) - discountOf(a) || savingOf(b) - savingOf(a));
    case 'saving':
      return list.sort((a, b) => savingOf(b) - savingOf(a));
    case 'price-low':
      return list.sort((a, b) => a.price - b.price);
    case 'price-high':
      return list.sort((a, b) => b.price - a.price);
    case 'name':
      return list.sort((a, b) => a.title.localeCompare(b.title));
    default:
      return list;
  }
}

export function filterAndSort(dealList, opts) {
  return applySort(applyFilters(dealList, opts), opts.sort);
}
