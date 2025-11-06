import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from 'react';
import { User } from '@/types';
import { useRouter, useSegments } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  User as FirebaseUser,
  signOut,
} from 'firebase/auth';
import { auth, firestore } from '../firebaseConfig';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const AUTH_STORAGE_KEY = '@forest_guard_auth';

type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (
    name: string,
    email: string,
    password: string,
    role: 'ranger' | 'police',
    idNumber: string
  ) => Promise<boolean>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: true,
  login: async () => false,
  register: async () => false,
  logout: async () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser: FirebaseUser | null) => {
      if (firebaseUser) {
        const userDocRef = doc(firestore, 'users', firebaseUser.uid);
        const userDocSnap = await getDoc(userDocRef);
        if (userDocSnap.exists()) {
          const userData = userDocSnap.data() as User;
          setUser(userData);
          await AsyncStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(userData));
        }
      } else {
        setUser(null);
        await AsyncStorage.removeItem(AUTH_STORAGE_KEY);
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (isLoading) return;
    const inAuthRoute = segments[0] === 'login' || segments[0] === 'register';
    const inWelcome = segments[0] === 'welcome';
    if (!user && !inAuthRoute && !inWelcome) {
      router.replace('/welcome' as never);
    } else if (user && (inAuthRoute || inWelcome)) {
      router.replace('/(tabs)/(home)' as never);
    }
  }, [user, segments, isLoading, router]);

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;
      const userDocRef = doc(firestore, 'users', firebaseUser.uid);
      const userDocSnap = await getDoc(userDocRef);
      if (userDocSnap.exists()) {
        const userData = userDocSnap.data() as User;
        setUser(userData);
        await AsyncStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(userData));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  }, []);

  const register = useCallback(
    async (
      name: string,
      email: string,
      password: string,
      role: 'ranger' | 'police',
      idNumber: string
    ): Promise<boolean> => {
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const firebaseUser = userCredential.user;
        const newUser: User = {
          id: firebaseUser.uid,
          name,
          email,
          role,
          idNumber,
        };
        const userDocRef = doc(firestore, 'users', firebaseUser.uid);
        await setDoc(userDocRef, newUser);
        setUser(newUser);
        await AsyncStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(newUser));
        return true;
      } catch (error) {
        console.error('Registration error:', error);
        return false;
      }
    },
    []
  );

  const logout = useCallback(async () => {
    try {
      await signOut(auth);
      setUser(null);
      await AsyncStorage.removeItem(AUTH_STORAGE_KEY);
      router.replace('/welcome' as never);
    } catch (error) {
      console.error('Logout error:', error);
    }
  }, [router]);

  const value = useMemo(
    () => ({
      user,
      isLoading,
      login,
      register,
      logout,
    }),
    [user, isLoading, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
