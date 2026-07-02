import { useCallback, useState } from 'react';
import { bookings as initialBookings } from '../data/mockData.js';

export function useBookings() {
  const [bookings, setBookings] = useState(initialBookings);
  const [lastAction, setLastAction] = useState(null);

  const updateStatus = useCallback((id, status) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status } : b))
    );
    setLastAction({ id, status, at: Date.now() });
    // In production: PATCH /api/bookings/:id { status }
    // optimistic update above; roll back on request failure.
  }, []);

  const approve = useCallback((id) => updateStatus(id, 'approved'), [updateStatus]);
  const cancel = useCallback((id) => updateStatus(id, 'cancelled'), [updateStatus]);

  return { bookings, approve, cancel, lastAction };
}
