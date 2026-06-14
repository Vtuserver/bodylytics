import React from 'react';
import { useApp } from '../context/AppContext';
import { BMI_CATEGORIES } from '../utils/bmi';
import Icon from '../components/Icon';

const AboutPage = () => {
  const { dark, navigate } = useApp();
  const D = dark;
  const card = { background: D?'#1F2937':'#fff', border:`1px solid ${D?'#374151':'#F3F4F6'}`, borderRadius:16, padding:28, marginBottom:20 };
  const h2   = { fontWeight:700, fontSize:18, color:D?'#F9FAFB':'#111827', marginBottom:14 };
  const body = { color:D?'#D1D5DB':'#4B5563', lineHeight:1.8, fontSize:15 };

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '40px 16px' }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize:28, fontWeight:800, color:D?'#F9FAFB':'#111827', marginBottom:6 }}>About BMI</h1>
        <p style={{ color:D?'#9CA3AF':'#6B7280', fontSize:15 }}>Understanding Body Mass Index and what it means for your health</p>
      </div>

      {/* What is BMI */}
      <div style={card}>
        <h2 style={h2}>What is BMI?</h2>
        <p style={body}>Body Mass Index (BMI) is a numerical value derived from a person's weight and height. Developed by Belgian statistician Adolphe Quetelet in the 19th century, it provides a quick, inexpensive screening method for weight categories that may be associated with health problems.</p>
        <div style={{ marginTop:20, padding:20, borderRadius:12, background:D?'#111827':'#F9FAFB', fontFamily:'monospace', fontSize:20, textAlign:'center', color:D?'#F9FAFB':'#111827', fontWeight:700 }}>
          BMI = Weight (kg) ÷ Height² (m)
        </div>
        <p style={{ ...body, marginTop:16 }}>For example: a person weighing 70 kg who is 1.75 m tall has a BMI of 70 ÷ (1.75 × 1.75) = <strong>22.9</strong>, which falls in the Normal Weight range.</p>
      </div>

      {/* Categories */}
      <div style={card}>
        <h2 style={h2}>BMI Categories (Adult)</h2>
        <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
          {BMI_CATEGORIES.map((c) => (
            <div key={c.label} style={{ display:'flex', alignItems:'center', gap:16, padding:'14px 16px', borderRadius:10, background:c.bg }}>
              <div style={{ width:12, height:12, borderRadius:'50%', background:c.color, flexShrink:0 }} />
              <div style={{ flex:1 }}>
                <span style={{ fontWeight:700, color:c.text }}>{c.label}</span>
                <span style={{ color:c.text, marginLeft:10, fontSize:13, opacity:0.8 }}>
                  {c.max >= 999 ? `≥ ${c.min}` : `${c.min} – ${c.max}`}
                </span>
              </div>
              <span style={{ fontSize:20 }}>{c.emoji}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Limitations */}
      <div style={card}>
        <h2 style={h2}>Limitations of BMI</h2>
        <p style={{ ...body, marginBottom:14 }}>While BMI is a useful screening tool, it has important limitations that you should be aware of:</p>
        <ul style={{ ...body, paddingLeft:20 }}>
          {[
            "Does not distinguish between fat mass and lean muscle mass",
            "May classify muscular athletes as overweight or obese",
            "Does not account for fat distribution (e.g. visceral vs. subcutaneous fat)",
            "Age, biological sex, and ethnicity can affect BMI interpretation",
            "Not accurate for pregnant women, children under 2, or very elderly individuals",
            "Not a diagnostic tool — always consult a qualified healthcare professional",
          ].map((l, i) => <li key={i} style={{ marginBottom:8 }}>{l}</li>)}
        </ul>
      </div>

      {/* Why it still matters */}
      <div style={card}>
        <h2 style={h2}>Why BMI Still Matters</h2>
        <p style={body}>Despite its limitations, BMI remains one of the most widely used health screening tools globally. Research consistently shows a statistical correlation between BMI categories and risk of conditions such as type 2 diabetes, cardiovascular disease, hypertension, and certain cancers. Used alongside other measurements — such as waist circumference, blood pressure, and blood tests — BMI provides a useful starting point for assessing overall health status.</p>
      </div>

      <div style={{ textAlign:'center', marginTop:40, marginBottom:20 }}>
        <button onClick={() => navigate('calculator')} style={{ padding:'14px 40px', borderRadius:12, border:'none', cursor:'pointer', background:'linear-gradient(135deg,#DC2626,#EF4444)', color:'#fff', fontWeight:700, fontSize:16, display:'inline-flex', alignItems:'center', gap:10, boxShadow:'0 6px 20px rgba(220,38,38,0.3)' }}>
          <Icon name="calc" size={18} color="#fff" /> Calculate Your BMI
        </button>
      </div>
    </div>
  );
};

export default AboutPage;
