import { create } from 'zustand';

interface PlayerNameState {
  name: string;
  setName: (name: string) => void;
  hasEnteredName: boolean;
  setHasEnteredName: (hasEntered: boolean) => void;
}

export const usePlayerName = create<PlayerNameState>((set) => ({
  name: '',
  setName: (name) => set({ name }),
  hasEnteredName: false,
  setHasEnteredName: (hasEntered) => set({ hasEnteredName: hasEntered }),
}));