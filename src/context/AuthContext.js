import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const USERS_STORAGE_KEY = '@fleetpulse_users';
const SESSION_STORAGE_KEY = '@fleetpulse_session';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const storedSession = await AsyncStorage.getItem(SESSION_STORAGE_KEY);
        if (storedSession) {
          setUser(JSON.parse(storedSession));
        }
      } catch {
        // Ignore storage read errors on startup
      } finally {
        setIsLoading(false);
      }
    };

    restoreSession();
  }, []);

  const register = async ({ name, email, phone, companyName, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const rawUsers = await AsyncStorage.getItem(USERS_STORAGE_KEY);
    const users = rawUsers ? JSON.parse(rawUsers) : [];

    const existingUser = users.find(
      (u) => u.email.toLowerCase() === normalizedEmail
    );
    if (existingUser) {
      throw new Error('An account with this email already exists.');
    }

    const newUser = {
      id: Date.now().toString(),
      name: name.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      companyName: companyName.trim(),
      password,
    };

    const updatedUsers = [...users, newUser];
    await AsyncStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updatedUsers));

    const sessionUser = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone,
      companyName: newUser.companyName,
    };
    await AsyncStorage.setItem(
      SESSION_STORAGE_KEY,
      JSON.stringify(sessionUser)
    );
    setUser(sessionUser);
    return sessionUser;
  };

  const login = async ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const rawUsers = await AsyncStorage.getItem(USERS_STORAGE_KEY);
    const users = rawUsers ? JSON.parse(rawUsers) : [];

    const foundUser = users.find(
      (u) => u.email.toLowerCase() === normalizedEmail
    );
    if (!foundUser || foundUser.password !== password) {
      throw new Error('Invalid email or password.');
    }

    const sessionUser = {
      id: foundUser.id,
      name: foundUser.name,
      email: foundUser.email,
      phone: foundUser.phone,
      companyName: foundUser.companyName,
    };
    await AsyncStorage.setItem(
      SESSION_STORAGE_KEY,
      JSON.stringify(sessionUser)
    );
    setUser(sessionUser);
    return sessionUser;
  };

  const logout = async () => {
    setUser(null);
    try {
      await AsyncStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // Ignore storage removal errors
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isLoading,
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
