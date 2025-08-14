// Contoh integrasi frontend dengan backend OAuth
// File ini hanya sebagai referensi dan tidak digunakan dalam backend

// ===== Contoh dengan React dan Axios =====

// Konfigurasi Axios
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Fungsi untuk menambahkan token ke header request
const setAuthToken = (token) => {
  if (token) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete axios.defaults.headers.common['Authorization'];
  }
};

// Fungsi untuk login dengan email dan password
const login = async (email, password) => {
  try {
    const response = await axios.post(`${API_URL}/auth/login`, { email, password });
    
    // Simpan token di localStorage
    localStorage.setItem('token', response.data.token);
    
    // Set token di header Axios
    setAuthToken(response.data.token);
    
    return response.data.user;
  } catch (error) {
    throw error.response.data;
  }
};

// Fungsi untuk registrasi
const register = async (name, email, password) => {
  try {
    const response = await axios.post(`${API_URL}/auth/register`, { name, email, password });
    
    // Simpan token di localStorage
    localStorage.setItem('token', response.data.token);
    
    // Set token di header Axios
    setAuthToken(response.data.token);
    
    return response.data.user;
  } catch (error) {
    throw error.response.data;
  }
};

// Fungsi untuk logout
const logout = async () => {
  try {
    await axios.get(`${API_URL}/auth/logout`);
    
    // Hapus token dari localStorage
    localStorage.removeItem('token');
    
    // Hapus token dari header Axios
    setAuthToken(null);
    
    return true;
  } catch (error) {
    throw error.response.data;
  }
};

// Fungsi untuk mendapatkan data user saat ini
const getCurrentUser = async () => {
  try {
    const response = await axios.get(`${API_URL}/auth/me`);
    return response.data.data;
  } catch (error) {
    throw error.response.data;
  }
};

// ===== Komponen React untuk Login =====

// LoginPage.jsx
import React, { useState } from 'react';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const user = await login(email, password);
      console.log('Login berhasil:', user);
      // Redirect ke dashboard
      window.location.href = '/dashboard';
    } catch (err) {
      setError(err.error || 'Login gagal');
    }
  };
  
  return (
    <div className="login-page">
      <h1>Login</h1>
      
      {error && <div className="error">{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Email</label>
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
          />
        </div>
        
        <div className="form-group">
          <label>Password</label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
          />
        </div>
        
        <button type="submit">Login</button>
      </form>
      
      <div className="oauth-buttons">
        <a href="http://localhost:5000/api/auth/google" className="btn-google">
          Login dengan Google
        </a>
        
        <a href="http://localhost:5000/api/auth/facebook" className="btn-facebook">
          Login dengan Facebook
        </a>
      </div>
    </div>
  );
};

// ===== Komponen React untuk OAuth Callback =====

// OAuthCallback.jsx
import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const OAuthCallback = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const processOAuthCallback = async () => {
      try {
        // Ambil token dari URL
        const params = new URLSearchParams(location.search);
        const token = params.get('token');
        
        if (!token) {
          throw new Error('Token tidak ditemukan');
        }
        
        // Simpan token
        localStorage.setItem('token', token);
        
        // Set token di header Axios
        setAuthToken(token);
        
        // Ambil data user
        await getCurrentUser();
        
        // Redirect ke dashboard
        navigate('/dashboard');
      } catch (err) {
        setError(err.message || 'Autentikasi gagal');
      } finally {
        setLoading(false);
      }
    };
    
    processOAuthCallback();
  }, [location, navigate]);
  
  if (loading) {
    return <div>Memproses autentikasi...</div>;
  }
  
  if (error) {
    return <div className="error">{error}</div>;
  }
  
  return null;
};

// ===== Contoh Protected Route =====

// ProtectedRoute.jsx
import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  
  useEffect(() => {
    const verifyAuth = async () => {
      try {
        // Cek apakah ada token
        const token = localStorage.getItem('token');
        
        if (!token) {
          setIsAuthenticated(false);
          return;
        }
        
        // Set token di header Axios
        setAuthToken(token);
        
        // Verifikasi token dengan mendapatkan data user
        await getCurrentUser();
        
        setIsAuthenticated(true);
      } catch (err) {
        // Token tidak valid
        localStorage.removeItem('token');
        setAuthToken(null);
        setIsAuthenticated(false);
      }
    };
    
    verifyAuth();
  }, []);
  
  if (isAuthenticated === null) {
    return <div>Loading...</div>;
  }
  
  return isAuthenticated ? children : <Navigate to="/login" />;
};

// ===== Penggunaan di App.jsx =====

// App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import OAuthCallback from './pages/OAuthCallback';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/oauth-success" element={<OAuthCallback />} />
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
};

export default App;