import React from 'react';
import { Bell, CheckCheck, Trash2, CheckCircle2 } from 'lucide-react';

export function NotificationsView({ store, onNotify, onNavigate }) {
  const unreadCount = store.notifications.filter((n) => !n.read).length;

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
          {unreadCount > 0 && (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                store.markAllNotificationsRead();
                onNotify?.('All notifications marked as read');
              }}
            >
              <CheckCheck size={14} /> Mark All Read ({unreadCount})
            </button>
          )}
          {store.notifications.length > 0 && (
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

      {store.notifications.length === 0 ? (
        <div className="card">
          <h3>No notifications</h3>
          <p style={{ color: 'var(--text-secondary)' }}>
            When you save a complaint draft or bookmark legal information, alerts will appear here.
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {store.notifications.map((n) => (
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
                {n.type === 'Saved Draft' && (
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onNavigate('saved')}
                  >
                    View Saved Drafts
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
