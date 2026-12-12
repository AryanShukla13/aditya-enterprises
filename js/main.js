import { loadCatalog } from './data.js';
import { mountChrome, markNav } from './chrome.js';
import { setMeta, bindAdd, setStructured } from './ui.js';

const app = document.getElementById('app');
let cleanup = null;
let last = { mod: "", cat: "" };

/* route table: pattern -> [module, navKey] */
const routes = [
  [/^$/, 'home', 'home'],
  [/^about$/, 'about', 'about'],
  [/^brands(?:\/([\w-]+))?$/, 'brands', 'brands'],
  [/^products(?:\/([\w-]+))?(?:\/([\w-]+))?$/, 'catalog', 'products'],
  [/^product\/([\w.-]+)$/, 'product', 'products'],
  [/^quote$/, 'quote', 'quote'],
  [/^spaces(?:\/([\w-]+))?$/, 'spaces', 'spaces'],
  [/^showroom(?:\/([\w-]+))?$/, 'showroom', 'showroom'],
  [/^gallery$/, 'gallery', 'gallery'],
  [/^projects$/, 'projects', 'projects'],
  [/^compare$/, 'compare', 'products'],
  [/^contact$/, 'contact', 'contact']
];

async function render() {
  const raw = location.hash.replace(/^#\/?/, '');
  const [path, qs = ''] = raw.split('?');
  const params = Object.fromEntries(new URLSearchParams(qs));
  const hit = routes.map(([re, mod, nav]) => [re.exec(path), mod, nav]).find(r => r[0]);
  setStructured(null);
  if (cleanup) { try { cleanup(); } catch { /* ignore */ } cleanup = null; }
  const [m, mod, nav] = hit || [null, 'notfound', ''];
  markNav(nav);
  /* Same category page, only the filter changed (e.g. All -> COB Lights): stay where the visitor is. */
  const cat = m && m[1] ? m[1] : '';
  const keep = mod === 'catalog' && last.mod === 'catalog' && cat === last.cat && !!cat;
  const keepY = window.scrollY;
  if (keep) app.style.minHeight = app.offsetHeight + 'px';
  last = { mod, cat };
  try {
    const view = await import(`./views/${mod}.js`);
    app.innerHTML = '';
    cleanup = await view.render(app, { args: m ? m.slice(1) : [], params }) || null;
  } catch (err) {
    console.error(err);
    app.innerHTML = `<div class="wrap"><div class="empty-state"><h3>Something went wrong</h3><p>We couldn't load this page. Please refresh and try again.</p><a class="btn btn-primary" href="#/">Back to home</a></div></div>`;
  }
  if (keep) {
    window.scrollTo({ top: keepY, behavior: 'instant' });
    requestAnimationFrame(() => { app.style.minHeight = ''; });
  } else {
    app.style.minHeight = '';
    app.classList.remove('fade'); void app.offsetWidth; app.classList.add('fade');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  document.body.style.overflow = '';
}

(async function boot() {
  try { await loadCatalog(); }
  catch (e) { app.innerHTML = '<div class="wrap"><div class="empty-state"><h3>Catalogue unavailable</h3><p>Please serve this site over HTTP (see README) and refresh.</p></div></div>'; return; }
  mountChrome(); bindAdd();
  addEventListener('hashchange', render);
  render();
})();
export { setMeta };
