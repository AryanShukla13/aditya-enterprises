import { quote, enquiries, track } from '../store.js';
import { product, brand } from '../data.js';
import { BUSINESS as B } from '../config.js';
import { esc, icon, setMeta, toast } from '../ui.js';

const lines = () => quote.all().map(i => { const p = product(i.id); if (!p) return null; const v = (p.variants || []).find(x => x.id === i.variant); return { ...i, p, v }; }).filter(Boolean);

export async function render(root) {
  setMeta('My Quote List', 'Review the products in your quote list and send one consolidated enquiry to Aditya Enterprises.');
  shell();
  const off = quote.subscribe(() => paintTable());
  paintTable();
  return off;

  function shell() {
    root.innerHTML = `<section class="banner"><div class="wrap"><nav class="crumbs"><a href="#/">Home</a><span>My Quote List</span></nav><h1>My Quote List</h1><p>Review your selection, set quantities and send one consolidated enquiry. No payment is taken online.</p></div></section>
    <div class="wrap q-grid"><div id="q-left"></div>
      <aside class="q-form"><form class="form-card" id="enq" novalidate><h3>Request a Quote</h3><p class="note">Tell us how to reach you. We'll reply with a quotation for everything on your list.</p>
        <div class="fgrid two">
          ${f('name', 'Full name', 'text', true, 'name')}${f('company', 'Company (optional)', 'text', false, 'organization')}
          ${f('email', 'Email address', 'email', true, 'email')}${f('phone', 'Phone number', 'tel', true, 'tel')}
          ${f("city", "Delivery location (city / area)", "text", true, "address-level2")}
          <div class="f" data-f="ptype"><label for="ptype">Project type</label><select id="ptype" name="ptype" class="select"><option value="">Select</option><option>Residential</option><option>Commercial building</option><option>Office</option><option>Retail store / showroom</option><option>Electrical infrastructure</option><option>Conduit / wiring installation</option><option>Other</option></select></div>
          <div class="f full" data-f="req"><label for="req">Your requirements (optional)</label><textarea id="req" name="req" placeholder="Tell us what you need: products, quantities, project type, timeline…"></textarea></div>
          <div class="f full" data-f="msg"><label for="msg">Additional message</label><textarea id="msg" name="msg" style="min-height:80px"></textarea></div>
        </div>
        <p class="note" style="margin-top:14px">Photos, drawings or BOQs can be attached in WhatsApp after it opens.</p><div class="send-row"><button class="btn btn-primary" type="submit" data-via="wa">${icon("chat")} Send via WhatsApp</button><button class="btn btn-outline" type="submit" data-via="mail">${icon("mail")} Send by email</button></div>
        <p class="note" style="margin-top:12px" id="q-note"></p></form></aside></div>`;
    bindForm();
  }

  function paintTable() {
    const ls = lines(), left = root.querySelector('#q-left'); if (!left) return;
    left.innerHTML = ls.length ? `<div class="q-table"><div class="q-head"><span>Product</span><span>Brand</span><span>Model</span><span>Quantity</span><span></span></div>${ls.map(l => row(l)).join('')}</div>
        <p style="margin-top:16px;display:flex;gap:18px;flex-wrap:wrap"><a class="link-arrow" href="#/products">${icon('plus')} Add more products</a><button class="link-arrow" type="button" id="clear" style="background:none;border:0;padding:0;font:inherit;color:var(--muted);cursor:pointer">Clear list</button></p>`
        : `<div class="empty-state" style="margin-top:0">${icon('list')}<h3>Your quote list is empty</h3><p>Browse the catalogue or the showroom and add the products you are interested in.</p><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn btn-primary" href="#/products">Browse products</a><a class="btn btn-outline" href="#/showroom">Open 3D showroom</a></div></div>`;
    root.querySelector('#q-note').textContent = `${ls.length} product${ls.length === 1 ? '' : 's'} will be included. Prices are shared in our quotation.`;
    bindTable();
  }

  function f(id, label, type, req, ac) { return `<div class="f" data-f="${id}"><label for="${id}">${label}${req ? ' <em>*</em>' : ''}</label><input id="${id}" name="${id}" type="${type}" autocomplete="${ac}" ${req ? 'required' : ''}><div class="msg"></div></div>`; }

  function row(l) {
    const { p, v } = l, vars = p.variants || [];
    return `<div class="q-row" data-id="${esc(l.id)}" data-v="${esc(l.variant)}">
      <div class="q-prod"><img src="${esc(p.images[0] || '')}" alt=""><div><a class="q-name" href="#/product/${esc(p.id)}">${esc(p.name)}</a></div></div>
      <span class="q-brand">${esc(brand(p.brand)?.short)}</span>
      <div class="q-model">${vars.length ? `<select class="select" data-vsel aria-label="Model for ${esc(p.name)}"><option value="">Select model</option>${vars.map(x => `<option value="${esc(x.id)}" ${x.id === l.variant ? 'selected' : ''}>${esc(x.label)} (${esc(x.model)})</option>`).join('')}</select>` : (p.model ? esc(p.model) : '-')}</div>
      <div class="qty"><button type="button" data-q="-1" aria-label="Decrease">−</button><input type="number" min="1" max="9999" value="${l.qty}" inputmode="numeric" aria-label="Quantity for ${esc(p.name)}"><button type="button" data-q="1" aria-label="Increase">+</button></div>
      <button class="q-x" type="button" data-rm aria-label="Remove ${esc(p.name)}">${icon('trash')}</button></div>`;
  }

  function bindTable() {
    root.querySelector('#clear')?.addEventListener('click', () => { if (confirm('Remove all products from your quote list?')) quote.clear(); });
    root.querySelectorAll('.q-row').forEach(r => {
      const id = r.dataset.id, v = r.dataset.v, inp = r.querySelector('input');
      r.querySelector('[data-rm]').onclick = () => quote.remove(id, v);
      r.querySelector('.qty').addEventListener('click', e => { const d = e.target.closest('[data-q]'); if (d) quote.setQty(id, v, (parseInt(inp.value, 10) || 1) + +d.dataset.q); });
      inp.addEventListener('change', () => quote.setQty(id, v, inp.value));
      r.querySelector('[data-vsel]')?.addEventListener('change', e => quote.setVariant(id, v, e.target.value));
    });
  }

  function bindForm() {
    const form = root.querySelector('#enq');
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(form)); let ok = true;
      const bad = (k, m) => { const w = form.querySelector(`[data-f="${k}"]`); w.classList.add('err'); w.querySelector('.msg').textContent = m; ok = false; };
      form.querySelectorAll('.f').forEach(w => w.classList.remove('err'));
      if (!d.name.trim()) bad('name', 'Please enter your name.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim())) bad('email', 'Please enter a valid email address.');
      if (!/^\+?\d{10,13}$/.test(d.phone.replace(/[\s-]/g, ''))) bad('phone', 'Please enter a valid phone number.');
      if (!d.city.trim()) bad('city', 'Please enter your city.');
      if (!ok) { form.querySelector('.err input')?.focus(); return; }
      const via = e.submitter?.dataset.via || "wa"; d.via = via;
      form.querySelectorAll("button[type=submit]").forEach(b => { b.disabled = true; });
      await submit(d);
    });
  }

  async function submit(d) {
    const ls = lines(), ref = 'AE-' + new Date().toISOString().slice(2, 10).replace(/-/g, '') + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
    const enq = { ref, createdAt: new Date().toISOString(), customer: { name: d.name.trim(), company: d.company.trim(), email: d.email.trim(), phone: d.phone.trim(), city: d.city.trim(), projectType: d.ptype || "" }, requirements: d.req.trim(), message: d.msg.trim(),
      items: ls.map(l => ({ productId: l.p.id, product: l.p.name, brand: brand(l.p.brand)?.name, model: l.v ? l.v.model : (l.p.model || ''), variant: l.v ? l.v.label : '', quantity: l.qty })) };
    const text = toText(enq);
    enquiries.save(enq);
    const wa = `https://wa.me/${B.whatsapp}?text=${encodeURIComponent(text)}`;
    track("enquiry_sent", { via: d.via, items: enq.items.length });
    if (d.via === "mail") location.href = `mailto:${B.email}?subject=${encodeURIComponent("Quote enquiry " + ref)}&body=${encodeURIComponent(text)}`; else window.open(wa, "_blank");
    const sent = false;
    quote.clear();
    confirmView(enq, text, sent);
  }

  function toText(e) {
    const c = e.customer;
    return [`Quote enquiry ${e.ref}`, '', `Name: ${c.name}`, c.company ? `Company: ${c.company}` : null, `Email: ${c.email}`, `Phone: ${c.phone}`, `Delivery location: ${c.city}`, c.projectType ? `Project type: ${c.projectType}` : null, '', e.items.length ? 'Products:' : null,
      ...e.items.map((i, n) => `${n + 1}. ${i.product} (${i.brand})${i.model ? ' - Model ' + i.model : ''}${i.variant ? ' [' + i.variant + ']' : ''} x ${i.quantity}`),
      e.requirements ? `\nRequirements: ${e.requirements}` : null, e.message ? `\nMessage: ${e.message}` : null].filter(x => x !== null).join('\n');
  }

  function confirmView(e, text, sent) {
    root.innerHTML = `<div class="wrap"><div class="confirm fade"><div class="tick">${icon('check')}</div><h2>Thank you, ${esc(e.customer.name.split(' ')[0])}.</h2>
      <p class="lead" style="margin:12px auto 0;text-align:center">Your enquiry is ready. In WhatsApp or your email app, tap Send to deliver it to Aditya Enterprises. If it did not open, use the buttons below.</p>
      <span class="ref">Reference ${esc(e.ref)}</span>
      <div class="sum">${e.items.slice(0, 8).map(i => `<div><span>${esc(i.product)}${i.model ? ' · ' + esc(i.model) : ''}</span><b>× ${i.quantity}</b></div>`).join('')}${e.items.length > 8 ? `<div><span>+ ${e.items.length - 8} more</span><b></b></div>` : ''}${!e.items.length ? '<div><span>General enquiry</span><b></b></div>' : ''}</div>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn btn-primary" target="_blank" rel="noopener" href="https://wa.me/${B.whatsapp}?text=${encodeURIComponent(text)}">${icon('chat')} Send on WhatsApp</a><a class="btn btn-outline" href="mailto:${B.email}?subject=${encodeURIComponent("Quote enquiry " + e.ref)}&body=${encodeURIComponent(text)}">${icon("mail")} Send by email</a><button class="btn btn-outline" type="button" id="copy">${icon('copy')} Copy enquiry</button><a class="btn btn-outline" href="#/products">Continue browsing</a></div></div></div>`;
    root.querySelector('#copy').onclick = async () => { try { await navigator.clipboard.writeText(text); toast('Enquiry copied'); } catch { toast('Copy not available'); } };
    window.scrollTo({ top: 0 });
  }
}
