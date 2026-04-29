import React from 'react';
import { useAuth } from '../context/AuthContext';
import LoginPage from '../pages/LoginPage';

const ProtectedRoute = ({ component: Component, requiredRole }) => {
  const { user } = useAuth();

  if (!user) {
    return <LoginPage />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return (
      <div style={{ textAlign: 'center', padding: '50px', color: '#ff6b6b' }}>
        <h2>Access Denied</h2>
        <p>You don't have permission to access this page.</p>
      </div>
    );
  }

  return <Component />;
};

export default ProtectedRoute;
