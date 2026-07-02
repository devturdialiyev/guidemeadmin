import React, { useMemo, useState } from 'react';
import StatusPill from './StatusPill.jsx';

const FILTERS = ['all', 'pending', 'approved', 'cancelled'];

export default function BookingsTable({ bookings, onApprove, onCancel }) {
  const [filter, setFilter] = useState('pending');

  const rows = useMemo(() => {
    if (filter === 'all') return bookings;
    return bookings.filter((b) => b.status === filter);
  }, [bookings, filter]);

  return (
    <div style={styles.card}>
      <div style={styles.headerRow}>
        <div>
          <h3 style={styles.title}>Order management</h3>
          <p style={styles.subtitle}>Approve or cancel pending reservations with a single click.</p>
        </div>
        <div style={styles.filters}>
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{ ...styles.filterBtn, ...(filter === f ? styles.filterBtnActive : {}) }}
            >
              {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div style={styles.tableWrap}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Booking</th>
              <th style={styles.th}>Tourist</th>
              <th style={styles.th}>Tour product</th>
              <th style={styles.th}>Guests</th>
              <th style={styles.th}>Amount</th>
              <th style={styles.th}>Payment</th>
              <th style={styles.th}>Status</th>
              <th style={{ ...styles.th, textAlign: 'right' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan={8} style={styles.emptyCell}>
                  No bookings in this view.
                </td>
              </tr>
            )}
            {rows.map((b) => (
              <tr key={b.id} style={styles.tr}>
                <td style={styles.td}>
                  <span style={styles.bookingId}>{b.id}</span>
                </td>
                <td style={styles.td}>
                  <div style={styles.touristName}>{b.touristName}</div>
                  <div style={styles.touristCountry}>{b.country}</div>
                </td>
                <td style={styles.td}>
                  <div>{b.tourProduct}</div>
                  <div style={styles.touristCountry}>{b.region}</div>
                </td>
                <td style={styles.td}>{b.guests}</td>
                <td style={styles.td}>${b.amount}</td>
                <td style={styles.td}>
                  <StatusPill status={b.paymentStatus} />
                </td>
                <td style={styles.td}>
                  <StatusPill status={b.status} />
                </td>
                <td style={{ ...styles.td, textAlign: 'right' }}>
                  {b.status === 'pending' ? (
                    <div style={styles.actionGroup}>
                      <button
                        onClick={() => onApprove(b.id)}
                        style={styles.approveBtn}
                        aria-label={`Approve booking ${b.id}`}
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => onCancel(b.id)}
                        style={styles.cancelBtn}
                        aria-label={`Cancel booking ${b.id}`}
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <span style={styles.muted}>—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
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
  headerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
    flexWrap: 'wrap',
    gap: 12,
  },
  title: {
    margin: 0,
    fontSize: 15,
    fontWeight: 700,
    color: 'var(--ink-900)',
  },
  subtitle: {
    margin: '2px 0 0',
    fontSize: 12,
    color: 'var(--ink-500)',
  },
  filters: {
    display: 'flex',
    gap: 6,
    background: '#f0f2f6',
    padding: 4,
    borderRadius: 10,
  },
  filterBtn: {
    border: 'none',
    background: 'transparent',
    fontSize: 12,
    fontWeight: 600,
    padding: '6px 12px',
    borderRadius: 8,
    color: 'var(--ink-500)',
  },
  filterBtnActive: {
    background: '#fff',
    color: 'var(--ink-900)',
    boxShadow: '0 1px 2px rgba(0,0,0,0.08)',
  },
  tableWrap: {
    overflowX: 'auto',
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
    padding: '0 10px 10px',
    borderBottom: '1px solid var(--border-subtle)',
  },
  tr: {
    borderBottom: '1px solid var(--border-subtle)',
  },
  td: {
    padding: '12px 10px',
    color: 'var(--ink-900)',
    verticalAlign: 'top',
  },
  bookingId: {
    fontWeight: 600,
  },
  touristName: {
    fontWeight: 600,
  },
  touristCountry: {
    fontSize: 11,
    color: 'var(--ink-500)',
  },
  actionGroup: {
    display: 'flex',
    gap: 6,
    justifyContent: 'flex-end',
  },
  approveBtn: {
    border: 'none',
    background: 'var(--blue-500)',
    color: '#fff',
    fontSize: 12,
    fontWeight: 600,
    padding: '6px 12px',
    borderRadius: 7,
  },
  cancelBtn: {
    border: '1px solid var(--border-subtle)',
    background: '#fff',
    color: 'var(--danger-text)',
    fontSize: 12,
    fontWeight: 600,
    padding: '6px 12px',
    borderRadius: 7,
  },
  muted: {
    color: 'var(--ink-300)',
  },
  emptyCell: {
    padding: '24px 10px',
    textAlign: 'center',
    color: 'var(--ink-500)',
    fontSize: 13,
  },
};
