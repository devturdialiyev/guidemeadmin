import React, { useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import OverviewPage from './pages/OverviewPage.jsx';
import BookingsPage from './pages/BookingsPage.jsx';
import RegionsPage from './pages/RegionsPage.jsx';
import AISuggestionsPage from './pages/AISuggestionsPage.jsx';

export default function App() {
  const [active, setActive] = useState('overview');

  const page = () => {
    switch (active) {
      case 'overview': return <OverviewPage />;
      case 'bookings': return <BookingsPage />;
      case 'regions': return <RegionsPage />;
      case 'ai-logs': return <AISuggestionsPage />;
      default: return <OverviewPage />;
    }
  };

  return (
    <div className="app-shell">
      <Sidebar active={active} onNavigate={setActive} />
      {page()}
    </div>
  );
}
