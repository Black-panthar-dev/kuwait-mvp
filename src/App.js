import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import { setAuthToken } from './api';
import NavBar from './components/NavBar';
import Login from './components/Login';
import Signup from './components/Signup';
import Listings from './components/Listings';
import CreateListing from './components/CreateListing';

function Home() {
  return (
    <div className="page-card">
      <h2>Welcome to Kuwait Equipment Marketplace</h2>
      <p>Browse equipment listings, create new rentals, and manage your account.</p>
      <p>Use the navigation links to get started.</p>
    </div>
  );
}

function App() {
  const [token, setToken] = useState(localStorage.getItem('marketplace_token'));

  useEffect(() => {
    setAuthToken(token);
  }, [token]);

  function handleLogin(newToken) {
    localStorage.setItem('marketplace_token', newToken);
    setToken(newToken);
  }

  function handleLogout() {
    localStorage.removeItem('marketplace_token');
    setToken(null);
  }

  return (
    <BrowserRouter>
      <div className="app-shell">
        <NavBar user={!!token} onLogout={handleLogout} />
        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/listings" element={token ? <Listings /> : <Navigate to="/login" />} />
            <Route path="/create" element={token ? <CreateListing /> : <Navigate to="/login" />} />
            <Route path="/my" element={token ? <Listings showMine /> : <Navigate to="/login" />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
