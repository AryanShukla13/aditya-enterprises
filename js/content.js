/* Editorial content for the visual catalogue: the six display categories and the "Explore by Space" collections.
   Product data still lives only in data/catalog.json. Here we just point at product ids and catalogue links.
   Images: assets/categories/*.webp and assets/spaces/*.webp (each has a -sm version for cards). */

export const CATS = [
  { id: 'lighting', name: 'Lighting Solutions', img: 'assets/categories/cat-lighting', brands: 'Panasonic Lighting', link: '#/products/lighting',
    line: 'Illuminate every corner with thoughtfully selected lighting for modern homes and commercial spaces.',
    items: ['LED & decorative bulbs', 'COB lights & spotlights', 'LED panel lights', 'Surface & recessed lights', 'Battens & tube lights', 'Strip & rope lights'],
    range: [['COB Spotlights', 'Focused architectural lighting', '#/products/lighting/cob', 'pan-17'], ['LED Bulbs', 'Energy-efficient illumination', '#/products/lighting/bulbs', 'pan-98'], ['Panel Lights', 'Clean, uniform light', '#/products/lighting/panel', 'pan-9'], ['Strip & Rope Lights', 'Cove and accent glow', '#/products/lighting/rope', 'pan-78']] },
  { id: 'switches', name: 'Switches & Sockets', img: 'assets/categories/cat-switches', brands: 'Anchor by Panasonic · Legrand', link: '#/products/switches',
    line: 'Premium modular switches, sockets and plates that look as good as the walls they sit on.',
    items: ['Modular switches', 'Electrical sockets', 'USB charging sockets', 'Fan regulators', 'Switch plates', 'Modular accessories'],
    range: [['Anchor Roma ASA', 'Soft-operation switches', '#/product/anc-roma-asa', 'anc-roma-asa'], ['Anchor Penta Modular Zen', 'Tactile cushion feel', '#/product/anc-penta-zen', 'anc-penta-zen'], ['Legrand Lyncus', 'Silent, minimalist switches', '#/products/switches?q=lyncus', 'leg-677200'], ['Legrand Myrius', 'IMD designer plates', '#/products/switches?q=myrius', 'leg-679200']] },
  { id: 'pipes', name: 'Pipes & Conduits', img: 'assets/categories/cat-pipes', brands: 'Jindal Poly Tubes Pvt. Ltd.', link: '#/products/pipes',
    line: 'Durable PVC conduit, casing and fittings for neat, safe wiring behind every wall.',
    items: ['PVC conduit pipes', 'Casing & capping', 'Conduit fittings', 'Bends & couplers', 'Pipe accessories'],
    uses: [
      ['Residential construction', ['Conduit inside walls before plastering', 'Ceiling conduit routing', 'Junction boxes and bends', 'Wiring routes from the DB to every room'], 'jp-conduit'],
      ['Commercial offices', ['Exposed ceiling conduit', 'Routes above false ceilings', 'Office lighting and power points', 'Feeds to distribution and control panels'], 'jp-bends'],
      ['Parking & utility areas', ['Surface-mounted conduit', 'Junction boxes', 'Feeds to battens and ceiling lights', 'Distribution infrastructure'], 'jp-couplers'],
      ['Shops & showrooms', ['Routes for display lighting', 'Track-light power connections', 'Switch and socket points', 'Signage and display connections'], 'jp-casing']
    ],
    range: [['Conduit Pipes', 'Rigid PVC electrical conduit', '#/product/jp-conduit', 'jp-conduit'], ['Casing & Capping', 'Surface wiring channels', '#/product/jp-casing', 'jp-casing'], ['PVC Bends', 'Clean changes of direction', '#/product/jp-bends', 'jp-bends'], ['Couplers', 'Joint pipe runs securely', '#/product/jp-couplers', 'jp-couplers']] },
  { id: 'protection', name: 'Electrical Protection & Distribution', short: 'Protection & Distribution', img: 'assets/categories/cat-protection', brands: 'Legrand', link: '#/products/protection',
    line: 'Safe, efficient and scalable distribution for homes, shops and commercial buildings.',
    items: ['Distribution boards', 'MCBs', 'RCCBs', 'IP65 cabinets', 'DB accessories'],
    range: [['DX3 MCBs', 'Everyday circuit protection', '#/products/protection/mcbs', 'leg-408590'], ['DX3 RCCBs', 'Shock protection', '#/products/protection/rccbs', 'leg-411851'], ['Dizly Boards', 'Distribution boards in matt white', '#/products/protection/distribution-boards', 'leg-spn-20'], ['Plexo3 Cabinets', 'IP65 for harsh locations', '#/products/protection/enclosures', 'leg-601833']] },
  { id: 'outdoor', name: 'Outdoor & Street Lighting', short: 'Outdoor Lighting', img: 'assets/categories/cat-outdoor', brands: 'Panasonic Lighting', link: '#/products/lighting/outdoor',
    line: 'Light up façades, gardens, gates and streets with lighting built for the outdoors.',
    items: ['Flood lights', 'Street lights', 'Gate & bulkhead lights', 'Wall-mounted outdoor lights', 'Step lights', 'Façade lighting'],
    range: [['Street Lights', 'Roads, pathways and campuses', '#/product/pan-56', 'pan-56'], ['Flood Lights', 'Façades, signs and grounds', '#/product/pan-55', 'pan-55'], ['Elevation Lights', 'Grazing light on walls', '#/product/pan-67', 'pan-67'], ['Step Lights', 'Safe, soft light on stairs', '#/product/pan-61', 'pan-61']] },
  { id: 'steel', name: 'Steel Gates & Furniture', img: 'assets/categories/cat-steel', brands: 'Custom fabrication', link: '#/products/steel',
    line: 'Strong, elegant steel gates, grills and furniture, made to measure for your home.',
    items: ['Main entrance gates', 'Steel safety gates', 'Steel grills & railings', 'Steel furniture', 'Custom fabrication'] }
];

