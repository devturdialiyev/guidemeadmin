import React from 'react';

const VARIANTS = {
  pending: { bg: 'var(--warning-bg)', color: 'var(--warning-text)', label: 'Pending' },
  approved: { bg: 'var(--success-bg)', color: 'var(--success-text)', label: 'Approved' },
  cancelled: { bg: 'var(--danger-bg)', color: 'var(--danger-text)', label: 'Cancelled' },
  paid: { bg: 'var(--success-bg)', color: 'var(--success-text)', label: 'Paid' },
  failed: { bg: 'var(--danger-bg)', color: 'var(--danger-text)', label: 'Failed' },
};

export default function StatusPill({ status }) {
  const v = VARIANTS[status] ?? VARIANTS.pending;
  return (
    <span
      style={{
        display: 'inline-block',
        fontSize: 11,
        fontWeight: 600,
        padding: '3px 9px',
        borderRadius: 999,
        background: v.bg,
        color: v.color,
        textTransform: 'capitalize',
      }}
    >
      {v.label}
    </span>
  );
}
