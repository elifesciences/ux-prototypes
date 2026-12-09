// Prefix internal paths with the prototype's base path so links work on GitHub Pages.
const BASE = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
export const url = (path) => (typeof path === 'string' && path.startsWith('/') ? BASE + path : path);
