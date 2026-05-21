import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { StepsSection } from './components/StepsSection';
import { ValueProp } from './components/ValueProp';
import { FeaturesSection } from './components/FeaturesSection';
import { Pricing } from './components/Pricing';
import { Calculator } from './components/Calculator';
import { LocationSection } from './components/LocationSection';
import { ContactSection } from './components/ContactSection';
import Footer from './components/Footer';
import { LoginPage } from './components/LoginPage';
import { Dashboard } from './components/Dashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { WhatsAppButton } from './components/WhatsAppButton';

type ViewState = 'landing' | 'login' | 'dashboard' | 'admin';

function App() {
  const [currentView, setCurrentView] = useState<ViewState>('landing');

  const handleLogin = () => {
    setCurrentView('dashboard');
  };

  const handleAdminLogin = () => {
    setCurrentView('admin');
  };

  const handleLogout = () => {
    setCurrentView('landing');
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col font-display overflow-x-hidden">

      {/* View: Landing Page */}
      {currentView === 'landing' && (
        <>
          <Header
            onLoginClick={() => setCurrentView('login')}
            onNavigateHome={() => setCurrentView('landing')}
          />
          <main className="flex-grow flex flex-col w-full">
            <Hero />
            <StepsSection />
            <ValueProp />
            <FeaturesSection />
            <Pricing />
            <Calculator />
            <LocationSection />
            <ContactSection />
          </main>
          <Footer />
        </>
      )}

      {/* View: Login Page */}
      {currentView === 'login' && (
        <LoginPage
          onLogin={handleLogin}
          onAdminLogin={handleAdminLogin}
          onBack={() => setCurrentView('landing')}
        />
      )}

      {/* View: User Dashboard */}
      {currentView === 'dashboard' && (
        <Dashboard onLogout={handleLogout} />
      )}

      {/* View: Admin Dashboard */}
      {currentView === 'admin' && (
        <AdminDashboard onLogout={handleLogout} />
      )}

      {/* WhatsApp Floating Button */}
      <WhatsAppButton />

    </div>
  );
}

export default App;