import React, { useState } from 'react';
import Topbar from '../components/Topbar.jsx';
import StatCard from '../components/StatCard.jsx';
import PartnerPlaceCard from '../components/PartnerPlaceCard.jsx';
import { regions, regionDemandSupply, partnerPlaces, getNextPlaceId, REGION_LIST } from '../data/mockData.js';

export default function RegionsPage() {
  const [selectedRegion, setSelectedRegion] = useState('tashkent');
  const [places, setPlaces] = useState(partnerPlaces);
  const [showForm, setShowForm] = useState(false);
  const [placeForm, setPlaceForm] = useState({
    name: '', region: selectedRegion, type: 'Hotel',
    description: '', pricePerNight: 0, rooms: null,
    amenities: '', partnerContact: '', status: 'pending review',
  });

  const region = regions.find((r) => r.id === selectedRegion);
  const demandSupply = regionDemandSupply.find((d) => d.regionId === selectedRegion);
  const filteredPlaces = places.filter((p) => p.region === region?.name);

  const resetForm = () => {
    setPlaceForm({
      name: '', region: selectedRegion, type: 'Hotel',
      description: '', pricePerNight: 0, rooms: null,
      amenities: '', partnerContact: '', status: 'pending review',
    });
  };

  const addPlace = () => {
    const newPlace = {
      ...placeForm,
      id: getNextPlaceId(),
      amenities: placeForm.amenities.split(',').map((a) => a.trim()).filter(Boolean),
      coordinates: null,
    };
    setPlaces((prev) => [...prev, newPlace]);
    setShowForm(false);
    resetForm();
  };

  const gapLabel = demandSupply
    ? demandSupply.gap > 0
      ? `Demand exceeds capacity by ${demandSupply.gap}`
      : demandSupply.gap < 0
        ? `${Math.abs(demandSupply.gap)} open spots available`
        : 'Balanced'
    : '';

  return (
    <div style={{ flex: 1, minWidth: 0 }}>
      <Topbar title="Regions" subtitle="Tourist heat map — hover any region to see its top places" />

      <main style={styles.main}>
        {/* ── Region selector + detail section ── */}
        <div style={styles.divider}>
          <span style={styles.dividerLine} />
          <span style={styles.dividerLabel}>Region Details</span>
          <span style={styles.dividerLine} />
        </div>

        <div style={styles.selectorRow}>
          <label style={styles.selectorLabel}>Select a region to explore</label>
          <select
            style={styles.regionSelect}
            value={selectedRegion}
            onChange={(e) => { setSelectedRegion(e.target.value); setShowForm(false); }}
          >
            {REGION_LIST.map((r) => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </select>
        </div>

        {region && (
          <>
            {/* ── Overview stat cards ── */}
            <div style={styles.statRow}>
              <StatCard label="Visitors (7d)" value={region.visitors.toLocaleString()} delta={region.trend} deltaLabel="vs last period" />
              <StatCard label="Bookings (7d)" value={region.bookings} />
              <StatCard label="Demand vs supply" value={gapLabel} />
              <StatCard label="Sub-locations" value={region.subLocations.length} />
            </div>

            {/* ── Top places with photo cards ── */}
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>Most visited places in {region.name}</h3>
              <p style={styles.cardSub}>Ranked by visitor count over the last 7 days</p>
              <div style={styles.topPlacesGrid}>
                {[...region.subLocations]
                  .sort((a, b) => b.visitors - a.visitors)
                  .map((sl, i) => (
                    <div key={sl.name} style={styles.topPlaceCard}>
                      <div style={styles.topPlacePhoto}>
                        <span style={styles.topPlaceRank}>#{i + 1}</span>
                      </div>
                      <div style={styles.topPlaceBody}>
                        <div style={styles.topPlaceName}>{sl.name}</div>
                        <div style={styles.topPlaceStats}>
                          <span>{sl.visitors.toLocaleString()} visitors</span>
                          <span> &middot; </span>
                          <span>{sl.bookings} bookings</span>
                        </div>
                        <div style={styles.topPlaceBar}>
                          <div
                            style={{
                              ...styles.topPlaceFill,
                              width: `${(sl.visitors / region.subLocations[0].visitors) * 100}%`,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* ── Partner Places section ── */}
            <div style={styles.sectionHeader}>
              <div>
                <h3 style={styles.cardTitle}>Partner Places in {region.name}</h3>
                <p style={styles.cardSub}>Hotels, resorts, and attractions managed in this region.</p>
              </div>
              <button onClick={() => { resetForm(); setShowForm(true); }} style={styles.addBtn}>+ Add place</button>
            </div>

            <div style={styles.placesGrid}>
              {filteredPlaces.length === 0 && (
                <div style={styles.empty}>No partner places in this region yet. Add one!</div>
              )}
              {filteredPlaces.map((pl) => (
                <PartnerPlaceCard key={pl.id} place={pl} />
              ))}
            </div>
          </>
        )}

        {/* ── Add Place Modal ── */}
        {showForm && (
          <div style={styles.overlay} onClick={() => setShowForm(false)}>
            <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
              <div style={styles.modalHead}>
                <h3 style={styles.modalTitle}>Add Partner Place</h3>
                <button onClick={() => setShowForm(false)} style={styles.closeBtn}>✕</button>
              </div>
              <div style={styles.modalBody}>
                <div style={styles.fieldRow}>
                  <div style={styles.field}>
                    <label style={styles.label}>Place name</label>
                    <input style={styles.input} value={placeForm.name} onChange={(e) => setPlaceForm({ ...placeForm, name: e.target.value })} />
                  </div>
                  <div style={styles.field}>
                    <label style={styles.label}>Type</label>
                    <select style={styles.input} value={placeForm.type} onChange={(e) => setPlaceForm({ ...placeForm, type: e.target.value })}>
                      <option>Hotel</option><option>Resort</option><option>Restaurant</option><option>Attraction</option><option>Cultural site</option>
                    </select>
                  </div>
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>Description</label>
                  <textarea style={{ ...styles.input, minHeight: 60, resize: 'vertical' }} value={placeForm.description} onChange={(e) => setPlaceForm({ ...placeForm, description: e.target.value })} />
                </div>
                <div style={styles.fieldRow}>
                  <div style={styles.field}>
                    <label style={styles.label}>Price per night ($)</label>
                    <input type="number" style={styles.input} value={placeForm.pricePerNight} onChange={(e) => setPlaceForm({ ...placeForm, pricePerNight: Number(e.target.value) })} />
                  </div>
                  <div style={styles.field}>
                    <label style={styles.label}>Rooms / capacity</label>
                    <input type="number" style={styles.input} value={placeForm.rooms ?? ''} onChange={(e) => setPlaceForm({ ...placeForm, rooms: e.target.value ? Number(e.target.value) : null })} />
                  </div>
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>Amenities (comma-separated)</label>
                  <input style={styles.input} value={placeForm.amenities} onChange={(e) => setPlaceForm({ ...placeForm, amenities: e.target.value })} placeholder="Pool, Free Wi-Fi, Restaurant..." />
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>Partner contact</label>
                  <input style={styles.input} value={placeForm.partnerContact} onChange={(e) => setPlaceForm({ ...placeForm, partnerContact: e.target.value })} />
                </div>
              </div>
              <div style={styles.modalFoot}>
                <button onClick={() => setShowForm(false)} style={styles.cancelBtn}>Cancel</button>
                <button onClick={addPlace} style={styles.saveBtn}>Add place</button>
              </div>
            </div>
          </div>
        )}
      </main>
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
  divider: {
    display: 'flex',
    alignItems: 'center',
    gap: 14,
    margin: '8px 0 4px',
  },
  dividerLine: {
    flex: 1,
    height: 1,
    background: 'var(--border-subtle)',
  },
  dividerLabel: {
    fontSize: 11,
    fontWeight: 700,
    color: 'var(--ink-500)',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    whiteSpace: 'nowrap',
  },
  selectorRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    flexWrap: 'wrap',
  },
  selectorLabel: {
    fontSize: 14,
    fontWeight: 600,
    color: 'var(--ink-700)',
  },
  regionSelect: {
    padding: '10px 16px',
    border: '1px solid var(--border-subtle)',
    borderRadius: 10,
    fontSize: 15,
    fontWeight: 600,
    fontFamily: 'inherit',
    background: 'var(--surface-card)',
    color: 'var(--ink-900)',
    minWidth: 220,
    boxShadow: 'var(--shadow-card)',
  },
  statRow: {
    display: 'flex',
    gap: 16,
    flexWrap: 'wrap',
  },
  card: {
    background: 'var(--surface-card)',
    border: '1px solid var(--border-subtle)',
    borderRadius: 'var(--radius-lg)',
    boxShadow: 'var(--shadow-card)',
    padding: '20px 24px',
  },
  cardTitle: {
    margin: 0,
    fontSize: 15,
    fontWeight: 700,
    color: 'var(--ink-900)',
  },
  cardSub: {
    margin: '2px 0 14px',
    fontSize: 12,
    color: 'var(--ink-500)',
  },
  topPlacesGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  topPlaceCard: {
    display: 'flex',
    gap: 14,
    alignItems: 'center',
    padding: '10px 14px',
    background: '#f8f9fb',
    borderRadius: 10,
    transition: 'background 0.15s',
  },
  topPlacePhoto: {
    width: 48,
    height: 48,
    borderRadius: 10,
    background: 'linear-gradient(135deg, var(--blue-500), var(--navy-900))',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    position: 'relative',
  },
  topPlaceRank: {
    fontSize: 16,
    fontWeight: 700,
    color: 'rgba(255,255,255,0.8)',
  },
  topPlaceBody: {
    flex: 1,
  },
  topPlaceName: {
    fontSize: 14,
    fontWeight: 700,
    color: 'var(--ink-900)',
    marginBottom: 2,
  },
  topPlaceStats: {
    fontSize: 11,
    color: 'var(--ink-500)',
    marginBottom: 6,
  },
  topPlaceBar: {
    height: 4,
    borderRadius: 999,
    background: '#eef0f4',
    overflow: 'hidden',
  },
  topPlaceFill: {
    height: '100%',
    borderRadius: 999,
    background: 'var(--blue-500)',
    transition: 'width 0.3s ease',
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: 12,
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
  placesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: 16,
  },
  empty: {
    padding: '32px',
    textAlign: 'center',
    color: 'var(--ink-500)',
    fontSize: 13,
    background: 'var(--surface-card)',
    border: '1px dashed var(--border-subtle)',
    borderRadius: 'var(--radius-lg)',
  },
  overlay: {
    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    zIndex: 1000, padding: 20,
  },
  modal: {
    background: '#fff', borderRadius: 16, width: '100%', maxWidth: 560,
    maxHeight: '90vh', display: 'flex', flexDirection: 'column',
    boxShadow: '0 24px 64px rgba(0,0,0,0.2)',
  },
  modalHead: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: '20px 24px', borderBottom: '1px solid var(--border-subtle)',
  },
  modalTitle: { margin: 0, fontSize: 17, fontWeight: 700 },
  closeBtn: { border: 'none', background: 'transparent', fontSize: 18, color: 'var(--ink-500)' },
  modalBody: {
    padding: '20px 24px', overflowY: 'auto',
    display: 'flex', flexDirection: 'column', gap: 14,
  },
  modalFoot: {
    display: 'flex', justifyContent: 'flex-end', gap: 10,
    padding: '16px 24px', borderTop: '1px solid var(--border-subtle)',
  },
  fieldRow: { display: 'flex', gap: 12, flexWrap: 'wrap' },
  field: { flex: 1, minWidth: 160, display: 'flex', flexDirection: 'column', gap: 4 },
  label: { fontSize: 12, fontWeight: 600, color: 'var(--ink-700)' },
  input: {
    padding: '8px 10px', border: '1px solid var(--border-subtle)', borderRadius: 8,
    fontSize: 13, fontFamily: 'inherit', background: '#fff', color: 'var(--ink-900)',
  },
  cancelBtn: {
    border: '1px solid var(--border-subtle)', background: '#fff',
    padding: '9px 18px', borderRadius: 8, fontSize: 13, fontWeight: 600, color: 'var(--ink-700)',
  },
  saveBtn: {
    border: 'none', background: 'var(--blue-500)', color: '#fff',
    padding: '9px 18px', borderRadius: 8, fontSize: 13, fontWeight: 600,
  },
};