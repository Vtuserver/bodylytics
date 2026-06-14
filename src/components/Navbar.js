import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import Icon from './Icon';

const NAV_ITEMS = [
  { id: 'home',       label: 'Home' },
  { id: 'calculator', label: 'Calculator' },
  { id: 'history',    label: 'History' },
  { id: 'about',      label: 'About' },
];

const Navbar = () => {
  const { page, navigate, dark, toggleDark } = useApp();
  const [open, setOpen] = useState(false);

  const go = (p) => { navigate(p); setOpen(false); };

  return (
    <nav style={{ position: 'sticky', top: 0, zIndex: 100, background: dark ? 'rgba(17,24,39,0.97)' : 'rgba(255,255,255,0.97)', backdropFilter: 'blur(12px)', borderBottom: `1px solid ${dark ? '#1F2937' : '#F3F4F6'}`, padding: '0 20px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', height: 64 }}>

        {/* Logo */}
        <button onClick={() => go('home')} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10, padding: 0 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg,#DC2626,#EF4444)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(220,38,38,0.35)' }}>
            <Icon name="heart" size={18} color="#fff" />
          </div>
          <span style={{ fontWeight: 800, fontSize: 20, color: dark ? '#F9FAFB' : '#111827', letterSpacing: '-0.5px' }}>
            Body<span style={{ color: '#DC2626' }}>lytics</span>
          </span>
        </button>

        {/* Desktop links */}
        <div style={{ display: 'flex', gap: 2, marginLeft: 'auto', alignItems: 'center' }} className="desk-nav">
          {NAV_ITEMS.map((n) => (
            <button key={n.id} onClick={() => go(n.id)}
              style={{ padding: '7px 14px', borderRadius: 8, border: 'none', cursor: 'pointer', fontWeight: page === n.id ? 700 : 500, fontSize: 14, background: page === n.id ? '#FEF2F2' : 'transparent', color: page === n.id ? '#DC2626' : dark ? '#D1D5DB' : '#6B7280', transition: 'all 0.15s' }}>
              {n.label}
            </button>
          ))}
          <button onClick={toggleDark} aria-label="Toggle dark mode"
            style={{ width: 38, height: 38, borderRadius: 8, border: 'none', cursor: 'pointer', background: dark ? '#1F2937' : '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', marginLeft: 6 }}>
            <Icon name={dark ? 'sun' : 'moon'} size={17} color={dark ? '#FCD34D' : '#4B5563'} />
          </button>
          <button onClick={() => go('calculator')}
            style={{ marginLeft: 8, padding: '9px 20px', borderRadius: 8, border: 'none', cursor: 'pointer', background: 'linear-gradient(135deg,#DC2626,#EF4444)', color: '#fff', fontWeight: 700, fontSize: 14, boxShadow: '0 4px 12px rgba(220,38,38,0.3)' }}>
            Calculate BMI
          </button>
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setOpen((o) => !o)} className="mob-btn"
          style={{ marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer', display: 'none', padding: 8 }}>
          <Icon name={open ? 'x' : 'menu'} size={24} color={dark ? '#F9FAFB' : '#111827'} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{ background: dark ? '#111827' : '#fff', borderTop: `1px solid ${dark ? '#1F2937' : '#F3F4F6'}`, padding: '12px 20px 20px' }}>
          {NAV_ITEMS.map((n) => (
            <button key={n.id} onClick={() => go(n.id)}
              style={{ display: 'block', width: '100%', textAlign: 'left', padding: '13px 0', background: 'none', border: 'none', cursor: 'pointer', fontSize: 16, fontWeight: page === n.id ? 700 : 500, color: page === n.id ? '#DC2626' : dark ? '#D1D5DB' : '#374151', borderBottom: `1px solid ${dark ? '#1F2937' : '#F3F4F6'}` }}>
              {n.label}
            </button>
          ))}
          <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
            <button onClick={toggleDark} style={{ flex: 1, padding: 12, borderRadius: 8, border: `1px solid ${dark ? '#374151' : '#E5E7EB'}`, background: dark ? '#1F2937' : '#F9FAFB', cursor: 'pointer', color: dark ? '#FCD34D' : '#4B5563', fontWeight: 600 }}>
              {dark ? '☀️ Light' : '🌙 Dark'}
            </button>
            <button onClick={() => go('calculator')} style={{ flex: 2, padding: 12, borderRadius: 8, border: 'none', background: 'linear-gradient(135deg,#DC2626,#EF4444)', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>
              Calculate BMI
            </button>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desk-nav { display: none !important; }
          .mob-btn  { display: flex !important; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
