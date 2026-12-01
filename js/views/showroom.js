import { mountShowroom } from '../showroom-ui.js';
import { icon, setMeta } from '../ui.js';
import { SPACES } from '../content.js';

export async function render(root, { args }) {
  setMeta('Showroom', 'Browse beautifully lit rooms and see the exact Panasonic, Anchor, Legrand and Jindal products used in each. Add any product to your quote list.');
  const id = SPACES.find(s => s.id === args[0]) ? args[0] : SPACES[0].id;
  root.innerHTML = `<div class="sr-page"><div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a><span>Showroom</span></nav>
    <div class="section-head" style="margin-bottom:26px"><div><span class="eyebrow light">Our Showroom</span><h1 style="color:#fff;font-size:clamp(36px,5vw,64px)">Step into lit spaces.</h1></div>
      <p style="color:rgba(255,255,255,.72)">Choose a room to see how it's lit and the exact products used. Add anything to your quote list straight from the list.</p></div>
    <div id="sroom"></div>
    <div style="margin-top:32px;display:flex;gap:12px;flex-wrap:wrap"><a class="btn btn-gold" href="#/quote">${icon('list')} Review my quote list</a><a class="btn btn-ghost-light" href="#/products">Browse full catalogue</a></div>
  </div></div>`;
  mountShowroom(root.querySelector('#sroom'), { id, onChange: sid => history.replaceState(null, '', '#/showroom/' + sid) });
}
