import React, { createContext, useContext, useState, useEffect } from 'react';
import flightsData from '@/data/flights.json';
import bookingsData from '@/data/bookings.json';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initialize seed data if not present
    if (!localStorage.getItem('flights')) {
      localStorage.setItem('flights', JSON.stringify(flightsData));
    }
    if (!localStorage.getItem('bookings')) {
      localStorage.setItem('bookings', JSON.stringify(bookingsData));
    }
    if (!localStorage.getItem('skylineUsers')) {
      localStorage.setItem('skylineUsers', JSON.stringify([]));
    }

    // Unify authentication check
    const storedUser = localStorage.getItem('auth_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    
    setIsLoading(false);
  }, []);

  const login = async (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const lowerEmail = email.toLowerCase().trim();

        // 1. Check Admin Hardcoded Credentials
        if (lowerEmail === 'ereeny11@gmail.com' && password === '123456789') {
          const adminUser = { email: lowerEmail, role: 'admin', fullName: 'System Admin' };
          localStorage.setItem('auth_user', JSON.stringify(adminUser));
          setUser(adminUser);
          resolve({ success: true, role: 'admin' });
          return;
        }

        // 2. Check regular users
        const users = JSON.parse(localStorage.getItem('skylineUsers') || '[]');
        const existingUser = users.find(u => u.email.toLowerCase() === lowerEmail);

        if (existingUser) {
          if (existingUser.password === password) {
            const userToStore = { ...existingUser, role: 'user' };
            // Don't store password in session
            delete userToStore.password;
            
            localStorage.setItem('auth_user', JSON.stringify(userToStore));
            setUser(userToStore);
            resolve({ success: true, role: 'user' });
          } else {
            reject(new Error('Invalid password. Please try again.'));
          }
        } else {
          // 3. Auto-Register new user if not found
          const newUser = {
            id: crypto.randomUUID(),
            fullName: lowerEmail.split('@')[0],
            email: lowerEmail,
            password: password, // Storing in DB simulation
            phone: '',
            createdAt: new Date().toISOString()
          };
          
          users.push(newUser);
          localStorage.setItem('skylineUsers', JSON.stringify(users));

          const userToStore = { ...newUser, role: 'user' };
          delete userToStore.password;

          localStorage.setItem('auth_user', JSON.stringify(userToStore));
          setUser(userToStore);
          resolve({ success: true, role: 'user', isNew: true });
        }
      }, 600); // Simulate network delay
    });
  };

  const logout = () => {
    localStorage.removeItem('auth_user');
    setUser(null);
  };

  const value = {
    user,
    isLoggedIn: !!user,
    isAdmin: user?.role === 'admin',
    isUser: user?.role === 'user',
    login,
    logout,
    isLoading
  };

  return (
    <AuthContext.Provider value={value}>
      {!isLoading && children}
    </AuthContext.Provider>
  );
};