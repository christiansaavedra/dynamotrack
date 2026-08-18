import { createStore } from "zustand/vanilla";
import { User } from "@/app/(auth)/lib/types";

export type AuthState = {
  user: User | null;
};

export type AuthActions = {
  setUser: (user: User) => void;
};

export type AuthStore = AuthState & AuthActions;

const initialState = {
  user: null,
};

export const createAuthStore = (initState: AuthState = initialState) => {
  return createStore<AuthStore>()((set) => ({
    ...initState,
    setUser: (user: User) => set(() => ({ user })),
  }));
};
