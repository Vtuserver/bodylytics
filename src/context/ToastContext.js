import React, { createContext, useContext, useState, useCallback } from 'react';

const ToastContext = createContext(null);
let tid = 0;

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'success') => {
    const id = ++tid;
    setToasts((p) => [...p, { id, message, type }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3500);
  }, []);

  const styles = {
    success: { bg: '#F0FDF4', border: '#86EFAC', color: '#15803D', icon: '✓' },
    error:   { bg: '#FEF2F2', border: '#FECACA', color: '#B91C1C', icon: '✕' },
    info:    { bg: '#EFF6FF', border: '#BFDBFE', color: '#1D4ED8', icon: 'i' },
    warning: { bg: '#FFFBEB', border: '#FDE68A', color: '#B45309', icon: '!' },
  };

  return (
    <ToastContext.Provider value={addToast}>
      {children}
      <div style={{ position: 'fixed', top: 20, right: 20, zIndex: 9999, display: 'flex', flexDirection: 'column', gap: 10, pointerEvents: 'none' }}>
        {toasts.map((t) => {
          const s = styles[t.type] || styles.success;
          return (
            <div key={t.id} className="slide-in"
              onClick={() => setToasts((p) => p.filter((x) => x.id !== t.id))}
              style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 18px', borderRadius: 12, cursor: 'pointer', background: s.bg, border: `1px solid ${s.border}`, color: s.color, fontWeight: 600, fontSize: 14, maxWidth: 340, boxShadow: '0 4px 20px rgba(0,0,0,0.12)', pointerEvents: 'all' }}>
              <span style={{ width: 22, height: 22, borderRadius: '50%', background: s.color, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 800, flexShrink: 0 }}>{s.icon}</span>
              {t.message}
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);
