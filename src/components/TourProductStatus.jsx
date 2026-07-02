import React from 'react';

export default function TourProductStatus({ products }) {
  return (
    <div style={styles.card}>
      <h3 style={styles.title}>Real-time booking status by tour product</h3>
      <div style={styles.list}>
        {products.map((p) => {
          const pct = Math.round((p.booked / p.capacity) * 100);
          const isFull = p.booked >= p.capacity;
          return (
            <div key={p.id} style={styles.row}>
              <div style={styles.rowHead}>
                <div>
                  <div style={styles.productName}>{p.name}</div>
                  <div style={styles.region}>{p.region}</div>
                </div>
                <span style={{ ...styles.badge, ...(isFull ? styles.badgeFull : styles.badgeOpen) }}>
                  {isFull ? 'Fully booked' : `${p.booked}/${p.capacity} booked`}
                </span>
              </div>
              <div style={styles.track}>
                <div
                  style={{
                    ...styles.fill,
                    width: `${pct}%`,
                    background: isFull ? 'var(--danger-text)' : 'var(--blue-500)',
                  }}
                />
              </div>
            </div>
          );
        })}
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
    flex: 1,
    minWidth: 0,
  },
  title: {
    margin: '0 0 14px',
    fontSize: 15,
    fontWeight: 700,
    color: 'var(--ink-900)',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: 14,
  },
  row: {},
  rowHead: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  productName: {
    fontSize: 13,
    fontWeight: 600,
    color: 'var(--ink-900)',
  },
  region: {
    fontSize: 11,
    color: 'var(--ink-500)',
  },
  badge: {
    fontSize: 11,
    fontWeight: 600,
    padding: '3px 8px',
    borderRadius: 999,
    whiteSpace: 'nowrap',
  },
  badgeOpen: {
    background: 'var(--blue-100)',
    color: 'var(--blue-600)',
  },
  badgeFull: {
    background: 'var(--danger-bg)',
    color: 'var(--danger-text)',
  },
  track: {
    height: 6,
    borderRadius: 999,
    background: '#eef0f4',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 999,
    transition: 'width 0.3s ease',
  },
};
