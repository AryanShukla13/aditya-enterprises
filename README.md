# Aditya Enterprises: catalogue, showroom and quote website

Static, no build step. Plain ES modules, so serve it over HTTP:

    cd aditya-enterprises
    python3 -m http.server 8000      # open http://localhost:8000

Deploy by uploading the folder to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages).

## Structure
- `data/catalog.json`: all products, categories and brands. **This is the only place product data lives.** Add a product by adding an object (id, brand, cat, sub, name, specs, variants[model numbers], images). Swap the `fetch` in `js/data.js` for an API/CMS later without touching any view.
- `js/config.js`: phone numbers, WhatsApp, enquiry e-mail, business hours, social links, optional enquiry endpoint.
- `js/store.js`: quote list (persists across pages in localStorage).
- `js/views/*`: one module per page (home, catalog, product, quote, showroom, about, brands, gallery, contact).
- `js/content.js`: display categories, Explore by Space (spaces with `soon: true` stay hidden until their photo exists) and the applications guide.
- `js/showroom-ui.js`: photo showroom (room image + product list).
- `assets/`: logos, photographs and product images cropped from the supplied catalogues.

## Enquiries
There is no server. By default a submitted enquiry is saved in the visitor's browser and opened as a pre-filled email to the address in `config.js` (the visitor presses Send). To send silently, set `enquiryEndpoint` in `config.js` to a form handler (Formspree, Netlify Forms, EmailJS REST, or your own API); the enquiry is then POSTed as JSON.

## Data notes
- No prices anywhere. The Legrand and Jindal price lists were deliberately excluded.
- Model numbers, wattages, colour temperatures and features come straight from the supplied catalogues and the brands' official sites (lsin.panasonic.com, legrand.co.in, shop.legrand.co.in). Nothing is invented. Each Legrand item records its source page in `source`. Steel has no catalogue data yet and shows a "coming soon" state.
- Anchor by Panasonic ranges are listed at series level: Anchor's site publishes no module codes. Legrand Arteor is partly listed (60 of 118 items); Arteor Advance and Mylinc item lists are still to be added.
