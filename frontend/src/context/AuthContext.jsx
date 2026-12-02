import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

const ACCESS_TOKEN_KEY = 'creatorhub_token';
const REFRESH_TOKEN_KEY = 'creatorhub_refresh_token';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem(ACCESS_TOKEN_KEY));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const clearSession = useCallback(() => {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    setToken(null);
    setUser(null);
    setError(null);
  }, []);

  useEffect(() => {
    const handleAuthExpired = () => {
      clearSession();
    };

    window.addEventListener('creatorhub:auth-expired', handleAuthExpired);
    return () => {
      window.removeEventListener('creatorhub:auth-expired', handleAuthExpired);
    };
  }, [clearSession]);

  useEffect(() => {
    const loadUser = async () => {
      const storedToken = localStorage.getItem(ACCESS_TOKEN_KEY);
      const storedRefreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);

      if (storedToken || storedRefreshToken) {
        try {
          const res = await authAPI.getMe();
          if (res.success && res.user) {
            setUser(res.user);
            setToken(localStorage.getItem(ACCESS_TOKEN_KEY));
          } else {
            clearSession();
          }
        } catch (err) {
          console.error('Failed to authenticate token:', err);
          clearSession();
        }
      }
      setLoading(false);
    };

    loadUser();
  }, [clearSession]);

  const login = async (email, password) => {
    try {
      setError(null);
      const res = await authAPI.login({ email, password });
      const accessToken = res.accessToken || res.token;

      if (res.success && accessToken) {
        localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
        if (res.refreshToken) {
          localStorage.setItem(REFRESH_TOKEN_KEY, res.refreshToken);
        }
        setToken(accessToken);
        setUser(res.user);
        return { success: true };
      }
    } catch (err) {
      setError(err.message || 'Login failed');
      return { success: false, message: err.message };
    }
  };

  const register = async (userData) => {
    try {
      setError(null);
      const res = await authAPI.register(userData);
      const accessToken = res.accessToken || res.token;

      if (res.success && accessToken) {
        localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
        if (res.refreshToken) {
          localStorage.setItem(REFRESH_TOKEN_KEY, res.refreshToken);
        }
        setToken(accessToken);
        setUser(res.user);
        return { success: true };
      }
    } catch (err) {
      setError(err.message || 'Registration failed');
      return { success: false, message: err.message };
    }
  };

  const logout = () => {
    const storedRefreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);
    if (storedRefreshToken) {
      authAPI.logout(storedRefreshToken).catch(() => {});
    }
    clearSession();
  };

  const updateUserProfile = (updatedData) => {
    setUser((prev) => ({
      ...prev,
      ...updatedData,
    }));
  };

  const clearError = () => setError(null);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        error,
        login,
        register,
        logout,
        updateUserProfile,
        clearError,
        isAuthenticated: !!token && !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
