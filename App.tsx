
import React, { useState } from 'react';
import CinematicIntro from './components/CinematicIntro';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import { User, UserRole } from './types';
import { LoadingProvider } from './context/LoadingContext';
import { AppProvider } from './context/AppContext';

const AppContent: React.FC = () => {
  const [showIntro, setShowIntro] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  const handleIntroComplete = () => setShowIntro(false);

  const handleLogin = (username: string, role: UserRole) => {
    setUser({
      username,
      role,
      language: 'en',
      themeColor: '#d4af37'
    });
  };

  const handleLogout = () => setUser(null);

  if (showIntro) return <CinematicIntro onComplete={handleIntroComplete} />;
  if (!user) return <Login onLogin={handleLogin} />;

  return <Dashboard user={user} onLogout={handleLogout} />;
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <LoadingProvider>
        <AppContent />
      </LoadingProvider>
    </AppProvider>
  );
};

export default App;
