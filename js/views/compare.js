/* Side-by-side comparison of 2 to 4 products. */
import { compare } from '../store.js';
import { product, brand, category, watts, ccts, volts, subName } from '../data.js';
import { esc, icon, setMeta, addToQuote } from '../ui.js';

const SKIP = new Set(['Type', 'Series', 'Catalogue number', 'Catalogue numbers', 'Model numbers', 'Variants listed', 'Brand', 'HSN code']);

export async function render(root) {
  setMeta('Compare products', 'Compare wattage, lumens, voltage and features of Panasonic, Legrand, Anchor and Jindal products side by side.');
  const paint = () => {
    const ps = compare.all().map(product).filter(Boolean);
    if (ps.length < 2) {
      root.innerHTML = `<section class="banner"><div class="wrap"><h1>Compare products</h1><p>Tick “Compare” on 2 to 4 products, then come back here.</p></div></section>
        <div class="wrap"><div class="empty-state">${icon('layers')}<h3>${ps.length ? 'Pick one more product' : 'Nothing to compare yet'}</h3><p>Use the Compare box on any product card.</p><a class="btn btn-primary" href="#/products">Browse products</a></div></div>`;
      return;
    }
    const keys = [...new Set(ps.flatMap(p => Object.keys(p.specs || {})))].filter(k => !SKIP.has(k) && ps.some(p => p.specs[k]));
    const row = (label, fn) => `<tr><th scope="row">${esc(label)}</th>${ps.map(p => `<td>${fn(p) || '<span class="dash">-</span>'}</td>`).join('')}</tr>`;
    const list = a => a.length ? esc(a.join(', ')) : '';
    root.innerHTML = `<section class="banner"><div class="wrap"><nav class="crumbs"><a href="#/">Home</a><span><a href="#/products">Products</a></span><span>Compare</span></nav><h1>Compare products</h1><p>Wattage, colour temperature, voltage and features side by side.</p></div></section>
    <div class="wrap" style="padding:28px 0 80px"><div class="tbl-wrap"><table class="cmp-table"><thead><tr><th></th>${ps.map(p => `<th><img src="${esc(p.images[0] || '')}" alt=""><a href="#/product/${esc(p.id)}">${esc(p.name)}</a><small>${esc(brand(p.brand)?.name)}</small><button type="button" class="link-arrow" data-rm="${esc(p.id)}">Remove</button></th>`).join('')}</tr></thead><tbody>
      ${row('Category', p => esc(category(p.cat)?.name) + ' · ' + esc(subName(p.cat, p.sub)))}
      ${row('Model number', p => esc(p.model || ((p.variants || []).length ? p.variants.length + ' models' : '')))}
      ${row('Wattage', p => list(watts(p)) || esc(p.specs?.Wattage || ''))}
      ${row('Colour temperature', p => list(ccts(p)) || esc(p.specs?.['Colour temperature'] || ''))}
      ${row('Voltage', p => list(volts(p)))}
      ${keys.filter(k => !['Wattage', 'Colour temperature', 'Voltage range'].includes(k)).map(k => row(k, p => esc(p.specs?.[k] || ''))).join('')}
      ${row('Key features', p => (p.features || []).slice(0, 4).map(f => esc(f.f)).join('<br>'))}
      <tr><th></th>${ps.map(p => `<td><button class="btn btn-primary btn-sm" type="button" data-q="${esc(p.id)}">${icon('plus')} Add to quote</button></td>`).join('')}</tr>
    </tbody></table></div><p class="note" style="margin-top:14px">Details come from the manufacturers' catalogues. Please confirm the exact model with us before ordering.</p>
    <p style="margin-top:14px"><button class="link-arrow" type="button" id="cmp-clear" style="background:none;border:0;padding:0;font:inherit;cursor:pointer;color:var(--muted)">Clear comparison</button></p></div>`;
    root.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => compare.toggle(b.dataset.rm));
    root.querySelectorAll('[data-q]').forEach(b => b.onclick = () => addToQuote(b.dataset.q, '', 1));
    root.querySelector('#cmp-clear').onclick = () => compare.clear();
  };
  paint();
  return compare.subscribe(paint);
}
