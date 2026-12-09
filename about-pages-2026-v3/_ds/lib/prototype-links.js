// "Not part of this prototype" notice.
// Any click on an internal link whose page doesn't exist in this prototype (or href="#")
// shows a small notice instead of navigating. The layout lists real routes in
// <body data-proto-routes='[...]'>, so new pages start working automatically.
const base = (document.body.dataset.protoBase || '').replace(/\/$/, '');
const routes = new Set(JSON.parse(document.body.dataset.protoRoutes || '[]'));
const norm = (p) => (p.replace(/\/index\.html$/, '').replace(/\/$/, '') || '/');

let toast, timer;
function show() {
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'ds-proto-notice';
    toast.setAttribute('role', 'status');
    toast.textContent = 'Not part of this prototype';
    document.body.appendChild(toast);
  }
  toast.classList.add('is-visible');
  clearTimeout(timer);
  timer = setTimeout(() => toast.classList.remove('is-visible'), 2200);
}

document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]');
  if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey) return;
  if (a.hasAttribute('data-proto-exit')) return; // links that leave the prototype (e.g. footer → prototypes index)
  const href = a.getAttribute('href');
  if (href === '#' || href === '') { e.preventDefault(); show(); return; }
  if (href.startsWith('#')) return; // in-page anchors
  const u = new URL(href, location.href);
  if (u.origin !== location.origin) return; // external links behave normally
  let path = u.pathname;
  if (base && path.startsWith(base)) path = path.slice(base.length);
  if (!routes.has(norm(path))) { e.preventDefault(); show(); }
});
