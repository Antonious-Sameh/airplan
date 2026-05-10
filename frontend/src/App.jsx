import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import { Toaster } from 'sonner';
import ScrollToTop from '@/components/ScrollToTop.jsx';
import LandingPage from '@/pages/LandingPage.jsx';
import HomePage from '@/pages/HomePage.jsx';
import FlightsPage from '@/pages/FlightsPage.jsx';
import BookingPage from '@/pages/BookingPage.jsx';
import MyBookingsPage from '@/pages/MyBookingsPage.jsx';
import LoginPage from '@/pages/LoginPage.jsx';
import AdminDashboardPage from '@/pages/AdminDashboardPage.jsx';
import AddFlightPage from '@/pages/AddFlightPage.jsx';
import ProtectedAdminRoute from '@/components/ProtectedAdminRoute.jsx';
import ProtectedUserRoute from '@/components/ProtectedUserRoute.jsx';
import { AuthProvider } from '@/context/AuthContext.jsx';

function App() {
  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <Toaster position="top-right" richColors />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/flights" element={<FlightsPage />} />
          
          {/* Protected User Routes (Users Only) */}
          <Route 
            path="/home" 
            element={
              <ProtectedUserRoute>
                <HomePage />
              </ProtectedUserRoute>
            } 
          />
          <Route path="/booking/:flightId" element={
            <ProtectedUserRoute>
              <BookingPage />
            </ProtectedUserRoute>
          } />
          <Route 
            path="/my-bookings" 
            element={
              <ProtectedUserRoute>
                <MyBookingsPage />
              </ProtectedUserRoute>
            } 
          />
          
          {/* Protected Admin Routes (Admins Only) */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedAdminRoute>
                <AdminDashboardPage />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/add-flight"
            element={
              <ProtectedAdminRoute>
                <AddFlightPage />
              </ProtectedAdminRoute>
            }
          />
          
          {/* Catch All */}
          <Route path="*" element={<LandingPage />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;