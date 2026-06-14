import React from 'react';
import { useApp } from '../context/AppContext';
import Icon from '../components/Icon';

const FEATURES = [
  { icon: 'calc',    title: 'Instant BMI Calculation', desc: 'Real-time results with metric and imperial units supported' },
  { icon: 'chart',   title: 'Visual Analytics',         desc: 'Interactive gauge meter and colour-coded category chart' },
  { icon: 'history', title: 'Health History Tracking',  desc: 'Save and review all past calculations with trend charts' },
  { icon: 'user',    title: 'Personalised Guidance',    desc: 'Health recommendations tailored to your BMI category' },
];

const STATS = [
  { value: '39%',  label: 'of adults worldwide are overweight (WHO)' },
  { value: '13%',  label: 'are classified as obese globally' },
  { value: '2.8M', label: 'deaths annually linked to excess body weight' },
];

const HomePage = () => {
  const { navigate, dark } = useApp();
  const featureCard = { background: dark ? '#1F2937' : '#F9FAFB', border: `1px solid ${dark ? '#374151' : '#F3F4F6'}`, borderRadius: 16, padding: 28 };

  return (
    <div>
      <section style={{ background: dark ? 'linear-gradient(135deg,#111827,#1F2937)' : 'linear-gradient(135deg,#fff,#FEF2F2,#fff)', padding: '80px 24px 100px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -80, right: -80, width: 300, height: 300, borderRadius: '50%', background: 'rgba(220,38,38,0.06)' }} />
        <div style={{ position: 'absolute', bottom: -60, left: -60, width: 200, height: 200, borderRadius: '50%', background: 'rgba(220,38,38,0.04)' }} />
        <div style={{ maxWidth: 720, margin: '0 auto', position: 'relative' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#FEF2F2', color: '#DC2626', padding: '6px 16px', borderRadius: 20, fontSize: 13, fontWeight: 600, marginBottom: 28 }}>
            <Icon name="heart" size={14} color="#DC2626" /> Your Health Companion
          </div>
          <h1 style={{ fontSize: 'clamp(34px,6vw,62px)', fontWeight: 900, color: dark ? '#F9FAFB' : '#111827', lineHeight: 1.1, letterSpacing: '-2px', marginBottom: 20 }}>
            Understand Your Body,<br /><span style={{ color: '#DC2626' }}>Improve Your Health</span>
          </h1>
          <p style={{ fontSize: 18, color: dark ? '#9CA3AF' : '#6B7280', maxWidth: 520, margin: '0 auto 40px', lineHeight: 1.7 }}>
            Calculate your Body Mass Index instantly. Get personalised insights, track your progress, and take control of your wellness journey.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => navigate('calculator')} style={{ padding: '14px 36px', borderRadius: 12, border: 'none', cursor: 'pointer', background: 'linear-gradient(135deg,#DC2626,#EF4444)', color: '#fff', fontWeight: 700, fontSize: 16, display: 'flex', alignItems: 'center', gap: 10, boxShadow: '0 8px 24px rgba(220,38,38,0.3)' }}>
              <Icon name="calc" size={20} color="#fff" /> Calculate My BMI
            </button>
            <button onClick={() => navigate('about')} style={{ padding: '14px 36px', borderRadius: 12, cursor: 'pointer', fontWeight: 700, fontSize: 16, border: `2px solid ${dark ? '#374151' : '#E5E7EB'}`, background: dark ? '#1F2937' : '#fff', color: dark ? '#D1D5DB' : '#374151' }}>
              Learn More
            </button>
          </div>
        </div>
      </section>

      <section style={{ background: dark ? '#1F2937' : '#111827', padding: '40px 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', gap: 40, justifyContent: 'center', flexWrap: 'wrap' }}>
          {STATS.map((s) => (
            <div key={s.value} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 36, fontWeight: 900, color: '#EF4444' }}>{s.value}</div>
              <div style={{ fontSize: 13, color: '#9CA3AF', marginTop: 4, maxWidth: 160 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: '80px 24px', background: dark ? '#111827' : '#fff' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: 32, fontWeight: 800, color: dark ? '#F9FAFB' : '#111827', marginBottom: 12, letterSpacing: '-1px' }}>
            Everything you need to <span style={{ color: '#DC2626' }}>track your health</span>
          </h2>
          <p style={{ textAlign: 'center', color: dark ? '#9CA3AF' : '#6B7280', marginBottom: 48, fontSize: 16 }}>Powerful tools, beautifully simple. No account required.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 24 }}>
            {FEATURES.map((f) => (
              <div key={f.title} style={featureCard}>
                <div style={{ width: 44, height: 44, borderRadius: 10, background: '#FEF2F2', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                  <Icon name={f.icon} size={22} color="#DC2626" />
                </div>
                <h3 style={{ fontWeight: 700, fontSize: 16, color: dark ? '#F9FAFB' : '#111827', marginBottom: 8 }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: dark ? '#9CA3AF' : '#6B7280', lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '60px 24px', background: dark ? '#1F2937' : '#F9FAFB' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: dark ? '#F9FAFB' : '#111827', marginBottom: 40 }}>How it works</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 32 }}>
            {[
              { step: '1', title: 'Enter Details', desc: 'Input weight, height, age and biological sex' },
              { step: '2', title: 'Get Your BMI',  desc: 'Instantly see your BMI score and category' },
              { step: '3', title: 'Take Action',   desc: 'Follow personalised health recommendations' },
            ].map((s) => (
              <div key={s.step}>
                <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'linear-gradient(135deg,#DC2626,#EF4444)', color: '#fff', fontWeight: 900, fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', boxShadow: '0 6px 16px rgba(220,38,38,0.3)' }}>{s.step}</div>
                <h3 style={{ fontWeight: 700, color: dark ? '#F9FAFB' : '#111827', marginBottom: 8 }}>{s.title}</h3>
                <p style={{ fontSize: 14, color: dark ? '#9CA3AF' : '#6B7280', lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: 'linear-gradient(135deg,#DC2626,#B91C1C)', padding: '64px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 30, fontWeight: 800, color: '#fff', marginBottom: 12 }}>Ready to take control of your health?</h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 28, fontSize: 16 }}>Free forever. No account needed. Results in seconds.</p>
        <button onClick={() => navigate('calculator')} style={{ padding: '14px 44px', borderRadius: 12, border: '2px solid rgba(255,255,255,0.4)', background: 'rgba(255,255,255,0.15)', color: '#fff', fontWeight: 700, fontSize: 16, cursor: 'pointer' }}>
          Get Started — It's Free
        </button>
      </section>
    </div>
  );
};

export default HomePage;
