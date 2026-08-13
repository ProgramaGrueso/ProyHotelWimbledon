import React, { useState } from 'react';
import type { BookingMode, RoomCategory } from '../types/reservation';
import { Calendar, Clock, Sparkles, Search, Shield, Car, Bath, Waves } from 'lucide-react';

interface HeroBannerProps {
  onSearch: (mode: BookingMode, category: RoomCategory, date: string, timeSlot: string) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onSearch }) => {
  const [bookingMode, setBookingMode] = useState<BookingMode>('hours');
  const [selectedCategory, setSelectedCategory] = useState<RoomCategory>('all');
  const [bookingDate, setBookingDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [timeSlot, setTimeSlot] = useState<string>('20:00');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(bookingMode, selectedCategory, bookingDate, timeSlot);
  };

  return (
    <section style={{
      position: 'relative',
      minHeight: '580px',
      display: 'flex',
      alignItems: 'center',
      padding: '60px 0',
      backgroundImage: `linear-gradient(to right, rgba(11, 13, 19, 0.94) 30%, rgba(11, 13, 19, 0.75) 100%), url('/images/jacuzzi.jpg')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      borderBottom: '1px solid var(--border-light)'
    }}>
      <div className="container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 440px', gap: '40px', alignItems: 'center' }}>
          
          {/* Left Column: Value Prop */}
          <div>
            <div className="badge badge-gold" style={{ marginBottom: '16px' }}>
              <Sparkles size={14} /> El Hotel #1 para Parejas en Lima
            </div>
            
            <h1 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '3.2rem',
              fontWeight: 800,
              color: '#ffffff',
              lineHeight: 1.15,
              marginBottom: '20px'
            }}>
              Tu Refugio Privado de <span style={{ color: 'var(--accent-gold)' }}>Lujo & Elegancia</span> en San Miguel
            </h1>

            <p style={{
              fontSize: '1.1rem',
              color: 'var(--text-muted)',
              marginBottom: '32px',
              maxWidth: '580px',
              lineHeight: 1.6
            }}>
              Habitaciones con Jacuzzi hidromasaje, Cámara seca (Sauna), decoración temática exclusiva y cochera privada directa. Reserva por horas (6h/7h) o noche completa con discreción garantizada 24/7.
            </p>

            {/* Quick Amenities Pill List */}
            <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-main)', fontSize: '0.9rem' }}>
                <Car size={18} color="var(--accent-gold)" /> Cochera Privada Directa
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-main)', fontSize: '0.9rem' }}>
                <Bath size={18} color="var(--accent-gold)" /> Jacuzzi Hidromasaje
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-main)', fontSize: '0.9rem' }}>
                <Waves size={18} color="var(--accent-gold)" /> Vista al Mar
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-main)', fontSize: '0.9rem' }}>
                <Shield size={18} color="var(--accent-gold)" /> 100% Discreción
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Quick Reservation Box */}
          <div style={{
            backgroundColor: 'var(--bg-glass)',
            backdropFilter: 'blur(16px)',
            border: '1px solid var(--border-gold)',
            borderRadius: 'var(--radius-lg)',
            padding: '28px',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.6)'
          }}>
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: '#fff', marginBottom: '4px' }}>
                Cotiza tu Estadía Instantánea
              </h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Selecciona tu fecha y modalidad preferida
              </p>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Mode Toggle Buttons */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', background: '#090b10', padding: '4px', borderRadius: 'var(--radius-md)' }}>
                <button
                  type="button"
                  onClick={() => setBookingMode('hours')}
                  style={{
                    padding: '10px',
                    borderRadius: 'var(--radius-sm)',
                    border: 'none',
                    background: bookingMode === 'hours' ? 'var(--primary-crimson)' : 'transparent',
                    color: '#fff',
                    fontWeight: 600,
                    fontSize: '0.88rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px'
                  }}
                >
                  <Clock size={15} /> Por Horas (6h/7h)
                </button>

                <button
                  type="button"
                  onClick={() => setBookingMode('night')}
                  style={{
                    padding: '10px',
                    borderRadius: 'var(--radius-sm)',
                    border: 'none',
                    background: bookingMode === 'night' ? 'var(--primary-crimson)' : 'transparent',
                    color: '#fff',
                    fontWeight: 600,
                    fontSize: '0.88rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px'
                  }}
                >
                  <Calendar size={15} /> Noche Completa
                </button>
              </div>

              {/* Room Filter Select */}
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
                  Tipo de Habitación / Amenidad
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value as RoomCategory)}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    backgroundColor: '#0f121d',
                    border: '1px solid var(--border-light)',
                    borderRadius: 'var(--radius-md)',
                    color: '#fff',
                    fontSize: '0.9rem',
                    outline: 'none'
                  }}
                >
                  <option value="all">Todas las Categorías</option>
                  <option value="jacuzzi">Con Jacuzzi Hidromasaje</option>
                  <option value="sauna">Con Cámara Seca (Sauna)</option>
                  <option value="ocean">Vista Panorámica al Mar</option>
                  <option value="themed">Temáticas (Dark Fantasies)</option>
                </select>
              </div>

              {/* Date & Time Select */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
                    Fecha
                  </label>
                  <input
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      backgroundColor: '#0f121d',
                      border: '1px solid var(--border-light)',
                      borderRadius: 'var(--radius-md)',
                      color: '#fff',
                      fontSize: '0.85rem',
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
                    Hora Estimada
                  </label>
                  <input
                    type="time"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      backgroundColor: '#0f121d',
                      border: '1px solid var(--border-light)',
                      borderRadius: 'var(--radius-md)',
                      color: '#fff',
                      fontSize: '0.85rem',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>

              {/* Search Submit */}
              <button
                type="submit"
                className="btn btn-gold btn-lg"
                style={{ width: '100%', marginTop: '8px' }}
              >
                <Search size={18} /> Ver Disponibilidad & Precios
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};
