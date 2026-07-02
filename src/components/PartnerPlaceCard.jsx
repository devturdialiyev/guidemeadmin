import React from 'react';

const STATUS_STYLES = {
  active: { bg: 'var(--success-bg)', color: 'var(--success-text)' },
  'pending review': { bg: 'var(--warning-bg)', color: 'var(--warning-text)' },
  inactive: { bg: 'var(--danger-bg)', color: 'var(--danger-text)' },
};

const TYPE_ICONS = {
  Hotel: '🏨',
  Resort: '🌴',
  Restaurant: '🍽️',
  Attraction: '🏛️',
  'Cultural site': '🕌',
};

export default function PartnerPlaceCard({ place }) {
  const s = STATUS_STYLES[place.status] || STATUS_STYLES.active;

  return (
    <div style={styles.card}>
      <div style={styles.head}>
        <span style={styles.typeIcon}>{TYPE_ICONS[place.type] || '📍'}</span>
        <div style={styles.headBody}>
          <div style={styles.name}>{place.name}</div>
          <div style={styles.typeLabel}>{place.type} &middot; {place.region}</div>
        </div>
        <span style={{ ...styles.badge, background: s.bg, color: s.color }}>
          {place.status}
        </span>
      </div>
      <p style={styles.desc}>{place.description}</p>
      <div style={styles.details}>
        {place.pricePerNight != null && (
          <span style={styles.detailChip}>${place.pricePerNight}/night</span>
        )}
        {place.rooms != null && (
          <span style={styles.detailChip}>{place.rooms} rooms</span>
        )}
        {place.amenities?.slice(0, 3).map((a) => (
          <span key={a} style={styles.detailChip}>{a}</span>
        ))}
        {place.amenities?.length > 3 && (
          <span style={styles.detailChip}>+{place.amenities.length - 3}</span>
        )}
      </div>
      <div style={styles.contact}>{place.partnerContact}</div>
    </div>
  );
}

const styles = {
  card: {
    background: 'var(--surface-card)',
    border: '1px solid var(--border-subtle)',
    borderRadius: 'var(--radius-lg)',
    boxShadow: 'var(--shadow-card)',
    padding: '16px 20px',
  },
  head: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 8,
  },
  typeIcon: {
    fontSize: 20,
    width: 32,
    height: 32,
    borderRadius: '50%',
    background: '#eef0f4',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  headBody: {
    flex: 1,
  },
  name: {
    fontSize: 14,
    fontWeight: 700,
    color: 'var(--ink-900)',
  },
  typeLabel: {
    fontSize: 11,
    color: 'var(--ink-500)',
  },
  badge: {
    fontSize: 10,
    fontWeight: 700,
    padding: '3px 8px',
    borderRadius: 999,
    whiteSpace: 'nowrap',
    textTransform: 'uppercase',
  },
  desc: {
    margin: '0 0 10px',
    fontSize: 12,
    color: 'var(--ink-700)',
    lineHeight: 1.4,
  },
  details: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 5,
    marginBottom: 8,
  },
  detailChip: {
    fontSize: 10,
    fontWeight: 600,
    color: 'var(--ink-500)',
    background: '#eef0f4',
    padding: '3px 8px',
    borderRadius: 999,
  },
  contact: {
    fontSize: 11,
    color: 'var(--ink-300)',
  },
};