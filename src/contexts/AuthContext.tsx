import React, { useEffect, useState, createContext, useContext } from 'react';
import { User, UserRole } from '../types';
import { mockUsers } from '../data/mockData';
interface AuthContextType {
  currentUser: User | null;
  isAuthenticated: boolean;
  login: (email: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);
export const AuthProvider = ({ children }: {children: ReactNode;}) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    // Check local storage for saved session on mount
    const savedUser = localStorage.getItem('unipay_user');
    if (savedUser) {
      try {
        setCurrentUser(JSON.parse(savedUser));
      } catch (e) {
        console.error('Failed to parse user session');
      }
    }
    setIsLoading(false);
  }, []);
  const login = async (email: string) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800));
    // Mock authentication logic based on email
    const user = mockUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
    if (user) {
      setCurrentUser(user);
      localStorage.setItem('unipay_user', JSON.stringify(user));
    } else {
      // Default to student if not found in mock data for demo purposes
      const newStudent: User = {
        id: `s_${Date.now()}`,
        name: email.split('@')[0],
        email,
        role: UserRole.STUDENT,
        universityId: 'u1',
        avatar: `https://i.pravatar.cc/150?u=${email}`
      };
      setCurrentUser(newStudent);
      localStorage.setItem('unipay_user', JSON.stringify(newStudent));
    }
    setIsLoading(false);
  };
  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('unipay_user');
  };
  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthenticated: !!currentUser,
        login,
        logout,
        isLoading
      }}>
      
      {children}
    </AuthContext.Provider>);

};
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};