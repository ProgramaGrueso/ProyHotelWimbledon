import { useState } from 'react';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { RoomCatalog } from './components/RoomCatalog';
import { BookingModal } from './components/BookingModal';
import { ReservationConfirmation } from './components/ReservationConfirmation';
import { RoomServiceMenu } from './components/RoomServiceMenu';
import { AdminPanel } from './components/AdminPanel';

import type { Room, BookingMode, RoomCategory, Reservation } from './types/reservation';
import { ROOMS } from './data/mockData';
import { Footer } from './components/Footer';

export function App() {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [initialBookingMode, setInitialBookingMode] = useState<BookingMode>('hours');
  const [initialDate, setInitialDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [initialTime, setInitialTime] = useState<string>('20:00');

  const [activeCategory, setActiveCategory] = useState<RoomCategory>('all');
  const [activeMode, setActiveMode] = useState<BookingMode>('hours');

  // Completed Reservation state & Admin state
  const [activeReservation, setActiveReservation] = useState<Reservation | null>(null);
  const [adminOpen, setAdminOpen] = useState<boolean>(false);
  const [allReservations, setAllReservations] = useState<Reservation[]>([]);

  // Handlers
  const handleHeroSearch = (mode: BookingMode, category: RoomCategory, date: string, timeSlot: string) => {
    setActiveMode(mode);
    setActiveCategory(category);
    setInitialBookingMode(mode);
    setInitialDate(date);
    setInitialTime(timeSlot);

    // Scroll to catalog section smooth
    const el = document.getElementById('habitaciones');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectRoom = (room: Room) => {
    setSelectedRoom(room);
  };

  const handleConfirmReservation = (res: Reservation) => {
    setAllReservations(prev => [res, ...prev]);
    setActiveReservation(res);
    setSelectedRoom(null);
  };

  const handleUpdateStatus = (id: string, status: 'pending' | 'paid' | 'verified') => {
    setAllReservations(prev => prev.map(r => r.id === id ? { ...r, paymentStatus: status } : r));
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-main)' }}>
      <Header
        onOpenAdmin={() => setAdminOpen(true)}
        onOpenSearchModal={() => setSelectedRoom(ROOMS[0])}
      />

      <main style={{ flexGrow: 1 }}>
        <HeroBanner onSearch={handleHeroSearch} />
        
        <RoomCatalog
          activeCategory={activeCategory}
          activeMode={activeMode}
          onSelectRoom={handleSelectRoom}
        />

        <RoomServiceMenu />
      </main>

      <Footer />

      {/* Booking Modal */}
      {selectedRoom && (
        <BookingModal
          room={selectedRoom}
          initialMode={initialBookingMode}
          initialDate={initialDate}
          initialTime={initialTime}
          onClose={() => setSelectedRoom(null)}
          onConfirmReservation={handleConfirmReservation}
        />
      )}

      {/* Voucher Confirmation Modal */}
      {activeReservation && (
        <ReservationConfirmation
          reservation={activeReservation}
          onClose={() => setActiveReservation(null)}
        />
      )}

      {/* Admin Reception Panel */}
      {adminOpen && (
        <AdminPanel
          reservations={allReservations}
          onClose={() => setAdminOpen(false)}
          onUpdateStatus={handleUpdateStatus}
        />
      )}
    </div>
  );
}

export default App;
