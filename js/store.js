/* Quote list: persisted in localStorage, observable. */
const KEY = 'ae.quote.v1';
const ENQ = 'ae.enquiries.v1';
let items = [];
const subs = new Set();
try { items = JSON.parse(localStorage.getItem(KEY) || '[]').filter(i => i && i.id); } catch { items = []; }

const save = () => { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* storage unavailable */ } subs.forEach(fn => fn(items)); };
const same = (a, b) => a.id === b.id && (a.variant || '') === (b.variant || '');

export const quote = {
  all: () => items.slice(),
  count: () => items.length,
  add(id, variant = '', qty = 1) {
    qty = Math.max(1, Math.min(9999, parseInt(qty, 10) || 1));
    const hit = items.find(i => same(i, { id, variant }));
    if (hit) hit.qty = Math.min(9999, hit.qty + qty); else items.push({ id, variant, qty });
    save();
  },
  setQty(id, variant, qty) { const i = items.find(x => same(x, { id, variant })); if (i) { i.qty = Math.max(1, Math.min(9999, parseInt(qty, 10) || 1)); save(); } },
  setVariant(id, from, to) {
    const i = items.find(x => same(x, { id, variant: from })); if (!i) return;
    const dup = items.find(x => x !== i && same(x, { id, variant: to }));
    if (dup) { dup.qty += i.qty; items = items.filter(x => x !== i); } else i.variant = to;
    save();
  },
  remove(id, variant) { items = items.filter(i => !same(i, { id, variant })); save(); },
  clear() { items = []; save(); },
  has: id => items.some(i => i.id === id),
  subscribe(fn) { subs.add(fn); return () => subs.delete(fn); }
};

export const enquiries = {
  all() { try { return JSON.parse(localStorage.getItem(ENQ) || '[]'); } catch { return []; } },
  save(e) { try { const a = enquiries.all(); a.unshift(e); localStorage.setItem(ENQ, JSON.stringify(a.slice(0, 50))); } catch { /* ignore */ } }
};

/* Compare list (2 to 4 products) and recently viewed products, both kept on the visitor's device. */
const CMP = 'ae.compare.v1', REC = 'ae.recent.v1';
const rd = (k) => { try { const a = JSON.parse(localStorage.getItem(k) || '[]'); return Array.isArray(a) ? a : []; } catch { return []; } };
const wr = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* ignore */ } };
const cmpSubs = new Set();
export const compare = {
  all: () => rd(CMP),
  has: id => rd(CMP).includes(id),
  toggle(id) {
    let a = rd(CMP);
    if (a.includes(id)) a = a.filter(x => x !== id);
    else { if (a.length >= 4) return false; a.push(id); }
    wr(CMP, a); cmpSubs.forEach(f => f(a)); return true;
  },
  clear() { wr(CMP, []); cmpSubs.forEach(f => f([])); },
  subscribe(f) { cmpSubs.add(f); return () => cmpSubs.delete(f); }
};
export const recent = {
  all: () => rd(REC),
  push(id) { wr(REC, [id, ...rd(REC).filter(x => x !== id)].slice(0, 12)); }
};

/* Lightweight analytics: events go to window.dataLayer (Google Tag Manager / GA4 if the site owner adds one). */
export function track(name, data = {}) {
  try { (window.dataLayer = window.dataLayer || []).push({ event: name, ...data }); if (window.gtag) window.gtag('event', name, data); } catch { /* ignore */ }
}
