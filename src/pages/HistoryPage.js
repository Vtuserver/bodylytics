import React from 'react';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';
import { getBMICategory } from '../utils/bmi';
import Icon from '../components/Icon';

/* ── Trend line chart ── */
const TrendChart = ({ history, dark }) => {
  const sorted = [...history].sort((a, b) => new Date(a.date) - new Date(b.date));
  if (sorted.length < 2) return null;
  const bmis = sorted.map((h) => h.bmi);
  const minB = Math.min(...bmis) - 2, maxB = Math.max(...bmis) + 2;
  const W = 560, H = 120, PAD = 30;
  const xs = sorted.map((_, i) => PAD + (i / (sorted.length - 1)) * (W - PAD * 2));
  const ys = sorted.map((h) => H - PAD - ((h.bmi - minB) / (maxB - minB)) * (H - PAD * 2));
  const pts = xs.map((x, i) => `${x},${ys[i]}`).join(' ');

  return (
    <div>
      <h2 style={{ fontWeight: 700, fontSize: 17, color: dark ? '#F9FAFB' : '#111827', marginBottom: 16 }}>BMI Trend</h2>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
        <polyline points={pts} fill="none" stroke="#DC2626" strokeWidth="2.5" strokeLinejoin="round" />
        {sorted.map((h, i) => {
          const cat = getBMICategory(h.bmi);
          return (
            <g key={h.id}>
              <circle cx={xs[i]} cy={ys[i]} r="5" fill={cat.color} />
              <text x={xs[i]} y={ys[i] - 10} textAnchor="middle" fontSize="10" fill={dark ? '#9CA3AF' : '#6B7280'} fontFamily="Inter,sans-serif">{h.bmi}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/* ── Empty state ── */
const Empty = ({ navigate }) => (
  <div style={{ textAlign: 'center', padding: '64px 0' }}>
    <div style={{ fontSize: 56, marginBottom: 16 }}>📋</div>
    <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8, color: '#374151' }}>No calculations yet</h3>
    <p style={{ color: '#9CA3AF', marginBottom: 24 }}>Your BMI history will appear here after your first calculation.</p>
    <button onClick={() => navigate('calculator')} style={{ padding: '12px 28px', borderRadius: 10, border: 'none', cursor: 'pointer', background: 'linear-gradient(135deg,#DC2626,#EF4444)', color: '#fff', fontWeight: 700, fontSize: 15 }}>
      Calculate BMI Now
    </button>
  </div>
);

/* ── Main page ── */
const HistoryPage = () => {
  const { history, deleteRecord, clearHistory, dark, navigate } = useApp();
  const toast = useToast();
  const D = dark;

  const card = { background: D?'#1F2937':'#fff', border:`1px solid ${D?'#374151':'#F3F4F6'}`, borderRadius:16, padding:28, marginBottom:20 };

  const handleDelete = (id) => { deleteRecord(id); toast('Record deleted', 'info'); };
  const handleClear  = () => { clearHistory(); toast('All history cleared', 'info'); };

  const exportCSV = () => {
    const header = 'Date,Weight,Height,BMI,Category\n';
    const rows = [...history].reverse().map((h) =>
      `"${new Date(h.date).toLocaleDateString()}","${h.weight} ${h.weightUnit}","${h.heightDisplay}","${h.bmi}","${h.category}"`
    ).join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href = url; a.download = 'bodylytics-history.csv'; a.click();
    URL.revokeObjectURL(url);
    toast('CSV exported!', 'success');
  };

  return (
    <div style={{ maxWidth: 960, margin: '0 auto', padding: '40px 16px' }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, color: D?'#F9FAFB':'#111827', marginBottom: 6 }}>BMI History</h1>
        <p style={{ color: D?'#9CA3AF':'#6B7280', fontSize: 15 }}>{history.length} record{history.length !== 1 ? 's' : ''} saved on this device</p>
      </div>

      {history.length === 0 ? <Empty navigate={navigate} /> : (
        <>
          {history.length >= 2 && (
            <div style={card}><TrendChart history={history} dark={dark} /></div>
          )}

          <div style={card}>
            {/* Toolbar */}
            <div style={{ display:'flex', justifyContent:'flex-end', gap:10, marginBottom:20, flexWrap:'wrap' }}>
              <button onClick={exportCSV} style={{ display:'flex', alignItems:'center', gap:6, padding:'8px 14px', borderRadius:8, border:'1px solid #86EFAC', background:'#F0FDF4', color:'#15803D', fontWeight:600, fontSize:13, cursor:'pointer' }}>
                <Icon name="download" size={15} color="#15803D" /> Export CSV
              </button>
              <button onClick={handleClear} style={{ display:'flex', alignItems:'center', gap:6, padding:'8px 14px', borderRadius:8, border:'1px solid #FECACA', background:'#FEF2F2', color:'#B91C1C', fontWeight:600, fontSize:13, cursor:'pointer' }}>
                <Icon name="trash" size={15} color="#B91C1C" /> Clear All
              </button>
            </div>

            {/* Table */}
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width:'100%', borderCollapse:'collapse', fontSize:14 }}>
                <thead>
                  <tr style={{ borderBottom:`2px solid ${D?'#374151':'#F3F4F6'}` }}>
                    {['Date','Weight','Height','BMI','Category',''].map((h) => (
                      <th key={h} style={{ padding:'10px 12px', textAlign:'left', color:D?'#6B7280':'#9CA3AF', fontWeight:600, fontSize:11, textTransform:'uppercase', letterSpacing:'0.05em', whiteSpace:'nowrap' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[...history].reverse().map((h, i) => {
                    const cat = getBMICategory(h.bmi);
                    return (
                      <tr key={h.id} style={{ borderBottom:`1px solid ${D?'#1F2937':'#F9FAFB'}`, background: i%2===0 ? (D?'#1F2937':'#fff') : (D?'#111827':'#FAFAFA') }}>
                        <td style={{ padding:'12px' }}>{new Date(h.date).toLocaleDateString()}</td>
                        <td style={{ padding:'12px' }}>{h.weight} {h.weightUnit}</td>
                        <td style={{ padding:'12px' }}>{h.heightDisplay}</td>
                        <td style={{ padding:'12px', fontWeight:700, color:cat.color }}>{h.bmi}</td>
                        <td style={{ padding:'12px' }}>
                          <span style={{ padding:'3px 10px', borderRadius:12, background:cat.bg, color:cat.text, fontSize:12, fontWeight:600, whiteSpace:'nowrap' }}>{h.category}</span>
                        </td>
                        <td style={{ padding:'12px' }}>
                          <button onClick={() => handleDelete(h.id)} style={{ background:'none', border:'none', cursor:'pointer', padding:4, display:'flex', alignItems:'center' }} aria-label="Delete record">
                            <Icon name="trash" size={16} color="#EF4444" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default HistoryPage;
