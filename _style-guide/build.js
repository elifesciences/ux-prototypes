#!/usr/bin/env node
// Dependency-free. Run with: node build.js

import fs   from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir    = path.join(__dirname, 'site');

fs.mkdirSync(outDir, { recursive: true });

// ─── Load ─────────────────────────────────────────────────────────────────────

function loadJson(filename) {
  return JSON.parse(fs.readFileSync(path.join(__dirname, 'tokens', filename), 'utf8'));
}

const primitives = loadJson('primitives.json');
const lightJson  = loadJson('semantic.light.json');
// Single brand, single mode — no dark theme in the source prototype.

// ─── Flatten nested token objects to dot-path → raw value ─────────────────────

function flatten(obj, prefix = '') {
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    if (k.startsWith('$')) continue;
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && '$value' in v) {
      out[key] = v.$value;
    } else if (v && typeof v === 'object') {
      Object.assign(out, flatten(v, key));
    }
  }
  return out;
}

const flatPrim  = flatten(primitives);  // { 'color.blue-primary': '#083D87', … }
const flatLight = flatten(lightJson);   // { 'color.bg.canvas': '{color.white}', … }

// ─── Resolve a single alias against primitives ────────────────────────────────

function resolve(value) {
  const m = typeof value === 'string' && value.match(/^\{(.+)\}$/);
  if (!m) return value;
  const key = m[1];
  if (!(key in flatPrim)) throw new Error(`Unresolved alias: ${value}`);
  return flatPrim[key];
}

function toCssVar(dotPath) {
  return '--' + dotPath.replace(/\./g, '-');
}

// ─── 1. site/tokens.css ───────────────────────────────────────────────────────

const cssLines = [
  '/* Auto-generated — do not edit */',
  '',
  ':root {',
];
for (const [k, v] of Object.entries(flatPrim)) {
  cssLines.push(`  ${toCssVar(k)}: ${v};`);
}
cssLines.push('');
for (const [k, v] of Object.entries(flatLight)) {
  cssLines.push(`  ${toCssVar(k)}: ${resolve(v)};`);
}
cssLines.push('}', '');

fs.writeFileSync(path.join(outDir, 'tokens.css'), cssLines.join('\n'));
console.log('  tokens.css');

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// ─── 2. site/index.html ───────────────────────────────────────────────────────

function primitivesHtml() {
  return Object.entries(flatPrim)
    .filter(([, v]) => typeof v === 'string' && v.startsWith('#'))
    .map(([key, hex]) => {
      const name = key.split('.').pop();
      return `<div class="swatch">
          <div class="chip" style="background:${hex}"></div>
          <div class="swatch-info">
            <span class="swatch-name">${name}</span>
            <code class="swatch-hex">${hex}</code>
          </div>
        </div>`;
    }).join('\n        ');
}

function semanticsHtml() {
  return Object.entries(flatLight)
    .filter(([key]) => key === 'color.cta.hover')
    .map(([key, value]) => {
      const hex  = resolve(value);
      const role = key.replace(/^color\./, '');
      return `<div class="swatch">
          <div class="chip" style="background:${hex}"></div>
          <div class="swatch-info">
            <span class="swatch-name">${role}</span>
            <code class="swatch-hex">${hex}</code>
          </div>
        </div>`;
    }).join('\n        ');
}

function spacingHtml() {
  return Object.entries(flatPrim)
    .filter(([key]) => key.startsWith('space.'))
    .sort(([a], [b]) => parseInt(a.split('.').pop(), 10) - parseInt(b.split('.').pop(), 10))
    .map(([key, px]) => {
      const name = 'space-' + key.split('.').pop();
      return `<div class="space-row">
          <div class="space-bar" style="width:${px}"></div>
          <span class="space-label">${name}</span>
          <code class="space-px">${px}</code>
        </div>`;
    }).join('\n        ');
}

