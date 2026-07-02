import React, { useState } from 'react';
import Topbar from '../components/Topbar.jsx';
import AIRecommendationCard from '../components/AIRecommendationCard.jsx';
import StatCard from '../components/StatCard.jsx';
import {
  mostWantedRegions, interestCategories, eventInterest,
  aiRecommendations, regionItineraries, REGION_LIST, chatbotLogs,
} from '../data/mockData.js';

export default function AISuggestionsPage() {
  const [selectedRegion, setSelectedRegion] = useState('tashkent');
  const itinerary = regionItineraries[selectedRegion];

  const totalLogs = chatbotLogs.length;

  return (
    <div style={{ flex: 1, minWidth: 0 }}>
      <Topbar
        title="AI Suggestions"
        subtitle="Data-driven recommendations derived from tourist behavior and chatbot conversations"
      />

      <main style={styles.main}>
        {/* ── Travel Interest Overview ── */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Travel Interest Overview</h3>
          <p style={styles.cardSub}>Derived from {totalLogs} chatbot conversations and booking history this period.</p>

          <div style={styles.overviewGrid}>
            {/* Most-wanted regions */}
            <div style={styles.overviewCol}>
              <h4 style={styles.colTitle}>Most-wanted regions</h4>
              <div style={styles.rankedList}>
                {mostWantedRegions.map((r, i) => (
                  <div key={r.name} style={styles.rankedRow}>
                    <span style={styles.rankNum}>{i + 1}</span>
                    <div style={styles.rankedBody}>
                      <div style={styles.rankedName}>{r.name}</div>
                      <div style={styles.rankedBar}>
                        <div style={{ ...styles.rankedFill, width: `${r.pct * 2}%` }} />
                      </div>
                    </div>
                    <span style={{ ...styles.rankedPct, color: r.trend >= 0 ? 'var(--success-text)' : 'var(--danger-text)' }}>
                      {r.trend >= 0 ? '▲' : '▼'} {r.pct}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Category breakdown */}
            <div style={styles.overviewCol}>
              <h4 style={styles.colTitle}>Interest by category</h4>
              <div style={styles.catList}>
                {interestCategories.map((c) => (
                  <div key={c.name} style={styles.catRow}>
                    <div style={styles.catLabelRow}>
                      <span style={{ ...styles.catDot, background: c.color }} />
                      <span style={styles.catName}>{c.name}</span>
                    </div>
                    <span style={styles.catPct}>{c.pct}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Event interest */}
            <div style={styles.overviewCol}>
              <h4 style={styles.colTitle}>Event interest</h4>
              <div style={styles.eventList}>
                {eventInterest.map((e) => (
                  <div key={e.name} style={styles.eventRow}>
                    <span style={styles.eventName}>{e.name}</span>
                    <div style={styles.eventBar}>
                      <div style={{ ...styles.eventFill, width: `${(e.count / 28) * 100}%` }} />
                    </div>
                    <span style={styles.eventCount}>{e.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── AI Recommendations ── */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>AI Recommendations</h3>
          <p style={styles.cardSub}>Actionable suggestions based on tourist demand patterns and operational data.</p>
          <div style={styles.recGrid}>
            {aiRecommendations.map((rec) => (
              <AIRecommendationCard key={rec.id} rec={rec} />
            ))}
          </div>
        </div>

        {/* ── Region Deep-Dive ── */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Region Deep-Dive</h3>
          <p style={styles.cardSub}>AI-suggested itinerary based on popularity, logical route, and cost efficiency.</p>

          <div style={styles.selectorRow}>
            <label style={styles.selectorLabel}>Region</label>
            <select
              style={styles.regionSelect}
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
            >
              {Object.keys(regionItineraries).map((id) => {
                const r = REGION_LIST.find((rl) => rl.id === id);
                return <option key={id} value={id}>{r?.name || id}</option>;
              })}
            </select>
          </div>

          {itinerary && (
            <div style={styles.itinerary}>
              <div style={styles.itinHeader}>
                <span style={styles.itinBadge}>Suggested route</span>
                <span style={styles.itinCost}>Estimated cost: from ${itinerary.estimatedCost}/person</span>
              </div>

              <div style={styles.itinSteps}>
                {itinerary.places.map((place, i) => (
                  <div key={i} style={styles.itinStep}>
                    <div style={styles.stepNum}>{i + 1}</div>
                    <div style={styles.stepBody}>
                      <div style={styles.stepName}>{place.name}</div>
                      <p style={styles.stepReason}>{place.reason}</p>
                      <div style={styles.stepWhy}>
                        <span style={styles.stepWhyIcon}>💰</span>
                        {place.whyAttractive}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={styles.itinRationale}>
                <strong>Why this combination: </strong>
                {itinerary.rationale}
              </div>

              <div style={styles.itinActions}>
                <button style={styles.itinBtn}>Accept as draft package</button>
                <button style={styles.itinBtnSecondary}>Edit before publishing</button>
              </div>
            </div>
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
    gap: 20,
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
    margin: '2px 0 16px',
    fontSize: 12,
    color: 'var(--ink-500)',
  },
  overviewGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: 24,
  },
  overviewCol: {},
  colTitle: {
    margin: '0 0 12px',
    fontSize: 12,
    fontWeight: 700,
    color: 'var(--ink-500)',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  rankedList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  rankedRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  rankNum: {
    width: 20,
    height: 20,
    borderRadius: '50%',
    background: '#eef0f4',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 11,
    fontWeight: 700,
    color: 'var(--ink-500)',
    flexShrink: 0,
  },
  rankedBody: {
    flex: 1,
  },
  rankedName: {
    fontSize: 13,
    fontWeight: 600,
    color: 'var(--ink-900)',
    marginBottom: 3,
  },
  rankedBar: {
    height: 4,
    borderRadius: 999,
    background: '#eef0f4',
    overflow: 'hidden',
  },
  rankedFill: {
    height: '100%',
    borderRadius: 999,
    background: 'var(--blue-500)',
  },
  rankedPct: {
    fontSize: 12,
    fontWeight: 700,
    whiteSpace: 'nowrap',
  },
  catList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  catRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  catLabelRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  catDot: {
    width: 8,
    height: 8,
    borderRadius: '50%',
    flexShrink: 0,
  },
  catName: {
    fontSize: 13,
    color: 'var(--ink-700)',
  },
  catPct: {
    fontSize: 13,
    fontWeight: 700,
    color: 'var(--ink-900)',
  },
  eventList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  eventRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  eventName: {
    width: 130,
    fontSize: 13,
    color: 'var(--ink-700)',
    flexShrink: 0,
  },
  eventBar: {
    flex: 1,
    height: 6,
    borderRadius: 999,
    background: '#eef0f4',
    overflow: 'hidden',
  },
  eventFill: {
    height: '100%',
    borderRadius: 999,
    background: 'var(--blue-500)',
  },
  eventCount: {
    width: 24,
    fontSize: 12,
    fontWeight: 700,
    color: 'var(--ink-900)',
    textAlign: 'right',
  },
  recGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: 16,
  },
  selectorRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },
  selectorLabel: {
    fontSize: 13,
    fontWeight: 600,
    color: 'var(--ink-700)',
  },
  regionSelect: {
    padding: '9px 14px',
    border: '1px solid var(--border-subtle)',
    borderRadius: 10,
    fontSize: 14,
    fontWeight: 600,
    fontFamily: 'inherit',
    background: '#fff',
    color: 'var(--ink-900)',
    minWidth: 200,
  },
  itinerary: {
    background: '#f8f9fb',
    borderRadius: 12,
    padding: '20px',
  },
  itinHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    flexWrap: 'wrap',
    gap: 8,
  },
  itinBadge: {
    fontSize: 11,
    fontWeight: 700,
    color: 'var(--blue-600)',
    background: 'var(--blue-100)',
    padding: '4px 10px',
    borderRadius: 999,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  itinCost: {
    fontSize: 13,
    fontWeight: 600,
    color: 'var(--ink-700)',
  },
  itinSteps: {
    display: 'flex',
    flexDirection: 'column',
    gap: 14,
    marginBottom: 16,
  },
  itinStep: {
    display: 'flex',
    gap: 14,
  },
  stepNum: {
    width: 28,
    height: 28,
    borderRadius: '50%',
    background: 'var(--blue-500)',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 13,
    fontWeight: 700,
    flexShrink: 0,
  },
  stepBody: {
    flex: 1,
  },
  stepName: {
    fontSize: 14,
    fontWeight: 700,
    color: 'var(--ink-900)',
    marginBottom: 3,
  },
  stepReason: {
    margin: '0 0 4px',
    fontSize: 12,
    color: 'var(--ink-700)',
    lineHeight: 1.4,
  },
  stepWhy: {
    fontSize: 11,
    color: 'var(--ink-500)',
    display: 'flex',
    alignItems: 'center',
    gap: 4,
  },
  stepWhyIcon: {
    fontSize: 11,
  },
  itinRationale: {
    fontSize: 12,
    color: 'var(--ink-700)',
    lineHeight: 1.5,
    padding: '12px 16px',
    background: '#fff',
    borderRadius: 8,
    marginBottom: 16,
    borderLeft: '3px solid var(--blue-500)',
  },
  itinActions: {
    display: 'flex',
    gap: 10,
    flexWrap: 'wrap',
  },
  itinBtn: {
    border: 'none',
    background: 'var(--blue-500)',
    color: '#fff',
    padding: '10px 20px',
    borderRadius: 8,
    fontSize: 13,
    fontWeight: 600,
  },
  itinBtnSecondary: {
    border: '1px solid var(--border-subtle)',
    background: '#fff',
    color: 'var(--ink-700)',
    padding: '10px 20px',
    borderRadius: 8,
    fontSize: 13,
    fontWeight: 600,
  },
};