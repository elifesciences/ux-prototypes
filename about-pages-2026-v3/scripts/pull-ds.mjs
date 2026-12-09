// Copies the current design system into ./_ds and switches this prototype to 'frozen'.
// After this, changes to journal-design-system no longer affect this prototype
// until you run `npm run pull-ds` again.
import { cpSync, rmSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const src = here('../../journal-design-system/');
const dest = here('../_ds/');

if (!existsSync(src)) throw new Error(`Design system not found at ${src}`);
rmSync(dest, { recursive: true, force: true });
for (const dir of ['tokens', 'styles', 'components', 'data', 'assets', 'lib']) {
  if (existsSync(src + dir)) cpSync(src + dir, dest + dir, { recursive: true });
}
const { version } = JSON.parse(readFileSync(src + 'package.json', 'utf8'));
writeFileSync(
  dest + 'ds-version.json',
  JSON.stringify({ version, pulled: new Date().toISOString().slice(0, 10) }, null, 2) + '\n'
);
const cfg = here('../ds.config.mjs');
writeFileSync(cfg, readFileSync(cfg, 'utf8').replace(/DS_MODE = '\w+'/, "DS_MODE = 'frozen'"));
console.log(`Pulled design system v${version} into _ds/ and set DS_MODE = 'frozen'.`);
