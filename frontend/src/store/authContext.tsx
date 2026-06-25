import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase, IS_MOCK_MODE, mockDb } from '../services/supabaseClient';

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  role: 'student' | 'faculty' | 'admin';
  status: 'pending' | 'approved' | 'suspended';
  reg_number?: string;
  dept_id?: string;
  year?: number;
  face_registered?: boolean;
}

interface AuthContextType {
  user: UserProfile | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (data: {
    email: string;
    password?: string;
    name: string;
    role: 'student' | 'faculty';
    reg_number?: string;
    dept_id?: string;
    year?: number;
  }) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  updateFaceRegistrationStatus: (userId: string, isRegistered: boolean) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  // Initialize auth session
  useEffect(() => {
    const initAuth = async () => {
      if (IS_MOCK_MODE) {
        // Load user from local storage session
        const sessionUser = localStorage.getItem('atenza_session_user');
        if (sessionUser) {
          const parsed = JSON.parse(sessionUser);
          // Sync with mockDb to get latest state
          const allUsers = mockDb.getUsers();
          const latest = allUsers.find((u: any) => u.id === parsed.id);
          if (latest) {
            setUser(latest);
          } else {
            setUser(parsed);
          }
        }
        setLoading(false);
      } else {
        // Real Supabase auth initial state
        try {
          const { data: { session } } = await supabase.auth.getSession();
          if (session?.user) {
            // Get profile details
            const { data: profile } = await supabase
              .from('profiles')
              .select('*')
              .eq('id', session.user.id)
              .single();
              
            if (profile) {
              let userDetails = { ...profile };
              if (profile.role === 'student') {
                const { data: student } = await supabase
                  .from('students')
                  .select('*')
                  .eq('student_id', profile.id)
                  .single();
                if (student) userDetails = { ...userDetails, ...student };
              } else if (profile.role === 'faculty') {
                const { data: faculty } = await supabase
                  .from('faculty')
                  .select('*')
                  .eq('faculty_id', profile.id)
                  .single();
                if (faculty) userDetails = { ...userDetails, ...faculty };
              }
              setUser(userDetails as UserProfile);
            }
          }
        } catch (error) {
          console.error("Supabase init auth error:", error);
        } finally {
          setLoading(false);
        }

        // Subscribe to auth state shifts
        const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
          if (session?.user) {
            // Fetch profile
            const { data: profile } = await supabase
              .from('profiles')
              .select('*')
              .eq('id', session.user.id)
              .single();

            if (profile) {
              let userDetails = { ...profile };
              if (profile.role === 'student') {
                const { data: student } = await supabase.from('students').select('*').eq('student_id', profile.id).single();
                if (student) userDetails = { ...userDetails, ...student };
              }
              setUser(userDetails as UserProfile);
            }
          } else {
            setUser(null);
          }
          setLoading(false);
        });

        return () => {
          subscription.unsubscribe();
        };
      }
    };

