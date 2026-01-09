import { create } from "zustand";

interface AuthState {
  user: any;
  token: string | null;
  login: (user: any, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  login: (user, token) => {
    set({ user, token });
    localStorage.setItem("token", token); 
  },
  logout: () => {
    set({ user: null, token: null });
    localStorage.removeItem("token");
  },
}));
