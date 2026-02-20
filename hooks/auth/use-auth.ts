import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { mmkvStorage } from '@/lib/mmkv';
import { queryClient } from '@/lib/query-client';

export function useAuth() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (authError) throw authError;
    } catch (e: any) {
      setError(e.message ?? 'Login failed');
      throw e;
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (email: string, password: string): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      const { data, error: authError } = await supabase.auth.signUp({
        email,
        password,
      });
      if (authError) throw authError;

      // If no session, email confirmation is required
      const needsConfirmation = !data.session;
      return needsConfirmation;
    } catch (e: any) {
      setError(e.message ?? 'Sign up failed');
      throw e;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    setError(null);
    try {
      queryClient.clear();
      mmkvStorage.clearAll();
      const { error: authError } = await supabase.auth.signOut();
      if (authError) throw authError;
    } catch (e: any) {
      setError(e.message ?? 'Logout failed');
    } finally {
      setLoading(false);
    }
  };

  const signInWithApple = async (identityToken: string) => {
    setLoading(true);
    setError(null);
    try {
      const { error: authError } = await supabase.auth.signInWithIdToken({
        provider: 'apple',
        token: identityToken,
      });
      if (authError) throw authError;
    } catch (e: any) {
      setError(e.message ?? 'Apple sign in failed');
      throw e;
    } finally {
      setLoading(false);
    }
  };

  return {
    login,
    signUp,
    logout,
    signInWithApple,
    loading,
    error,
  };
}
