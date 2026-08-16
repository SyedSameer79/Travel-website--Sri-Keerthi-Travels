import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured, getErrorMessage } from '@/lib/supabase';
import { Role, UserProfile } from '@/types';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  profile: UserProfile | null;
  role: Role | null;
  isAdmin: boolean;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, fullName: string, phone: string) => Promise<void>;
  signOut: () => Promise<void>;
  resetPasswordForEmail: (email: string) => Promise<void>;
  updatePassword: (password: string) => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [role, setRole] = useState<Role | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchUserData = async (currentUser: User | null) => {
    // Only execute queries if a valid authenticated user exists and Supabase is configured
    if (!currentUser?.id || !isSupabaseConfigured()) {
      setProfile(null);
      setRole(null);
      return;
    }

    try {
      // Safe query for Profile using maybeSingle() to prevent 406/PGRST116 errors
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', currentUser.id)
        .maybeSingle();

      if (profileError) {
        // If JWT token expired or unauthorized, reset state
        if (profileError.code === 'PGRST301' || profileError.message?.includes('JWT') || profileError.message?.includes('Unauthorized')) {
          console.warn('Auth token expired or invalid, resetting session.');
          setUser(null);
          setSession(null);
          setProfile(null);
          setRole(null);
          await supabase.auth.signOut().catch(() => {});
          return;
        }
        console.warn('Notice: Could not fetch profile from DB, falling back to metadata:', profileError.message);
      }

      if (profileData) {
        setProfile(profileData as UserProfile);
      } else {
        // Construct fallback profile from user metadata if database row does not exist yet
        setProfile({
          id: currentUser.id,
          email: currentUser.email || '',
          full_name: currentUser.user_metadata?.full_name || currentUser.email?.split('@')[0] || 'Customer',
          phone: currentUser.user_metadata?.phone || null,
        });
      }

      // Safe query for Role using maybeSingle()
      const { data: roleData, error: roleError } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', currentUser.id)
        .maybeSingle();

      if (roleError) {
        console.warn('Notice: Could not fetch role from DB:', roleError.message);
      }

      if (roleData?.role === 'admin') {
        setRole('admin');
      } else {
        setRole('customer');
      }
    } catch (err) {
      console.warn('Error during user profile/role retrieval:', getErrorMessage(err));
      setRole('customer');
    }
  };

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setIsLoading(false);
      return;
    }

    let isMounted = true;

    // Supabase onAuthStateChange automatically fires INITIAL_SESSION on mount
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, currentSession) => {
      if (!isMounted) return;

      setSession(currentSession);
      setUser(currentSession?.user ?? null);

      if (event === 'SIGNED_OUT' || !currentSession?.user) {
        setProfile(null);
        setRole(null);
        setIsLoading(false);
      } else if (currentSession?.user) {
        try {
          await fetchUserData(currentSession.user);
        } finally {
          if (isMounted) {
            setIsLoading(false);
          }
        }
      } else {
        setIsLoading(false);
      }
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const signIn = async (email: string, password: string) => {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase is not configured. Please check your environment variables.');
    }

    const cleanEmail = (email || '').trim();
    if (!cleanEmail || !password) {
      throw new Error('Please enter both email and password.');
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: cleanEmail,
      password: password,
    });

    if (error) {
      if (error.message.toLowerCase().includes('invalid login credentials')) {
        throw new Error('Invalid email or password. Please check your credentials and try again.');
      }
      throw new Error(error.message);
    }

    if (data?.user) {
      setUser(data.user);
      setSession(data.session);
      await fetchUserData(data.user);
    }
  };

  const signUp = async (email: string, password: string, fullName: string, phone: string) => {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase is not configured. Please check your environment variables.');
    }

    const cleanEmail = (email || '').trim();
    const cleanFullName = (fullName || '').trim();
    const cleanPhone = (phone || '').trim();

    const { data, error } = await supabase.auth.signUp({
      email: cleanEmail,
      password: password,
      options: {
        data: {
          full_name: cleanFullName,
          phone: cleanPhone,
        },
      },
    });

    if (error) throw new Error(error.message);

    // If an active authenticated session was established, sync the profile table safely
    if (data.session && data.user) {
      try {
        await supabase.from('profiles').upsert({
          id: data.user.id,
          full_name: cleanFullName,
          email: cleanEmail,
          phone: cleanPhone || null,
        });
      } catch (profileErr) {
        console.warn('Initial profile sync note:', profileErr);
      }
    }
  };

  const signOut = async () => {
    setUser(null);
    setSession(null);
    setProfile(null);
    setRole(null);

    if (isSupabaseConfigured()) {
      try {
        await supabase.auth.signOut();
      } catch (err) {
        console.warn('Sign out cleanup note:', err);
      }
    }
  };

  const resetPasswordForEmail = async (email: string) => {
    if (!isSupabaseConfigured()) throw new Error('Supabase is not configured');
    const cleanEmail = (email || '').trim();
    if (!cleanEmail) throw new Error('Please enter a valid email address.');
    const redirectUrl = `${window.location.origin}/reset-password`;
    const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
      redirectTo: redirectUrl,
    });
    if (error) throw new Error(error.message);
  };

  const updatePassword = async (password: string) => {
    if (!isSupabaseConfigured()) throw new Error('Supabase is not configured');
    if (!password || password.length < 6) {
      throw new Error('Password must be at least 6 characters long.');
    }
    const { error } = await supabase.auth.updateUser({ password });
    if (error) throw new Error(error.message);
  };

  const refreshProfile = async () => {
    if (user) {
      await fetchUserData(user);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        profile,
        role,
        isAdmin: role === 'admin',
        isLoading,
        signIn,
        signUp,
        signOut,
        resetPasswordForEmail,
        updatePassword,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
