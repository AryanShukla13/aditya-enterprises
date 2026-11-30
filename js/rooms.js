/* Interactive photo showroom.
   Each "room" is a real interior/exterior photograph with clickable product hotspots.
   Drag to pan, pinch / wheel to zoom, tap a numbered point for the product.
   To add a room: drop a photo in assets/photos and add an entry to ROOMS. Hotspot coordinates are
   percentages of the photo (x, y) and each one points at a real catalogue product id. */
import { product, brand } from './data.js';
import { addToQuote, esc, icon } from './ui.js';

const ROOMS = {
  living: {
    name: 'Luxury Living Room', photo: 'assets/photos/living.webp', w: 1220, h: 783, focus: [50, 40],
    hotspots: [
      { label: 'Ceiling surface light', product: 'pan-9', at: [37, 14] },
      { label: 'Cove LED strip lighting', product: 'pan-78', at: [20, 21] },
      { label: 'Recessed ceiling downlight', product: 'pan-17', at: [86, 12] },
      { label: 'Backlit slat feature wall', product: 'pan-73', at: [79, 69] }
    ]
  },
  kitchen: {
    name: 'Modern Modular Kitchen', photo: 'assets/photos/kitchen.webp', w: 1193, h: 796, focus: [40, 45],
    hotspots: [
      { label: 'Recessed cabinet downlights', product: 'pan-28', at: [19, 23] },
      { label: 'Under-cabinet strip lighting', product: 'pan-86', at: [12, 37] },
      { label: 'Wall light', product: 'pan-67', at: [95, 26] }
    ]
  },
  exterior: {
    name: 'Home Exterior & Entrance', photo: 'assets/photos/exterior.webp', w: 1217, h: 855, focus: [60, 50],
    hotspots: [
      { label: 'Façade wall light', product: 'pan-67', at: [64, 35] },
      { label: 'Entrance wall light', product: 'pan-62', at: [64, 57] },
      { label: 'Step lights', product: 'pan-61', at: [64, 75] },
      { label: 'Soffit downlights', product: 'pan-28', at: [78, 16] },
      { label: 'Balcony edge LED line', product: 'pan-78', at: [82, 43] }
    ]
  }
};
export const ROOM_LIST = Object.entries(ROOMS).map(([id, r]) => ({ id, name: r.name, count: r.hotspots.length, photo: r.photo }));
export const roomHotspots = id => ROOMS[id].hotspots;

