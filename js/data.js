/* Catalogue data layer. The UI only talks to this module, so the JSON file can later be swapped
   for an API / CMS without touching any view. */
let db = null;

export async function loadCatalog() {
  if (db) return db;
  const res = await fetch('data/catalog.json');
  if (!res.ok) throw new Error('Could not load the catalogue');
  const raw = await res.json();
  const byId = new Map(raw.products.map(p => [p.id, p]));
  const catMap = new Map(raw.categories.map(c => [c.id, c]));
  const brandMap = new Map(raw.brands.map(b => [b.id, b]));
  // pre-compute a lowercase search haystack per product (includes every model number)
  raw.products.forEach(p => { p._hay = [p.name, p.brand, p.family, p.sub, p.model || "", p.specs?.["Catalogue number"] || "", ...(p.variants || []).map(v => v.model + " " + v.label)].join(' ').toLowerCase(); });
  db = { ...raw, byId, catMap, brandMap };
  return db;
}

export const catalog = () => db;
export const product = id => db.byId.get(id);
export const category = id => db.catMap.get(id);
export const brand = id => db.brandMap.get(id);
export const subName = (cat, sub) => (db.catMap.get(cat)?.subs.find(s => s[0] === sub) || [])[1] || '';

export function query({ cat, sub, brand: b, q, sort, watt, cct, volt } = {}) {
  let list = db.products;
  if (cat) list = list.filter(p => p.cat === cat);
  if (sub) list = list.filter(p => p.sub === sub);
  if (b) list = list.filter(p => p.brand === b);
  if (watt) list = list.filter(p => watts(p).includes(watt));
  if (cct) list = list.filter(p => ccts(p).includes(cct));
  if (volt) list = list.filter(p => volts(p).includes(volt));
  if (q) { const t = q.toLowerCase().split(/\s+/).filter(Boolean); list = list.filter(p => t.every(w => p._hay.includes(w))); }
  list = list.slice();
  if (sort === 'name-desc') list.sort((a, c) => c.name.localeCompare(a.name));
  else if (sort === "cat") list.sort((a, c) => (a.cat + a.sub).localeCompare(c.cat + c.sub) || a.name.localeCompare(c.name));
  else if (sort === 'name') list.sort((a, c) => a.name.localeCompare(c.name));
  return list;
}

export function countBy(list, key) { const m = {}; list.forEach(p => { m[p[key]] = (m[p[key]] || 0) + 1; }); return m; }

export function modelLabel(p) {
  const n = (p.variants || []).length;
  if (p.model) return p.model;
  return n ? `${n} model${n > 1 ? 's' : ''}` : '';
}
export function related(p, n = 4) {
  // same range first, then same brand, then anything else in the sub-category
  const score = x => (x.family && x.family === p.family ? 2 : 0) + (x.brand === p.brand ? 1 : 0);
  return db.products.filter(x => x.id !== p.id && x.cat === p.cat && x.sub === p.sub).sort((a, b) => score(b) - score(a)).slice(0, n);
}

/* Facets used by the catalogue filters. Values come from the variants and spec tables. */
export const watts = p => [...new Set((p.variants || []).map(v => v.watts).filter(Boolean))];
export const ccts = p => [...new Set((p.variants || []).map(v => v.cct).filter(Boolean))];
export const volts = p => { const v = p.specs?.['Voltage range']; return v ? [v.trim()] : []; };
export const facet = (list, fn) => [...new Set(list.flatMap(fn))].sort((a, b) => (parseFloat(a) || 0) - (parseFloat(b) || 0) || a.localeCompare(b));
