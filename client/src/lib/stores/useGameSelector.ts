import { create } from 'zustand';

export type GameType = 'colorfulChallenge' | 'challengeMania' | 'measurementShowdown' | 'shapeSnap' | 'mathQuest';

interface GameSelectorState {
  activeGame: GameType;
  setActiveGame: (game: GameType) => void;
}

export const useGameSelector = create<GameSelectorState>((set) => ({
  activeGame: 'colorfulChallenge', // Default to Colorful Challenge as the first game
  setActiveGame: (game) => set({ activeGame: game }),
}));