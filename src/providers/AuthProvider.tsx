import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { Session } from '@supabase/supabase-js';
import type { AuthUser } from '../domain/providers/IAuthProvider';
import { supabase, isSupabaseConfigured } from '../infrastructure/supabase/supabaseClient';
import {
  isSupabaseAdminUser,
  mapSupabaseUser,
} from '../infrastructure/providers/supabase/SupabaseAuthProvider';

export interface AuthContextValue {
  user: AuthUser | null;
  session: Session | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isLoading: boolean;
  isPasswordRecovery: boolean;
  authConfigError: string | null;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  sendPasswordReset: (email: string) => Promise<void>;
  updatePassword: (newPassword: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isPasswordRecovery, setIsPasswordRecovery] = useState<boolean>(false);

  const authConfigError = isSupabaseConfigured
    ? null
    : 'Supabase authentication is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.';

  const applySession = useCallback(async (nextSession: Session | null) => {
    if (!nextSession?.user) {
      setSession(null);
      setUser(null);
      return;
    }

    if (!isSupabaseAdminUser(nextSession.user)) {
      // Fail closed: reject authenticated non-admin accounts from admin portal
      if (supabase) {
        await supabase.auth.signOut();
      }
      setSession(null);
      setUser(null);
      return;
    }

    setSession(nextSession);
    setUser(mapSupabaseUser(nextSession.user));
  }, []);

  useEffect(() => {
    const client = supabase;
    if (!client) {
      setIsLoading(false);
      return;
    }

    let isMounted = true;

    const initSession = async () => {
      try {
        const { data, error } = await client.auth.getSession();
        if (!isMounted) return;
        if (error) {
          setSession(null);
          setUser(null);
        } else {
          await applySession(data.session);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void initSession();

    const { data: listener } = client.auth.onAuthStateChange((event, nextSession) => {
      if (!isMounted) return;
      if (event === 'PASSWORD_RECOVERY') {
        setIsPasswordRecovery(true);
      } else if (event === 'SIGNED_OUT') {
        setIsPasswordRecovery(false);
      }
      void applySession(nextSession).finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });
    });

    return () => {
      isMounted = false;
      listener.subscription.unsubscribe();
    };
  }, [applySession]);

  const signIn = useCallback(async (email: string, password: string) => {
    if (!supabase) {
      throw new Error(
        'Supabase authentication is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.'
      );
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      throw new Error(error.message);
    }

    if (!data.session || !data.user) {
      throw new Error('Authentication failed: no active session returned.');
    }

    if (!isSupabaseAdminUser(data.user)) {
      await supabase.auth.signOut();
      setSession(null);
      setUser(null);
      throw new Error('Access denied: this account does not have administrator privileges.');
    }

    setSession(data.session);
    setUser(mapSupabaseUser(data.user));
    setIsPasswordRecovery(false);
  }, []);

  const signOut = useCallback(async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    setSession(null);
    setUser(null);
    setIsPasswordRecovery(false);
  }, []);

  const sendPasswordReset = useCallback(async (email: string) => {
    if (!supabase) {
      throw new Error('Supabase authentication is not configured.');
    }

    const redirectTo = `${window.location.origin}/admin/login`;
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo,
    });

    if (error) {
      throw new Error(error.message);
    }
  }, []);

  const updatePassword = useCallback(async (newPassword: string) => {
    if (!supabase) {
      throw new Error('Supabase authentication is not configured.');
    }

    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) {
      throw new Error(error.message);
    }

    setIsPasswordRecovery(false);
  }, []);

  const isAdmin = Boolean(user && session);
  const isAuthenticated = isAdmin;

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        isAuthenticated,
        isAdmin,
        isLoading,
        isPasswordRecovery,
        authConfigError,
        signIn,
        signOut,
        sendPasswordReset,
        updatePassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextValue => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
