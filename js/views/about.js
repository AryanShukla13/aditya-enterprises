import { icon, setMeta, reveal } from '../ui.js';

export async function render(root) {
  setMeta('About Us', 'Aditya Enterprises is an authorised distributor of Panasonic Lighting, Anchor by Panasonic, Legrand and Jindal Poly Tubes in Belanganj, Agra.');
  const pillars = [
    ['handshake', 'Authorised distribution partnerships', 'We work with established brands including Panasonic, Legrand and Jindal Poly Tubes.'],
    ['shield', 'Quality products', 'Genuine products, listed with their model numbers so you can specify exactly what you need.'],
    ['tag', 'Competitive pricing', 'Share your list once and receive a single, considered quotation.'],
    ['users', 'Customer-focused service', 'Contractors, architects and homeowners deal with the same attentive team.'],
    ['layers', 'Wide product selection', 'Lighting, electrical protection, pipes and more, from one place.'],
    ['handshake', 'Long-term relationships', 'We aim to be the supplier you return to for every project.']];
  root.innerHTML = `
  <section class="banner"><img class="bg" src="assets/categories/cat-lighting.webp" alt=""><div class="wrap"><nav class="crumbs"><a href="#/">Home</a><span>About Us</span></nav><h1>About Aditya Enterprises</h1><p>Authorised distributors of lighting, switches, protection and conduit, serving Agra from Belanganj.</p></div></section>
  <section class="section"><div class="wrap about-split"><div class="about-img reveal"><img src="assets/spaces/space-living.webp" alt="A warmly lit living room with a crystal chandelier, cove lighting and a modular switch plate" loading="lazy"></div>
    <div class="reveal"><span class="eyebrow">Who we are</span><h2>Solutions for the spaces people live and work in.</h2>
      <p class="lead" style="margin-top:18px">Aditya Enterprises is an authorised distributor of Panasonic Lighting, Anchor by Panasonic, Legrand and Jindal Poly Tubes, based at 6/270, Pathwari, Belanganj, Civil Lines, Agra. From Panasonic Lighting we supply LED lighting for homes, offices and outdoors. From Anchor by Panasonic we supply rigid PVC conduit pipes and accessories. Legrand brings modular switches, sockets, distribution boards and circuit protection, and Jindal Poly Tubes adds PVC pipes. Homeowners, architects and contractors can find the right products in one place.</p>
      <p class="lead" style="margin-top:14px">Our website is designed to make that easier: explore the range, see products in real spaces and send us one consolidated enquiry.</p>
      <p style="margin-top:26px;display:flex;gap:12px;flex-wrap:wrap"><a class="btn btn-primary" href="#/products">Explore products</a><a class="btn btn-outline" href="#/contact">Contact us</a></p></div></div></section>
  <section class="section" style="padding-top:0"><div class="wrap"><div class="trust-stats reveal"><div><b>100+</b><span>retail counters supplied</span></div><div><b>30+</b><span>projects completed</span></div></div></div></section>

  <section class="section" style="padding-top:0"><div class="wrap"><div class="section-head reveal"><div><span class="eyebrow">What we stand for</span><h2>Why customers choose us</h2></div></div>
    <div class="pillars">${pillars.map((p, i) => `<article class="pillar reveal" style="transition-delay:${(i % 3) * 70}ms">${icon(p[0])}<h4>${p[1]}</h4><p>${p[2]}</p></article>`).join('')}</div></div></section>`;
  reveal(root);
}
