import React, { useState } from 'react';
import {
  LogIn,
  UserPlus,
  LogOut,
  ShieldCheck,
  UserCheck,
  AlertCircle,
} from 'lucide-react';
import { APP_INFO } from '../../data/legalData';
import { ClaimoraLogo } from '../../components/common/ClaimoraLogo';

export function AuthView({ store, onNotify, onDone }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const res =
        mode === 'register'
          ? await store.registerUser({ name, email, password })
          : await store.loginUser({ email, password });

      if (!res.ok) {
        setError(res.error);
      } else {
        onNotify?.(
          mode === 'register'
            ? `Welcome, ${res.user.name}! Account created.`
            : `Signed in as ${res.user.name}`
        );
        onDone?.();
      }
    } finally {
      setBusy(false);
    }
  };

  if (store.session && !store.session.isGuest) {
    return (
      <div style={{ maxWidth: 620, margin: '0 auto' }}>
        <div className="card" style={{ padding: 28 }}>
          <div className="card-top">
            <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
              <div className="icon-box icon-success" style={{ width: 52, height: 52 }}>
                <UserCheck size={24} />
              </div>
              <div>
                <span className="pill pill-success" style={{ marginBottom: 6 }}>
                  Signed in
                </span>
                <h2 style={{ marginBottom: 2 }}>{store.session.name}</h2>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  {store.session.email}
                </p>
              </div>
            </div>
          </div>

          <div className="callout-box">
            <strong>Local Database Storage:</strong> Your saved complaint drafts,
            bookmarks, notifications, and learning records are stored in a secure
            local database for your account on this device.
          </div>

          <div className="grid-2">
            <div
              style={{
                padding: 12,
                borderRadius: 10,
                background: 'var(--bg)',
                border: '1px solid var(--border)',
              }}
            >
              <div style={{ fontSize: '1.2rem', fontWeight: 800 }}>
                {store.savedDrafts.length}
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Saved Complaint Drafts
              </div>
            </div>
            <div
              style={{
                padding: 12,
                borderRadius: 10,
                background: 'var(--bg)',
                border: '1px solid var(--border)',
              }}
            >
              <div style={{ fontSize: '1.2rem', fontWeight: 800 }}>
                {store.savedItems.length}
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Saved Legal Bookmarks
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onDone?.()}
            >
              Back to Home
            </button>
            <button
              type="button"
              className="btn btn-outline"
              style={{ color: 'var(--danger)' }}
              onClick={() => {
                store.logoutUser();
                onNotify?.('Signed out');
              }}
            >
              <LogOut size={16} /> Sign Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 520, margin: '0 auto' }}>
      <div className="card" style={{ padding: 30 }}>
        <div style={{ textAlign: 'center', marginBottom: 8 }}>
          <div className="logo-center" style={{ marginBottom: 14 }}>
            <ClaimoraLogo size={60} />
          </div>
          <p style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--primary-text)', marginBottom: 6 }}>
            Welcome to {APP_INFO.name}
          </p>
          <h2 style={{ fontSize: '1.6rem', marginBottom: 6 }}>
            {mode === 'login' ? 'Sign in to your account' : 'Create your account'}
          </h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', maxWidth: 360, margin: '0 auto' }}>
            Save complaint drafts, bookmarks, and learning progress securely in your local database on this device.
          </p>
        </div>

        <div className="tab-row" style={{ marginBottom: 8 }}>
          <button
            type="button"
            className={`tab-pill ${mode === 'login' ? 'active' : ''}`}
            onClick={() => {
              setMode('login');
              setError('');
            }}
          >
            <LogIn size={15} /> Login
          </button>
          <button
            type="button"
            className={`tab-pill ${mode === 'register' ? 'active' : ''}`}
            onClick={() => {
              setMode('register');
              setError('');
            }}
          >
            <UserPlus size={15} /> Register
          </button>
        </div>

        {error && (
          <div
            className="callout-box"
            style={{
              borderLeftColor: 'var(--danger)',
              background: 'var(--danger-soft)',
              color: 'var(--danger)',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
            role="alert"
          >
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {mode === 'register' && (
            <div>
              <label className="field-label" htmlFor="auth-name">
                Full Name
              </label>
              <input
                id="auth-name"
                name="name"
                type="text"
                className="field-input"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                minLength={2}
                maxLength={80}
                autoComplete="name"
              />
            </div>
          )}

          <div>
            <label className="field-label" htmlFor="auth-email">
              Email Address
            </label>
            <input
              id="auth-email"
              name="email"
              type="email"
              className="field-input"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              maxLength={254}
              autoComplete="email"
              inputMode="email"
            />
          </div>

          <div>
            <label className="field-label" htmlFor="auth-password">
              Password {mode === 'register' && '(min 8 chars, include a letter & number)'}
            </label>
            <input
              id="auth-password"
              name="password"
              type="password"
              className="field-input"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={mode === 'register' ? 8 : 1}
              maxLength={128}
              autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={busy}
            style={{ marginTop: 4 }}
          >
            {mode === 'register' ? (
              <>
                <UserPlus size={16} /> Create Claimora Account
              </>
            ) : (
              <>
                <LogIn size={16} /> Sign In Securely
              </>
            )}
          </button>
        </form>

        <div
          style={{
            borderTop: '1px solid var(--border)',
            paddingTop: 14,
            marginTop: 6,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <button
            type="button"
            className="btn btn-outline"
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              try {
                await store.continueAsGuest();
                onNotify?.('Exploring Claimora as Guest');
                onDone?.();
              } finally {
                setBusy(false);
              }
            }}
          >
            <ShieldCheck size={16} /> Continue as Guest (Explore App)
          </button>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textAlign: 'center' }}>
            Passwords are securely hashed (PBKDF2-SHA256) and stored only in your local device database.
          </p>
        </div>
      </div>
    </div>
  );
}
