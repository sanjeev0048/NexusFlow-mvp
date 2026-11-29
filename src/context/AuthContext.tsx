import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { getStoredData, setStoredData, STORAGE_KEYS } from '../lib/storage';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  loginAsDemoUser: (role?: UserRole) => void;
  loginWithEmail: (email: string, pass: string) => Promise<{ error?: string }>;
  signUpWithEmail: (name: string, email: string, pass: string) => Promise<{ error?: string }>;
  logout: () => void;
  isSupabaseActive: boolean;
}

const defaultAdminUser: User = {
  id: 'usr-admin-01',
  name: 'Sanjeev',
  email: 'nexusflow@gmail.com',
  role: 'admin',
  organizationId: 'org-demo-001',
  organizationName: 'NexusFlow Technologies Inc.',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    return getStoredData<User | null>(STORAGE_KEYS.USER, defaultAdminUser);
  });

  useEffect(() => {
    if (user) {
      setStoredData(STORAGE_KEYS.USER, user);
    } else {
      window.localStorage.removeItem(STORAGE_KEYS.USER);
    }
  }, [user]);

  // Demo user preset switch with consistent Indian corporate personas
  const loginAsDemoUser = (role: UserRole = 'admin') => {
    let name = 'Sanjeev';
    let email = 'nexusflow@gmail.com';
    let avatar = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80';
    
    if (role === 'sales') {
      name = 'Karthik Raj';
      email = 'karthik.raj@example.com';
      avatar = 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80';
    } else if (role === 'hr') {
      name = 'Priya Raman';
      email = 'priya.raman@example.com';
      avatar = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80';
    } else if (role === 'finance') {
      name = 'Divya Krishnan';
      email = 'divya.krishnan@example.com';
      avatar = 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80';
    }

    const demoUser: User = {
      id: `usr-${role}-demo`,
      name,
      email,
      role,
      organizationId: 'org-demo-001',
      organizationName: 'NexusFlow Technologies Inc.',
      avatar
    };
    setUser(demoUser);
  };

  const loginWithEmail = async (email: string, pass: string): Promise<{ error?: string }> => {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password: pass });
      if (error) return { error: error.message };
      if (data.user) {
        setUser({
          id: data.user.id,
          name: data.user.user_metadata?.full_name || email.split('@')[0],
          email: data.user.email || email,
          role: 'admin',
          organizationId: data.user.user_metadata?.organization_id || 'org-live-01',
          organizationName: data.user.user_metadata?.organization_name || 'Enterprise Workspace',
          avatar: defaultAdminUser.avatar
        });
        return {};
      }
    }

    // Offline / Demo authentication
    const displayName = email.toLowerCase() === 'nexusflow@gmail.com' ? 'Sanjeev' : email.split('@')[0].replace('.', ' ').replace(/^./, str => str.toUpperCase());
    setUser({
      id: 'usr-offline-01',
      name: displayName,
      email,
      role: 'admin',
      organizationId: 'org-demo-001',
      organizationName: 'NexusFlow Technologies Inc.',
      avatar: defaultAdminUser.avatar
    });
    return {};
  };

  const signUpWithEmail = async (name: string, email: string, pass: string): Promise<{ error?: string }> => {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password: pass,
        options: {
          data: {
            full_name: name,
            organization_name: `${name}'s Organization`
          }
        }
      });
      if (error) return { error: error.message };
      if (data.user) {
        setUser({
          id: data.user.id,
          name,
          email,
          role: 'admin',
          organizationId: 'org-live-01',
          organizationName: `${name}'s Organization`,
          avatar: defaultAdminUser.avatar
        });
        return {};
      }
    }

    // Offline / Demo Signup
    setUser({
      id: `usr-${Date.now()}`,
      name,
      email,
      role: 'admin',
      organizationId: `org-${Date.now()}`,
      organizationName: `${name}'s Organization`,
      avatar: defaultAdminUser.avatar
    });
    return {};
  };

  const logout = () => {
    if (isSupabaseConfigured && supabase) {
      supabase.auth.signOut().catch(() => {});
    }
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        loginAsDemoUser,
        loginWithEmail,
        signUpWithEmail,
        logout,
        isSupabaseActive: isSupabaseConfigured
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
