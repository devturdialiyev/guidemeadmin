import React from 'react';

export default function StatCard({ label, value, delta, deltaLabel }) {
  const isPositive = typeof delta === 'number' ? delta >= 0 : null;

  return (
    <div style={styles.card}>
      <div style={styles.label}>{label}</div>
      <div style={styles.value}>{value}</div>
      {typeof delta === 'number' && (
        <div style={{ ...styles.delta, color: isPositive ? 'var(--success-text)' : 'var(--danger-text)' }}>
          {isPositive ? '▲' : '▼'} {Math.abs(delta)}% {deltaLabel}
        </div>
      )}
    </div>
  );
}

const styles = {
  card: {
    background: 'var(--surface-card)',
    border: '1px solid var(--border-subtle)',
    borderRadius: 'var(--radius-lg)',
    boxShadow: 'var(--shadow-card)',
    padding: '18px 20px',
    flex: 1,
    minWidth: 160,
  },
  label: {
    fontSize: 12,
    fontWeight: 600,
    color: 'var(--ink-500)',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  value: {
    fontSize: 28,
    fontWeight: 700,
    color: 'var(--ink-900)',
    marginTop: 6,
  },
  delta: {
    fontSize: 12,
    fontWeight: 600,
    marginTop: 6,
  },
};
