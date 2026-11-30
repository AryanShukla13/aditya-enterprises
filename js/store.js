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
