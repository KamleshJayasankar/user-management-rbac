import { createContext, useEffect, useState } from 'react';
import {
  getCurrentUser,
  loginUser,
  logoutUser,
  registerUser,
} from '../api/authAPI';

// Store authentication state and actions for the entire application.
export const AuthContext = createContext(null);

// Normalize backend user payloads so the frontend can rely on a single shape.
const normalizeUser = (incomingUser) => {
  if (!incomingUser) {
    return null;
  }

  return {
    ...incomingUser,
    _id: incomingUser._id || incomingUser.id,
    id: incomingUser.id || incomingUser._id,
  };
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('authUser');
    return storedUser ? normalizeUser(JSON.parse(storedUser)) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  // Restore the user session from local storage by validating it with the backend.
  useEffect(() => {
    const restoreSession = async () => {
      const storedToken = localStorage.getItem('token');

      if (!storedToken) {
        setLoading(false);
        return;
      }

      try {
        const data = await getCurrentUser();
        const normalizedUser = normalizeUser(data.user);
        setUser(normalizedUser);
        localStorage.setItem('authUser', JSON.stringify(normalizedUser));
      } catch (error) {
        localStorage.removeItem('token');
        localStorage.removeItem('authUser');
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);

  // Log in the user, persist auth state, and expose the response to callers.
  const login = async (credentials) => {
    const data = await loginUser(credentials);
    const normalizedUser = normalizeUser(data.user);
    setToken(data.accessToken);
    setUser(normalizedUser);
    localStorage.setItem('token', data.accessToken);
    localStorage.setItem('authUser', JSON.stringify(normalizedUser));
    return data;
  };

  // Register a new user account without auto-logging them into the app.
  const register = async (payload) => {
    const data = await registerUser(payload);
    return data;
  };

  // Log out locally and server-side.
  const logout = async () => {
    try {
      await logoutUser();
    } finally {
      setToken(null);
      setUser(null);
      localStorage.removeItem('token');
      localStorage.removeItem('authUser');
    }
  };

  // Keep the current user object synchronized after profile edits.
  const updateUser = (nextUser) => {
    const normalizedUser = normalizeUser(nextUser);
    setUser(normalizedUser);
    localStorage.setItem('authUser', JSON.stringify(normalizedUser));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        register,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