export function specRows(p) {
  const order = ['Wattage', 'Colour temperature', 'Finish', 'Protection rating', 'Type', 'Voltage range', 'Efficacy', 'Series'];
  const out = [];
  order.forEach(k => { if (p.specs && p.specs[k] && out.length < 4) out.push([k, p.specs[k]]); });
  return out;
}

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function mountStage(root, { room = 'living', onRoom } = {}) {
  root.innerHTML = `<div class="ph-view"><div class="ph-world"><img class="ph-img" alt="" draggable="false"></div></div>
    <div class="stage-load"><div class="spin"></div><span>Loading scene…</span></div>
    <div class="stage-hud"><span class="pill" data-name></span><span style="display:flex;gap:8px"><button type="button" class="pill" data-zoom="1" aria-label="Zoom in">+</button><button type="button" class="pill" data-zoom="-1" aria-label="Zoom out">−</button><button type="button" class="pill" data-reset>Reset</button></span></div>
    <div class="stage-hint"><span>Drag to explore · Tap the numbered points</span></div>
    <div class="pcard-pop" role="dialog" aria-label="Product details"></div>`;
  const view = root.querySelector('.ph-view'), world = root.querySelector('.ph-world'), img = root.querySelector('.ph-img');
  const pop = root.querySelector('.pcard-pop'), load = root.querySelector('.stage-load'), hint = root.querySelector('.stage-hint');
  const st = { room: null, zoom: 1, x: 0, y: 0, sel: -1, alive: true, def: null, markers: [] };
  let anim = 0; const ptrs = new Map(); let down = null, pinch0 = 0, z0 = 1;

  const dims = () => { const cw = root.clientWidth, ch = root.clientHeight, d = st.def; const base = Math.max(cw / d.w, ch / d.h); return { cw, ch, S: base * st.zoom, iw: d.w, ih: d.h, base }; };
  function apply() {
    if (!st.def) return; const { cw, ch, S, iw, ih } = dims(); const W = iw * S, H = ih * S;
    st.x = clamp(st.x, Math.min(0, cw - W), 0); st.y = clamp(st.y, Math.min(0, ch - H), 0);
    world.style.width = W + 'px'; world.style.height = H + 'px'; world.style.transform = `translate(${st.x}px,${st.y}px)`;
  }
  function focusAt(px, py, zoom, ms = 700) {
    cancelAnimationFrame(anim); const { cw, ch, base, iw, ih } = dims(); const z1 = clamp(zoom, 1, 2.6), S1 = base * z1;
    const tx = cw / 2 - (px / 100) * iw * S1, ty = ch / 2 - (py / 100) * ih * S1, tx0 = st.x, ty0 = st.y, z0_ = st.zoom, t0 = performance.now();
    // keep the focus point steady while zoom interpolates
    const step = now => {
      const t = clamp((now - t0) / ms, 0, 1), e = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      st.zoom = z0_ + (z1 - z0_) * e; const Sx = base * st.zoom; const nx = cw / 2 - (px / 100) * iw * Sx, ny = ch / 2 - (py / 100) * ih * Sx;
      st.x = tx0 * (1 - e) + nx * e; st.y = ty0 * (1 - e) + ny * e; apply(); if (t < 1 && st.alive) anim = requestAnimationFrame(step);
    };
    anim = requestAnimationFrame(step);
  }
  const reset = () => { select(-1); const f = st.def.focus; st.zoom = 1; focusAt(f[0], f[1], 1.12, 600); };

  function setRoom(id) {
    const def = ROOMS[id]; if (!def) return; select(-1);
    st.room = id; st.def = def; load.classList.remove('done');
    root.querySelector('[data-name]').textContent = def.name;
    world.querySelectorAll('.hs').forEach(m => m.remove());
    img.onload = () => {
      st.zoom = 1; apply(); const f = def.focus; focusAt(f[0], f[1], 1.12, 900); load.classList.add('done');
      hint.classList.remove('gone'); setTimeout(() => hint.classList.add('gone'), 5000);
    };
    img.src = def.photo; img.alt = def.name + ' with product hotspots';
    st.markers = def.hotspots.map((h, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'hs'; const p = product(h.product);
      b.style.left = h.at[0] + '%'; b.style.top = h.at[1] + '%'; b.setAttribute('aria-label', `${h.label}${p ? ': ' + p.name : ''}`);
      b.innerHTML = `<span>${i + 1}</span><em class="hs-tip">${esc(h.label)}</em>`; b.onclick = e => { e.stopPropagation(); select(i); };
      world.appendChild(b); return b;
    });
    onRoom && onRoom(id, def.hotspots);
  }

  function select(i) {
    st.sel = i; st.markers.forEach((m, n) => m.classList.toggle('sel', n === i));
    if (i < 0) { pop.classList.remove('show'); return; }
    const h = st.def.hotspots[i], p = product(h.product); if (!p) return;
    const b = brand(p.brand), rows = specRows(p);
    const model = p.model ? `Model ${esc(p.model)}` : (p.variants && p.variants.length ? `${p.variants.length} model numbers available` : '');
    pop.innerHTML = `<button class="pp-x" type="button" aria-label="Close">×</button>
      <div class="pp-head"><div class="pp-img">${p.images[0] ? `<img src="${esc(p.images[0])}" alt="${esc(p.name)}">` : ''}</div>
      <div><div class="pp-brand">${esc(b ? b.short : p.brand)}</div><div class="pp-name">${esc(p.name)}</div><div class="pp-model">${model}</div></div></div>
      ${rows.length ? `<dl class="pp-specs">${rows.map(r => `<div><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join('')}</dl>` : ''}
      <div class="pp-actions"><button class="btn btn-primary btn-sm" type="button" data-addq>${icon('plus')} Add to quote</button><a class="btn btn-outline btn-sm" href="#/product/${esc(p.id)}">View details</a></div>`;
    pop.classList.add('show');
    pop.querySelector('.pp-x').onclick = () => select(-1);
    pop.querySelector('[data-addq]').onclick = () => addToQuote(p.id);
    focusAt(h.at[0], h.at[1] * 0.92, Math.max(st.zoom, 1.5), 700);
    root.dispatchEvent(new CustomEvent('hotspot', { detail: i }));
  }

  /* gestures */
  view.addEventListener('pointerdown', e => {
    view.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); cancelAnimationFrame(anim); hint.classList.add('gone');
    if (ptrs.size === 1) down = { t: performance.now(), mv: 0 };
    if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); z0 = st.zoom; if (down) down.mv = 99; }
  });
  view.addEventListener('pointermove', e => {
    const p = ptrs.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
    if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch0) { st.zoom = clamp(z0 * d / pinch0, 1, 2.6); apply(); } return; }
    if (down) down.mv += Math.abs(dx) + Math.abs(dy); st.x += dx; st.y += dy; apply();
  });
  const up = e => { ptrs.delete(e.pointerId); if (!ptrs.size && down) { if (down.mv < 8 && performance.now() - down.t < 450) select(-1); down = null; } if (ptrs.size < 2) pinch0 = 0; };
  view.addEventListener('pointerup', up); view.addEventListener('pointercancel', up);
  view.addEventListener('wheel', e => { if (!e.ctrlKey && !e.shiftKey) return; e.preventDefault(); st.zoom = clamp(st.zoom - e.deltaY * .003, 1, 2.6); apply(); }, { passive: false });
  root.querySelector('.stage-hud').addEventListener('click', e => {
    const z = e.target.closest('[data-zoom]'); if (z) { const c = [(-st.x + root.clientWidth / 2) / (dims().iw * dims().S) * 100, (-st.y + root.clientHeight / 2) / (dims().ih * dims().S) * 100]; focusAt(c[0], c[1], st.zoom + .4 * +z.dataset.zoom, 350); }
    if (e.target.closest('[data-reset]')) reset();
  });
  const ro = new ResizeObserver(() => apply()); ro.observe(root);
  setRoom(room);
  return { setRoom, select, state: st, dispose() { st.alive = false; cancelAnimationFrame(anim); ro.disconnect(); } };
}

/* "Products in this setup" side panel, shared by the home page and the showroom page */
export function setupPanel(el, getStage) {
  const paint = id => {
    el.innerHTML = `<div class="sp-head"><h4>Products in this setup</h4></div><div class="sp-items">${roomHotspots(id).map((h, i) => {
      const p = product(h.product); if (!p) return '';
      const rows = specRows(p); const sub = rows[0] ? rows[0][1] : '';
      return `<button type="button" class="sp-item" data-h="${i}"><span class="sp-img">${p.images[0] ? `<img src="${esc(p.images[0])}" alt="">` : ''}</span><span class="sp-t"><b>${esc(p.name)}</b><small>${esc(h.label)}${sub ? ' · ' + esc(sub) : ''}</small></span><span class="sp-n">${i + 1}</span></button>`;
    }).join('')}</div><a class="btn btn-primary btn-block" href="#/quote" style="margin-top:14px">${icon('list')} Review quote list</a>`;
  };
  el.addEventListener('click', e => { const b = e.target.closest('[data-h]'); const s = getStage(); if (b && s) s.select(+b.dataset.h); });
  return { paint, mark(i) { el.querySelectorAll('.sp-item').forEach((b, n) => b.classList.toggle('on', n === i)); } };
}
