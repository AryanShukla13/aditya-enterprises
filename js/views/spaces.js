/* Explore by Space: index of all spaces, or one space with its real catalogue products. */
import { product } from '../data.js';
import { esc, icon, setMeta, productCard, reveal } from '../ui.js';
import { SPACES, space, cat } from '../content.js';

export async function render(root, { args }) {
  const s = args[0] ? space(args[0]) : null;
  if (args[0] && !s) { root.innerHTML = `<div class="wrap"><div class="empty-state"><h3>Space not found</h3><a class="btn btn-primary" href="#/spaces">All spaces</a></div></div>`; return; }
  if (!s) return index(root);

  setMeta(s.name, `${s.tag} ${s.intro}`);
  const i = SPACES.indexOf(s), prev = SPACES[(i + SPACES.length - 1) % SPACES.length], next = SPACES[(i + 1) % SPACES.length];
  const picks = s.picks.map(([label, id]) => [label, product(id)]).filter(([, p]) => p);

  root.innerHTML = `
  <section class="space-hero"><img class="bg" src="${s.img}.webp" alt="" fetchpriority="high"><div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a><span><a href="#/spaces">Explore by Space</a></span><span>${esc(s.name)}</span></nav>
    <h1>${esc(s.name)}</h1><p>${esc(s.tag)}</p>
    <div class="actions"><button class="btn btn-gold" type="button" data-scroll="picks">See the products ${icon('arrow')}</button><a class="btn btn-ghost-light" href="#/showroom/${s.id}">Open in showroom</a></div></div></section>

  <section class="section"><div class="wrap space-intro reveal">
    <div><span class="eyebrow">How to light it</span><h2>${esc(s.tag)}</h2></div>
    <div><p class="lead">${esc(s.intro)}</p>
      <div class="chips">${s.cats.map(id => { const c = cat(id); return c ? `<a class="chip" href="${c.link}">${esc(c.short || c.name)} ${icon('arrow')}</a>` : ''; }).join('')}</div></div>
  </div></section>

  <section class="section" id="picks" style="padding-top:0"><div class="wrap">
    <div class="section-head reveal"><div><span class="eyebrow">Products in this space</span><h2>Our picks for the ${esc(s.name.toLowerCase())}</h2></div><p>Every product here is a real catalogue item. Add them to your quote list and send one enquiry.</p></div>
    <div class="pgrid">${picks.map(([label, p]) => `<div class="pick"><span class="pick-label">${esc(label)}</span>${productCard(p)}</div>`).join('')}</div>
  </div></section>

  <section class="section" style="padding-top:0"><div class="wrap">
    <nav class="space-pn" aria-label="More spaces">
      <a href="#/spaces/${prev.id}"><img src="${prev.img}-sm.webp" alt="" loading="lazy"><span><small>${icon('arrowL')} Previous</small><b>${esc(prev.name)}</b></span></a>
      <a href="#/spaces/${next.id}" class="nx"><span><small>Next ${icon('arrow')}</small><b>${esc(next.name)}</b></span><img src="${next.img}-sm.webp" alt="" loading="lazy"></a>
    </nav>
    <div class="cta-band reveal" style="margin-top:40px"><div><h2>Planning a ${esc(s.name.toLowerCase())}?</h2><p style="margin-top:12px">Tell us the size of the space and the look you want. We'll suggest the right products and send a consolidated quotation.</p></div>
      <div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn btn-gold" href="#/quote">Request a quote</a><a class="btn btn-ghost-light" href="#/contact">Talk to us</a></div></div>
  </div></section>`;
  root.querySelector('[data-scroll]').onclick = () => root.querySelector('#picks').scrollIntoView({ behavior: 'smooth' });
  reveal(root);
}

function index(root) {
  setMeta('Explore by Space', 'Lighting, switches and fittings for living rooms, bedrooms, kitchens, bathrooms, hotels, offices, outdoor spaces and construction projects.');
  root.innerHTML = `
  <section class="banner"><img class="bg" src="assets/spaces/space-living.webp" alt=""><div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a><span>Explore by Space</span></nav>
    <h1>Explore by Space</h1><p>Customers rarely know the product name. They know the room they want to improve. Start there.</p></div></section>
  <section class="section"><div class="wrap">
    <div class="xspace-grid big">${SPACES.map((s, i) => `<a class="xspace reveal" href="#/spaces/${s.id}" style="transition-delay:${(i % 2) * 70}ms">
      <img src="${s.img}-sm.webp" alt="" loading="lazy" width="800" height="450"><span class="xspace-t"><b>${esc(s.name)}</b><small>${esc(s.tag)}</small><em>${s.picks.length} products ${icon('arrow')}</em></span></a>`).join('')}</div>
    <div class="cta-band reveal" style="margin-top:56px"><div><h2>Browse room by room</h2><p style="margin-top:12px">Flip through every space in our showroom with its product list alongside, and add items to your quote as you go.</p></div>
      <a class="btn btn-gold" href="#/showroom">Visit the showroom</a></div>
  </div></section>`;
  reveal(root);
}
