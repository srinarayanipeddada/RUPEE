import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import NLPAssistant from './pages/NLPAssistant';
import CreditAnalysis from './pages/CreditAnalysis';
import SmartWallet from './pages/SmartWallet';
import FinancialAnalytics from './pages/FinancialAnalytics';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/assistant" element={<ProtectedRoute><NLPAssistant /></ProtectedRoute>} />
            <Route path="/credit-analysis" element={<ProtectedRoute><CreditAnalysis /></ProtectedRoute>} />
            <Route path="/wallet" element={<ProtectedRoute><SmartWallet /></ProtectedRoute>} />
            <Route path="/analytics" element={<ProtectedRoute><FinancialAnalytics /></ProtectedRoute>} />
           <Route path="*" element={<NotFound />} />
         </Routes>
       </main>
     </AuthProvider>
   </BrowserRouter>
 );
}
