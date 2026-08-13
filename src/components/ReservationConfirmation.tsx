import React from 'react';
import type { Reservation } from '../types/reservation';
import { HOTEL_INFO } from '../data/mockData';
import { CheckCircle, MessageSquare, Printer, X } from 'lucide-react';

interface ReservationConfirmationProps {
  reservation: Reservation;
  onClose: () => void;
}

export const ReservationConfirmation: React.FC<ReservationConfirmationProps> = ({ reservation, onClose }) => {
  const whatsappMessage = encodeURIComponent(
    `Hola Hotel Wimbledon! Acabo de realizar una reserva desde la web:\n\n` +
    `📌 *Código:* ${reservation.code}\n` +
    `🏨 *Habitación:* ${reservation.roomName}\n` +
    `📅 *Fecha:* ${reservation.date} - ${reservation.timeSlot}\n` +
    `⏱️ *Modalidad:* ${reservation.durationText}\n` +
    `👤 *Huésped:* ${reservation.customer.fullName} (${reservation.customer.phone})\n` +
    `💰 *Monto Total:* S/ ${reservation.totalPrice.toFixed(2)}\n\n` +
    `Por favor me confirman la recepción. Gracias!`
  );

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" style={{ maxWidth: '650px' }} onClick={e => e.stopPropagation()}>
        
        {/* Header */}
        <div style={{
          backgroundColor: '#0c0e15',
          padding: '24px',
          borderBottom: '1px solid var(--border-light)',
          textAlign: 'center',
          position: 'relative'
        }}>
          <button
            onClick={onClose}
            style={{
              position: 'absolute', top: '16px', right: '16px',
              background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer'
            }}
          >
            <X size={22} />
          </button>

          <div style={{
            width: '56px', height: '56px', borderRadius: '50%',
            backgroundColor: 'rgba(37, 211, 102, 0.15)', color: '#25d366',
            display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px auto'
          }}>
            <CheckCircle size={32} />
          </div>

          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', color: '#fff', marginBottom: '4px' }}>
            ¡Reserva Registrada Exitosamente!
          </h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
            Presenta este ticket digital o tu código QR al llegar a recepción en Av. Costanera 2098.
          </p>
        </div>

        {/* Printable Ticket Area */}
        <div style={{ padding: '28px' }}>
          <div style={{
            backgroundColor: '#08090f',
            border: '1px dashed var(--accent-gold)',
            borderRadius: 'var(--radius-md)',
            padding: '24px',
            position: 'relative'
          }}>
            {/* Header Voucher Brand */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', paddingBottom: '16px' }}>
              <div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', fontWeight: 700, color: 'var(--accent-gold)' }}>
                  HOTEL WIMBLEDON
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {HOTEL_INFO.address}
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <span className="badge badge-gold" style={{ fontSize: '0.85rem' }}>
                  {reservation.code}
                </span>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  Código de Reserva
                </div>
              </div>
            </div>

            {/* QR Code and Info Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr', gap: '20px', alignItems: 'center', marginBottom: '20px' }}>
              <div style={{ backgroundColor: '#fff', padding: '8px', borderRadius: '8px', textAlign: 'center' }}>
                <img src={reservation.qrCodeUrl} alt="QR Code Reserva" style={{ width: '100%', height: 'auto', display: 'block' }} />
                <div style={{ fontSize: '0.65rem', color: '#333', fontWeight: 700, marginTop: '4px' }}>Escanear Recepción</div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.88rem' }}>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Habitación:</span>{' '}
                  <strong style={{ color: '#fff' }}>{reservation.roomName}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Fecha & Hora:</span>{' '}
                  <strong style={{ color: '#fff' }}>{reservation.date} a las {reservation.timeSlot}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Modalidad:</span>{' '}
                  <strong style={{ color: 'var(--accent-gold)' }}>{reservation.durationText}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Huésped:</span>{' '}
                  <strong style={{ color: '#fff' }}>{reservation.customer.fullName} ({reservation.customer.phone})</strong>
                </div>
              </div>
            </div>

            {/* Price Summary */}
            <div style={{ backgroundColor: '#0f121d', padding: '14px', borderRadius: '8px', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span>Tarifa Habitación:</span>
                <span>S/ {reservation.roomPrice.toFixed(2)}</span>
              </div>
              {reservation.addOnsPrice > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span>Decoración / Adicionales:</span>
                  <span>S/ {reservation.addOnsPrice.toFixed(2)}</span>
                </div>
              )}
              {reservation.menuPrice > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span>Carta Room Service:</span>
                  <span>S/ {reservation.menuPrice.toFixed(2)}</span>
                </div>
              )}
              <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '8px', marginTop: '6px', display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.05rem', color: '#fff' }}>
                <span>Total a Pagar ({reservation.paymentMethod.toUpperCase()}):</span>
                <span style={{ color: 'var(--accent-gold-hover)' }}>S/ {reservation.totalPrice.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
            <a
              href={`https://wa.me/${HOTEL_INFO.whatsapp}?text=${whatsappMessage}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp"
              style={{ flex: 1 }}
            >
              <MessageSquare size={18} /> Confirmar vía WhatsApp
            </a>

            <button onClick={handlePrint} className="btn btn-outline">
              <Printer size={18} /> Imprimir / PDF
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
