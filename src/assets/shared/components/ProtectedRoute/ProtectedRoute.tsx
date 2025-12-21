import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '@store/authStore';
import { Loading } from '@shared/components';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated, _hasHydrated } = useAuthStore((state) => ({
    isAuthenticated: state.isAuthenticated,
    _hasHydrated: state._hasHydrated,
  }));

  // Wait for hydration before checking authentication
  if (!_hasHydrated) {
    return <Loading fullScreen message="Loading..." />;
  }

  if (!isAuthenticated) {
    console.log('Not authenticated, redirecting to login');
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
