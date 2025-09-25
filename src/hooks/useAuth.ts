import { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import type { Admin } from '../types';

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const storedToken = localStorage.getItem('adminToken');
      
      if (storedToken) {
        try {
          const response = await apiService.verifyAdmin(storedToken);
          if (response.success) {
            setIsAuthenticated(true);
            setAdmin(response.admin);
            setToken(storedToken);
          } else {
            localStorage.removeItem('adminToken');
          }
        } catch (error) {
          console.error('Token verification failed:', error);
          localStorage.removeItem('adminToken');
        }
      }
      
      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (username: string, password: string) => {
    try {
      const response = await apiService.loginAdmin(username, password);
      
      if (response.success) {
        setIsAuthenticated(true);
        setAdmin(response.admin);
        setToken(response.token);
        localStorage.setItem('adminToken', response.token);
        return { success: true };
      } else {
        return { success: false, message: 'Login failed' };
      }
    } catch (error) {
      return { 
        success: false, 
        message: error instanceof Error ? error.message : 'Login failed' 
      };
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    setAdmin(null);
    setToken(null);
    localStorage.removeItem('adminToken');
  };

  return {
    isAuthenticated,
    admin,
    token,
    loading,
    login,
    logout
  };
};