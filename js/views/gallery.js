import { catalog } from '../data.js';
import { esc, setMeta, lightbox, reveal } from '../ui.js';

const BASE = [
  ['assets/photos/living.webp', 'Premium residential interiors', 'Living room with cove and ceiling lighting'],
  ['assets/photos/kitchen.webp', 'Premium residential interiors', 'Modern kitchen and living space with recessed lights'],
  ['assets/photos/pendants.webp', 'Lighting installations', 'Pendant LED bulbs at varied heights'],
  ['assets/photos/exterior.webp', 'Architectural lighting', 'Home exterior lit at dusk'],
  ['assets/photos/street.webp', 'Architectural lighting', 'Street and pole lighting at dusk'],
  ['assets/photos/corridor.webp', 'Lighting installations', 'Linear batten lights along a corridor'],
  ['assets/photos/spread.webp', 'Product displays', 'The Panasonic LED range'],
  ['assets/brand/jindal-hero.webp', 'Product displays', 'Jindal conduit pipes, casing and fittings'],
  ['assets/brand/legrand-hero.webp', 'Product displays', 'Legrand Dizly distribution boards'],
  ['assets/brand/legrand-family.webp', 'Switch and socket installations', 'A Dizly board fitted on a living-room wall']
];

export async function render(root) {
  setMeta('Gallery', 'Lighting installations, interiors and product displays from Aditya Enterprises and our brand partners.');
  const { products } = catalog();
  const life = products.filter(p => p.lifestyle && p.brand === 'panasonic').map(p => [p.lifestyle, p.sub === 'bulbs' || p.sub === 'rope' ? 'Lighting installations' : p.sub === 'outdoor' || p.sub === 'wall' ? 'Architectural lighting' : 'Premium residential interiors', p.name + ' in use']);
  const items = [...BASE, ...life];
  const cats = ['All', ...new Set(items.map(i => i[1]))];
  root.innerHTML = `<section class="banner"><img class="bg" src="assets/photos/exterior.webp" alt=""><div class="wrap"><nav class="crumbs"><a href="#/">Home</a><span>Gallery</span></nav><h1>Gallery</h1><p>Lighting in real spaces and the products behind it. Images courtesy of our brand partners' catalogues.</p></div></section>
  <section class="section"><div class="wrap"><div class="gal-filter" id="gf" role="tablist">${cats.map((c, i) => `<button class="gf ${i ? '' : 'on'}" role="tab" type="button" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div><div class="masonry" id="mas"></div></div></section>`;
  const mas = root.querySelector('#mas');
  const draw = c => { const list = items.filter(i => c === 'All' || i[1] === c); mas.innerHTML = list.map(i => `<button class="g-item" type="button" data-src="${esc(i[0])}" data-cap="${esc(i[2])}"><img src="${esc(i[0])}" alt="${esc(i[2])}" loading="lazy" decoding="async"><span>${esc(i[2])}</span></button>`).join(''); };
  draw('All');
  root.querySelector('#gf').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (!b) return; root.querySelectorAll('.gf').forEach(x => x.classList.toggle('on', x === b)); draw(b.dataset.c); });
  mas.addEventListener('click', e => { const b = e.target.closest('.g-item'); if (b) lightbox(b.dataset.src, b.dataset.cap); });
}
