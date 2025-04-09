import { create } from 'zustand';

export type GameType = 'colorfulChallenge' | 'challengeMania' | 'measurementShowdown';

interface GameSelectorState {
  activeGame: GameType;
  setActiveGame: (game: GameType) => void;
}

export const useGameSelector = create<GameSelectorState>((set) => ({
  activeGame: 'colorfulChallenge', // Default to the first game
  setActiveGame: (game) => set({ activeGame: game }),
}));