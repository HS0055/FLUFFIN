import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../lib/auth';

export default function ProtectedRoute({ children }) {
  const { user, booted } = useAuth();
  if (!booted) {
    return (
      <div data-testid="auth-loading" className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="h-8 w-8 border-2 border-teal-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }
  if (!user) return <Navigate to="/admin/login" replace />;
  return children;
}
