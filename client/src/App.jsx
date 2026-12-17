import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { ServerWakeBanner } from './components/common/ServerWakeBanner';
import { Home } from './pages/Home';
import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { NotFound } from './pages/NotFound';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <ScrollProgress />
          <ServerWakeBanner />
          <Toaster
            position="bottom-right"
            toastOptions={{
              duration: 4000,
              className: 'glass-card text-xs font-medium dark:text-white',
              style: {
                borderRadius: '14px',
                padding: '12px 16px'
              }
            }}
          />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
