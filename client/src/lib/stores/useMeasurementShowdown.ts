import { create } from 'zustand';
import { getRandomNumber } from '../math';

export type GamePhase = 'ready' | 'playing' | 'ended';
export type MeasurementType = 'length' | 'weight' | 'volume' | 'time' | 'temperature';
export type MeasurementUnit = string;

// Maps for conversion
export const MEASUREMENT_UNITS: Record<MeasurementType, MeasurementUnit[]> = {
  'length': ['m', 'cm', 'mm', 'km'],
  'weight': ['kg', 'g', 'mg'],
  'volume': ['L', 'mL'],
  'time': ['h', 'min', 's', 'ms'],
  'temperature': ['°C', '°F']
};

// Represents a conversion question
export interface MeasurementProblem {
  fromValue: number;
  fromUnit: MeasurementUnit;
  toUnit: MeasurementUnit;
  correctAnswer: number;
  type: MeasurementType;
}

export interface GameResult {
  id: number;
  correct: number;
  incorrect: number;
  title: string;
  score: number;
}

interface MeasurementShowdownState {
  gamePhase: GamePhase;
  currentRound: number;
  problem: MeasurementProblem;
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

// Helper function to generate a measurement problem
const generateMeasurementProblem = (round: number): MeasurementProblem => {
  // Determine the measurement type based on round
  let type: MeasurementType = 'length';
  
  if (round <= 2) {
    type = 'length';
  } else if (round <= 4) {
    type = 'weight';
  } else if (round <= 6) {
    type = 'volume';
  } else if (round <= 8) {
    type = 'time';
  } else {
    type = 'temperature';
  }
  
  // Placeholder function to generate a conversion problem
  // This will be updated with actual conversion logic
  const units = MEASUREMENT_UNITS[type];
  const fromUnitIndex = Math.floor(Math.random() * (units.length));
  let toUnitIndex;
  
  // Make sure from and to units are different
  do {
    toUnitIndex = Math.floor(Math.random() * units.length);
  } while (toUnitIndex === fromUnitIndex);
  
  const fromUnit = units[fromUnitIndex];
  const toUnit = units[toUnitIndex];
  
  // Generate simple values for now (will be replaced with accurate conversion logic)
  const fromValue = Math.floor(Math.random() * 10) + 1;
  const correctAnswer = fromValue * 2; // This is just a placeholder
  
  return {
    fromValue,
    fromUnit,
    toUnit,
    correctAnswer,
    type
  };
};

export const useMeasurementShowdown = create<MeasurementShowdownState>((set, get) => ({
  gamePhase: 'ready',
  currentRound: 1,
  problem: {
    fromValue: 0,
    fromUnit: 'm',
    toUnit: 'cm',
    correctAnswer: 0,
    type: 'length'
  },
  answers: [],
  correct: 0,
  incorrect: 0,
  gameHistory: [],
  currentGameId: 1,
  
  getGameTitle: (correct: number, incorrect: number) => {
    // Award titles based on performance
    if (correct === 10 && incorrect === 0) return "Measurement Master";
    if (correct === 10 && (incorrect <= 2)) return "Unit Converter Pro";
    if (correct === 10 && (incorrect <= 5)) return "Measurement Explorer";
    if (correct === 10) return "Measurement Apprentice";
    return "Unit Explorer";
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
      problem: { 
        fromValue: 0, 
        fromUnit: 'm', 
        toUnit: 'cm', 
        correctAnswer: 0,
        type: 'length'
      },
      answers: [],
      correct: 0,
      incorrect: 0
    });
  },
  
  generateNewProblem: () => {
    try {
      const { currentRound } = get();
      
      // Validate the current round
      const safeRound = Math.max(1, Math.min(10, currentRound));
      
      // Generate a new problem based on current round
      const problem = generateMeasurementProblem(safeRound);
      
      // Generate 4 possible answers (1 correct, 3 incorrect)
      const correctAnswer = problem.correctAnswer;
      const incorrectAnswers: number[] = [];
      
      // Generate 3 unique incorrect answers
      while (incorrectAnswers.length < 3) {
        // Generate an incorrect answer that's somewhat close to the correct one
        const variation = Math.max(1, Math.round(correctAnswer * 0.2)); // 20% variation
        const incorrectAnswer = correctAnswer + 
          (Math.random() > 0.5 ? 1 : -1) * 
          (Math.floor(Math.random() * variation) + 1);
        
        // Only add if it's not already in our array and not equal to the correct answer
        if (!incorrectAnswers.includes(incorrectAnswer) && 
            incorrectAnswer !== correctAnswer &&
            incorrectAnswer > 0) { // Ensure positive values
          incorrectAnswers.push(incorrectAnswer);
        }
      }
      
      // Combine all answers and shuffle
      const allAnswers = [correctAnswer, ...incorrectAnswers];
      const shuffledAnswers = allAnswers.sort(() => Math.random() - 0.5);
      
      set({ problem, answers: shuffledAnswers });
    } catch (error) {
      console.error("Error in generateNewProblem:", error);
      
      // Provide a safe fallback in case of crash
      const fallbackProblem = {
        fromValue: 5,
        fromUnit: 'm',
        toUnit: 'cm',
        correctAnswer: 500,
        type: 'length' as MeasurementType
      };
      const fallbackAnswers = [500, 50, 5000, 5]; 
      
      set({ problem: fallbackProblem, answers: fallbackAnswers });
    }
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
        
        // Calculate score based on performance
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