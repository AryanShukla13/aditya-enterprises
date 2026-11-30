import { mountStage, setupPanel, ROOM_LIST } from '../rooms.js';
import { esc, icon, setMeta } from '../ui.js';
import { product } from '../data.js';

export async function render(root, { args }) {
  setMeta('3D Showroom', 'Explore four interactive rooms and discover the exact Panasonic and Legrand products used. Add any product to your quote list.');
  let id = ROOM_LIST.find(r => r.id === args[0]) ? args[0] : 'living';
  root.innerHTML = `<div class="sr-page"><div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a><span>3D Showroom</span></nav>
    <div class="section-head" style="margin-bottom:26px"><div><span class="eyebrow light">3D Showroom</span><h1 style="color:#fff;font-size:clamp(36px,5vw,64px)">Walk through real spaces.</h1></div>
      <p style="color:rgba(255,255,255,.7)">Drag to explore, pinch to zoom, and tap the numbered points to see the product, its specifications and add it to your quote.</p></div>
    <div class="room-tabs" id="tabs" role="tablist" aria-label="Choose a room">${ROOM_LIST.map(r => `<button class="rt ${r.id === id ? 'on' : ''}" role="tab" type="button" data-room="${r.id}" aria-selected="${r.id === id}">${esc(r.name)}</button>`).join('')}</div>
    <div class="sr-layout"><div class="stage" id="stage"></div><aside class="setup" id="setup"></aside></div>
    <p class="demo-note">Scenes are illustrative photographs. Every hotspot maps to a real catalogue product and specifications come from the catalogue.</p>
    <div style="margin-top:28px;display:flex;gap:12px;flex-wrap:wrap"><a class="btn btn-gold" href="#/quote">${icon('list')} Review my quote list</a><a class="btn btn-ghost-light" href="#/products">Browse full catalogue</a></div>
  </div></div>`;
  const stageEl = root.querySelector('#stage'); let stage = null;
  const panel = setupPanel(root.querySelector('#setup'), () => stage);
  stage = mountStage(stageEl, { room: id, onRoom: rid => panel.paint(rid) });
  stageEl.addEventListener('hotspot', e => panel.mark(e.detail));
  root.querySelector('#tabs').addEventListener('click', e => {
    const b = e.target.closest('[data-room]'); if (!b) return;
    root.querySelectorAll('.rt').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', String(x === b)); });
    stage.setRoom(b.dataset.room); history.replaceState(null, '', '#/showroom/' + b.dataset.room);
  });
  return () => stage.dispose();
}
