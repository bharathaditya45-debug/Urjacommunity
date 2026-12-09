import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import type { User } from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';
import { userService } from '../services/firestoreService';
import type { UserProfile } from '../types/domain';

const BOOTSTRAP_ADMIN_EMAIL = 'bharathaditya45@gmail.com';

interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
  isAuthReady: boolean;
  isSigningIn: boolean;
  isAdmin: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  clearAuthError: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);

      if (!firebaseUser) {
        setProfile(null);
        setIsAdmin(false);
        setIsAuthReady(true);
        return;
      }

      try {
        const ensuredProfile = await userService.ensureUserProvisioned(firebaseUser);
        setProfile(ensuredProfile);

        const isBootstrappedAdmin =
          firebaseUser.emailVerified &&
          firebaseUser.email === BOOTSTRAP_ADMIN_EMAIL;
        const hasAdminDoc = await userService.checkIsAdmin(firebaseUser.uid);
        setIsAdmin(isBootstrappedAdmin || hasAdminDoc || ensuredProfile.role === 'admin');
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Unable to load user profile.';
        setAuthError(message);
      } finally {
        setIsAuthReady(true);
      }
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    setAuthError(null);
    setIsSigningIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Google sign-in could not be completed.';
      setAuthError(message);
    } finally {
      setIsSigningIn(false);
    }
  };

  const signOutUser = async () => {
    setAuthError(null);
    try {
      await signOut(auth);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to sign out.';
      setAuthError(message);
    }
  };

  const clearAuthError = () => setAuthError(null);

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        isAuthReady,
        isSigningIn,
        isAdmin,
        authError,
        signInWithGoogle,
        signOutUser,
        clearAuthError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return ctx;
}
