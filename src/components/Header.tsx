import React from 'react';
import { HOTEL_INFO } from '../data/mockData';
import { Phone, MessageSquare, ShieldCheck, MapPin, CalendarCheck } from 'lucide-react';

interface HeaderProps {
  onOpenAdmin: () => void;
  onOpenSearchModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenAdmin, onOpenSearchModal }) => {
  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      backgroundColor: 'rgba(11, 13, 19, 0.92)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
    }}>
      {/* Top Bar Contact Header */}
      <div style={{
        backgroundColor: '#07080d',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        padding: '6px 0',
        fontSize: '0.8rem',
        color: 'var(--text-muted)'
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <MapPin size={13} color="var(--accent-gold)" />
              {HOTEL_INFO.address} ({HOTEL_INFO.reference})
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <a href={`tel:${HOTEL_INFO.phones[0]}`} style={{ color: 'var(--text-main)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <Phone size={13} color="var(--accent-gold)" /> {HOTEL_INFO.phones[0]}
            </a>
            <a 
              href={`https://wa.me/${HOTEL_INFO.whatsapp}?text=Hola%20Hotel%20Wimbledon,%20quisiera%20consultar%20sobre%20reservas`} 
              target="_blank" 
              rel="noreferrer"
              style={{ color: '#25d366', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 600 }}
            >
              <MessageSquare size={13} /> WhatsApp Directo
            </a>
            <button 
              onClick={onOpenAdmin}
              style={{
                background: 'transparent',
                color: 'var(--accent-gold)',
                cursor: 'pointer',
                fontSize: '0.78rem',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                padding: '3px 8px',
                borderRadius: '4px',
                border: '1px solid rgba(192, 157, 55, 0.3)'
              }}
            >
              <ShieldCheck size={13} /> Modo Recepción
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '70px' }}>
        {/* Brand Logo */}
        <a href="#" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--primary-crimson) 0%, var(--accent-gold) 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontWeight: 800,
            fontSize: '1.4rem',
            fontFamily: 'var(--font-serif)',
            boxShadow: '0 0 15px rgba(192, 10, 39, 0.4)'
          }}>
            W
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem', fontWeight: 700, color: '#ffffff', letterSpacing: '0.5px', lineHeight: 1.1 }}>
              WIMBLEDON
            </div>
            <div style={{ fontSize: '0.68rem', letterSpacing: '2px', color: 'var(--accent-gold)', textTransform: 'uppercase', fontWeight: 600 }}>
              HOTEL & SUITES • SAN MIGUEL
            </div>
          </div>
        </a>

        {/* Navigation Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
          <a href="#habitaciones" style={{ color: 'var(--text-main)', textDecoration: 'none', fontSize: '0.92rem', fontWeight: 500, transition: 'color 0.2s' }}>
            Habitaciones & Suites
          </a>
          <a href="#room-service" style={{ color: 'var(--text-main)', textDecoration: 'none', fontSize: '0.92rem', fontWeight: 500, transition: 'color 0.2s' }}>
            Carta Room Service
          </a>
          <a href="#ubicacion" style={{ color: 'var(--text-main)', textDecoration: 'none', fontSize: '0.92rem', fontWeight: 500, transition: 'color 0.2s' }}>
            Ubicación
          </a>
        </nav>

        {/* CTA Button */}
        <div>
          <button onClick={onOpenSearchModal} className="btn btn-primary btn-sm">
            <CalendarCheck size={16} /> Reservar Ahora
          </button>
        </div>
      </div>
    </header>
  );
};
