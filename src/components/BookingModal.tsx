import React, { useState } from 'react';
import type { Room, BookingMode, Reservation, CustomerData } from '../types/reservation';
import { ADD_ON_SERVICES, MENU_ITEMS } from '../data/mockData';
import { X, Calendar, Clock, Heart, Utensils, CreditCard, QrCode, CheckCircle2, User, ArrowRight, ArrowLeft } from 'lucide-react';

interface BookingModalProps {
  room: Room;
  initialMode?: BookingMode;
  initialDate?: string;
  initialTime?: string;
  onClose: () => void;
  onConfirmReservation: (reservation: Reservation) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  room,
  initialMode = 'hours',
  initialDate = new Date().toISOString().split('T')[0],
  initialTime = '20:00',
  onClose,
  onConfirmReservation
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [bookingMode, setBookingMode] = useState<BookingMode>(initialMode);
  const [bookingDate, setBookingDate] = useState<string>(initialDate);
  const [timeSlot, setTimeSlot] = useState<string>(initialTime);

  // Selected Addons & Menu
  const [selectedAddOns, setSelectedAddOns] = useState<{ [id: string]: number }>({});
  const [selectedMenuItems, setSelectedMenuItems] = useState<{ [id: string]: number }>({});

  // Customer Data
  const [customer, setCustomer] = useState<CustomerData>({
    fullName: '',
    documentNumber: '',
    email: '',
    phone: '',
    specialRequests: ''
  });

  // Payment Method
  const [paymentMethod, setPaymentMethod] = useState<'yape_plin' | 'card' | 'reception'>('yape_plin');

  // Calculations
  const roomPrice = bookingMode === 'hours' ? room.priceHours : room.priceNight;
  
  const addOnsPrice = Object.entries(selectedAddOns).reduce((acc, [id, qty]) => {
    const addon = ADD_ON_SERVICES.find(a => a.id === id);
    return acc + (addon ? addon.price * qty : 0);
  }, 0);

  const menuPrice = Object.entries(selectedMenuItems).reduce((acc, [id, qty]) => {
    const item = MENU_ITEMS.find(m => m.id === id);
    return acc + (item ? item.price * qty : 0);
  }, 0);

  const totalPrice = roomPrice + addOnsPrice + menuPrice;

  // Handlers
  const toggleAddOn = (id: string) => {
    setSelectedAddOns(prev => ({
      ...prev,
      [id]: prev[id] ? 0 : 1
    }));
  };

  const updateMenuQty = (id: string, delta: number) => {
    setSelectedMenuItems(prev => {
      const current = prev[id] || 0;
      const next = Math.max(0, current + delta);
      return { ...prev, [id]: next };
    });
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!customer.fullName || !customer.phone) {
      alert('Por favor ingrese su nombre y teléfono para la reserva.');
      return;
    }

    const randomCode = 'WIMB-' + Math.floor(100000 + Math.random() * 900000);
    const durationText = bookingMode === 'hours' ? `${room.hoursLimit} Horas` : 'Noche Completa (Hasta las 12:00 PM del día siguiente)';

    const formattedAddOns = Object.entries(selectedAddOns)
      .filter(([_, qty]) => qty > 0)
      .map(([id, qty]) => ({
        addOn: ADD_ON_SERVICES.find(a => a.id === id)!,
        quantity: qty
      }));

    const formattedMenuItems = Object.entries(selectedMenuItems)
      .filter(([_, qty]) => qty > 0)
      .map(([id, qty]) => ({
        item: MENU_ITEMS.find(m => m.id === id)!,
        quantity: qty
      }));

    const newReservation: Reservation = {
      id: 'res-' + Date.now(),
      code: randomCode,
      roomId: room.id,
      roomName: room.name,
      roomImage: room.image,
      bookingMode,
      date: bookingDate,
      timeSlot,
      durationText,
      customer,
      selectedAddOns: formattedAddOns,
      selectedMenuItems: formattedMenuItems,
      roomPrice,
      addOnsPrice,
      menuPrice,
      totalPrice,
      paymentMethod,
      paymentStatus: paymentMethod === 'reception' ? 'pending' : 'paid',
      createdAt: new Date().toISOString(),
      qrCodeUrl: `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(randomCode + '|' + room.name + '|' + customer.fullName)}`
    };

    onConfirmReservation(newReservation);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={e => e.stopPropagation()}>
        
