import test from 'node:test';
import assert from 'node:assert/strict';
import { APP_UPDATE_NOTIFICATIONS, INITIAL_NOTIFICATIONS } from '../data/legalData.js';
import {
  NOTIFICATION_FILTERS,
  isSavedRecordNotification,
  isAppUpdateNotification,
  filterNotifications,
  getNotificationCounts,
  getNotificationAction,
  buildSavedInfoNotification,
  buildSavedDraftNotification,
} from './notificationLogic.js';

const SAMPLE = [
  { id: 'n1', type: 'Saved Draft', view: 'saved', read: false, title: 'Draft', message: 'm' },
  { id: 'n2', type: 'Saved Info', view: 'articles', targetId: 'article-legal-basics', read: true, title: 'Saved', message: 'm' },
  { id: 'n3', type: 'App Update', view: 'faq', targetId: 'faq-9', read: false, title: 'New FAQs', message: 'm' },
  { id: 'n4', type: 'Legal Reminder', read: true, title: 'Tip', message: 'm' },
];

test('important app updates are stable, actionable, and preserve initial notifications', () => {
  assert.equal(INITIAL_NOTIFICATIONS.length, 2);
  assert.ok(APP_UPDATE_NOTIFICATIONS.length >= 3);
  const allIds = new Set([...INITIAL_NOTIFICATIONS, ...APP_UPDATE_NOTIFICATIONS].map((n) => n.id));
  assert.equal(allIds.size, INITIAL_NOTIFICATIONS.length + APP_UPDATE_NOTIFICATIONS.length);
  for (const n of APP_UPDATE_NOTIFICATIONS) {
    assert.equal(n.type, 'App Update');
    assert.equal(n.read, false);
    assert.ok(n.title.length > 8);
    assert.ok(n.message.length > 30);
    assert.ok(n.view);
    assert.ok(!Number.isNaN(Date.parse(n.timestamp)));
  }
});

test('filterNotifications and getNotificationCounts cover saved records, updates, and unread', () => {
  assert.equal(filterNotifications(null).length, 0);
  assert.equal(filterNotifications(SAMPLE, 'All').length, 4);
  assert.deepEqual(filterNotifications(SAMPLE, 'Unread').map((n) => n.id), ['n1', 'n3']);
  assert.deepEqual(filterNotifications(SAMPLE, 'Saved Records').map((n) => n.id), ['n1', 'n2']);
  assert.deepEqual(filterNotifications(SAMPLE, 'App Updates').map((n) => n.id), ['n3']);
  assert.deepEqual(filterNotifications(SAMPLE, 'Other').map((n) => n.id), ['n4']);
  assert.deepEqual(getNotificationCounts(SAMPLE), {
    All: 4,
    Unread: 2,
    'Saved Records': 2,
    'App Updates': 1,
    Other: 1,
  });
  assert.deepEqual(getNotificationCounts(undefined), {
    All: 0,
    Unread: 0,
    'Saved Records': 0,
    'App Updates': 0,
    Other: 0,
  });
  assert.equal(NOTIFICATION_FILTERS.length, 5);
});

test('isSavedRecordNotification and isAppUpdateNotification handle edge inputs', () => {
  assert.equal(isSavedRecordNotification(null), false);
  assert.equal(isAppUpdateNotification({ type: 'Legal Reminder' }), false);
  assert.equal(isSavedRecordNotification({ type: 'Saved Draft' }), true);
  assert.equal(isAppUpdateNotification({ type: 'App Update' }), true);
});

test('getNotificationAction returns safe navigation targets by notification type', () => {
  assert.equal(getNotificationAction(null), null);
  assert.equal(getNotificationAction({ type: 'Saved Draft' }), null);
  assert.deepEqual(getNotificationAction(SAMPLE[0]), {
    label: 'View Saved Drafts',
    view: 'saved',
    targetId: null,
  });
  assert.deepEqual(getNotificationAction(SAMPLE[1]), {
    label: 'View Saved Item',
    view: 'articles',
    targetId: 'article-legal-basics',
  });
  assert.deepEqual(getNotificationAction(SAMPLE[2]), {
    label: 'See What Is New',
    view: 'faq',
    targetId: 'faq-9',
  });
  assert.equal(getNotificationAction(SAMPLE[3]), null);
});

test('saved-record notification builders produce complete unread alerts with safe text', () => {
  const savedInfo = buildSavedInfoNotification(
    { id: 'article-legal-basics', title: 'What Is Law?', view: 'articles' },
    '2026-12-30T00:00:00.000Z'
  );
  assert.equal(savedInfo.type, 'Saved Info');
  assert.equal(savedInfo.view, 'articles');
  assert.equal(savedInfo.targetId, 'article-legal-basics');
  assert.equal(savedInfo.read, false);
  assert.equal(savedInfo.timestamp, '2026-12-30T00:00:00.000Z');
  assert.ok(savedInfo.message.includes('What Is Law?'));
  assert.ok(!buildSavedInfoNotification(null).message.includes('undefined'));

  const savedDraft = buildSavedDraftNotification(
    { id: 'draft_1', subject: 'Defective laptop', category: 'Consumer Complaints' },
    '2026-12-30T00:00:00.000Z'
  );
  assert.equal(savedDraft.type, 'Saved Draft');
  assert.equal(savedDraft.view, 'saved');
  assert.equal(savedDraft.targetId, 'draft_1');
  assert.ok(savedDraft.message.includes('Defective laptop'));
  assert.ok(!buildSavedDraftNotification(null).message.includes('undefined'));
});
