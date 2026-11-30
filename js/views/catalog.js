/* Catalogue: all products, a category, a sub-category, or a brand. Filters live in the URL. */
import { catalog, query, category, brand, countBy } from '../data.js';
import { esc, icon, setMeta, productCard, bindAdd, reveal } from '../ui.js';

const PAGE = 24;

export async function render(root, { args, params }) {
  const [catId, subId] = args;
  const isBrandView = location.hash.startsWith('#/brands/');
  const cat = catId && !isBrandView ? category(catId) : null;
  const brandOnly = isBrandView ? brand(catId) : null;
  const { categories, brands } = catalog();
  if (catId && !cat && !brandOnly) { root.innerHTML = `<div class="wrap"><div class="empty-state"><h3>Category not found</h3><a class="btn btn-primary" href="#/products">All products</a></div></div>`; return; }

  const state = { sub: subId || '', brand: brandOnly ? brandOnly.id : (params.brand || ''), q: params.q || '', sort: params.sort || 'name', shown: PAGE };
  const title = brandOnly ? brandOnly.name : cat ? cat.name : 'All Products';
  const blurb = brandOnly ? brandOnly.blurb : cat ? cat.blurb : 'Browse the full catalogue by category and brand, then add what you need to your quote list.';
  setMeta(title, blurb);
  const baseList = query({ cat: cat?.id, brand: brandOnly?.id });
  const bannerImg = (cat && cat.image) || (brandOnly && brandOnly.id === 'legrand' && 'assets/brand/legrand-family.webp') || (brandOnly && brandOnly.id === 'jindal' && 'assets/brand/jindal-hero.webp') || (brandOnly && brandOnly.id === 'panasonic' && 'assets/photos/spread.webp') || 'assets/photos/living.webp';
  const subs = cat ? cat.subs : [];
  const subCounts = countBy(baseList, 'sub');
  const brandCounts = countBy(baseList, 'brand');

  root.innerHTML = `
  <section class="banner"><img class="bg" src="${bannerImg}" alt=""><div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a><span><a href="#/products">Products</a></span>${cat ? `<span>${esc(cat.name)}</span>` : ''}${brandOnly ? `<span>${esc(brandOnly.short)}</span>` : ''}</nav>
    <h1>${esc(title)}</h1><p>${esc(blurb)}</p></div></section>
  ${subs.length ? `<div class="subnav"><div class="wrap" id="subnav">
    <a href="#/products/${cat.id}" data-sub="" class="${!state.sub ? 'on' : ''}">All <small>${baseList.length}</small></a>
    ${subs.map(s => `<a href="#/products/${cat.id}/${s[0]}" data-sub="${s[0]}" class="${state.sub === s[0] ? 'on' : ''}" ${subCounts[s[0]] ? '' : 'style="opacity:.55"'}>${esc(s[1])} <small>${subCounts[s[0]] || 0}</small></a>`).join('')}</div></div>` : ''}
  <section class="section" style="padding-top:12px"><div class="wrap">
    <div class="toolbar"><div class="tb-row">
      <label class="field-search">${icon('search')}<span class="sr">Search this list</span><input id="f-q" type="search" placeholder="Search by name or model number" value="${esc(state.q)}" autocomplete="off"></label>
      ${!brandOnly && Object.keys(brandCounts).length > 1 ? `<select class="select" id="f-brand" aria-label="Filter by brand"><option value="">All brands</option>${brands.filter(b => brandCounts[b.id]).map(b => `<option value="${b.id}" ${state.brand === b.id ? 'selected' : ''}>${esc(b.name)} (${brandCounts[b.id]})</option>`).join('')}</select>` : ''}
      <select class="select" id="f-sort" aria-label="Sort products"><option value="name">Name A to Z</option><option value="name-desc">Name Z to A</option></select>
    </div></div>
    <p class="result-count" id="count" aria-live="polite"></p>
    <div class="pgrid" id="grid"></div>
    <div class="more-row" id="more"></div>
  </div></section>`;

  const grid = root.querySelector('#grid'), count = root.querySelector('#count'), more = root.querySelector('#more');
  function draw() {
    const list = query({ cat: cat?.id, sub: state.sub, brand: state.brand, q: state.q, sort: state.sort });
    const subLabel = state.sub && cat ? cat.subs.find(s => s[0] === state.sub)?.[1] : '';
    count.textContent = `${list.length} ${list.length === 1 ? 'product' : 'products'}${subLabel ? ' in ' + subLabel : ''}${state.q ? ` matching “${state.q}”` : ''}`;
    if (!list.length) {
      const soon = cat && !baseList.length;
      grid.style.display = 'block';
      grid.innerHTML = `<div class="empty-state">${icon('layers')}<h3>${soon ? 'Catalogue being added' : 'No products found'}</h3><p>${soon ? `We're adding ${esc(cat ? cat.name : 'this range')} to the website. The range is available through us. Tell us what you need and we'll send you a quote.` : 'Try a different word, or clear the filters.'}</p>${soon ? `<a class="btn btn-primary" href="#/contact">Enquire about this range</a>` : `<a class="btn btn-outline" href="#/products${cat ? '/' + cat.id : ''}">Clear filters</a>`}</div>`;
      more.innerHTML = ''; return;
    }
    grid.style.display = '';
    grid.innerHTML = list.slice(0, state.shown).map(productCard).join('');
    more.innerHTML = list.length > state.shown ? `<button class="btn btn-outline" type="button" id="more-btn">Show more (${list.length - state.shown} remaining)</button>` : '';
  }
  draw();
  bindAdd(grid);
  more.addEventListener('click', e => { if (e.target.closest('#more-btn')) { state.shown += PAGE; draw(); } });
  let t; root.querySelector('#f-q').addEventListener('input', e => { clearTimeout(t); t = setTimeout(() => { state.q = e.target.value; state.shown = PAGE; draw(); }, 140); });
  root.querySelector('#f-brand')?.addEventListener('change', e => { state.brand = e.target.value; state.shown = PAGE; draw(); });
  root.querySelector('#f-sort').addEventListener('change', e => { state.sort = e.target.value; draw(); });
  reveal(root);
}
