import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useApp } from '@/contexts/AppContext';

const ProtectedRoute = () => {
  const { user, loading } = useApp();

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return user ? <Outlet /> : <Navigate to="/auth" replace />;
};

export default ProtectedRoute;