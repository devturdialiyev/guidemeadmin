import React from 'react';

export default function Topbar({ title, subtitle }) {
  return (
    <header style={styles.topbar}>
      <div>
        <h1 style={styles.title}>{title}</h1>
        {subtitle && <p style={styles.subtitle}>{subtitle}</p>}
      </div>
      <div style={styles.profile}>
        <span style={styles.bell} aria-label="Notifications">🔔</span>
        <div style={styles.avatar} />
        <div>
          <div style={styles.adminName}>Admin · MinTourism</div>
          <div style={styles.adminRole}>Back-office</div>
        </div>
      </div>
    </header>
  );
}

const styles = {
  topbar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '24px 32px',
    borderBottom: '1px solid var(--border-subtle)',
    background: 'var(--surface-card)',
  },
  title: {
    margin: 0,
    fontSize: 22,
    fontWeight: 700,
    color: 'var(--ink-900)',
  },
  subtitle: {
    margin: '4px 0 0',
    fontSize: 13,
    color: 'var(--ink-500)',
  },
  profile: {
    display: 'flex',
    alignItems: 'center',
    gap: 14,
  },
  bell: {
    fontSize: 16,
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: '50%',
    background: 'linear-gradient(135deg, var(--blue-500), var(--navy-900))',
  },
  adminName: {
    fontSize: 13,
    fontWeight: 600,
  },
  adminRole: {
    fontSize: 11,
    color: 'var(--ink-500)',
  },
};
