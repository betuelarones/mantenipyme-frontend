import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { AuthUser, UserRole } from '../types';

interface AuthState {
  token: string | null;
  user: AuthUser | null;
  role: UserRole | null;
  setSession: (token: string, user: AuthUser) => void;
  clearSession: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      role: null,
      setSession: (token, user) => set({ token, user, role: user.role }),
      clearSession: () => set({ token: null, user: null, role: null }),
    }),
    {
      name: 'mantenipyme-session',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        token: state.token,
        user: state.user,
        role: state.role,
      }),
    },
  ),
);
