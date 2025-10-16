import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/core/contexts/auth/useAuth';
import LoadingSpinner from '@/core/components/LoadingSpinner/main';

export const ProtectedRoute = ({ children }: { children: React.ReactElement }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return <LoadingSpinner />;
  if (!isAuthenticated) return <Navigate to="/auth/login" state={{ from: location }} replace />;

  return children;
};

export default ProtectedRoute;
