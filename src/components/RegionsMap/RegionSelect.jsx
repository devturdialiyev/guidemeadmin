import React from 'react';

export default function RegionSelect({ regions, value, onChange }) {
  return (
    <div style={styles.wrapper}>
      <label style={styles.label} htmlFor="region-select">
        Select a region to view details
      </label>
      <select
        id="region-select"
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        style={styles.select}
      >
        <option value="" disabled>
          Choose a region…
        </option>
        {regions.map((r) => (
          <option key={r.id} value={r.id}>
            {r.name} — {r.visitors.toLocaleString()} visitors
          </option>
        ))}
      </select>
    </div>
  );
}

const styles = {
  wrapper: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
    maxWidth: 320,
  },
  label: {
    fontSize: 12,
    fontWeight: 600,
    color: 'var(--ink-500)',
  },
  select: {
    padding: '10px 12px',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--border-subtle)',
    background: 'var(--surface-card)',
    fontSize: 14,
    color: 'var(--ink-900)',
    fontWeight: 600,
  },
};
