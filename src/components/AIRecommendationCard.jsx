import React from 'react';

const TYPE_CONFIG = {
  maximize: { icon: '📈', label: 'Maximize', color: 'var(--success-text)', bg: 'var(--success-bg)' },
  minimize: { icon: '📉', label: 'Minimize', color: 'var(--danger-text)', bg: 'var(--danger-bg)' },
  opportunity: { icon: '💡', label: 'Opportunity', color: 'var(--blue-600)', bg: 'var(--blue-100)' },
};

const CONFIDENCE_LABELS = { high: 'High confidence', medium: 'Medium confidence', low: 'Low confidence' };

export default function AIRecommendationCard({ rec }) {
  const cfg = TYPE_CONFIG[rec.type] || TYPE_CONFIG.opportunity;

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <span style={{ ...styles.typeTag, background: cfg.bg, color: cfg.color }}>
          {cfg.icon} {cfg.label}
        </span>
        <span style={styles.confidence}>{CONFIDENCE_LABELS[rec.confidence]}</span>
      </div>
      <h4 style={styles.title}>{rec.title}</h4>
      <p style={styles.desc}>{rec.description}</p>
      <div style={styles.actionRow}>
        <span style={styles.actionIcon}>➡️</span>
        <span style={styles.actionText}>{rec.action}</span>
      </div>
      <div style={styles.evidence}>{rec.evidence}</div>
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
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  typeTag: {
    fontSize: 11,
    fontWeight: 700,
    padding: '3px 10px',
    borderRadius: 999,
  },
  confidence: {
    fontSize: 10,
    color: 'var(--ink-300)',
    fontStyle: 'italic',
  },
  title: {
    margin: '0 0 6px',
    fontSize: 15,
    fontWeight: 700,
    color: 'var(--ink-900)',
  },
  desc: {
    margin: '0 0 10px',
    fontSize: 13,
    color: 'var(--ink-700)',
    lineHeight: 1.4,
  },
  actionRow: {
    display: 'flex',
    gap: 8,
    alignItems: 'flex-start',
    marginBottom: 8,
    padding: '8px 12px',
    background: '#f8f9fb',
    borderRadius: 8,
  },
  actionIcon: {
    fontSize: 13,
    flexShrink: 0,
  },
  actionText: {
    fontSize: 13,
    fontWeight: 600,
    color: 'var(--ink-900)',
    lineHeight: 1.4,
  },
  evidence: {
    fontSize: 11,
    color: 'var(--ink-300)',
    fontStyle: 'italic',
  },
};