    initAuth();
  }, []);

  const login = async (email: string, password: string) => {
    // 1. Email domain check
    if (!email.toLowerCase().endsWith('@college.edu')) {
      return { success: false, error: 'Only emails from @college.edu domains are allowed.' };
    }

    if (IS_MOCK_MODE) {
      const users = mockDb.getUsers();
      const match = users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());
      
      if (!match) {
        return { success: false, error: 'Invalid credentials. User not found.' };
      }
      
      if (match.status === 'pending') {
        return { success: false, error: 'Your account is pending registration approval by an administrator.' };
      }

      if (match.status === 'suspended') {
        return { success: false, error: 'Your account has been suspended. Contact support.' };
      }

      setUser(match);
      localStorage.setItem('atenza_session_user', JSON.stringify(match));
      return { success: true };
    } else {
      try {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) return { success: false, error: error.message };

        // Fetch profile
        const { data: profile, error: profileErr } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', data.user.id)
          .single();

        if (profileErr || !profile) {
          return { success: false, error: 'Profile not found.' };
        }

        if (profile.status === 'pending') {
          await supabase.auth.signOut();
          return { success: false, error: 'Your account is pending registration approval.' };
        }

        let userDetails = { ...profile };
        if (profile.role === 'student') {
          const { data: student } = await supabase.from('students').select('*').eq('student_id', profile.id).single();
          if (student) userDetails = { ...userDetails, ...student };
        } else if (profile.role === 'faculty') {
          const { data: faculty } = await supabase.from('faculty').select('*').eq('faculty_id', profile.id).single();
          if (faculty) userDetails = { ...userDetails, ...faculty };
        }

        setUser(userDetails as UserProfile);
        return { success: true };
      } catch (err: any) {
        return { success: false, error: err.message || 'An error occurred during sign in.' };
      }
    }
  };

  const register = async (data: {
    email: string;
    password?: string;
    name: string;
    role: 'student' | 'faculty';
    reg_number?: string;
    dept_id?: string;
    year?: number;
  }) => {
    // Domain Check
    if (!data.email.toLowerCase().endsWith('@college.edu')) {
      return { success: false, error: 'Only emails from @college.edu domains are allowed.' };
    }

    if (IS_MOCK_MODE) {
      const users = mockDb.getUsers();
      if (users.some((u: any) => u.email.toLowerCase() === data.email.toLowerCase())) {
        return { success: false, error: 'An account with this email already exists.' };
      }

      if (data.role === 'student' && data.reg_number) {
        if (users.some((u: any) => u.reg_number === data.reg_number)) {
          return { success: false, error: 'A student with this registration number already exists.' };
        }
      }

      const newId = 'u_' + Math.random().toString(36).substr(2, 9);
      const newProfile: any = {
        id: newId,
        email: data.email,
        name: data.name,
        role: data.role,
        status: data.role === 'student' ? 'approved' : 'pending', // Faculty starts as pending, student approved immediately in mock for easier testing, or vice versa
        dept_id: data.dept_id || 'd1',
      };

      if (data.role === 'student') {
        newProfile.reg_number = data.reg_number;
        newProfile.year = Number(data.year) || 1;
        newProfile.face_registered = false;
      }

      const updatedUsers = [...users, newProfile];
      mockDb.setUsers(updatedUsers);

      return { success: true };
    } else {
      try {
        const { data: authData, error: signUpErr } = await supabase.auth.signUp({
          email: data.email,
          password: data.password || 'password123',
        });

        if (signUpErr) return { success: false, error: signUpErr.message };
        if (!authData.user) return { success: false, error: 'Sign up failed.' };

        // Profiles and child tables are created via Supabase triggers or explicit insert
        const { error: profileErr } = await supabase.from('profiles').insert({
          id: authData.user.id,
          email: data.email,
          name: data.name,
          role: data.role,
          status: 'pending' // Admin must approve
        });

        if (profileErr) return { success: false, error: profileErr.message };

        if (data.role === 'student') {
          const { error: studErr } = await supabase.from('students').insert({
            student_id: authData.user.id,
            reg_number: data.reg_number || '',
            dept_id: data.dept_id || null,
            year: Number(data.year) || 1,
            face_registered: false
          });
          if (studErr) return { success: false, error: studErr.message };
        } else if (data.role === 'faculty') {
          const { error: facErr } = await supabase.from('faculty').insert({
            faculty_id: authData.user.id,
            dept_id: data.dept_id || null
          });
          if (facErr) return { success: false, error: facErr.message };
        }

        return { success: true };
      } catch (err: any) {
        return { success: false, error: err.message || 'An error occurred during registration.' };
      }
    }
  };

  const logout = async () => {
    if (IS_MOCK_MODE) {
      setUser(null);
      localStorage.removeItem('atenza_session_user');
    } else {
      await supabase.auth.signOut();
      setUser(null);
    }
  };

  const updateFaceRegistrationStatus = (userId: string, isRegistered: boolean) => {
    if (IS_MOCK_MODE) {
      const users = mockDb.getUsers();
      const updated = users.map((u: any) => {
        if (u.id === userId) {
          return { ...u, face_registered: isRegistered };
        }
        return u;
      });
      mockDb.setUsers(updated);
      if (user && user.id === userId) {
        const newUser = { ...user, face_registered: isRegistered };
        setUser(newUser);
        localStorage.setItem('atenza_session_user', JSON.stringify(newUser));
      }
    } else {
      // Direct DB update
      supabase.from('students').update({ face_registered: isRegistered }).eq('student_id', userId).then(() => {
        if (user && user.id === userId) {
          setUser({ ...user, face_registered: isRegistered });
        }
      });
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateFaceRegistrationStatus }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
