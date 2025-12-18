
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import UsersPage from './pages/UsersPage';
import ProductsPage from './pages/ProductsPage';
import { storage } from './services/storage';
import { AuthState } from './types';

const App: React.FC = () => {
  const [auth, setAuth] = useState<AuthState>(() => {
    const saved = storage.getAuth();
    return saved || { isAuthenticated: false, user: null };
  });

  const handleLogin = (email: string) => {
    const newAuth = {
      isAuthenticated: true,
      user: {
        name: email.split('@')[0],
        email: email,
        avatar: `https://picsum.photos/seed/${email}/200`
      }
    };
    setAuth(newAuth);
    storage.setAuth(newAuth);
  };

  const handleLogout = () => {
    setAuth({ isAuthenticated: false, user: null });
    storage.clearAuth();
  };

  return (
    <HashRouter>
      <Routes>
        <Route 
          path="/login" 
          element={!auth.isAuthenticated ? <LoginPage onLogin={handleLogin} /> : <Navigate to="/" />} 
        />
        <Route 
          path="/" 
          element={auth.isAuthenticated ? <DashboardPage user={auth.user} onLogout={handleLogout} /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/users" 
          element={auth.isAuthenticated ? <UsersPage user={auth.user} onLogout={handleLogout} /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/products" 
          element={auth.isAuthenticated ? <ProductsPage user={auth.user} onLogout={handleLogout} /> : <Navigate to="/login" />} 
        />
      </Routes>
    </HashRouter>
  );
};

export default App;
