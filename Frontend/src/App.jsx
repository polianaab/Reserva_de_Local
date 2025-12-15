import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import UserHome from './pages/UserHome';
import AdminHome from './pages/AdminHome';
import { initDemoData } from './utils/demo';

function AppRoutes(){
  return (
    <Routes>
      <Route path="/" element={<Login/>} />
      <Route path="/register" element={<Register/>} />
      <Route path="/home" element={<UserHome/>} />
      <Route path="/admin/*" element={<AdminHome/>} />
    </Routes>
  );
}

export default function App(){
  useEffect(()=> { initDemoData(); }, []);
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
