import test from 'node:test';
import assert from 'node:assert/strict';
import { NAV_ITEMS, SIMPLE_NAV_ITEMS, MOBILE_BOTTOM_NAV } from './navigation.js';

const EXPECTED_IDS = ['dashboard', 'rights', 'categories', 'guidance', 'account'];
const EXPECTED_LABELS = ['Home', 'Legal Rights', 'Complaints', 'Guidance', 'Profile'];

test('sidebar navigation has 14 distinct destinations including articles', () => {
  assert.equal(NAV_ITEMS.length, 14);
  assert.equal(new Set(NAV_ITEMS.map((item) => item.id)).size, 14);
  assert.ok(NAV_ITEMS.some((item) => item.id === 'articles' && item.icon));
});

test('simple navigation has the five requested destinations in order', () => {
  assert.equal(SIMPLE_NAV_ITEMS.length, 5);
  assert.deepEqual(
    SIMPLE_NAV_ITEMS.map((item) => item.id),
    EXPECTED_IDS
  );
  assert.deepEqual(
    SIMPLE_NAV_ITEMS.map((item) => item.label),
    EXPECTED_LABELS
  );
});

test('simple navigation items map to distinct sidebar views with icons and descriptions', () => {
  const sidebarIds = new Set(NAV_ITEMS.map((item) => item.id));
  const seen = new Set();
  for (const item of SIMPLE_NAV_ITEMS) {
    assert.ok(sidebarIds.has(item.id), `missing view target: ${item.id}`);
    assert.ok(!seen.has(item.id), `duplicate simple nav target: ${item.id}`);
    seen.add(item.id);
    assert.ok(item.icon, `missing icon for ${item.id}`);
    assert.equal(typeof item.description, 'string');
    assert.ok(item.description.length > 0);
  }
});

test('mobile bottom navigation mirrors the simple five-item navigation', () => {
  assert.deepEqual(
    MOBILE_BOTTOM_NAV.map((item) => ({ id: item.id, label: item.label })),
    SIMPLE_NAV_ITEMS.map((item) => ({ id: item.id, label: item.label }))
  );
});
