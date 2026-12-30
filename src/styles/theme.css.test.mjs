import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const stylesDir = fileURLToPath(new URL('.', import.meta.url));
const css = readFileSync(new URL('theme.css', import.meta.url), 'utf8');
const html = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');

const mediaBlock = (query) => {
  const start = css.indexOf(`@media ${query} {`);
  assert.notEqual(start, -1, `missing @media ${query}`);
  let depth = 0;
  for (let i = start; i < css.length; i += 1) {
    if (css[i] === '{') depth += 1;
    if (css[i] === '}') {
      depth -= 1;
      if (depth === 0) return css.slice(start, i + 1);
    }
  }
  throw new Error(`unterminated @media ${query}`);
};

test('viewport supports Android safe areas and the layout prevents horizontal overflow', () => {
  assert.match(html, /name="viewport"[\s\S]*?viewport-fit=cover/);
  assert.match(css, /html,\s*body\s*\{[^}]*overflow-x:\s*clip/);
});

test('tablet and phone breakpoint switches to drawer navigation and bottom bar', () => {
  const tablet = mediaBlock('(max-width: 1024px)');
  assert.match(tablet, /\.sidebar\s*\{[^}]*position:\s*fixed/);
  assert.match(tablet, /\.sidebar\.open\s*\{[^}]*transform:\s*translateX\(0\)/);
  assert.match(tablet, /\.mobile-menu-btn\s*\{[^}]*display:\s*grid/);
  assert.match(tablet, /\.bottom-nav\s*\{[^}]*display:\s*flex/);
  assert.match(tablet, /\.page-content\s*\{[^}]*env\(safe-area-inset-bottom\)/);
});

test('phone breakpoint stacks grids and uses zoom-safe form controls', () => {
  const phone = mediaBlock('(max-width: 768px)');
  assert.match(phone, /\.grid-3,\s*\.grid-2,\s*\.form-grid\s*\{[^}]*grid-template-columns:\s*1fr/);
  assert.match(phone, /\.search-input,\s*\.field-input,\s*\.field-textarea,\s*\.field-select\s*\{[^}]*font-size:\s*16px/);
  assert.match(phone, /\.tab-row\s*\{[^}]*overflow-x:\s*auto/);
});

test('compact phones, short landscape screens, and reduced motion are covered', () => {
  assert.match(mediaBlock('(max-width: 420px)'), /\.bottom-nav-btn/);
  assert.match(mediaBlock('(max-height: 500px) and \(orientation: landscape\)'), /\.page-content/);
  assert.match(mediaBlock('(prefers-reduced-motion: reduce)'), /animation:\s*none/);
  assert.ok(stylesDir.endsWith('src\\styles\\') || stylesDir.endsWith('src/styles/'));
});
