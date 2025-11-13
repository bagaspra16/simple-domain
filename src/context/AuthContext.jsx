import { createContext, useContext, useState, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AuthContext = createContext(null);

const USERNAME = 'samsepiol16';
const PASSWORD = 'thisisthepassword.256';

export function AuthProvider({ children }) {
  const [session, setSession] = useLocalStorage('session', null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    if (session?.loggedIn) {
      setIsAuthenticated(true);
    }
  }, [session]);

  const login = (username, password) => {
    if (username === USERNAME && password === PASSWORD) {
      const newSession = { loggedIn: true, username };
      setSession(newSession);
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setSession(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}

