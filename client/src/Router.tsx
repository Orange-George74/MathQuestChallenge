import React, { useEffect } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import App from './App';
import AuthCallback from './pages/AuthCallback';
import NotFound from './pages/not-found';

const Router: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Handle auth callback from query parameter
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const isAuthCallback = params.get("auth_callback");
    
    if (isAuthCallback === 'true') {
      // If redirected from the auth callback endpoint, process it
      console.log("Auth callback detected, handling authentication");
      navigate('/auth/callback' + location.search);
    }
  }, [location, navigate]);
  
  return (
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/auth/callback" element={<AuthCallback />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default Router;