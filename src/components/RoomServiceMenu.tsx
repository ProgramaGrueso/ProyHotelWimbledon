import React, { useState } from 'react';
import { MENU_ITEMS } from '../data/mockData';

export const RoomServiceMenu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredItems = MENU_ITEMS.filter(item => {
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  return (
    <section id="room-service" style={{ padding: '80px 0', backgroundColor: '#090b11', borderTop: '1px solid var(--border-light)' }}>
      <div className="container">
        
        <div className="section-header">
          <span className="section-subtitle">Servicio a la Habitación 24/7</span>
          <h2 className="section-title">Carta de Piqueos, Platos & Tragos Especiales</h2>
          <p className="section-desc">
            Disfruta de deliciosa gastronomía y coctelería de autor preparada al instante y entregada con máxima discreción en tu habitación.
          </p>
        </div>

        {/* Category Selector */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '40px', flexWrap: 'wrap' }}>
          {[
            { id: 'all', label: 'Toda la Carta' },
            { id: 'piqueos', label: 'Piqueos' },
            { id: 'platos', label: 'Platos Principales' },
            { id: 'cocteles', label: 'Tragos & Cócteles' },
          ].map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`btn ${activeCategory === cat.id ? 'btn-gold' : 'btn-outline'}`}
              style={{ borderRadius: 'var(--radius-full)', padding: '8px 20px', fontSize: '0.86rem' }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Cards Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '24px' }}>
          {filteredItems.map(item => (
            <div
              key={item.id}
              style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-light)',
                borderRadius: 'var(--radius-md)',
                padding: '20px',
                display: 'flex',
                gap: '16px',
                alignItems: 'center',
                boxShadow: '0 8px 20px rgba(0,0,0,0.3)'
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                style={{ width: '80px', height: '80px', borderRadius: 'var(--radius-md)', objectFit: 'cover' }}
              />

              <div style={{ flexGrow: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff' }}>{item.name}</h4>
                  {item.popular && (
                    <span className="badge badge-crimson" style={{ fontSize: '0.65rem', padding: '2px 8px' }}>
                      Pop
                    </span>
                  )}
                </div>

                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '8px', lineHeight: 1.4 }}>
                  {item.description}
                </p>

                <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--accent-gold)' }}>
                  S/ {item.price.toFixed(2)}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
