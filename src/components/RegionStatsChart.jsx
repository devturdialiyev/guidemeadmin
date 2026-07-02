import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';

export default function RegionStatsChart({ regions }) {
  return (
    <div style={styles.card}>
      <div style={styles.headerRow}>
        <div>
          <h3 style={styles.title}>Tourist-attraction statistics by region</h3>
          <p style={styles.subtitle}>Visitors and active bookings, last 7 days</p>
        </div>
      </div>

      <div style={{ width: '100%', height: 240 }}>
        <ResponsiveContainer>
          <BarChart data={regions} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="var(--border-subtle)" />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 12, fill: 'var(--ink-500)' }}
              axisLine={{ stroke: 'var(--border-subtle)' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 12, fill: 'var(--ink-500)' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{ borderRadius: 8, border: '1px solid var(--border-subtle)', fontSize: 13 }}
            />
            <Bar dataKey="visitors" fill="var(--blue-500)" radius={[6, 6, 0, 0]} name="Visitors" />
            <Bar dataKey="bookings" fill="var(--navy-900)" radius={[6, 6, 0, 0]} name="Bookings" />
          </BarChart>
        </ResponsiveContainer>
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
  headerRow: {
    marginBottom: 8,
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
};
