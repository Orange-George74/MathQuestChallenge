import { create } from 'zustand';

export type GameType = 'colorfulChallenge' | 'challengeMania' | 'measurementShowdown';

interface GameSelectorState {
  activeGame: GameType;
  setActiveGame: (game: GameType) => void;
}

export const useGameSelector = create<GameSelectorState>((set) => ({
  activeGame: 'measurementShowdown', // Default to Measurement Showdown for now
  setActiveGame: (game) => set({ activeGame: game }),
}));