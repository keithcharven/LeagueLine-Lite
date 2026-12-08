import { createContext, useContext, useState } from 'react';
import { loginUser } from '../api/leagueApi';
import { loginUser, registerUser } from '../api/leagueApi';

const STORAGE_KEY = 'll_lite_user';
const AuthContext = createContext(null);

function loadStoredUser() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {

  const register = async (payload) => {
  const authData = await registerUser(payload);
  setUser(authData);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(authData));
  return authData;
};


  const [user, setUser] = useState(loadStoredUser);

  const login = async (email, password) => {
    const authData = await loginUser({ email, password });
    setUser(authData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(authData));
    return authData;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  const value = {
    
    user,
    isAuthenticated: Boolean(user),
    isOrganizer: user?.role === 'ORGANIZER',
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}