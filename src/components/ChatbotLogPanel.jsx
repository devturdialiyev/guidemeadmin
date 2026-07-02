import React from 'react';

function formatTime(iso) {
  return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function ChatbotLogPanel({ logs }) {
  return (
    <div style={styles.card}>
      <h3 style={styles.title}>GuideMe-AI chat logs</h3>
      <p style={styles.subtitle}>Latest sessions from foreign tourists in the mobile app</p>
      <div style={styles.list}>
        {logs.map((log) => (
          <div key={log.id} style={styles.row}>
            <div style={styles.avatar}>💬</div>
            <div style={styles.body}>
              <div style={styles.metaRow}>
                <span style={styles.country}>{log.touristCountry}</span>
                <span style={styles.time}>{formatTime(log.timestamp)}</span>
              </div>
              <p style={styles.message}>{log.lastMessage}</p>
              <span style={styles.intentTag}>{log.intent.replace('_', ' ')}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: 'var(--surface-card)',
    border: '1px solid var(--border-subtle)',
    borderRadius: 'var(--radius-lg)',
    boxShadow: 'var(--shadow-card)',
    padding: '20px 24px',
  },
  title: {
    margin: 0,
    fontSize: 15,
    fontWeight: 700,
    color: 'var(--ink-900)',
  },
  subtitle: {
    margin: '2px 0 14px',
    fontSize: 12,
    color: 'var(--ink-500)',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: 14,
  },
  row: {
    display: 'flex',
    gap: 12,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: '50%',
    background: 'var(--blue-100)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 14,
    flexShrink: 0,
  },
  body: {
    flex: 1,
  },
  metaRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  country: {
    fontSize: 12,
    fontWeight: 700,
    color: 'var(--ink-900)',
  },
  time: {
    fontSize: 11,
    color: 'var(--ink-300)',
  },
  message: {
    margin: '2px 0 6px',
    fontSize: 13,
    color: 'var(--ink-700)',
    lineHeight: 1.4,
  },
  intentTag: {
    fontSize: 11,
    fontWeight: 600,
    color: 'var(--blue-600)',
    background: 'var(--blue-100)',
    padding: '2px 8px',
    borderRadius: 999,
    textTransform: 'capitalize',
  },
};
