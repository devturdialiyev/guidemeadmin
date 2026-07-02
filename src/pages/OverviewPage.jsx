import React from 'react';
import Topbar from '../components/Topbar.jsx';
import DataIntegrationBanner from '../components/DataIntegrationBanner.jsx';
import StatCard from '../components/StatCard.jsx';
import RegionStatsChart from '../components/RegionStatsChart.jsx';
import TourProductStatus from '../components/TourProductStatus.jsx';
import BookingsTable from '../components/BookingsTable.jsx';
import ChatbotLogPanel from '../components/ChatbotLogPanel.jsx';
import { regions, tourProducts, chatbotLogs, summaryStats } from '../data/mockData.js';
import { useBookings } from '../hooks/useBookings.js';

export default function OverviewPage() {
  const { bookings, approve, cancel } = useBookings();

  const pendingCount = bookings.filter((b) => b.status === 'pending').length;
  const paymentSuccessRate = Math.round(
    (bookings.filter((b) => b.paymentStatus === 'paid').length / bookings.length) * 100
  );

  return (
    <div style={{ flex: 1, minWidth: 0 }}>
      <Topbar
        title="Tourism Operations Dashboard"
        subtitle="Admin Page for the Uzbekistan Ministry of Tourism & Partner Companies"
      />
      <main style={styles.main}>
        <DataIntegrationBanner />
        <div style={styles.statRow}>
          <StatCard label="Bookings today" value={summaryStats.totalBookingsToday} delta={8.2} deltaLabel="vs yesterday" />
          <StatCard label="Pending approvals" value={pendingCount} />
          <StatCard label="Payment success rate" value={`${paymentSuccessRate}%`} delta={3.1} deltaLabel="vs last week" />
          <StatCard label="Active AI chat sessions" value={summaryStats.activeChatSessions} />
        </div>
        <div style={styles.twoCol}>
          <RegionStatsChart regions={regions} />
          <TourProductStatus products={tourProducts} />
        </div>
        <BookingsTable bookings={bookings} onApprove={approve} onCancel={cancel} />
        <ChatbotLogPanel logs={chatbotLogs} />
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
  statRow: {
    display: 'flex',
    gap: 16,
    flexWrap: 'wrap',
  },
  twoCol: {
    display: 'flex',
    gap: 20,
    flexWrap: 'wrap',
  },
};