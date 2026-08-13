import React, { useState } from 'react';
import { ROOMS } from '../data/mockData';
import type { Room, RoomCategory, BookingMode } from '../types/reservation';
import { Bath, Flame, Waves, Sparkles, CheckCircle2, Clock, Calendar, ChevronRight } from 'lucide-react';

interface RoomCatalogProps {
  activeCategory: RoomCategory;
  activeMode: BookingMode;
  onSelectRoom: (room: Room) => void;
}

export const RoomCatalog: React.FC<RoomCatalogProps> = ({ activeCategory, onSelectRoom }) => {
  const [filter, setFilter] = useState<RoomCategory>(activeCategory || 'all');

  const filteredRooms = ROOMS.filter(room => {
    if (filter === 'all') return true;
    if (filter === 'jacuzzi') return room.hasJacuzzi;
    if (filter === 'sauna') return room.hasSauna;
    if (filter === 'ocean') return room.hasOceanView;
    if (filter === 'themed') return room.category === 'themed';
    return true;
  });

  return (
    <section id="habitaciones" style={{ padding: '80px 0', backgroundColor: 'var(--bg-main)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">Habitaciones & Suites Exclusive</span>
          <h2 className="section-title">Elige la Experiencia Perfecta para Tu Estadía</h2>
          <p className="section-desc">
            Todas nuestras habitaciones cuentan con cochera privada directa, minibar de primera y discreción total 24/7.
          </p>
        </div>

        {/* Filter Navigation Tabs */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '12px',
          flexWrap: 'wrap',
          marginBottom: '48px'
        }}>
          {[
            { id: 'all', label: 'Todas las Habitaciones' },
            { id: 'jacuzzi', label: 'Con Jacuzzi Privado', icon: Bath },
            { id: 'sauna', label: 'Con Sauna / Cámara Seca', icon: Flame },
            { id: 'ocean', label: 'Vista al Mar (Costanera)', icon: Waves },
            { id: 'themed', label: 'Temáticas (Dark Fantasies)', icon: Sparkles },
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as RoomCategory)}
                className={`btn ${isActive ? 'btn-gold' : 'btn-outline'}`}
                style={{
                  borderRadius: 'var(--radius-full)',
                  padding: '10px 20px',
                  fontSize: '0.88rem'
                }}
              >
                {Icon && <Icon size={15} />}
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Rooms Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
          gap: '32px'
        }}>
          {filteredRooms.map(room => (
            <div
              key={room.id}
              style={{
                backgroundColor: 'var(--bg-card)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border-light)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-card)',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.borderColor = 'var(--border-gold)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'var(--border-light)';
              }}
            >
              {/* Room Image Container */}
              <div style={{ position: 'relative', height: '240px', overflow: 'hidden' }}>
                <img
                  src={room.image}
                  alt={room.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease'
                  }}
                />
                <div style={{
                  position: 'absolute',
                  top: 0, left: 0, right: 0, bottom: 0,
                  background: 'linear-gradient(to top, rgba(20, 24, 36, 0.95) 0%, transparent 60%)'
                }} />

                {/* Badge Tag */}
                {room.badge && (
                  <div style={{ position: 'absolute', top: '16px', left: '16px' }}>
                    <span className="badge badge-crimson">
                      <Sparkles size={12} /> {room.badge}
                    </span>
                  </div>
                )}

                {/* Category Pill Tag */}
                <div style={{ position: 'absolute', top: '16px', right: '16px' }}>
                  <span className="badge badge-gold">
                    {room.categoryLabel}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                <h3 style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.4rem',
                  color: '#ffffff',
                  marginBottom: '10px'
                }}>
                  {room.name}
                </h3>

                <p style={{
                  fontSize: '0.88rem',
                  color: 'var(--text-muted)',
                  lineHeight: 1.5,
                  marginBottom: '20px',
                  flexGrow: 1
                }}>
                  {room.description}
                </p>

                {/* Key Features Bullet Pills */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
                  {room.features.slice(0, 4).map((feat, idx) => (
                    <span
                      key={idx}
                      style={{
                        fontSize: '0.76rem',
                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                        color: 'var(--text-main)',
                        padding: '4px 10px',
                        borderRadius: 'var(--radius-sm)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px',
                        border: '1px solid rgba(255, 255, 255, 0.08)'
                      }}
                    >
                      <CheckCircle2 size={12} color="var(--accent-gold)" />
                      {feat}
                    </span>
                  ))}
                </div>

                {/* Price Display Section */}
                <div style={{
                  backgroundColor: '#0c0e15',
                  borderRadius: 'var(--radius-md)',
                  padding: '16px',
                  marginBottom: '20px',
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.05)'
                }}>
                  <div>
                    <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Clock size={12} color="var(--accent-gold)" /> Estancia ({room.hoursLimit}h)
                    </span>
                    <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#ffffff' }}>
                      S/ {room.priceHours.toFixed(2)}
                    </div>
                  </div>

                  <div style={{ borderLeft: '1px solid rgba(255, 255, 255, 0.08)', paddingLeft: '12px' }}>
                    <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Calendar size={12} color="var(--accent-gold)" /> Noche Completa
                    </span>
                    <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent-gold-hover)' }}>
                      S/ {room.priceNight.toFixed(2)}
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <button
                  onClick={() => onSelectRoom(room)}
                  className="btn btn-primary"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  Reservar Habitación <ChevronRight size={16} />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
