import React, { useState } from 'react';
import Topbar from '../components/Topbar.jsx';
import BookingsTable from '../components/BookingsTable.jsx';
import TourPackageCard from '../components/TourPackageCard.jsx';
import { useBookings } from '../hooks/useBookings.js';
import { tourPackages, getNextPackageId, REGION_LIST } from '../data/mockData.js';

const emptyPackage = {
  name: '', region: REGION_LIST[0].id, status: 'draft',
  description: '', howToGetThere: '', duration: 4, durationUnit: 'hours',
  baseTransport: 'Public transport', basePrice: 0,
  vehicleModifiers: [
    { transport: 'Public transport', delta: 0 },
    { transport: 'Private car', delta: 0 },
    { transport: 'Minivan', delta: 0 },
  ],
  capacity: 20, placesIncluded: [{ name: '', description: '', cost: 0 }],
  serviceFee: 5, bookedThisMonth: 0,
};

export default function BookingsPage() {
  const { bookings, approve, cancel } = useBookings();
  const [packages, setPackages] = useState(tourPackages);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyPackage);

  const openNew = () => { setEditing(null); setForm({ ...emptyPackage, id: getNextPackageId() }); setShowForm(true); };
  const openEdit = (pkg) => { setEditing(pkg.id); setForm({ ...pkg }); setShowForm(true); };

  const savePackage = () => {
    if (editing) {
      setPackages((prev) => prev.map((p) => (p.id === editing ? { ...form } : p)));
    } else {
      setPackages((prev) => [...prev, { ...form }]);
    }
    setShowForm(false);
    setEditing(null);
  };

  const duplicatePackage = (pkg) => {
    const copy = { ...pkg, id: getNextPackageId(), name: `${pkg.name} (Copy)`, status: 'draft' };
    setPackages((prev) => [...prev, copy]);
  };

  const archivePackage = (pkg) => {
    setPackages((prev) => prev.map((p) => (p.id === pkg.id ? { ...p, status: 'archived' } : p)));
  };

  const updateForm = (key, val) => setForm((prev) => ({ ...prev, [key]: val }));
  const updateModifier = (idx, key, val) => {
    const mods = [...form.vehicleModifiers];
    mods[idx] = { ...mods[idx], [key]: val };
    updateForm('vehicleModifiers', mods);
  };
  const updatePlace = (idx, key, val) => {
    const places = [...form.placesIncluded];
    places[idx] = { ...places[idx], [key]: val };
    updateForm('placesIncluded', places);
  };
  const addPlace = () => updateForm('placesIncluded', [...form.placesIncluded, { name: '', description: '', cost: 0 }]);
  const removePlace = (idx) => {
    if (form.placesIncluded.length > 1) {
      updateForm('placesIncluded', form.placesIncluded.filter((_, i) => i !== idx));
    }
  };

  return (
    <div style={{ flex: 1, minWidth: 0 }}>
      <Topbar
        title="Bookings"
        subtitle="Manage reservations and tour-package catalog"
      />

      <main style={styles.main}>
        {/* ── Reservations section ── */}
        <BookingsTable bookings={bookings} onApprove={approve} onCancel={cancel} />

        {/* ── Tour Packages section ── */}
        <div style={styles.sectionHeader}>
          <div>
            <h3 style={styles.sectionTitle}>Tour Packages</h3>
            <p style={styles.sectionSub}>Create and manage tour packages available in the mobile app.</p>
          </div>
          <button onClick={openNew} style={styles.addBtn}>+ Add package</button>
        </div>

        <div style={styles.grid}>
          {packages.filter((p) => p.status !== 'archived').map((pkg) => (
            <TourPackageCard
              key={pkg.id}
              pkg={pkg}
              onEdit={openEdit}
              onDuplicate={duplicatePackage}
              onArchive={archivePackage}
            />
          ))}
        </div>

        {packages.filter((p) => p.status === 'archived').length > 0 && (
          <details style={styles.archivedSection}>
            <summary style={styles.archivedSummary}>
              Archived packages ({packages.filter((p) => p.status === 'archived').length})
            </summary>
            <div style={{ ...styles.grid, marginTop: 12 }}>
              {packages.filter((p) => p.status === 'archived').map((pkg) => (
                <TourPackageCard
                  key={pkg.id}
                  pkg={pkg}
                  onEdit={openEdit}
                  onDuplicate={duplicatePackage}
                  onArchive={archivePackage}
                />
              ))}
            </div>
          </details>
        )}
      </main>

      {/* ── Add/Edit Package Modal ── */}
      {showForm && (
        <div style={styles.overlay} onClick={() => setShowForm(false)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHead}>
              <h3 style={styles.modalTitle}>{editing ? 'Edit Package' : 'New Tour Package'}</h3>
              <button onClick={() => setShowForm(false)} style={styles.closeBtn}>✕</button>
            </div>
            <div style={styles.modalBody}>
              <div style={styles.fieldRow}>
                <div style={styles.field}>
                  <label style={styles.label}>Package name</label>
                  <input style={styles.input} value={form.name} onChange={(e) => updateForm('name', e.target.value)} />
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>Region</label>
                  <select style={styles.input} value={form.region} onChange={(e) => updateForm('region', e.target.value)}>
                    {REGION_LIST.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
                  </select>
                </div>
              </div>
              <div style={styles.fieldRow}>
                <div style={styles.field}>
                  <label style={styles.label}>Duration</label>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <input type="number" style={{ ...styles.input, flex: 1 }} value={form.duration} onChange={(e) => updateForm('duration', Number(e.target.value))} />
                    <select style={{ ...styles.input, width: 100 }} value={form.durationUnit} onChange={(e) => updateForm('durationUnit', e.target.value)}>
                      <option>hours</option>
                      <option>days</option>
                    </select>
                  </div>
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>Capacity</label>
                  <input type="number" style={styles.input} value={form.capacity} onChange={(e) => updateForm('capacity', Number(e.target.value))} />
                </div>
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Description</label>
                <textarea style={{ ...styles.input, minHeight: 60, resize: 'vertical' }} value={form.description} onChange={(e) => updateForm('description', e.target.value)} />
              </div>
              <div style={styles.field}>
                <label style={styles.label}>How to get there</label>
                <textarea style={{ ...styles.input, minHeight: 50, resize: 'vertical' }} value={form.howToGetThere} onChange={(e) => updateForm('howToGetThere', e.target.value)} />
              </div>
              <div style={styles.fieldRow}>
                <div style={styles.field}>
                  <label style={styles.label}>Base transport</label>
                  <select style={styles.input} value={form.baseTransport} onChange={(e) => updateForm('baseTransport', e.target.value)}>
                    <option>Walking</option>
                    <option>Public transport</option>
                    <option>Private car</option>
                    <option>Minivan</option>
                  </select>
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>Base price ($)</label>
                  <input type="number" style={styles.input} value={form.basePrice} onChange={(e) => updateForm('basePrice', Number(e.target.value))} />
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>Service fee ($)</label>
                  <input type="number" style={styles.input} value={form.serviceFee} onChange={(e) => updateForm('serviceFee', Number(e.target.value))} />
                </div>
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Vehicle price modifiers</label>
                {form.vehicleModifiers.map((m, i) => (
                  <div key={i} style={{ display: 'flex', gap: 6, marginTop: 6 }}>
                    <select style={styles.input} value={m.transport} onChange={(e) => updateModifier(i, 'transport', e.target.value)}>
                      <option>Walking</option>
                      <option>Public transport</option>
                      <option>Private car</option>
                      <option>Minivan</option>
                    </select>
                    <span style={{ padding: '8px 0', fontSize: 13, color: 'var(--ink-500)' }}>+$</span>
                    <input type="number" style={{ ...styles.input, width: 100 }} value={m.delta} onChange={(e) => updateModifier(i, 'delta', Number(e.target.value))} />
                  </div>
                ))}
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Places included</label>
                {form.placesIncluded.map((pl, i) => (
                  <div key={i} style={{ ...styles.placeRow, marginTop: 6 }}>
                    <input style={{ ...styles.input, flex: 2 }} placeholder="Place name" value={pl.name} onChange={(e) => updatePlace(i, 'name', e.target.value)} />
                    <input style={{ ...styles.input, flex: 3 }} placeholder="Description" value={pl.description} onChange={(e) => updatePlace(i, 'description', e.target.value)} />
                    <input type="number" style={{ ...styles.input, width: 80 }} placeholder="Cost" value={pl.cost} onChange={(e) => updatePlace(i, 'cost', Number(e.target.value))} />
                    <button onClick={() => removePlace(i)} style={styles.removeBtn}>✕</button>
                  </div>
                ))}
                <button onClick={addPlace} style={styles.addPlaceBtn}>+ Add place</button>
              </div>
            </div>
            <div style={styles.modalFoot}>
              <button onClick={() => setShowForm(false)} style={styles.cancelBtn}>Cancel</button>
              <button onClick={savePackage} style={styles.saveBtn}>
                {editing ? 'Save changes' : 'Create package'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  main: {
    padding: '24px 32px 48px',
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: 12,
  },
  sectionTitle: {
    margin: 0,
    fontSize: 15,
    fontWeight: 700,
    color: 'var(--ink-900)',
  },
  sectionSub: {
    margin: '2px 0 0',
    fontSize: 12,
    color: 'var(--ink-500)',
  },
  addBtn: {
    background: 'var(--blue-500)',
    color: '#fff',
    border: 'none',
    padding: '9px 18px',
    borderRadius: 8,
    fontSize: 13,
    fontWeight: 600,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
    gap: 16,
  },
  archivedSection: {
    background: 'var(--surface-card)',
    border: '1px solid var(--border-subtle)',
    borderRadius: 'var(--radius-lg)',
    padding: '16px 20px',
  },
  archivedSummary: {
    fontSize: 13,
    fontWeight: 600,
    color: 'var(--ink-500)',
    cursor: 'pointer',
  },
  overlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.4)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    padding: 20,
  },
  modal: {
    background: '#fff',
    borderRadius: 16,
    width: '100%',
    maxWidth: 680,
    maxHeight: '90vh',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '0 24px 64px rgba(0,0,0,0.2)',
  },
  modalHead: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 24px',
    borderBottom: '1px solid var(--border-subtle)',
  },
  modalTitle: { margin: 0, fontSize: 17, fontWeight: 700 },
  closeBtn: {
    border: 'none', background: 'transparent',
    fontSize: 18, color: 'var(--ink-500)',
  },
  modalBody: {
    padding: '20px 24px',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: 14,
  },
  modalFoot: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: 10,
    padding: '16px 24px',
    borderTop: '1px solid var(--border-subtle)',
  },
  fieldRow: {
    display: 'flex',
    gap: 12,
    flexWrap: 'wrap',
  },
  field: {
    flex: 1,
    minWidth: 160,
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  label: {
    fontSize: 12,
    fontWeight: 600,
    color: 'var(--ink-700)',
  },
  input: {
    padding: '8px 10px',
    border: '1px solid var(--border-subtle)',
    borderRadius: 8,
    fontSize: 13,
    fontFamily: 'inherit',
    background: '#fff',
    color: 'var(--ink-900)',
  },
  placeRow: {
    display: 'flex',
    gap: 6,
    alignItems: 'center',
  },
  removeBtn: {
    border: 'none',
    background: 'transparent',
    color: 'var(--danger-text)',
    fontSize: 14,
    padding: '8px 4px',
  },
  addPlaceBtn: {
    marginTop: 6,
    border: '1px dashed var(--border-subtle)',
    background: 'transparent',
    padding: '8px 12px',
    borderRadius: 8,
    fontSize: 12,
    fontWeight: 600,
    color: 'var(--blue-600)',
    width: '100%',
  },
  cancelBtn: {
    border: '1px solid var(--border-subtle)',
    background: '#fff',
    padding: '9px 18px',
    borderRadius: 8,
    fontSize: 13,
    fontWeight: 600,
    color: 'var(--ink-700)',
  },
  saveBtn: {
    border: 'none',
    background: 'var(--blue-500)',
    color: '#fff',
    padding: '9px 18px',
    borderRadius: 8,
    fontSize: 13,
    fontWeight: 600,
  },
};