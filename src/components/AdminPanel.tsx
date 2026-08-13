import React, { useState } from 'react';
import type { Reservation } from '../types/reservation';
import { ShieldCheck, Search, X } from 'lucide-react';

interface AdminPanelProps {
  reservations: Reservation[];
  onClose: () => void;
  onUpdateStatus: (id: string, status: 'pending' | 'paid' | 'verified') => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ reservations, onClose, onUpdateStatus }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = reservations.filter(r =>
    r.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.customer.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.roomName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" style={{ maxWidth: '900px' }} onClick={e => e.stopPropagation()}>
        
        {/* Header */}
        <div style={{
          backgroundColor: '#0a0d14',
          padding: '20px 28px',
          borderBottom: '1px solid var(--border-light)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShieldCheck size={24} color="var(--accent-gold)" />
            <div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', color: '#fff' }}>
                Panel de Control de Recepción • Hotel Wimbledon
              </h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Gestión de reservas entrantes y validación de vouchers QR
              </p>
            </div>
          </div>

          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={22} />
          </button>
        </div>

        <div style={{ padding: '24px' }}>
          
          {/* Search bar */}
          <div style={{ position: 'relative', marginBottom: '24px' }}>
            <Search size={18} color="var(--text-muted)" style={{ position: 'absolute', top: '12px', left: '14px' }} />
            <input
              type="text"
              placeholder="Buscar por código de reserva, nombre de huésped o habitación..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 14px 10px 42px',
                backgroundColor: '#080a10',
                border: '1px solid var(--border-light)',
                borderRadius: 'var(--radius-md)',
                color: '#fff',
                fontSize: '0.9rem',
                outline: 'none'
              }}
            />
          </div>

          {/* Table of Reservations */}
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)' }}>
              No se encontraron reservas registradas aún.
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-light)', color: 'var(--accent-gold)' }}>
                    <th style={{ padding: '12px 10px' }}>Código</th>
                    <th style={{ padding: '12px 10px' }}>Huésped</th>
                    <th style={{ padding: '12px 10px' }}>Habitación</th>
                    <th style={{ padding: '12px 10px' }}>Fecha/Hora</th>
                    <th style={{ padding: '12px 10px' }}>Total</th>
                    <th style={{ padding: '12px 10px' }}>Estado</th>
                    <th style={{ padding: '12px 10px' }}>Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(res => (
                    <tr key={res.id} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
                      <td style={{ padding: '12px 10px', fontWeight: 700, color: 'var(--accent-gold-hover)' }}>
                        {res.code}
                      </td>
                      <td style={{ padding: '12px 10px' }}>
                        <div><strong>{res.customer.fullName}</strong></div>
                        <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{res.customer.phone}</div>
                      </td>
                      <td style={{ padding: '12px 10px' }}>{res.roomName}</td>
                      <td style={{ padding: '12px 10px' }}>
                        {res.date} ({res.timeSlot})
                      </td>
                      <td style={{ padding: '12px 10px', fontWeight: 700 }}>
                        S/ {res.totalPrice.toFixed(2)}
                      </td>
                      <td style={{ padding: '12px 10px' }}>
                        <span className={`badge ${res.paymentStatus === 'verified' ? 'badge-gold' : res.paymentStatus === 'paid' ? 'badge-crimson' : 'badge-gold'}`}>
                          {res.paymentStatus === 'verified' ? 'EN HABITACIÓN' : res.paymentStatus === 'paid' ? 'PAGADO' : 'PENDIENTE'}
                        </span>
                      </td>
                      <td style={{ padding: '12px 10px' }}>
                        {res.paymentStatus !== 'verified' && (
                          <button
                            onClick={() => onUpdateStatus(res.id, 'verified')}
                            className="btn btn-sm btn-gold"
                            style={{ padding: '4px 10px', fontSize: '0.74rem' }}
                          >
                            Check-in (Check QR)
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
