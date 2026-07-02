import React from 'react';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: '◧' },
  { id: 'bookings', label: 'Bookings', icon: '🗒' },
  { id: 'regions', label: 'Regions', icon: '⛰' },
  { id: 'ai-logs', label: 'AI Suggestions', icon: '🤖' },
];

export default function Sidebar({ active, onNavigate }) {
  return (
    <aside style={styles.sidebar}>
      <div style={styles.brandRow}>
        <div style={styles.brandIcon}>🧭</div>
        <div>
          <div style={styles.brandName}>WinX</div>
          <div style={styles.brandSub}>GuideMe Admin</div>
        </div>
      </div>

      <nav style={styles.nav}>
        {NAV_ITEMS.map((item) => {
          const isActive = item.id === active;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              style={{
                ...styles.navItem,
                ...(isActive ? styles.navItemActive : {}),
              }}
            >
              <span style={styles.navIcon}>{item.icon}</span>
              {item.label}
            </button>
          );
        })}
      </nav>

      <div style={styles.footer}>
        Uzbekistan Ministry of Tourism
        <br />
        &amp; Partner Companies
      </div>
    </aside>
  );
}

const styles = {
  sidebar: {
    width: 232,
    minHeight: '100vh',
    background: 'var(--navy-950)',
    color: '#fff',
    display: 'flex',
    flexDirection: 'column',
    padding: '24px 16px',
    flexShrink: 0,
  },
  brandRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '0 8px 28px',
  },
  brandIcon: {
    width: 36,
    height: 36,
    borderRadius: '50%',
    background: 'var(--blue-500)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 16,
  },
  brandName: {
    fontWeight: 700,
    fontSize: 16,
    lineHeight: 1.2,
  },
  brandSub: {
    fontSize: 11,
    color: 'var(--ink-300)',
  },
  nav: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    background: 'transparent',
    border: 'none',
    color: '#c7cde0',
    padding: '10px 12px',
    borderRadius: 8,
    fontSize: 14,
    fontWeight: 500,
    textAlign: 'left',
  },
  navItemActive: {
    background: 'rgba(45, 164, 240, 0.18)',
    color: '#fff',
  },
  navIcon: {
    fontSize: 14,
    width: 18,
    textAlign: 'center',
  },
  footer: {
    marginTop: 'auto',
    fontSize: 11,
    color: 'var(--ink-300)',
    lineHeight: 1.5,
    padding: '0 8px',
  },
};