const TYPOGRAPHY = [
  { label: 'h2',         size: 26, weight: 600, lineHeight: 39, letterSpacing: 0, color: 'var(--color-text-heading)', sample: 'Section heading' },
  { label: 'h3',         size: 22, weight: 600, lineHeight: 34, letterSpacing: 0, color: 'var(--color-text-primary)', sample: 'Subsection heading' },
  { label: 'Body-lg',    size: 18, weight: 400, lineHeight: 31, letterSpacing: 0, color: 'var(--color-text-primary)', sample: 'The quick brown fox jumps over the lazy dog' },
  { label: 'Body-md',    size: 16, weight: 400, lineHeight: 26, letterSpacing: 0, color: 'var(--color-text-primary)', sample: 'The quick brown fox jumps over the lazy dog' },
];

function typographyHtml() {
  return TYPOGRAPHY.map(({ label, size, weight, lineHeight, letterSpacing, color, sample }) => {
    const weightName = weight === 600 ? 'SemiBold' : 'Regular';
    const specs = [`${size}px`, weightName, `${lineHeight}px leading`]
      .concat(letterSpacing ? [`${letterSpacing}px tracking`] : [])
      .join(' · ');
    const inlineStyle = [
      `font-size:${size}px`,
      `font-weight:${weight}`,
      `line-height:${lineHeight}px`,
      `color:${color}`,
      letterSpacing ? `letter-spacing:${letterSpacing}px` : '',
    ].filter(Boolean).join(';');
    return `<div class="type-row">
          <p class="type-sample" style="${inlineStyle}">${sample}</p>
          <div class="type-meta">
            <span class="type-label">${label}</span>
            <span class="type-specs">${specs}</span>
          </div>
        </div>`;
  }).join('\n        ');
}

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Own Your Impact — Design Tokens</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="tokens.css">
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      background: var(--color-bg-canvas);
      color: var(--color-text-primary);
      font-family: var(--font-family-body);
      font-size: 14px;
      line-height: 1.6;
      min-height: 100vh;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2.5rem;
    }

    header {
      padding-bottom: 1.5rem;
      margin-bottom: 3rem;
      border-bottom: 1px solid var(--color-border);
    }
    header h1 { font-size: 20px; font-weight: 700; color: var(--color-text-heading); }

    section { margin-bottom: 3.5rem; }

    h2.section-label {
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      opacity: 0.4;
      margin-bottom: 1.25rem;
    }

    /* ── Primitive swatches ─────────────────────────────────── */
    .swatches {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 12px;
    }

    .swatch {
      background: var(--color-bg-canvas);
      border: 1px solid rgba(0,0,0,0.08);
      box-shadow: 0 9px 37px rgba(129,147,180,0.15);
      border-radius: 6px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    .chip { width: 100%; height: 80px; flex-shrink: 0; }

    .swatch-info { padding: 14px 20px 20px; display: flex; flex-direction: column; gap: 3px; }
    .swatch-name { font-weight: 600; font-size: 16px; line-height: 26px; }
    .swatch-hex  { font-size: 14px; line-height: 22px; opacity: 0.5; }

    /* ── Spacing ────────────────────────────────────────────── */
    .space-row {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 0.6rem 0;
      border-bottom: 1px solid var(--color-border);
    }
    .space-bar {
      height: 12px;
      background: var(--color-accent);
      border-radius: 2px;
      flex-shrink: 0;
    }
    .space-label { font-size: 13px; font-weight: 600; width: 90px; flex-shrink: 0; }
    .space-px    { font-size: 12px; opacity: 0.5; font-family: 'Menlo', 'Consolas', monospace; }

    /* ── Typography ─────────────────────────────────────────── */
    .type-row {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 2rem;
      padding: 1.25rem 0;
      border-bottom: 1px solid var(--color-border);
    }
    .type-sample { font-family: var(--font-family-body); }
    .type-meta { flex-shrink: 0; display: flex; flex-direction: column; align-items: flex-end; gap: 2px; }
    .type-label { font-size: 12px; font-weight: 600; }
    .type-specs { font-size: 11px; opacity: 0.4; font-family: 'Menlo', 'Consolas', monospace; }

    /* ── Components ─────────────────────────────────────────── */
    .component-row {
      display: flex;
      align-items: center;
      gap: 2rem;
      padding: 1.5rem 0;
    }

    /* Button — primary pill with arrow */
    .btn-primary {
      display: inline-flex;
      align-items: center;
      gap: 16px;
      background: var(--color-text-heading);
      color: #fff;
      font-size: 16px;
      font-weight: 700;
      cursor: pointer;
      border-radius: 100px;
      padding: 6px 6px 6px 30px;
      font-family: var(--font-family-body);
      border: none;
    }
    .btn-arrow {
      background: var(--color-accent);
      display: flex;
      align-items: center;
      justify-content: center;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      flex-shrink: 0;
      font-size: 18px;
      color: #fff;
    }
    .btn-primary:hover .btn-arrow { background: var(--color-cta-hover); }

    /* Button — secondary/nav */
    .btn-nav {
      background: var(--color-cta-default);
      color: #fff;
      font-size: 12px;
      font-weight: 600;
      padding: 7px 14px;
      border-radius: 4px;
      border: none;
      font-family: var(--font-family-body);
      cursor: pointer;
      white-space: nowrap;
    }
    .btn-nav:hover { background: var(--color-cta-hover); }

    /* Heading + underline component */
    .heading-rule {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 20px;
      text-align: center;
    }
    .heading-rule h2 {
      font-size: 26px;
      font-weight: 600;
      color: var(--color-text-heading);
      line-height: 1.5;
      font-family: var(--font-family-body);
    }
    .heading-rule .rule {
      display: block;
      width: 120px;
      height: 4px;
      background: var(--color-accent);
    }

    pre {
      background: var(--color-bg-surface);
      border-radius: 6px;
      padding: 1.25rem 1.5rem;
      overflow: auto;
      max-height: 240px;
      font-size: 11px;
      line-height: 1.7;
      tab-size: 2;
      margin-top: 1rem;
    }
    code { font-family: 'Menlo', 'Consolas', monospace; }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <h1>Own Your Impact — Design Tokens</h1>
    </header>

    <section>
      <h2 class="section-label">Primitives</h2>
      <div class="swatches">
        ${primitivesHtml()}
      </div>
    </section>

    <section>
      <h2 class="section-label">Semantics</h2>
      <div class="swatches">
        ${semanticsHtml()}
      </div>
    </section>

    <section>
      <h2 class="section-label">Spacing</h2>
      <div class="space-list">
        ${spacingHtml()}
      </div>
    </section>

    <section>
      <h2 class="section-label">Typography</h2>
      <div class="type-list">
        ${typographyHtml()}
      </div>
    </section>

    <section>
      <h2 class="section-label">Components — Buttons</h2>
      <div class="component-row">
        <button class="btn-primary">Get started<span class="btn-arrow">→</span></button>
        <button class="btn-nav">Sign in</button>
      </div>
      <pre><code>${escapeHtml('<button class="btn-primary">Get started<span class="btn-arrow">→</span></button>')}</code></pre>
    </section>

    <section>
      <h2 class="section-label">Components — Heading with rule</h2>
      <div class="component-row">
        <div class="heading-rule">
          <h2>Section heading</h2>
          <span class="rule"></span>
        </div>
      </div>
      <pre><code>${escapeHtml('<div class="heading-rule">\n  <h2>Section heading</h2>\n  <span class="rule"></span>\n</div>')}</code></pre>
    </section>
  </div>
</body>
</html>`;

fs.writeFileSync(path.join(outDir, 'index.html'), html);
console.log('  index.html');

console.log('\nDone.');
