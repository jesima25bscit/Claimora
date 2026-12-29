import React, { useEffect } from 'react';
import { PhoneCall, ExternalLink, Copy, Clock, Compass } from 'lucide-react';
import { OFFICIAL_HELPLINES, APP_HELP_GUIDE } from '../../data/legalData';
import { ActionControls } from '../../components/common/ActionControls';

export function SupportView({ store, onNotify }) {
  useEffect(() => {
    store.recordHistory({
      id: 'view-support',
      title: 'Official Consumer Helplines & Resources',
      type: 'Official Support',
      view: 'support',
      action: 'Viewed support directory',
    });
  }, []);

  const copyText = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      onNotify?.(`Copied ${label}: ${text}`);
    } catch {
      onNotify?.(`${label}: ${text}`);
    }
  };

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">Help, App Guide &amp; Official Support</h2>
          <p className="section-subtitle">
            Learn how to navigate Claimora and access verified consumer, cybercrime, and regulatory helplines.
          </p>
        </div>
      </div>

      {/* App Help & Navigation Guide (Prompt 20) */}
      <section style={{ marginBottom: 24 }}>
        <h3 style={{ marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Compass size={18} color="var(--primary-text)" /> How to Use Claimora
        </h3>
        <div className="grid-3">
          {APP_HELP_GUIDE.map((item) => (
            <div key={item.id} className="card">
              <h4>{item.title}</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <h3 style={{ marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
        <PhoneCall size={18} color="var(--accent)" /> Official Helplines &amp; Portals
      </h3>

      <div className="callout-box" style={{ marginBottom: 18 }}>
        <strong>Before You Call or File:</strong> Have your invoice/order ID,
        seller name, transaction UTR/reference number, and prior written ticket ID
        ready so officials can log your grievance quickly.
      </div>

      <div className="grid-2">
        {OFFICIAL_HELPLINES.map((help) => (
          <article key={help.id} className="card">
            <div className="card-top">
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <div className="icon-box icon-primary">
                  <PhoneCall size={20} />
                </div>
                <div>
                  <h3>{help.name}</h3>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    {help.altNumber}
                  </div>
                </div>
              </div>
              <span className="pill pill-accent">{help.number}</span>
            </div>

            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <strong>Best For:</strong> {help.bestFor}
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              <Clock size={14} /> {help.availability}
            </div>

            <div className="callout-box" style={{ borderLeftColor: 'var(--success)' }}>
              <strong>What to Keep Ready:</strong> {help.howToPrepare}
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {/^\d[\d-]+/.test(help.number) && (
                <a
                  href={`tel:${help.number.match(/^\d[\d-]+/)[0].replace(/-/g, '')}`}
                  className="btn btn-amber btn-sm"
                  style={{ textDecoration: 'none' }}
                >
                  <PhoneCall size={14} /> Call {help.number.match(/^\d[\d-]+/)[0]}
                </a>
              )}
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => copyText(help.number, 'helpline')}
              >
                <Copy size={14} /> Copy Number
              </button>
              <a
                href={help.website}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
                style={{ textDecoration: 'none' }}
              >
                Official Portal <ExternalLink size={14} />
              </a>
            </div>

            <ActionControls
              item={{
                id: help.id,
                type: 'Official Support',
                title: `${help.name} (${help.number})`,
                summary: help.bestFor,
                view: 'support',
              }}
              store={store}
              onNotify={onNotify}
              showLearned={false}
            />
          </article>
        ))}
      </div>
    </div>
  );
}
