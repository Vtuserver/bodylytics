import React from 'react';
import { useApp } from '../context/AppContext';
import Icon from './Icon';

const Footer = () => {
  const { dark, navigate } = useApp();
  return (
    <footer style={{ background: dark ? '#0F172A' : '#111827', color: '#9CA3AF', padding: '48px 24px 32px', marginTop: 60 }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 40, marginBottom: 40 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg,#DC2626,#EF4444)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="heart" size={16} color="#fff" />
              </div>
              <span style={{ fontWeight: 800, color: '#fff', fontSize: 18 }}>Body<span style={{ color: '#EF4444' }}>lytics</span></span>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.7, maxWidth: 220 }}>Your personal health intelligence platform. Free, private, and always available.</p>
          </div>

          <div>
            <h4 style={{ color: '#fff', fontWeight: 700, fontSize: 13, marginBottom: 16, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Quick Links</h4>
            {['home','calculator','history','about'].map((p) => (
              <button key={p} onClick={() => navigate(p)} style={{ display: 'block', background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF', fontSize: 14, padding: '5px 0', textAlign: 'left' }}
                onMouseEnter={(e) => (e.target.style.color = '#fff')} onMouseLeave={(e) => (e.target.style.color = '#9CA3AF')}>
                {p.charAt(0).toUpperCase() + p.slice(1)}
              </button>
            ))}
          </div>

          <div>
            <h4 style={{ color: '#fff', fontWeight: 700, fontSize: 13, marginBottom: 16, letterSpacing: '0.05em', textTransform: 'uppercase' }}>BMI Reference</h4>
            {[
              { label: 'Underweight', range: '< 18.5',    color: '#3B82F6' },
              { label: 'Normal',      range: '18.5–24.9', color: '#22C55E' },
              { label: 'Overweight',  range: '25–29.9',   color: '#F59E0B' },
              { label: 'Obese',       range: '≥ 30',      color: '#EF4444' },
            ].map((r) => (
              <div key={r.label} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: r.color, flexShrink: 0 }} />
                <span style={{ fontSize: 13 }}>{r.label}: <span style={{ color: '#D1D5DB' }}>{r.range}</span></span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ borderTop: '1px solid #1F2937', paddingTop: 24, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, fontSize: 13 }}>
          <p>© {new Date().getFullYear()} Bodylytics. All rights reserved.</p>
          <p style={{ color: '#6B7280', maxWidth: 480, textAlign: 'right' }}>For informational purposes only. Not a substitute for professional medical advice, diagnosis, or treatment.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
