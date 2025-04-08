import { create } from 'zustand';
import { generateMathProblem, generateIncorrectAnswers, shuffleArray, type MathProblem } from '../math';

export type GamePhase = 'ready' | 'playing' | 'ended';

interface MathGameState {
  gamePhase: GamePhase;
  currentRound: number;
  problem: MathProblem;
  answers: number[];
  correct: number;
  incorrect: number;
  
  // Actions
  startGame: () => void;
  restartGame: () => void;
  generateNewProblem: () => void;
  selectAnswer: (isCorrect: boolean) => void;
}

export const useMathGame = create<MathGameState>((set, get) => ({
  gamePhase: 'ready',
  currentRound: 1,
  problem: { text: '', correctAnswer: 0 },
  answers: [],
  correct: 0,
  incorrect: 0,
  
  startGame: () => {
    set({
      gamePhase: 'playing',
      currentRound: 1,
      correct: 0,
      incorrect: 0
    });
    
    get().generateNewProblem();
  },
  
  restartGame: () => {
    set({
      gamePhase: 'ready',
      currentRound: 1,
      problem: { text: '', correctAnswer: 0 },
      answers: [],
      correct: 0,
      incorrect: 0
    });
  },
  
  generateNewProblem: () => {
    const { currentRound } = get();
    
    // Generate a new problem based on current round
    const problem = generateMathProblem(currentRound);
    
    // Generate incorrect answers (3 incorrect choices for a total of 4)
    const incorrectAnswers = generateIncorrectAnswers(problem.correctAnswer, 3);
    
    // Combine and shuffle all answers
    const allAnswers = shuffleArray([problem.correctAnswer, ...incorrectAnswers]);
    
    set({ problem, answers: allAnswers });
  },
  
  selectAnswer: (isCorrect: boolean) => {
    const { currentRound, correct, incorrect } = get();
    
    if (isCorrect) {
      // Update correct count
      set({ correct: correct + 1 });
      
      // Move to next round or end game only if answer was correct
      if (currentRound < 10) {
        set({ currentRound: currentRound + 1 });
        get().generateNewProblem();
      } else {
        set({ gamePhase: 'ended' });
      }
    } else {
      // Only update incorrect count, but stay on same problem
      set({ incorrect: incorrect + 1 });
      // No round change, no new problem generation
    }
  }
}));
