import React, { useEffect, useState } from 'react';
import { AuthContext } from './context';
import type { AuthContextValue, User } from './types';

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const initialize = async () => {
      try {
        const token = localStorage.getItem('auth_token');
        if (token) {
          // Placeholder: validate token / fetch user profile if needed
          setUser({ id: 'anonymous', name: 'Usuário' });
          setIsAuthenticated(true);
        }
      } finally {
        setIsLoading(false);
      }
    };
    initialize();
  }, []);

  const login = async (email: string, password: string) => {
    // Placeholder for login flow
    localStorage.setItem('auth_token', 'demo-token');
    setUser({ id: 'demo', name: 'Demo User', email });
    setIsAuthenticated(true);
  };

  const logout = async () => {
    localStorage.removeItem('auth_token');
    setUser(null);
    setIsAuthenticated(false);
  };

  const value: AuthContextValue = {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