        {/* Header */}
        <div style={{
          padding: '20px 28px',
          borderBottom: '1px solid var(--border-light)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: '#0c0e15'
        }}>
          <div>
            <div style={{ fontSize: '0.78rem', color: 'var(--accent-gold)', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600 }}>
              Reserva en Línea • Hotel Wimbledon
            </div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: '#fff' }}>
              {room.name}
            </h3>
          </div>

          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              padding: '6px'
            }}
          >
            <X size={22} />
          </button>
        </div>

        {/* Step Indicator Bar */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          borderBottom: '1px solid var(--border-light)',
          backgroundColor: '#07090e',
          fontSize: '0.84rem'
        }}>
          <div style={{
            padding: '12px',
            textAlign: 'center',
            borderBottom: step === 1 ? '2px solid var(--primary-crimson)' : 'none',
            color: step === 1 ? '#fff' : 'var(--text-muted)',
            fontWeight: step === 1 ? 600 : 400
          }}>
            1. Fecha & Duración
          </div>
          <div style={{
            padding: '12px',
            textAlign: 'center',
            borderBottom: step === 2 ? '2px solid var(--primary-crimson)' : 'none',
            color: step === 2 ? '#fff' : 'var(--text-muted)',
            fontWeight: step === 2 ? 600 : 400
          }}>
            2. Decoración & Carta
          </div>
          <div style={{
            padding: '12px',
            textAlign: 'center',
            borderBottom: step === 3 ? '2px solid var(--primary-crimson)' : 'none',
            color: step === 3 ? '#fff' : 'var(--text-muted)',
            fontWeight: step === 3 ? 600 : 400
          }}>
            3. Huésped & Pago
          </div>
        </div>

        {/* Body Form Content */}
        <div style={{ padding: '28px' }}>

          {/* STEP 1: DATE & MODE */}
          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', color: 'var(--text-main)', marginBottom: '8px', fontWeight: 600 }}>
                  Modalidad de Estadía
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div
                    onClick={() => setBookingMode('hours')}
                    style={{
                      padding: '16px',
                      borderRadius: 'var(--radius-md)',
                      border: bookingMode === 'hours' ? '2px solid var(--primary-crimson)' : '1px solid var(--border-light)',
                      backgroundColor: bookingMode === 'hours' ? 'rgba(192, 10, 39, 0.1)' : '#0d0f17',
                      cursor: 'pointer'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <span style={{ fontWeight: 700, color: '#fff', fontSize: '1rem' }}>Por Horas ({room.hoursLimit} Hours)</span>
                      <Clock size={18} color="var(--accent-gold)" />
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Ingreso flexible. Ideal para estancias románticas exprés.
                    </p>
                    <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--accent-gold-hover)', marginTop: '8px' }}>
                      S/ {room.priceHours.toFixed(2)}
                    </div>
                  </div>

                  <div
                    onClick={() => setBookingMode('night')}
                    style={{
                      padding: '16px',
                      borderRadius: 'var(--radius-md)',
                      border: bookingMode === 'night' ? '2px solid var(--primary-crimson)' : '1px solid var(--border-light)',
                      backgroundColor: bookingMode === 'night' ? 'rgba(192, 10, 39, 0.1)' : '#0d0f17',
                      cursor: 'pointer'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <span style={{ fontWeight: 700, color: '#fff', fontSize: '1rem' }}>Noche Completa</span>
                      <Calendar size={18} color="var(--accent-gold)" />
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Salida a las 12:00 PM del día siguiente. Incluye desayuno.
                    </p>
                    <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--accent-gold-hover)', marginTop: '8px' }}>
                      S/ {room.priceNight.toFixed(2)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Date & Time Selectors */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
                    Fecha de Ingreso
                  </label>
                  <input
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px',
                      backgroundColor: '#07090e',
                      border: '1px solid var(--border-light)',
                      borderRadius: 'var(--radius-md)',
                      color: '#fff',
                      fontSize: '0.9rem',
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
                    Hora Estimada de Llegada
                  </label>
                  <input
                    type="time"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px',
                      backgroundColor: '#07090e',
                      border: '1px solid var(--border-light)',
                      borderRadius: 'var(--radius-md)',
                      color: '#fff',
                      fontSize: '0.9rem',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>

              <div style={{ marginTop: '12px', textAlign: 'right' }}>
                <button onClick={() => setStep(2)} className="btn btn-primary">
                  Siguiente: Personalizar Estadía <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: ADDONS & MENU */}
          {step === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              
              {/* Romantic & Beverage Addons */}
              <div>
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', color: '#fff', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Heart size={18} color="var(--primary-crimson)" /> Paquetes de Decoración & Bebidas VIP
                </h4>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  {ADD_ON_SERVICES.map(addon => {
                    const isSelected = !!selectedAddOns[addon.id];
                    return (
                      <div
                        key={addon.id}
                        onClick={() => toggleAddOn(addon.id)}
                        style={{
                          padding: '14px',
                          borderRadius: 'var(--radius-md)',
                          border: isSelected ? '1px solid var(--accent-gold)' : '1px solid var(--border-light)',
                          backgroundColor: isSelected ? 'rgba(192, 157, 55, 0.1)' : '#080a11',
                          cursor: 'pointer',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center'
                        }}
                      >
                        <div>
                          <div style={{ fontWeight: 600, color: '#fff', fontSize: '0.9rem' }}>{addon.name}</div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{addon.description}</div>
                          <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--accent-gold)', marginTop: '4px' }}>
                            + S/ {addon.price.toFixed(2)}
                          </div>
                        </div>

                        <div style={{
                          width: '22px',
                          height: '22px',
                          borderRadius: '50%',
                          border: isSelected ? 'none' : '2px solid var(--border-light)',
                          backgroundColor: isSelected ? 'var(--accent-gold)' : 'transparent',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#000'
                        }}>
                          {isSelected && <CheckCircle2 size={16} />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Room Service Food Quick Menu */}
              <div>
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', color: '#fff', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Utensils size={18} color="var(--accent-gold)" /> Añadir Piqueos o Bebidas a la Llegada
                </h4>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  {MENU_ITEMS.slice(0, 4).map(item => {
                    const qty = selectedMenuItems[item.id] || 0;
                    return (
                      <div
                        key={item.id}
                        style={{
                          padding: '12px',
                          borderRadius: 'var(--radius-md)',
                          border: '1px solid var(--border-light)',
                          backgroundColor: '#080a11',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px'
                        }}
                      >
                        <img src={item.image} alt={item.name} style={{ width: '50px', height: '50px', borderRadius: '8px', objectFit: 'cover' }} />
                        <div style={{ flexGrow: 1 }}>
                          <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#fff' }}>{item.name}</div>
                          <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-gold)' }}>S/ {item.price.toFixed(2)}</div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <button
                            type="button"
                            onClick={() => updateMenuQty(item.id, -1)}
                            style={{
                              width: '26px', height: '26px', borderRadius: '4px', border: '1px solid var(--border-light)',
                              backgroundColor: 'transparent', color: '#fff', cursor: 'pointer'
                            }}
                          >-</button>
                          <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>{qty}</span>
                          <button
                            type="button"
                            onClick={() => updateMenuQty(item.id, 1)}
                            style={{
                              width: '26px', height: '26px', borderRadius: '4px', border: 'none',
                              backgroundColor: 'var(--primary-crimson)', color: '#fff', cursor: 'pointer'
                            }}
                          >+</button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Navigation */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
                <button type="button" onClick={() => setStep(1)} className="btn btn-outline">
                  <ArrowLeft size={16} /> Atrás
                </button>
                <button type="button" onClick={() => setStep(3)} className="btn btn-primary">
                  Siguiente: Datos & Pago <ArrowRight size={16} />
                </button>
              </div>

            </div>
          )}

          {/* STEP 3: CUSTOMER & PAYMENT */}
          {step === 3 && (
            <form onSubmit={handleFinalSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
                    Nombre Completo *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Carlos Mendoza"
                    value={customer.fullName}
                    onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      backgroundColor: '#07090e',
                      border: '1px solid var(--border-light)',
                      borderRadius: 'var(--radius-md)',
                      color: '#fff',
                      fontSize: '0.88rem',
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
                    Teléfono / Celular (WhatsApp) *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="Ej. 987654321"
                    value={customer.phone}
                    onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      backgroundColor: '#07090e',
                      border: '1px solid var(--border-light)',
                      borderRadius: 'var(--radius-md)',
                      color: '#fff',
                      fontSize: '0.88rem',
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
                    DNI / Pasaporte
                  </label>
                  <input
                    type="text"
                    placeholder="Documento de identidad"
                    value={customer.documentNumber}
                    onChange={(e) => setCustomer({ ...customer, documentNumber: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      backgroundColor: '#07090e',
                      border: '1px solid var(--border-light)',
                      borderRadius: 'var(--radius-md)',
                      color: '#fff',
                      fontSize: '0.88rem',
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
                    Correo Electrónico
                  </label>
                  <input
                    type="email"
                    placeholder="para confirmación digital"
                    value={customer.email}
                    onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      backgroundColor: '#07090e',
                      border: '1px solid var(--border-light)',
                      borderRadius: 'var(--radius-md)',
                      color: '#fff',
                      fontSize: '0.88rem',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>

              {/* Payment Methods */}
              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', color: '#fff', marginBottom: '8px', fontWeight: 600 }}>
                  Método de Pago Preferido
                </label>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
                  <div
                    onClick={() => setPaymentMethod('yape_plin')}
                    style={{
                      padding: '12px',
                      borderRadius: 'var(--radius-md)',
                      border: paymentMethod === 'yape_plin' ? '2px solid var(--accent-gold)' : '1px solid var(--border-light)',
                      backgroundColor: paymentMethod === 'yape_plin' ? 'rgba(192, 157, 55, 0.1)' : '#07090e',
                      cursor: 'pointer',
                      textAlign: 'center'
                    }}
                  >
                    <QrCode size={20} color="var(--accent-gold)" style={{ marginBottom: '4px' }} />
                    <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#fff' }}>Yape / Plin</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Confirmación inmediata</div>
                  </div>

                  <div
                    onClick={() => setPaymentMethod('card')}
                    style={{
                      padding: '12px',
                      borderRadius: 'var(--radius-md)',
                      border: paymentMethod === 'card' ? '2px solid var(--accent-gold)' : '1px solid var(--border-light)',
                      backgroundColor: paymentMethod === 'card' ? 'rgba(192, 157, 55, 0.1)' : '#07090e',
                      cursor: 'pointer',
                      textAlign: 'center'
                    }}
                  >
                    <CreditCard size={20} color="var(--accent-gold)" style={{ marginBottom: '4px' }} />
                    <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#fff' }}>Tarjeta Crédito/Débito</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Visa / Mastercard</div>
                  </div>

                  <div
                    onClick={() => setPaymentMethod('reception')}
                    style={{
                      padding: '12px',
                      borderRadius: 'var(--radius-md)',
                      border: paymentMethod === 'reception' ? '2px solid var(--accent-gold)' : '1px solid var(--border-light)',
                      backgroundColor: paymentMethod === 'reception' ? 'rgba(192, 157, 55, 0.1)' : '#07090e',
                      cursor: 'pointer',
                      textAlign: 'center'
                    }}
                  >
                    <User size={20} color="var(--accent-gold)" style={{ marginBottom: '4px' }} />
                    <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#fff' }}>Pago en Recepción</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Paga al ingresar</div>
                  </div>
                </div>
              </div>

              {/* Price Breakdown Summary */}
              <div style={{
                backgroundColor: '#07090e',
                borderRadius: 'var(--radius-md)',
                padding: '16px',
                border: '1px solid var(--border-gold)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
                  <span>{room.name} ({bookingMode === 'hours' ? `${room.hoursLimit}h` : 'Noche'}):</span>
                  <span>S/ {roomPrice.toFixed(2)}</span>
                </div>
                {addOnsPrice > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
                    <span>Adicionales & Decoración:</span>
                    <span>S/ {addOnsPrice.toFixed(2)}</span>
                  </div>
                )}
                {menuPrice > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
                    <span>Carta Room Service:</span>
                    <span>S/ {menuPrice.toFixed(2)}</span>
                  </div>
                )}
                <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '10px', marginTop: '6px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '1rem', fontWeight: 700, color: '#fff' }}>Monto Total a Pagar:</span>
                  <span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent-gold-hover)' }}>
                    S/ {totalPrice.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Submit Buttons */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button type="button" onClick={() => setStep(2)} className="btn btn-outline">
                  <ArrowLeft size={16} /> Atrás
                </button>
                <button type="submit" className="btn btn-gold btn-lg">
                  Confirmar Reserva Instantánea
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </div>
  );
};
