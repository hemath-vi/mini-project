import { createContext, useContext, useState, ReactNode } from 'react';
import type { User } from '../types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (provider: 'github' | 'google' | 'email') => Promise<void>;
  logout: () => void;
  signup: (email: string, password: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const mockUser: User = {
  id: '1',
  username: 'alexjohnson',
  email: 'alex@example.com',
  avatar: 'https://images.unsplash.com/photo-1472098547158-a53f365da70e?w=100&h=100&fit=crop&crop=face',
  bio: 'Full-stack developer passionate about open source',
  skills: ['TypeScript', 'React', 'Node.js', 'Python'],
  githubUrl: 'https://github.com/alexjohnson',
  reputation: 2847,
  contributions: 156,
  acceptedPRs: 42,
  repositories: 12,
  createdAt: '2023-06-15T10:00:00Z',
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (_provider: 'github' | 'google' | 'email') => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    setUser(mockUser);
  };

  const logout = () => {
    setUser(null);
  };

  const signup = async (email: string, _password: string) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    setUser({ ...mockUser, email });
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout, signup }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
