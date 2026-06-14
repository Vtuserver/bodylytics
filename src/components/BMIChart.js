import React from 'react';
import { getBMICategory } from '../utils/bmi';

const RANGES = [
  { label: 'Underweight', min: 10,   max: 18.5, color: '#3B82F6' },
  { label: 'Normal',      min: 18.5, max: 25,   color: '#22C55E' },
  { label: 'Overweight',  min: 25,   max: 30,   color: '#F59E0B' },
  { label: 'Obese I',     min: 30,   max: 35,   color: '#EF4444' },
  { label: 'Obese II',    min: 35,   max: 40,   color: '#DC2626' },
  { label: 'Obese III',   min: 40,   max: 45,   color: '#7F1D1D' },
];

const MIN = 10, MAX = 45, TOTAL = MAX - MIN;

const BMIChart = ({ currentBMI, dark }) => {
  const pct = Math.min(100, Math.max(0, ((currentBMI - MIN) / TOTAL) * 100));
  const cat = getBMICategory(currentBMI);

  return (
    <div>
      <h3 style={{ fontWeight: 700, fontSize: 15, color: dark ? '#F9FAFB' : '#111827', marginBottom: 14 }}>BMI Range Chart</h3>
      <div style={{ position: 'relative', marginBottom: 28 }}>
        <div style={{ display: 'flex', height: 36, borderRadius: 10, overflow: 'hidden' }}>
          {RANGES.map((r) => (
            <div key={r.label}
              style={{ flex: (r.max - r.min) / TOTAL, background: r.color, opacity: 0.75, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: '#fff', fontWeight: 700, overflow: 'hidden', whiteSpace: 'nowrap' }}>
              <span style={{ padding: '0 2px' }}>{r.label}</span>
            </div>
          ))}
        </div>
        {/* Marker */}
        <div style={{ position: 'absolute', top: -8, bottom: -8, left: `${pct}%`, transform: 'translateX(-50%)', width: 4, background: '#111827', borderRadius: 2, boxShadow: '0 0 0 2px #fff' }}>
          <div style={{ position: 'absolute', top: -34, left: '50%', transform: 'translateX(-50%)', background: cat.color, color: '#fff', fontSize: 12, fontWeight: 800, padding: '3px 8px', borderRadius: 6, whiteSpace: 'nowrap', boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
            {currentBMI}
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: dark ? '#6B7280' : '#9CA3AF' }}>
        {[10, 18.5, 25, 30, 35, 40, 45].map((v) => <span key={v}>{v}</span>)}
      </div>
    </div>
  );
};

export default BMIChart;
