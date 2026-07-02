import React from 'react';

const STATUS_STYLES = {
  active: { bg: 'var(--success-bg)', color: 'var(--success-text)' },
  draft: { bg: 'var(--warning-bg)', color: 'var(--warning-text)' },
  archived: { bg: 'var(--danger-bg)', color: 'var(--danger-text)' },
};

export default function TourPackageCard({ pkg, onEdit, onDuplicate, onArchive }) {
  const pct = Math.round((pkg.bookedThisMonth / pkg.capacity) * 100);
  const s = STATUS_STYLES[pkg.status] || STATUS_STYLES.draft;

  return (
    <div style={styles.card}>
      <div style={styles.cover}>
        <div style={styles.coverPlaceholder}>
          {pkg.name.charAt(0)}
        </div>
        <span style={{ ...styles.badge, background: s.bg, color: s.color }}>
          {pkg.status}
        </span>
      </div>
      <div style={styles.body}>
        <div style={styles.nameRow}>
          <div style={styles.name}>{pkg.name}</div>
        </div>
        <div style={styles.meta}>{pkg.region} &middot; {pkg.duration} {pkg.durationUnit}</div>
        <div style={styles.price}>From ${pkg.basePrice}</div>
        <div style={styles.capacityRow}>
          <div style={styles.capacityBar}>
            <div style={{ ...styles.capacityFill, width: `${pct}%` }} />
          </div>
          <span style={styles.capacityLabel}>{pkg.bookedThisMonth}/{pkg.capacity} booked</span>
        </div>
      </div>
      <div style={styles.actions}>
        <button onClick={() => onEdit(pkg)} style={styles.actionBtn}>Edit</button>
        <button onClick={() => onDuplicate(pkg)} style={styles.actionBtn}>Duplicate</button>
        {pkg.status !== 'archived' && (
          <button onClick={() => onArchive(pkg)} style={{ ...styles.actionBtn, color: 'var(--danger-text)' }}>Archive</button>
        )}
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
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
  },
  cover: {
    height: 100,
    background: 'linear-gradient(135deg, var(--blue-500), var(--navy-900))',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  coverPlaceholder: {
    fontSize: 32,
    fontWeight: 700,
    color: 'rgba(255,255,255,0.3)',
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: 8,
    fontSize: 10,
    fontWeight: 700,
    padding: '3px 8px',
    borderRadius: 999,
    textTransform: 'uppercase',
  },
  body: {
    padding: '14px 16px',
    flex: 1,
  },
  nameRow: {
    marginBottom: 4,
  },
  name: {
    fontSize: 14,
    fontWeight: 700,
    color: 'var(--ink-900)',
  },
  meta: {
    fontSize: 11,
    color: 'var(--ink-500)',
    marginBottom: 8,
  },
  price: {
    fontSize: 16,
    fontWeight: 700,
    color: 'var(--blue-600)',
    marginBottom: 10,
  },
  capacityRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  capacityBar: {
    flex: 1,
    height: 5,
    borderRadius: 999,
    background: '#eef0f4',
    overflow: 'hidden',
  },
  capacityFill: {
    height: '100%',
    borderRadius: 999,
    background: 'var(--blue-500)',
    transition: 'width 0.3s ease',
  },
  capacityLabel: {
    fontSize: 10,
    color: 'var(--ink-500)',
    whiteSpace: 'nowrap',
  },
  actions: {
    display: 'flex',
    borderTop: '1px solid var(--border-subtle)',
  },
  actionBtn: {
    flex: 1,
    border: 'none',
    background: 'transparent',
    padding: '10px 8px',
    fontSize: 12,
    fontWeight: 600,
    color: 'var(--ink-700)',
    cursor: 'pointer',
  },
};