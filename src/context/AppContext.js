import React, { createContext, useContext, useState, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [history, setHistory] = useLocalStorage('bodylytics-history', []);
  const [dark, setDark] = useLocalStorage('bodylytics-dark', false);
  const [page, setPage] = useState('home');

  const saveRecord   = useCallback((r) => setHistory((p) => [...p, r]), [setHistory]);
  const deleteRecord = useCallback((id) => setHistory((p) => p.filter((r) => r.id !== id)), [setHistory]);
  const clearHistory = useCallback(() => setHistory([]), [setHistory]);
  const toggleDark   = useCallback(() => setDark((d) => !d), [setDark]);
  const navigate     = useCallback((p) => { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }); }, []);

  return (
    <AppContext.Provider value={{ page, navigate, history, saveRecord, deleteRecord, clearHistory, dark, toggleDark }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
};
