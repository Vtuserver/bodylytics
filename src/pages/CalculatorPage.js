import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';
import { calculateBMI, getBMICategory, formatHeight, RECOMMENDATIONS, INTERPRETATIONS } from '../utils/bmi';
import BMIGauge from '../components/BMIGauge';
import BMIChart from '../components/BMIChart';
import Icon from '../components/Icon';

/* ── small shared helpers ── */
const Toggle = ({ value, options, onChange }) => (
  <div style={{ display: 'flex', gap: 4 }}>
    {options.map((o) => (
      <button key={o.value} onClick={() => onChange(o.value)}
        style={{ padding: '6px 14px', borderRadius: 8, border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 13, background: value === o.value ? '#DC2626' : '#F3F4F6', color: value === o.value ? '#fff' : '#6B7280', transition: 'all 0.15s' }}>
        {o.label}
      </button>
    ))}
  </div>
);

const Field = ({ label, error, children, toggle }) => (
  <div style={{ marginBottom: 22 }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
      <label style={{ fontWeight: 600, fontSize: 14 }}>{label}</label>
      {toggle}
    </div>
    {children}
    {error && <p style={{ color: '#EF4444', fontSize: 12, marginTop: 5 }}>{error}</p>}
  </div>
);

/* ── main component ── */
const CalculatorPage = () => {
  const { dark, saveRecord } = useApp();
  const toast = useToast();

  const [weight,     setWeight]     = useState('');
  const [weightUnit, setWeightUnit] = useState('kg');
  const [height,     setHeight]     = useState('');
  const [heightFt,   setHeightFt]   = useState('');
  const [heightIn,   setHeightIn]   = useState('');
  const [heightUnit, setHeightUnit] = useState('cm');
  const [age,        setAge]        = useState('');
  const [gender,     setGender]     = useState('');
  const [errors,     setErrors]     = useState({});
  const [result,     setResult]     = useState(null);
  const [loading,    setLoading]    = useState(false);

  const D = dark;
  const bg   = D ? '#111827' : '#F9FAFB';
  const card = { background: D ? '#1F2937' : '#fff', border: `1px solid ${D ? '#374151' : '#F3F4F6'}`, borderRadius: 16, padding: 28, marginBottom: 20 };
  const inp  = (err) => ({ width: '100%', padding: '11px 14px', borderRadius: 10, border: `2px solid ${err ? '#EF4444' : D ? '#374151' : '#E5E7EB'}`, background: D ? '#111827' : '#fff', color: D ? '#F9FAFB' : '#111827', fontSize: 15, outline: 'none', boxSizing: 'border-box' });

  const validate = () => {
    const e = {};
    if (!weight || isNaN(weight) || +weight <= 0) e.weight = 'Enter a valid weight';
    if (weightUnit === 'kg'  && +weight > 500)  e.weight = 'Weight seems too high';
    if (weightUnit === 'lbs' && +weight > 1100) e.weight = 'Weight seems too high';
    if (heightUnit === 'cm' && (!height || isNaN(height) || +height <= 0)) e.height = 'Enter a valid height';
    if (heightUnit === 'ft' && !heightFt && !heightIn) e.height = 'Enter feet and/or inches';
    if (!age || isNaN(age) || +age < 2 || +age > 120) e.age = 'Enter a valid age (2–120)';
    if (!gender) e.gender = 'Please select your biological sex';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleCalculate = () => {
    if (!validate()) { toast('Please fix the highlighted errors', 'error'); return; }
    setLoading(true);
    setTimeout(() => {
      const bmi = calculateBMI({ weight, weightUnit, height, heightUnit, heightFt, heightIn });
      if (!bmi) { toast('Invalid measurements — please check your inputs', 'error'); setLoading(false); return; }
      const cat = getBMICategory(bmi);
      const record = {
        id: Date.now(), date: new Date().toISOString(),
        weight, weightUnit, height, heightFt, heightIn, heightUnit,
        heightDisplay: formatHeight({ heightUnit, height, heightFt, heightIn }),
        age, gender, bmi, category: cat.label,
      };
      setResult(record);
      saveRecord(record);
      toast('BMI calculated and saved to history!', 'success');
      setLoading(false);
      setTimeout(() => document.getElementById('result-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    }, 600);
  };

  const handleReset = () => {
    setWeight(''); setHeight(''); setHeightFt(''); setHeightIn('');
    setAge(''); setGender(''); setResult(null); setErrors({});
    toast('Calculator reset', 'info');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '40px 16px', background: bg, minHeight: '80vh' }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, color: D ? '#F9FAFB' : '#111827', marginBottom: 6 }}>BMI Calculator</h1>
        <p style={{ color: D ? '#9CA3AF' : '#6B7280', fontSize: 15 }}>Enter your measurements for an accurate BMI assessment</p>
      </div>

      {/* ── Input Card ── */}
      <div style={card}>
        {/* Weight */}
        <Field label="Weight" error={errors.weight}
          toggle={<Toggle value={weightUnit} options={[{value:'kg',label:'kg'},{value:'lbs',label:'lbs'}]} onChange={(v)=>{setWeightUnit(v);setErrors((p)=>({...p,weight:''}));}} />}>
          <input type="number" placeholder={weightUnit==='kg'?'e.g. 70':'e.g. 154'} value={weight}
            onChange={(e)=>{setWeight(e.target.value);setErrors((p)=>({...p,weight:''})
            );}} style={inp(errors.weight)} />
        </Field>

        {/* Height */}
        <Field label="Height" error={errors.height}
          toggle={<Toggle value={heightUnit} options={[{value:'cm',label:'cm'},{value:'ft',label:'ft/in'}]} onChange={(v)=>{setHeightUnit(v);setErrors((p)=>({...p,height:''}));}} />}>
          {heightUnit === 'cm' ? (
            <input type="number" placeholder="e.g. 175" value={height}
              onChange={(e)=>{setHeight(e.target.value);setErrors((p)=>({...p,height:''}));}} style={inp(errors.height)} />
          ) : (
            <div style={{ display: 'flex', gap: 12 }}>
              <input type="number" placeholder="ft" value={heightFt}
                onChange={(e)=>{setHeightFt(e.target.value);setErrors((p)=>({...p,height:''}));}} style={{...inp(errors.height),width:'50%'}} />
              <input type="number" placeholder="in" value={heightIn}
                onChange={(e)=>{setHeightIn(e.target.value);setErrors((p)=>({...p,height:''}));}} style={{...inp(errors.height),width:'50%'}} />
            </div>
          )}
        </Field>

        {/* Age & Gender */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 28 }}>
          <Field label="Age" error={errors.age}>
            <input type="number" placeholder="e.g. 30" value={age}
              onChange={(e)=>{setAge(e.target.value);setErrors((p)=>({...p,age:''}));}} style={inp(errors.age)} />
          </Field>
          <div>
            <label style={{ display: 'block', fontWeight: 600, fontSize: 14, color: D?'#D1D5DB':'#374151', marginBottom: 8 }}>Biological Sex</label>
            <div style={{ display: 'flex', gap: 8 }}>
              {['Male','Female'].map((g) => (
                <button key={g} onClick={()=>{setGender(g);setErrors((p)=>({...p,gender:''}));}}
                  style={{ flex:1, padding:'11px 0', borderRadius:10, border:`2px solid ${gender===g?'#DC2626':D?'#374151':'#E5E7EB'}`, background:gender===g?'#FEF2F2':D?'#111827':'#fff', color:gender===g?'#DC2626':D?'#9CA3AF':'#6B7280', fontWeight:600, fontSize:14, cursor:'pointer', transition:'all 0.15s' }}>
                  {g}
                </button>
              ))}
            </div>
            {errors.gender && <p style={{ color:'#EF4444', fontSize:12, marginTop:5 }}>{errors.gender}</p>}
          </div>
        </div>

        {/* Buttons */}
        <div style={{ display: 'flex', gap: 12 }}>
          <button onClick={handleCalculate} disabled={loading}
            style={{ flex:1, padding:'14px 0', borderRadius:12, border:'none', cursor:loading?'wait':'pointer', background:loading?'#F87171':'linear-gradient(135deg,#DC2626,#EF4444)', color:'#fff', fontWeight:700, fontSize:16, display:'flex', alignItems:'center', justifyContent:'center', gap:10, boxShadow:'0 4px 16px rgba(220,38,38,0.3)' }}>
            {loading ? (
              <><span style={{ width:18, height:18, border:'2px solid rgba(255,255,255,0.4)', borderTopColor:'#fff', borderRadius:'50%', display:'inline-block', animation:'spin 0.7s linear infinite' }} /> Calculating...</>
            ) : (
              <><Icon name="calc" size={18} color="#fff" /> Calculate BMI</>
            )}
          </button>
          <button onClick={handleReset}
            style={{ padding:'14px 24px', borderRadius:12, cursor:'pointer', border:`2px solid ${D?'#374151':'#E5E7EB'}`, background:D?'#111827':'#fff', color:D?'#9CA3AF':'#6B7280', fontWeight:600, fontSize:14 }}>
            Reset
          </button>
        </div>
      </div>

      {/* ── Results ── */}
      {result && (
        <div id="result-section" className="fade-in-up">
          {/* Gauge + Chart */}
          <div style={card}>
            <h2 style={{ fontWeight:800, fontSize:20, color:D?'#F9FAFB':'#111827', marginBottom:24, textAlign:'center' }}>Your Results</h2>
            <BMIGauge bmi={result.bmi} />
            <div style={{ marginTop: 28 }}>
              <BMIChart currentBMI={result.bmi} dark={dark} />
            </div>
            {/* Interpretation */}
            {(() => { const cat=getBMICategory(result.bmi); return (
              <div style={{ marginTop:20, padding:16, borderRadius:12, background:cat.bg, borderLeft:`4px solid ${cat.color}` }}>
                <p style={{ color:cat.text, fontSize:14, lineHeight:1.7, margin:0 }}>{INTERPRETATIONS[cat.label]}</p>
              </div>
            );})()}
          </div>

          {/* Summary */}
          <div style={{...card, display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(100px,1fr))', gap:16, textAlign:'center'}}>
            {[
              { label:'Age',    value:`${result.age} yrs` },
              { label:'Sex',    value:result.gender },
              { label:'Weight', value:`${result.weight} ${result.weightUnit}` },
              { label:'Height', value:result.heightDisplay },
            ].map((s) => (
              <div key={s.label}>
                <div style={{ fontSize:18, fontWeight:700, color:D?'#F9FAFB':'#111827' }}>{s.value}</div>
                <div style={{ fontSize:12, color:D?'#6B7280':'#9CA3AF', marginTop:2 }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Recommendations */}
          <div style={card}>
            <h3 style={{ fontWeight:700, fontSize:17, color:D?'#F9FAFB':'#111827', marginBottom:16 }}>Personalised Recommendations</h3>
            {(() => { const cat=getBMICategory(result.bmi); const recs=RECOMMENDATIONS[cat.label]||[]; return (
              <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
                {recs.map((r,i) => (
                  <div key={i} style={{ display:'flex', gap:12, alignItems:'flex-start' }}>
                    <div style={{ width:26, height:26, borderRadius:'50%', background:cat.bg, color:cat.text, display:'flex', alignItems:'center', justifyContent:'center', fontSize:12, fontWeight:700, flexShrink:0, marginTop:2 }}>{i+1}</div>
                    <p style={{ fontSize:14, color:D?'#D1D5DB':'#374151', lineHeight:1.7, margin:0 }}>{r}</p>
                  </div>
                ))}
              </div>
            );})()}
          </div>

          {/* Disclaimer */}
          <div style={{ padding:16, borderRadius:12, background:D?'#1F2937':'#FFFBEB', border:`1px solid ${D?'#374151':'#FDE68A'}`, display:'flex', gap:12, alignItems:'flex-start' }}>
            <Icon name="info" size={18} color="#F59E0B" />
            <p style={{ fontSize:13, color:D?'#9CA3AF':'#92400E', margin:0, lineHeight:1.7 }}>
              BMI is a screening tool, not a diagnostic measure. Consult a healthcare professional for personalised medical advice. BMI does not account for muscle mass, bone density, or fat distribution.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CalculatorPage;
