import React, { useState } from 'react';
import Topbar from '../Topbar.jsx';
import StatCard from '../StatCard.jsx';
import UzbekistanChoropleth from './UzbekistanChoropleth.jsx';
import RegionSelect from './RegionSelect.jsx';
import SubLocationTable from './SubLocationTable.jsx';
import { regionStats, subLocations } from '../../data/regionAttractions.js';

export default function RegionsPage() {
  const [selectedId, setSelectedId] = useState(null);

  const selected = regionStats.find((r) => r.id === selectedId) ?? null;
  const selectedSlug = selected
    ? selected.name.toLowerCase().replace(/\s+/g, '-').replace('-valley', '')
    : null;
  const subRows = selectedSlug ? subLocations[selectedSlug] : null;

  return (
    <div style={{ flex: 1, minWidth: 0 }}>
      <Topbar
        title="Regions"
        subtitle="Tourist heat map — hover a region to see its top attractions, select below for details"
      />

      <main style={styles.main}>
        <UzbekistanChoropleth regionStats={regionStats} onSelectRegion={setSelectedId} />

        <div style={styles.drillSection}>
          <RegionSelect regions={regionStats} value={selectedId} onChange={setSelectedId} />

          {selected && (
            <>
              <div style={styles.statRow}>
                <StatCard label="Visitors (7d)" value={selected.visitors.toLocaleString()} delta={selected.trend} deltaLabel="vs last period" />
                <StatCard label="Bookings (7d)" value={selected.bookings} />
                <StatCard label="Top attractions" value={selected.attractions.length} />
              </div>

              <SubLocationTable regionName={selected.name} rows={subRows} />
            </>
          )}
        </div>
      </main>
    </div>
  );
}

const styles = {
  main: {
    padding: '24px 32px 48px',
    display: 'flex',
    flexDirection: 'column',
    gap: 24,
  },
  drillSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
    paddingTop: 8,
  },
  statRow: {
    display: 'flex',
    gap: 16,
    flexWrap: 'wrap',
  },
};
