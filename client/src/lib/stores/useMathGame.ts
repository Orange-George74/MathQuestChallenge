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
    
    // Create a set to ensure uniqueness
    const uniqueAnswersSet = new Set<number>([problem.correctAnswer, ...incorrectAnswers]);
    
    // If we lost any answers due to duplicates, generate replacements
    while (uniqueAnswersSet.size < 4) {
      // Generate a new random answer until we find one not already in the set
      let newAnswer: number;
      const variation = currentRound <= 4 ? 
        Math.floor(Math.random() * 5) + 1 : // For addition/subtraction, vary by 1-5
        Math.floor(Math.random() * 10) + 1; // For multiplication/division, vary by 1-10
        
      // Randomly add or subtract the variation
      newAnswer = problem.correctAnswer + (Math.random() > 0.5 ? variation : -variation);
      
      // Ensure the answer is valid (between 0-100)
      if (newAnswer >= 0 && newAnswer <= 100) {
        uniqueAnswersSet.add(newAnswer);
      }
    }
    
    // Convert set to array and shuffle
    const allAnswers = shuffleArray(Array.from(uniqueAnswersSet));
    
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
