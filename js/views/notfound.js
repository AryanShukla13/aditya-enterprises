import { setMeta } from '../ui.js';
export async function render(root) {
  setMeta('Page not found');
  root.innerHTML = `<div class="wrap"><div class="empty-state"><h3>Page not found</h3><p>The page you're looking for doesn't exist.</p><a class="btn btn-primary" href="#/">Back to home</a></div></div>`;
}