const BASE_SPACES = [
  { id: 'living', name: 'Living Room', img: 'assets/spaces/space-living', show3d: 'drawing',
    tag: 'Layered warmth for the room you live in most.',
    intro: 'A great living room uses three layers of light: a statement chandelier, soft cove light in the ceiling, and focused COB downlights that pick out art and seating. Finish it with switches that match the walls.',
    picks: [['Chandelier candle bulbs', 'pan-103'], ['Deep-recess COB downlights', 'pan-17'], ['Cove rope light', 'pan-74'], ['Tiltable COB for artwork', 'pan-18'], ['Floor lamp LED bulb', 'pan-98'], ['Modular switches', 'anc-roma-plus']],
    cats: ['lighting', 'switches'] },
  { id: 'bedroom', name: 'Bedroom', img: 'assets/spaces/space-bedroom', show3d: 'aesthetic',
    tag: 'Calm, cosy light from bedside to ceiling.',
    intro: 'Bedrooms need light that relaxes, not glares: low-glare COB downlights, slim pendants over the bedside tables, a backlit headboard wall and reading spots you can switch on without leaving the bed.',
    picks: [['Suspended COB pendants', 'pan-37'], ['Backlit headboard strip', 'pan-78'], ['Ceiling cove light', 'pan-74'], ['Low-glare COB downlight', 'pan-19'], ['Reading spot light', 'pan-51'], ['Silent switches', 'leg-677201']],
    cats: ['lighting', 'switches'] },
  { id: 'kitchen', name: 'Kitchen', img: 'assets/spaces/space-kitchen',
    tag: 'Bright where you work, warm where you gather.',
    intro: 'Strip lights under the wall cabinets light the counter without shadows, recessed downlights give even overall light, and pendants over the island make it the heart of the home. Add sockets wherever the appliances go.',
    picks: [['Under-cabinet strip light', 'pan-78'], ['Recessed COB downlights', 'pan-28'], ['Cabinet striker downlight', 'pan-21'], ['Pendant LED bulbs', 'pan-98'], ['Surface panel light', 'pan-9'], ['Switches & sockets', 'anc-roma-urban']],
    cats: ['lighting', 'switches'] },
  { id: 'bathroom', name: 'Bathroom', img: 'assets/spaces/space-bathroom',
    tag: 'Spa-like light with fittings made for wet areas.',
    intro: 'A backlit mirror gives shadow-free light for grooming, concealed downlights brighten the shower, and a warm strip in the niche adds a hotel-spa glow.',
    picks: [['Mirror light', 'pan-71'], ['Concealed downlight', 'pan-30'], ['Niche & vanity strip light', 'pan-78'], ['Cylindrical surface COB', 'pan-38'], ['RCCB shock protection', 'leg-411851']],
    cats: ['lighting', 'switches'] },
  { id: 'hotel', name: 'Hotels & Hospitality', img: 'assets/spaces/space-hotel', show3d: 'lobby',
    tag: 'Make a grand first impression, all night long.',
    intro: 'Lobbies and restaurants combine dramatic decorative pieces with hard-working architectural light: linear COB over reception, track spots on art, up-down lights on columns and high-output downlights in tall ceilings.',
    picks: [['Linear COB light', 'pan-20'], ['Track spot lights', 'pan-50'], ['Column up-down light', 'pan-65'], ['High-ceiling COB downlight', 'pan-33'], ['Backlit feature wall strip', 'pan-78'], ['Chandelier candle bulbs', 'pan-104'], ['Premium switches', 'anc-penta-zen']],
    cats: ['lighting', 'switches', 'protection'] },
  { id: 'office', name: 'Offices & Workspaces', img: 'assets/spaces/space-office',
    tag: 'Even, glare-free light for focused work.',
    intro: 'Offices need uniform light at the desk: panel and base lights in the ceiling grid, suspended linear lights over workstations, and battens for service areas, all fed from properly protected distribution boards.',
    picks: [['Base light (office panel)', 'pan-13'], ['LED panel light', 'pan-11'], ['Linear COB light', 'pan-20'], ['LED batten', 'pan-84'], ['Modular switches', 'leg-573400'], ['TPN distribution board', 'leg-tpn-20'], ['MCBs', 'leg-408590']],
    cats: ['lighting', 'switches', 'protection'] },
  { id: 'outdoor', name: 'Outdoor Spaces', img: 'assets/spaces/space-outdoor', show3d: 'outdoor',
    tag: 'Gardens, façades and gates that glow after dark.',
    intro: 'Uplight trees and stone walls, mark paths and steps for safety, light the gate and entrance, and string warm lights over the terrace. Every outdoor fitting here is rated for the weather.',
    picks: [['Flood light for trees & walls', 'pan-55'], ['Gate bulkhead light', 'pan-62'], ['Step light', 'pan-61'], ['Garden up-down light', 'pan-66'], ['Façade elevation light', 'pan-67'], ['Decorative string light', 'pan-79']],
    cats: ['outdoor', 'steel'] },
  { id: 'construction', name: 'Construction & Infrastructure', img: 'assets/spaces/space-construction', show3d: 'street',
    tag: 'Everything that goes behind the walls, done right.',
    intro: 'For builders and contractors: PVC conduit and fittings for neat, safe cable runs, distribution boards for every floor, and street and area lighting to finish the site.',
    picks: [['PVC conduit pipes', 'jp-conduit'], ['PVC bends', 'jp-bends'], ['Couplers', 'jp-couplers'], ['Casing & capping', 'jp-casing'], ['SPN distribution board', 'leg-spn-20'], ['DX3 MCBs', 'leg-408590'], ['Street light', 'pan-56']],
    cats: ['pipes', 'protection', 'outdoor'] }
];

