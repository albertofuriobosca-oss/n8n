'use client';

import { useState } from 'react';
import { BookingWizard } from '@/components/booking/BookingWizard';
import { MyReservations } from '@/components/booking/MyReservations';

export function ReservasClient() {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className="space-y-8">
      <BookingWizard onBooked={() => setRefreshKey((k) => k + 1)} />
      <MyReservations refreshKey={refreshKey} />
    </div>
  );
}
