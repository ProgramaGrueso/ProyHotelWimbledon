import React from 'react';
import { HOTEL_INFO } from '../data/mockData';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="ubicacion" style={{ backgroundColor: '#05060a', borderTop: '1px solid var(--border-light)', padding: '60px 0 30px 0' }}>
      <div className="container">
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '40px', marginBottom: '40px' }}>
          
          {/* Brand Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--primary-crimson) 0%, var(--accent-gold) 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, fontFamily: 'var(--font-serif)'
              }}>
                W
              </div>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', fontWeight: 700, color: '#fff' }}>
                HOTEL WIMBLEDON
              </span>
            </div>

            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '16px' }}>
              {HOTEL_INFO.tagline}. El hotel temático y con jacuzzi más exclusivo del distrito de San Miguel, Lima.
            </p>

            <div style={{ fontSize: '0.82rem', color: 'var(--accent-gold)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Clock size={16} /> Atención Ininterrumpida 24 Horas / 365 Días
            </div>
          </div>

          {/* Contact Details */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', color: '#fff', marginBottom: '16px' }}>
              Contacto & Dirección
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <MapPin size={18} color="var(--accent-gold)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>
                  <strong style={{ color: '#fff' }}>{HOTEL_INFO.address}</strong><br />
                  {HOTEL_INFO.reference}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Phone size={18} color="var(--accent-gold)" style={{ flexShrink: 0 }} />
                <span>Central: {HOTEL_INFO.phones.join(' / ')}</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Mail size={18} color="var(--accent-gold)" style={{ flexShrink: 0 }} />
                <span>{HOTEL_INFO.email}</span>
              </div>
            </div>
          </div>

          {/* Location Map Preview */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', color: '#fff', marginBottom: '16px' }}>
              Ubicación San Miguel
            </h4>

            <div style={{
              backgroundColor: '#0d0f17',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-light)',
              padding: '16px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '0.86rem', color: '#fff', fontWeight: 600, marginBottom: '6px' }}>
                Av. Costanera 2098, San Miguel
              </div>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
                Acceso rápido con estacionamiento directo por la vía de la Costanera.
              </p>
              <a
                href="https://maps.google.com/?q=Av.+Costanera+2098,+San+Miguel,+Lima"
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline btn-sm"
                style={{ width: '100%' }}
              >
                Abrir en Google Maps
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.06)',
          paddingTop: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          fontSize: '0.8rem',
          color: 'var(--text-dim)'
        }}>
          <div>
            © {new Date().getFullYear()} Hotel Wimbledon. Todos los derechos reservados. San Miguel, Lima - Perú.
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <span>Privacidad Garantizada</span>
            <span>Estacionamiento Directo</span>
            <span>Servicio 24h</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
