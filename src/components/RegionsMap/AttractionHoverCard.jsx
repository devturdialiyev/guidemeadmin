import React from 'react';

export default function AttractionHoverCard({ region, x, y }) {
  if (!region) return null;

  return (
    <div
      style={{
        ...styles.card,
        left: x,
        top: y,
      }}
    >
      <div style={styles.header}>
        <span style={styles.regionName}>{region.name}</span>
        <span style={styles.visitorCount}>{region.visitors.toLocaleString()} visitors</span>
      </div>
      <div style={styles.attractions}>
        {region.attractions.map((a) => (
          <div key={a.name} style={styles.attractionRow}>
            <div style={styles.photoSlot}>
              {a.photo ? (
                <img src={a.photo} alt={a.name} style={styles.photoImg} />
              ) : (
                <span style={styles.photoFallback}>{a.icon}</span>
              )}
            </div>
            <span style={styles.attractionName}>{a.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  card: {
    position: 'absolute',
    transform: 'translate(-50%, -110%)',
    background: 'var(--surface-card)',
    border: '1px solid var(--border-subtle)',
    borderRadius: 'var(--radius-md)',
    boxShadow: '0 8px 24px rgba(14, 26, 58, 0.18)',
    padding: '12px 14px',
    width: 220,
    pointerEvents: 'none',
    zIndex: 20,
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 8,
    gap: 8,
  },
  regionName: {
    fontSize: 13,
    fontWeight: 700,
    color: 'var(--ink-900)',
  },
  visitorCount: {
    fontSize: 10,
    color: 'var(--ink-500)',
    whiteSpace: 'nowrap',
  },
  attractions: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  attractionRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  photoSlot: {
    width: 36,
    height: 36,
    borderRadius: 6,
    background: 'var(--blue-100)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    flexShrink: 0,
  },
  photoImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  photoFallback: {
    fontSize: 16,
  },
  attractionName: {
    fontSize: 12,
    color: 'var(--ink-700)',
    fontWeight: 500,
  },
};
