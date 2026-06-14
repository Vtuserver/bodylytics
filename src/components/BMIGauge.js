import React from 'react';
import { getBMICategory, bmiToAngle } from '../utils/bmi';

const SEGMENTS = [
  { start:   0, end:  30, color: '#3B82F6' },
  { start:  30, end:  72, color: '#22C55E' },
  { start:  72, end: 103, color: '#F59E0B' },
  { start: 103, end: 130, color: '#EF4444' },
  { start: 130, end: 154, color: '#DC2626' },
  { start: 154, end: 180, color: '#7F1D1D' },
];

const CX = 110, CY = 110, R = 80;
const toRad = (d) => (d - 90) * (Math.PI / 180);

const arc = (s, e, r) => {
  const x1 = CX + r * Math.cos(toRad(s)), y1 = CY + r * Math.sin(toRad(s));
  const x2 = CX + r * Math.cos(toRad(e)), y2 = CY + r * Math.sin(toRad(e));
  return `M ${x1} ${y1} A ${r} ${r} 0 ${e - s > 180 ? 1 : 0} 1 ${x2} ${y2}`;
};

const BMIGauge = ({ bmi }) => {
  const cat   = getBMICategory(bmi);
  const angle = bmiToAngle(bmi);
  const nx    = CX + R * Math.cos(toRad(angle));
  const ny    = CY + R * Math.sin(toRad(angle));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <svg width="220" height="135" viewBox="0 0 220 135" style={{ overflow: 'visible' }}
        role="img" aria-label={`BMI gauge: ${bmi} — ${cat.label}`}>
        {/* Faded background */}
        {SEGMENTS.map((s, i) => (
          <path key={i} d={arc(s.start, s.end, R)} fill="none" stroke={s.color} strokeWidth="20" opacity="0.18" />
        ))}
        {/* Filled up to current value */}
        {SEGMENTS.map((s, i) => {
          if (angle <= s.start) return null;
          return <path key={i} d={arc(s.start, Math.min(angle, s.end), R)} fill="none" stroke={s.color} strokeWidth="20" />;
        })}
        {/* Needle */}
        <line x1={CX} y1={CY} x2={nx} y2={ny} stroke="#111827" strokeWidth="3" strokeLinecap="round" />
        <circle cx={CX} cy={CY} r="7" fill="#111827" />
        <circle cx={CX} cy={CY} r="3" fill="#fff" />
        {/* Text */}
        <text x={CX} y={CY + 30} textAnchor="middle" fontSize="30" fontWeight="800" fill={cat.color} fontFamily="Inter,sans-serif">{bmi}</text>
        <text x={CX} y={CY + 48} textAnchor="middle" fontSize="11" fill="#9CA3AF" fontFamily="Inter,sans-serif">BMI Score</text>
        <text x="16" y={CY + 4} textAnchor="middle" fontSize="9" fill="#9CA3AF">10</text>
        <text x="204" y={CY + 4} textAnchor="middle" fontSize="9" fill="#9CA3AF">45</text>
      </svg>
      <div style={{ padding: '7px 22px', borderRadius: 20, background: cat.bg, color: cat.text, fontWeight: 700, fontSize: 15, border: `1.5px solid ${cat.color}30` }}>
        {cat.emoji} {cat.label}
      </div>
    </div>
  );
};

export default BMIGauge;
