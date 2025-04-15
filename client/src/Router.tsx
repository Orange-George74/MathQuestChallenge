import React from 'react';
import { Routes, Route } from 'react-router-dom';
import App from './App';
import AuthCallback from './pages/AuthCallback';
import NotFound from './pages/not-found';

const Router: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/auth/callback" element={<AuthCallback />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default Router;