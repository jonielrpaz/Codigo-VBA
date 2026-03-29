import { create } from 'zustand';
import { api, setAuthToken } from '../lib/api';

interface AuthState {
  token?: string;
  email?: string;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: undefined,
  email: undefined,
  login: async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    setAuthToken(data.token);
    set({ token: data.token, email: data.user.email });
  },
  register: async (email, password) => {
    await api.post('/auth/register', { email, password });
  },
  logout: () => {
    setAuthToken(undefined);
    set({ token: undefined, email: undefined });
  }
}));
