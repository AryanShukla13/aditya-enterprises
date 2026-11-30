import { catalog } from '../data.js';
import { esc, icon, setMeta, reveal } from '../ui.js';
import { mountStage, setupPanel, ROOM_LIST, specRows } from '../rooms.js';
import { product } from '../data.js';

const SLIDES = [
  { img: 'assets/photos/living.webp', eyebrow: 'Lighting Solutions', h: 'Illuminate Your Spaces with Excellence.', p: 'COB lights, LED bulbs, panel lights and decorative lighting from Panasonic, for homes that deserve the right light.', cta: ['Explore Lighting', '#/products/lighting'], alt: ['Browse the 3D showroom', '#/showroom'], card: 'pan-9' },
  { img: 'assets/photos/kitchen.webp', eyebrow: 'Electrical Solutions', h: 'Where Functionality Meets Design.', p: 'Distribution boards, protection and lighting that disappear into the interior while doing their job safely.', cta: ['Explore Protection', '#/products/protection'], alt: ['See the kitchen setup', '#/showroom/kitchen'], card: 'leg-spn-20' },
  { img: 'assets/photos/exterior.webp', eyebrow: 'Built Infrastructure', h: 'Quality Solutions. Built to Last.', p: 'Outdoor lighting, conduit pipes and fittings chosen for entrances, façades and everything behind the walls.', cta: ['Explore Our Range', '#/products'], alt: ['Walk the exterior', '#/showroom/exterior'], card: 'pan-67' }
];
const CAT_ICON = { lighting: 'bulb', switches: 'switch', steel: 'gate', protection: 'shield', pipes: 'pipe' };

function heroCard(id) {
  const p = product(id); if (!p) return '';
  const rows = specRows(p).slice(0, 3);
  return `<aside class="hero-card" aria-label="Featured product"><span class="hc-tag">Featured product</span><div class="hc-row"><div class="hc-img">${p.images[0] ? `<img src="${esc(p.images[0])}" alt="${esc(p.name)}">` : ''}</div><div><b>${esc(p.name)}</b>${rows.map(r => `<small>${esc(r[0])}: ${esc(r[1])}</small>`).join('')}</div></div><div class="hc-act"><a class="btn btn-navy btn-sm" href="#/product/${esc(p.id)}">View</a><button class="btn btn-primary btn-sm" type="button" data-add="${esc(p.id)}">Add to quote</button></div></aside>`;
}

