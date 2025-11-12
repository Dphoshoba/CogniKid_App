import React, { createContext, useContext, useState, useEffect } from 'react';
import AdminService from '../services/AdminService';

interface User {
  id: string;
  name: string;
  email: string;
  isPremium: boolean;
  isAdmin?: boolean;
  premiumExpiry?: Date;
  preferences: {
    theme: 'light' | 'dark';
    notifications: boolean;
  };
}

interface UserContextType {
  user: User | null;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  upgradeToPremium: () => Promise<void>;
  setAdminAccess: () => void;
  removeAdminAccess: () => void;
  updatePreferences: (preferences: Partial<User['preferences']>) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Load user data from localStorage or API
    const loadUser = async () => {
      try {
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
          const userData = JSON.parse(savedUser);
          console.log('🔍 UserContext loaded user:', userData);
          console.log('🔍 Is Admin:', userData.isAdmin);
          console.log('🔍 Is Premium:', userData.isPremium);
          setUser(userData);
        } else {
          console.log('🔍 No user data found in localStorage');
        }
      } catch (err) {
        console.error('❌ Failed to load user data:', err);
        setError('Failed to load user data');
      } finally {
        setIsLoading(false);
      }
    };

    loadUser();
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);

    try {
      // Simulate API call
      const mockUser: User = {
        id: 'user123',
        name: 'Test User',
        email,
        isPremium: false,
        preferences: {
          theme: 'light',
          notifications: true,
        },
      };

      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
    } catch (err) {
      setError('Failed to login');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const updatePreferences = (preferences: Partial<User['preferences']>) => {
    if (!user) return;

    const updatedUser = {
      ...user,
      preferences: {
        ...user.preferences,
        ...preferences,
      },
    };

    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  const upgradeToPremium = async () => {
    if (!user) throw new Error('User not logged in');

    setIsLoading(true);
    setError(null);

    try {
      // Simulate API call
      const updatedUser = {
        ...user,
        isPremium: true,
        premiumExpiry: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year from now
      };

      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    } catch (err) {
      setError('Failed to upgrade to premium');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const setAdminAccess = () => {
    const adminService = AdminService.getInstance();
    const adminUser = adminService.createAdminUser();
    setUser(adminUser);
  };

  const removeAdminAccess = () => {
    const adminService = AdminService.getInstance();
    adminService.removeAdminUser();
    setUser(null);
  };

  return (
    <UserContext.Provider
      value={{
        user,
        isLoading,
        error,
        login,
        logout,
        updatePreferences,
        upgradeToPremium,
        setAdminAccess,
        removeAdminAccess
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export default UserContext;