import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext.jsx';

const ProtectedUserRoute = ({ children }) => {
  const { isLoggedIn, isUser, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return null;

  // We explicitly check for isUser so admins don't access user-only pages like my-bookings 
  // unless intended. But generally, if they need login, we check here.
  if (!isLoggedIn || !isUser) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedUserRoute;