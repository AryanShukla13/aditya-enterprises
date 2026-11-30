import { catalog } from '../data.js';
import { esc, icon, setMeta, reveal } from '../ui.js';

const LOGO = { panasonic: 'assets/brand/logo-panasonic.webp', legrand: 'assets/brand/logo-legrand.webp', jindal: 'assets/brand/jindal-logo.webp' };

export async function render(root, { args }) {
  /* #/brands/<id> shows that brand's products via the catalogue view */
  if (args[0]) { const v = await import('./catalog.js'); return v.render(root, { args: [args[0]], params: {} }); }
  const { brands, products } = catalog();
  setMeta('Brands', 'Authorised brands at Aditya Enterprises: Panasonic Lighting, Anchor by Panasonic, Legrand and Jindal Poly Tubes.');
  root.innerHTML = `<section class="banner"><img class="bg" src="assets/photos/spread.webp" alt=""><div class="wrap"><nav class="crumbs"><a href="#/">Home</a><span>Brands</span></nav><h1>Our Brands</h1><p>We distribute products from brands that customers already know and trust.</p></div></section>
  <section class="section"><div class="wrap">${brands.map(b => {
    const n = products.filter(p => p.brand === b.id).length;
    return `<article class="brand-row reveal"><div class="brand-logo">${LOGO[b.id] ? `<img src="${LOGO[b.id]}" alt="${esc(b.name)} logo" loading="lazy">` : `<span class="bs-word" style="font-size:28px">${esc(b.short)}<small>by Panasonic</small></span>`}</div>
      <div><h3>${esc(b.name)}</h3><p>${esc(b.blurb)}</p><span class="tag">${n ? n + ' products in the catalogue' : 'Range being added'}</span></div>
      <a class="btn ${n ? 'btn-primary' : 'btn-outline'}" href="${n ? '#/brands/' + b.id : '#/contact'}">${n ? 'View products' : 'Enquire'} ${icon('arrow')}</a></article>`;
  }).join('')}</div></section>`;
  reveal(root);
}
