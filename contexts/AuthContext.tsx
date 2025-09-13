import React, { createContext, useState, useContext, ReactNode } from 'react';
import AuthModal from '../components/AuthModal';

interface User {
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string, password?: string, name?: string) => void;
  signup: (name: string, email: string, password?: string) => void;
  logout: () => void;
  sendPasswordResetEmail: (email: string) => void;
  openAuthModal: (view: 'login' | 'signup') => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [authModalState, setAuthModalState] = useState<'hidden' | 'login' | 'signup'>('hidden');

  const login = (email: string, password?: string, name?: string) => {
    // Mock login
    console.log(`Logging in with ${email}`);
    setUser({ name: name || 'Demo User', email: email });
    closeAuthModal();
  };

  const signup = (name: string, email: string, password?: string) => {
    // Mock signup
    console.log(`Signing up ${name} with ${email}`);
    setUser({ name, email });
    closeAuthModal();
  };

  const logout = () => {
    setUser(null);
  };

  const sendPasswordResetEmail = (email: string) => {
    // Mock sending password reset email
    console.log(`Password reset link sent to ${email}.`);
    // Ideally, show a success message to the user.
    alert(`A password reset link has been sent to ${email}.`);
    closeAuthModal();
  };

  const openAuthModal = (view: 'login' | 'signup') => {
    setAuthModalState(view);
  };

  const closeAuthModal = () => {
    setAuthModalState('hidden');
  };
  
  const value = {
    user,
    isLoggedIn: !!user,
    login,
    signup,
    logout,
    sendPasswordResetEmail,
    openAuthModal,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
      {authModalState !== 'hidden' && (
        <AuthModal initialView={authModalState} onClose={closeAuthModal} />
      )}
    </AuthContext.Provider>
  );
};