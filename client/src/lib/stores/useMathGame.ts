import { create } from 'zustand';
import { generateMathProblem, generateIncorrectAnswers, shuffleArray, type MathProblem } from '../math';

export type GamePhase = 'ready' | 'playing' | 'ended';

export interface GameResult {
  id: number;
  correct: number;
  incorrect: number;
  title: string;
  score: number; // New field for the 0-100 points scale
}

interface MathGameState {
  gamePhase: GamePhase;
  currentRound: number;
  problem: MathProblem;
  answers: number[];
  correct: number;
  incorrect: number;
  gameHistory: GameResult[];
  currentGameId: number;
  
  // Actions
  startGame: () => void;
  restartGame: () => void;
  generateNewProblem: () => void;
  selectAnswer: (isCorrect: boolean) => void;
  getGameTitle: (correct: number, incorrect: number) => string;
}

export const useMathGame = create<MathGameState>((set, get) => ({
  gamePhase: 'ready',
  currentRound: 1,
  problem: { text: '', correctAnswer: 0 },
  answers: [],
  correct: 0,
  incorrect: 0,
  gameHistory: [],
  currentGameId: 1,
  
  getGameTitle: (correct: number, incorrect: number) => {
    // Award titles based on performance
    if (correct === 10 && incorrect === 0) return "Math Champion";
    if (correct === 10 && (incorrect === 1 || incorrect === 2)) return "Math Master";
    if (correct === 10 && (incorrect === 3 || incorrect === 4)) return "Math Explorer";
    if (correct === 10 && incorrect === 5) return "Math Apprentice";
    return "Little Math Ant";
  },
  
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
    const { currentRound, correct, incorrect, gameHistory, currentGameId } = get();
    
    if (isCorrect) {
      // Update correct count
      const newCorrect = correct + 1;
      set({ correct: newCorrect });
      
      // Move to next round or end game only if answer was correct
      if (currentRound < 10) {
        set({ currentRound: currentRound + 1 });
        get().generateNewProblem();
      } else {
        // Game is completed - save result to history
        const title = get().getGameTitle(newCorrect, incorrect);
        
        // Calculate score based on performance with more granular scale
        // Scoring scheme:
        // 100 points - Perfect score (10/0)
        // 90 points - Excellent (10/1-2)
        // 75 points - Very Good (10/3-5)
        // 50 points - Good (10/6-8)
        // 25 points - Needs Improvement (10/9 or worse)
        let scorePoints = 0;
        
        if (incorrect === 0) { 
          scorePoints = 100; // Perfect score
        } else if (incorrect <= 2) {
          scorePoints = 90; // Excellent
        } else if (incorrect <= 5) {
          scorePoints = 75; // Very Good
        } else if (incorrect <= 8) {
          scorePoints = 50; // Good
        } else {
          scorePoints = 25; // Needs Improvement
        }
        
        // Create game result record
        const gameResult: GameResult = {
          id: currentGameId,
          correct: newCorrect,
          incorrect: incorrect,
          title,
          score: scorePoints
        };
        
        // Add to game history (keep most recent 10)
        const updatedHistory = [gameResult, ...gameHistory].slice(0, 10);
        
        // Update state with history and end game
        set({ 
          gamePhase: 'ended',
          gameHistory: updatedHistory,
          currentGameId: currentGameId + 1
        });
      }
    } else {
      // Only update incorrect count, but stay on same problem
      set({ incorrect: incorrect + 1 });
      // No round change, no new problem generation
    }
  }
}));