/* Further spaces. `soon: true` keeps a space hidden everywhere until its photograph is added
   (assets/spaces/<file>.webp and -sm.webp); then delete `soon: true` and it appears in every menu, grid and the showroom. */
const MORE_SPACES = [
  { id: 'dining', name: 'Dining Room', img: 'assets/spaces/space-dining', soon: true,
    tag: 'A warm pool of light over the table.',
    intro: 'Dining rooms are lit around the table: a chandelier or a cluster of pendants hung low over it, dimmable cove light for the mood, and premium switches placed where hosts can reach them.',
    picks: [['Chandelier candle bulbs', 'pan-103'], ['Suspended COB pendants', 'pan-37'], ['Cove rope light', 'pan-74'], ['Deep-recess COB downlights', 'pan-17'], ['Premium switches', 'leg-k4001']],
    cats: ['lighting', 'switches'] },
  { id: 'balcony', name: 'Balcony & Terrace', img: 'assets/spaces/space-balcony', soon: true,
    tag: 'Weather-ready light for evenings outside.',
    intro: 'Balconies and terraces need fittings built for rain and dust: wall lights and bulkheads, rope light along the edge, and conduit that keeps the wiring protected outdoors.',
    picks: [['Bulkhead wall light', 'pan-62'], ['Garden up-down light', 'pan-66'], ['Rope light', 'pan-73'], ['Step light', 'pan-61'], ['PVC conduit', 'jp-conduit']],
    cats: ['outdoor', 'pipes'] },
  { id: 'staircase', name: 'Staircase & Passage', img: 'assets/spaces/space-staircase', soon: true,
    tag: 'Safe steps, softly lit.',
    intro: 'Step lights and strip lights under each tread make stairs safe at night, wall lights wash the stairwell, and two-way switches let you control the light from the top and the bottom.',
    picks: [['Step light', 'pan-61'], ['Under-tread strip light', 'pan-78'], ['Up-down wall light', 'pan-69'], ['Elevation wall light', 'pan-68'], ['Two-way switches', 'leg-677201']],
    cats: ['lighting', 'switches'] },
  { id: 'retail', name: 'Retail & Showrooms', img: 'assets/spaces/space-retail', soon: true,
    tag: 'Light that sells the product.',
    intro: 'Shops use track and spot lights to make merchandise stand out, panel and linear lights for even general light, and plenty of sockets and well-protected circuits for displays and signage.',
    picks: [['Track spot lights', 'pan-50'], ['Surface spot lights', 'pan-49'], ['High-output COB downlight', 'pan-33'], ['Linear COB light', 'pan-20'], ['LED panel light', 'pan-11'], ['MCBs', 'leg-408590']],
    cats: ['lighting', 'switches', 'protection'] },
  { id: 'basement', name: 'Basement & Parking', img: 'assets/spaces/space-basement', soon: true,
    tag: 'Bright, safe and built to last.',
    intro: 'Parking levels and basements need rugged battens and flood lights, surface conduit runs with junction boxes, and distribution boards and IP65 cabinets that stand up to dust and damp.',
    picks: [['LED batten', 'pan-84'], ['Flood light', 'pan-55'], ['PVC conduit', 'jp-conduit'], ['PVC bends', 'jp-bends'], ['TPN distribution board', 'leg-tpn-20'], ['IP65 cabinet', 'leg-601833']],
    cats: ['lighting', 'pipes', 'protection'] },
  { id: 'schools', name: 'Schools & Institutions', img: 'assets/spaces/space-schools', soon: true,
    tag: 'Even, efficient light for learning.',
    intro: 'Classrooms and corridors need uniform, glare-free panel and batten lighting, durable switches and sockets, and RCCB protection for safety.',
    picks: [['LED panel light', 'pan-11'], ['Base light', 'pan-13'], ['LED batten', 'pan-92'], ['Economical switches', 'anc-ziva'], ['MCBs', 'leg-408590'], ['RCCB shock protection', 'leg-411851']],
    cats: ['lighting', 'switches', 'protection'] },
  { id: 'factories', name: 'Factories & Warehouses', img: 'assets/spaces/space-factories', soon: true,
    tag: 'High-output light for big spaces.',
    intro: 'Warehouses and workshops use high-wattage battens and flood lights, conduit along walls and ceilings, and robust protection in IP65 cabinets.',
    picks: [['High-output batten', 'pan-82'], ['Aluminium flood light', 'pan-54'], ['PVC conduit', 'jp-conduit'], ['IP65 cabinet', 'leg-601833'], ['RCCB shock protection', 'leg-411851']],
    cats: ['lighting', 'pipes', 'protection'] }
];
const ORDER = ['living', 'bedroom', 'kitchen', 'bathroom', 'dining', 'balcony', 'staircase', 'hotel', 'office', 'retail', 'basement', 'schools', 'factories', 'outdoor', 'construction'];
export const ALL_SPACES = [...BASE_SPACES, ...MORE_SPACES].sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
export const SPACES = ALL_SPACES.filter(s => !s.soon);

/* Where each product type is used (shown on the products page). */
export const APPLICATIONS = [
  ['LED battens', 'Garages, shops, corridors', '#/products/lighting/battens'],
  ['COB spotlights', 'Living rooms, showrooms, hotels', '#/products/lighting/cob'],
  ['Rope lights', 'Ceilings, balconies, façades', '#/products/lighting/rope'],
  ['Flood lights', 'Parking, grounds, construction', '#/products/lighting/outdoor'],
  ['Modular switches', 'Every room and workspace', '#/products/switches'],
  ['MCBs and DBs', 'Electrical rooms, homes, offices', '#/products/protection'],
  ['PVC conduits', 'Walls, ceilings, parking, commercial spaces', '#/products/pipes'],
  ['Casing & capping', 'Surface wiring installations', '#/product/jp-casing'],
  ['Steel gates', 'Villas, factories, residential entrances', '#/products/steel']
];

export const cat = id => CATS.find(c => c.id === id);
export const space = id => SPACES.find(s => s.id === id);
export const catOfRoute = (dataCat, sub) => (dataCat === 'lighting' && sub === 'outdoor') ? cat('outdoor') : cat(dataCat);
