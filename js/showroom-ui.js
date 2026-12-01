/* Photo showroom: a room photograph on the left, the products used in that room listed on the right.
   Used by the home page and the showroom page. Rooms and products come from SPACES in content.js. */
import { product, brand } from './data.js';
import { esc, icon } from './ui.js';
import { SPACES, space } from './content.js';

export function specRows(p) {
  const order = ['Wattage', 'Colour temperature', 'Finish', 'Protection rating', 'Type', 'Voltage range', 'Efficacy', 'Series'];
  const out = [];
  order.forEach(k => { if (p.specs && p.specs[k] && out.length < 4) out.push([k, p.specs[k]]); });
  return out;
}

/* root gets: tabs, photo, product list. onChange(id) is called when the room changes. */
export function mountShowroom(root, { id = SPACES[0].id, onChange, tabs = true } = {}) {
  root.classList.add('sroom');
  root.innerHTML = `${tabs ? `<div class="room-tabs sw-tabs" role="tablist" aria-label="Choose a space">${SPACES.map(s => `<button class="rt" role="tab" type="button" data-room="${s.id}">${esc(s.name)}</button>`).join('')}</div>` : ''}
    <div class="sw-grid"><figure class="sw-photo"><img alt=""><figcaption><span><b></b><small></small></span><a class="btn btn-gold btn-sm" data-more>Explore this space ${icon('arrow')}</a></figcaption>
      <button class="sw-nav prev" type="button" aria-label="Previous space">${icon('arrowL')}</button><button class="sw-nav next" type="button" aria-label="Next space">${icon('arrow')}</button></figure>
      <aside class="sw-list" aria-live="polite"></aside></div>`;
  const img = root.querySelector('.sw-photo img'), cap = root.querySelector('figcaption'), list = root.querySelector('.sw-list');
  let cur = null;

  function set(nid) {
    const s = space(nid) || SPACES[0]; cur = s.id;
    root.querySelectorAll('[data-room]').forEach(b => { const on = b.dataset.room === s.id; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); });
    img.classList.add('swap');
    const pre = new Image(); pre.onload = pre.onerror = () => { img.src = pre.src; img.alt = `${s.name}: ${s.tag}`; requestAnimationFrame(() => img.classList.remove('swap')); }; pre.src = s.img + '.webp';
    cap.querySelector('b').textContent = s.name; cap.querySelector('small').textContent = s.tag; cap.querySelector('[data-more]').href = '#/spaces/' + s.id;
    const items = s.picks.map(([label, pid]) => [label, product(pid)]).filter(([, p]) => p);
    list.innerHTML = `<div class="sw-head"><span class="eyebrow">In this space</span><h3>${items.length} products</h3></div><ul>${items.map(([label, p], i) => {
      const r = specRows(p)[0]; const b = brand(p.brand);
      return `<li class="sw-item" style="animation-delay:${i * 50}ms"><a class="sw-thumb" href="#/product/${esc(p.id)}">${p.images[0] ? `<img src="${esc(p.images[0])}" alt="" loading="lazy">` : ''}</a>
        <div class="sw-t"><small>${esc(label)}</small><a href="#/product/${esc(p.id)}"><b>${esc(p.name)}</b></a><span>${esc(b ? b.short : '')}${r ? ' · ' + esc(r[1]) : ''}</span></div>
        <button class="sw-add" type="button" data-add="${esc(p.id)}" aria-label="Add ${esc(p.name)} to quote">${icon('plus')}</button></li>`;
    }).join('')}</ul><a class="btn btn-primary btn-block" href="#/quote">${icon('list')} Review my quote list</a>`;
    onChange && onChange(s.id);
  }
  const step = d => { const i = SPACES.findIndex(s => s.id === cur); set(SPACES[(i + d + SPACES.length) % SPACES.length].id); };
  root.addEventListener('click', e => {
    const t = e.target.closest('[data-room]'); if (t) set(t.dataset.room);
    if (e.target.closest('.sw-nav.prev')) step(-1);
    if (e.target.closest('.sw-nav.next')) step(1);
  });
  let sx = 0; const ph = root.querySelector('.sw-photo');
  ph.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  ph.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); }, { passive: true });
  set(id);
  return { set };
}
