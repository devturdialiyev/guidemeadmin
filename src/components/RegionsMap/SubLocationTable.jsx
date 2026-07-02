import React from 'react';

export default function SubLocationTable({ regionName, rows }) {
  return (
    <div style={styles.card}>
      <h3 style={styles.title}>Sub-location breakdown</h3>
      <p style={styles.subtitle}>Visitor and booking distribution within {regionName}</p>

      {(!rows || rows.length === 0) ? (
        <p style={styles.empty}>No sub-location data yet for {regionName}.</p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Location</th>
              <th style={{ ...styles.th, textAlign: 'right' }}>Visitors</th>
              <th style={{ ...styles.th, textAlign: 'right' }}>Bookings</th>
              <th style={{ ...styles.th, textAlign: 'right' }}>Conversion</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.location} style={styles.tr}>
                <td style={styles.td}>{row.location}</td>
                <td style={{ ...styles.td, textAlign: 'right' }}>{row.visitors}</td>
                <td style={{ ...styles.td, textAlign: 'right' }}>{row.bookings}</td>
                <td style={{ ...styles.td, textAlign: 'right' }}>{row.conversion}%</td>
              </tr>
            ))}
          </tbody>
        </table>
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
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: 13,
  },
  th: {
    textAlign: 'left',
    fontSize: 11,
    fontWeight: 700,
    color: 'var(--ink-500)',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
    padding: '0 8px 10px',
    borderBottom: '1px solid var(--border-subtle)',
  },
  tr: {
    borderBottom: '1px solid var(--border-subtle)',
  },
  td: {
    padding: '10px 8px',
    color: 'var(--ink-900)',
  },
  empty: {
    fontSize: 13,
    color: 'var(--ink-500)',
    margin: 0,
  },
};
