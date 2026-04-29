import React, { createContext, useState, useContext, useEffect } from 'react';
import { loginUser, registerUser } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true); // Start as true to check localStorage
  const [error, setError] = useState(null);

  // 1. AUTO-LOGIN ON REFRESH
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    
    if (storedUser && token) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  // 2. LOGIN FUNCTION
  const login = async (credentials) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await loginUser(credentials);
      const { user, token } = response.data;

      // Save to state
      setUser(user);

      // Save to localStorage (Token is used by our api interceptor)
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('token', token);

      setIsLoading(false);
      return true;
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
      setIsLoading(false);
      return false;
    }
  };

  // 3. REGISTER FUNCTION
  const register = async (userData) => {
    setIsLoading(true);
    setError(null);
    try {
      await registerUser(userData);
      setIsLoading(false);
      return true; // Success! LoginPage will handle the redirect
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
      setIsLoading(false);
      return false;
    }
  };

  // 4. LOGOUT FUNCTION
  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      setUser, 
      login, 
      register, 
      logout, 
      isLoading, 
      error 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};