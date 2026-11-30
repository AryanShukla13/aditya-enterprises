# Aditya Enterprises: catalogue, 3D showroom and quote website

Static, no build step. Plain ES modules, so serve it over HTTP:

    cd aditya-enterprises
    python3 -m http.server 8000      # open http://localhost:8000

Deploy by uploading the folder to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages).

## Structure
- `data/catalog.json`: all products, categories and brands. **This is the only place product data lives.** Add a product by adding an object (id, brand, cat, sub, name, specs, variants[model numbers], images). Swap the `fetch` in `js/data.js` for an API/CMS later without touching any view.
- `js/config.js`: phone numbers, WhatsApp, enquiry e-mail, business hours, social links, optional enquiry endpoint.
- `js/store.js`: quote list (persists across pages in localStorage).
- `js/views/*`: one module per page (home, catalog, product, quote, showroom, about, brands, gallery, contact).
- `js/rooms.js`: real-time Three.js showroom. Add a room by adding an entry to `ROOMS` (a `build()` function and a `hotspots` list that points at product ids).
- `assets/`: logos, photographs and product images cropped from the supplied catalogues.

## Enquiries
There is no server. By default a submitted enquiry is saved in the visitor's browser and opened as a pre-filled email to the address in `config.js` (the visitor presses Send). To send silently, set `enquiryEndpoint` in `config.js` to a form handler (Formspree, Netlify Forms, EmailJS REST, or your own API); the enquiry is then POSTed as JSON.

## Data notes
- No prices anywhere. The Legrand and Jindal price lists were deliberately excluded.
- Model numbers, wattages, colour temperatures and features come straight from the supplied catalogues. Nothing is invented. Switches & Sockets and Steel have no catalogue data yet and show a "coming soon" state.
- Anchor by Panasonic has no files yet, so it has no products or logo.
