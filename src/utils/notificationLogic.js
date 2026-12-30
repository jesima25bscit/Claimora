export const NOTIFICATION_FILTERS = Object.freeze([
  'All',
  'Unread',
  'Saved Records',
  'App Updates',
  'Other',
]);

export function isSavedRecordNotification(n) {
  return n?.type === 'Saved Draft' || n?.type === 'Saved Info';
}

export function isAppUpdateNotification(n) {
  return n?.type === 'App Update';
}

export function filterNotifications(items, filter = 'All') {
  const list = Array.isArray(items) ? items : [];
  switch (filter) {
    case 'Unread':
      return list.filter((n) => !n.read);
    case 'Saved Records':
      return list.filter(isSavedRecordNotification);
    case 'App Updates':
      return list.filter(isAppUpdateNotification);
    case 'Other':
      return list.filter((n) => !isSavedRecordNotification(n) && !isAppUpdateNotification(n));
    default:
      return list;
  }
}

export function getNotificationCounts(items) {
  const list = Array.isArray(items) ? items : [];
  return {
    All: list.length,
    Unread: list.filter((n) => !n.read).length,
    'Saved Records': list.filter(isSavedRecordNotification).length,
    'App Updates': list.filter(isAppUpdateNotification).length,
    Other: list.filter(
      (n) => !isSavedRecordNotification(n) && !isAppUpdateNotification(n)
    ).length,
  };
}

export function getNotificationAction(n) {
  if (!n || !n.view) return null;
  if (n.type === 'Saved Draft') {
    return { label: 'View Saved Drafts', view: 'saved', targetId: null };
  }
  if (n.type === 'Saved Info') {
    return {
      label: 'View Saved Item',
      view: n.view,
      targetId: typeof n.targetId === 'string' ? n.targetId : null,
    };
  }
  if (n.type === 'App Update') {
    return {
      label: 'See What Is New',
      view: n.view,
      targetId: typeof n.targetId === 'string' ? n.targetId : null,
    };
  }
  return null;
}

export function buildSavedInfoNotification(item, now = new Date().toISOString()) {
  const title = String(item?.title || 'Legal information').trim();
  return {
    id: `notif-save-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: 'Information Saved',
    message: `"${title}" added to your Saved library.`,
    type: 'Saved Info',
    view: item?.view || 'saved',
    targetId: typeof item?.id === 'string' ? item.id : null,
    read: false,
    timestamp: now,
  };
}

export function buildSavedDraftNotification(draft, now = new Date().toISOString()) {
  const subject = String(draft?.subject || 'Complaint draft').trim();
  const category = String(draft?.category || 'General').trim();
  return {
    id: `notif-draft-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: 'Complaint Draft Saved',
    message: `Saved "${subject}" (${category}) to your History & Saved Drafts.`,
    type: 'Saved Draft',
    view: 'saved',
    targetId: typeof draft?.id === 'string' ? draft.id : null,
    read: false,
    timestamp: now,
  };
}