export async function render(root) {
  const { categories, products } = catalog();
  setMeta('', 'Aditya Enterprises, Belanganj, Agra: authorised distributor of Panasonic lighting, Legrand distribution boards and Jindal pipes. Explore the catalogue and 3D showroom, then request a quote.');
  const countOf = id => products.filter(p => p.cat === id).length;

  root.innerHTML = `
  <section class="hero" aria-roledescription="carousel" aria-label="Featured collections">
    ${SLIDES.map((s, i) => `<div class="slide ${i === 0 ? 'on' : ''}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${SLIDES.length}">
      <img class="bg" src="${s.img}" alt="" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>
      <div class="wrap slide-in"><span class="eyebrow light">${esc(s.eyebrow)}</span><h1>${esc(s.h)}</h1><p>${esc(s.p)}</p>
        <div class="actions"><a class="btn btn-gold" href="${s.cta[1]}">${esc(s.cta[0])} ${icon('arrow')}</a><a class="btn btn-ghost-light" href="${s.alt[1]}">${esc(s.alt[0])}</a></div>${heroCard(s.card)}</div></div>`).join('')}
    <div class="hero-ctl"><div class="wrap"><div class="dots" role="tablist" aria-label="Choose slide">${SLIDES.map((_, i) => `<button class="dot ${i === 0 ? 'on' : ''}" type="button" role="tab" aria-label="Slide ${i + 1}" data-i="${i}"></button>`).join('')}</div>
      <div class="arrows"><button class="arrow" type="button" data-dir="-1" aria-label="Previous slide">${icon('arrowL')}</button><button class="arrow" type="button" data-dir="1" aria-label="Next slide">${icon('arrow')}</button></div></div></div>
  </section>

  <section class="brands-strip" aria-label="Brands we distribute"><div class="wrap"><span class="bs-label">Trusted brands</span><div class="bs-logos">
    <a class="bs-logo" href="#/brands/panasonic" aria-label="Panasonic Lighting"><img src="assets/brand/logo-panasonic.webp" alt="Panasonic"></a>
    <a class="bs-logo" href="#/brands/anchor" aria-label="Anchor by Panasonic"><span class="bs-word">Anchor<small>by Panasonic</small></span></a>
    <a class="bs-logo" href="#/brands/legrand" aria-label="Legrand"><img src="assets/brand/logo-legrand.webp" alt="Legrand"></a>
    <a class="bs-logo" href="#/brands/jindal" aria-label="Jindal Poly Tubes Private Limited"><img src="assets/brand/jindal-logo.webp" alt="Jindal Poly Tubes"></a>
  </div></div></section>

  <section class="section"><div class="wrap">
    <div class="section-head reveal"><div><span class="eyebrow">Our Range</span><h2>Explore Product Categories</h2></div><p>From the lamp above your sofa to the conduit inside the wall: everything you need, from brands you already trust.</p></div>
    <div class="cat-grid">${categories.map((c, i) => {
      const n = countOf(c.id);
      return `<a class="cat-card reveal ${c.image ? '' : 'noimg'}" href="#/products/${c.id}" style="transition-delay:${i * 60}ms">
        ${c.image ? `<img src="${c.image}" alt="" loading="lazy">` : `<span class="cat-art">${icon(CAT_ICON[c.id])}</span>`}
        ${n ? '' : '<span class="cat-soon">Catalogue coming soon</span>'}
        <div class="cat-body"><h3>${esc(c.name)}</h3><span class="cat-go" aria-hidden="true">${icon('arrow')}</span></div></a>`;
    }).join('')}</div>
  </div></section>

  <section class="section showcase on-dark" id="showcase"><div class="wrap">
    <div class="show-grid">
      <div class="show-copy reveal"><span class="eyebrow light">Step into our</span><h2>3D Showroom</h2>
        <p class="lead">Explore beautifully designed spaces and discover the exact products used, from lighting to protection. Tap a numbered point to see details and add it to your quote.</p>
        <div class="room-tabs vtabs" id="home-tabs" role="tablist" aria-label="Choose a room">${ROOM_LIST.map((r, i) => `<button class="rt ${i === 0 ? 'on' : ''}" role="tab" type="button" data-room="${r.id}">${esc(r.name)}</button>`).join('')}</div>
        <a class="btn btn-gold" href="#/showroom">Explore 3D Showroom ${icon('arrow')}</a></div>
      <div class="stage reveal" id="home-stage"></div>
      <aside class="setup reveal" id="home-setup"></aside>
    </div>
    <p class="demo-note">Showroom scenes are illustrative photographs. Hotspots link to real catalogue products.</p>
  </div></section>

  <section class="trust"><div class="wrap"><ul>
    <li>${icon('shield')}<span>Authorised<br>brands</span></li><li>${icon('list')}<span>Model numbers<br>you can verify</span></li><li>${icon('tag')}<span>One consolidated<br>quotation</span></li><li>${icon('handshake')}<span>Long-term<br>partnerships</span></li></ul></div></section>

  <section class="section"><div class="wrap about-split">
    <div class="about-img reveal"><img src="assets/photos/pendants.webp" alt="Pendant LED bulbs hanging at different heights" loading="lazy"></div>
    <div class="reveal"><span class="eyebrow">Why Aditya Enterprises</span><h2>A distributor you can build a relationship with.</h2>
      <p class="lead" style="margin-top:18px">We bring authorised brands, a wide selection and straightforward service together, so contractors, architects and homeowners can select once and enquire once.</p>
      <ul class="checks"><li>Authorised distribution partnerships with leading brands</li><li>Genuine, quality products with model numbers you can verify</li><li>One consolidated quote for everything on your list</li><li>Personal, customer-focused service from our Agra team</li></ul>
      <p style="margin-top:28px"><a class="link-arrow" href="#/about">More about us ${icon('arrow')}</a></p></div>
  </div></section>

  <section class="section" style="padding-top:0"><div class="wrap"><div class="cta-band reveal"><div><h2>Ready to build your quote?</h2><p style="margin-top:12px">Add the products you like to your list, set quantities and send a single enquiry. We'll come back to you with the best quotation.</p></div>
    <div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn btn-light" href="#/products">Browse products</a><a class="btn btn-ghost-light" href="#/contact">Talk to us</a></div></div></div></section>`;

  reveal(root);

  /* ----- hero slider ----- */
  const slides = [...root.querySelectorAll('.slide')], dots = [...root.querySelectorAll('.dot')];
  let cur = 0, timer; const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const go = i => { cur = (i + slides.length) % slides.length; slides.forEach((s, n) => s.classList.toggle('on', n === cur)); dots.forEach((d, n) => { d.classList.remove('on', 'done'); if (n < cur) d.classList.add('done'); }); void root.offsetWidth; dots[cur].classList.add('on'); play(); };
  const play = () => { clearTimeout(timer); if (!reduce) timer = setTimeout(() => go(cur + 1), 6600); };
  root.querySelector('.hero').addEventListener('click', e => { const a = e.target.closest('[data-dir]'); if (a) go(cur + +a.dataset.dir); const d = e.target.closest('.dot'); if (d) go(+d.dataset.i); });
  let sx = 0; const hero = root.querySelector('.hero'); hero.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true }); hero.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); }, { passive: true });
  hero.addEventListener('mouseenter', () => clearTimeout(timer)); hero.addEventListener('mouseleave', play); play();

  /* ----- showroom preview ----- */
  const stageEl = root.querySelector('#home-stage'), panelEl = root.querySelector('#home-setup');
  let stage = null; const panel = setupPanel(panelEl, () => stage);
  stage = mountStage(stageEl, { room: 'living', onRoom: id => panel.paint(id) });
  stageEl.addEventListener('hotspot', e => panel.mark(e.detail));
  root.querySelector('#home-tabs').addEventListener('click', e => { const b = e.target.closest('[data-room]'); if (!b) return; root.querySelectorAll('.rt').forEach(x => x.classList.toggle('on', x === b)); stage.setRoom(b.dataset.room); });

  return () => { clearTimeout(timer); stage && stage.dispose(); };
}
