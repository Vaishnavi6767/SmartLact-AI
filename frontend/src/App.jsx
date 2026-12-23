import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Landing from './pages/Landing';
import Home from './pages/Home';
import Upload from './pages/Upload';
import HistoryPage from './pages/History';
import About from './pages/About';
import Navbar from './components/Navbar';

// Set default axios config
axios.defaults.baseURL = 'http://localhost:5000/api';
axios.defaults.withCredentials = true;

const ProtectedRoute = ({ children, isAuthenticated }) => {
  if (!isAuthenticated) return <Navigate to="/" />;
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        {children}
      </main>
    </div>
  );
};

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      await axios.get('/auth/check');
      setIsAuthenticated(true);
    } catch (err) {
      setIsAuthenticated(false);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <Routes>
      <Route path="/" element={isAuthenticated ? <Navigate to="/home" /> : <Landing setIsAuthenticated={setIsAuthenticated} />} />
      <Route path="/home" element={
        <ProtectedRoute isAuthenticated={isAuthenticated}>
          <Home />
        </ProtectedRoute>
      } />
      <Route path="/upload" element={
        <ProtectedRoute isAuthenticated={isAuthenticated}>
          <Upload />
        </ProtectedRoute>
      } />
      <Route path="/history" element={
        <ProtectedRoute isAuthenticated={isAuthenticated}>
          <HistoryPage />
        </ProtectedRoute>
      } />
      <Route path="/about" element={
        <ProtectedRoute isAuthenticated={isAuthenticated}>
          <About />
        </ProtectedRoute>
      } />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default App;
