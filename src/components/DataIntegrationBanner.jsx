import React from 'react';

export default function DataIntegrationBanner() {
  return (
    <div style={styles.banner}>
      <div style={styles.iconWrap}>🗄️</div>
      <div>
        <div style={styles.eyebrow}>Data Integration</div>
        <p style={styles.body}>
          Tour-package booking counts, payment status, and AI chatbot logs from foreign
          tourists, generated within the mobile app (Poco X8 Pro), sync to this dashboard
          in real time.
        </p>
      </div>
    </div>
  );
}

const styles = {
  banner: {
    display: 'flex',
    gap: 16,
    alignItems: 'flex-start',
    background: 'var(--surface-card)',
    border: '1px solid var(--border-subtle)',
    borderRadius: 'var(--radius-lg)',
    boxShadow: 'var(--shadow-card)',
    padding: '20px 24px',
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: '50%',
    background: '#eef0f4',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 18,
    flexShrink: 0,
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: 700,
    color: 'var(--blue-600)',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 4,
  },
  body: {
    margin: 0,
    fontSize: 14,
    color: 'var(--ink-700)',
    lineHeight: 1.5,
    maxWidth: 640,
  },
};
