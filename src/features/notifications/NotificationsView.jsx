import React, { useState, useMemo } from 'react';
import { Bell, CheckCheck, Trash2, CheckCircle2, X } from 'lucide-react';
import {
  NOTIFICATION_FILTERS,
  filterNotifications,
  getNotificationCounts,
  getNotificationAction,
} from '../../utils/notificationLogic';

export function NotificationsView({ store, onNotify, onNavigate }) {
  const [filter, setFilter] = useState('All');
  const counts = useMemo(
    () => getNotificationCounts(store.notifications),
    [store.notifications]
  );
  const filtered = useMemo(
    () => filterNotifications(store.notifications, filter),
    [store.notifications, filter]
  );

  const formatTime = (iso) => {
    try {
      return new Date(iso).toLocaleString([], {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return '';
    }
  };

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">Notifications &amp; Updates</h2>
          <p className="section-subtitle">
            Alerts for your saved complaint drafts, bookmarks, and important legal awareness updates.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {counts.Unread > 0 && (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                store.markAllNotificationsRead();
                onNotify?.('All notifications marked as read');
              }}
            >
              <CheckCheck size={14} /> Mark All Read ({counts.Unread})
            </button>
          )}
          {counts.All > 0 && (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                store.clearNotifications();
                onNotify?.('Notifications cleared');
              }}
            >
              <Trash2 size={14} /> Clear All
            </button>
          )}
        </div>
      </div>

      <div className="tab-row">
        {NOTIFICATION_FILTERS.map((tab) => (
          <button
            key={tab}
            type="button"
            className={`tab-pill ${filter === tab ? 'active' : ''}`}
            onClick={() => setFilter(tab)}
          >
            <Bell size={13} />
            {tab} ({counts[tab] || 0})
          </button>
        ))}
      </div>

      {store.notifications.length === 0 ? (
        <div className="card">
          <h3>No notifications</h3>
          <p style={{ color: 'var(--text-secondary)' }}>
            When you save a complaint draft, bookmark legal information, or receive an important app update, alerts will appear here.
          </p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="card">
          <h3>No {filter.toLowerCase()} alerts</h3>
          <p style={{ color: 'var(--text-secondary)' }}>
            Try another filter to see your saved-record alerts and application updates.
          </p>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => setFilter('All')}
          >
            Show All ({counts.All})
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {filtered.map((n) => {
            const action = getNotificationAction(n);
            return (
              <article
                key={n.id}
                className="card"
                style={{
                  borderLeft: n.read
                    ? '1px solid var(--border)'
                    : '4px solid var(--accent)',
                }}
              >
                <div className="card-top">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div className={`icon-box ${n.read ? 'icon-primary' : 'icon-accent'}`}>
                      <Bell size={18} />
                    </div>
                    <div>
                      <span className="pill pill-primary" style={{ marginBottom: 4 }}>
                        {n.type}
                      </span>
                      <h3>{n.title}</h3>
                    </div>
                  </div>
                  <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                    {formatTime(n.timestamp)}
                  </span>
                </div>

                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  {n.message}
                </p>

                <div className="action-bar">
                  {!n.read ? (
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => store.markNotificationRead(n.id)}
                    >
                      <CheckCircle2 size={14} /> Mark as Read
                    </button>
                  ) : (
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Read
                    </span>
                  )}
                  {action && (
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => {
                        store.markNotificationRead(n.id);
                        onNavigate?.(action.view, action.targetId);
                      }}
                    >
                      {action.label}
                    </button>
                  )}
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    aria-label={`Dismiss ${n.title}`}
                    onClick={() => store.removeNotification(n.id)}
                  >
                    <X size={14} /> Dismiss
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
