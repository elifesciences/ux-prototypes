// Content images (highlights, people…) live in assets/content/<group>/<slug>.<ext>.
// contentImage('highlights', 'selecting-splice-sites') → URL, or null if no file yet
// (components then show a blank placeholder box). Drop a file in and it appears.
const files = import.meta.glob('../assets/content/**/*.{png,jpg,jpeg,webp,avif}', {
  eager: true, query: '?url', import: 'default',
});
const bySlug = {};
for (const [path, src] of Object.entries(files)) {
  const m = path.match(/content\/([^/]+)\/([^/]+)\.\w+$/);
  if (m) bySlug[`${m[1]}/${m[2]}`] = src;
}
export const contentImage = (group, slug) => bySlug[`${group}/${slug}`] || null;
