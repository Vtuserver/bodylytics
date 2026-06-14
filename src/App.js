import React, { useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { AppProvider, useApp } from './context/AppContext';
import { ToastProvider } from './context/ToastContext';
import Navbar      from './components/Navbar';
import Footer      from './components/Footer';
import HomePage    from './pages/HomePage';
import CalculatorPage from './pages/CalculatorPage';
import HistoryPage from './pages/HistoryPage';
import AboutPage   from './pages/AboutPage';

const AppShell = () => {
  const { page, dark } = useApp();

  useEffect(() => {
    document.title = 'Bodylytics — BMI Calculator';
    document.body.style.background = dark ? '#111827' : '#F9FAFB';
  }, [dark]);

  const pages = {
    home:       <HomePage />,
    calculator: <CalculatorPage />,
    history:    <HistoryPage />,
    about:      <AboutPage />,
  };

  return (
    <div style={{ minHeight: '100vh', background: dark ? '#111827' : '#F9FAFB', transition: 'background 0.3s' }}>
      <Navbar />
      <main>{pages[page] || <HomePage />}</main>
      <Footer />
    </div>
  );
};

const App = () => (
  <AppProvider>
    <ToastProvider>
      <AppShell />
      <Analytics />
    </ToastProvider>
  </AppProvider>
);

export default App;
