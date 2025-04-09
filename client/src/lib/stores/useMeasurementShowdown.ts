import { create } from 'zustand';
import { getRandomNumber } from '../math';

export type GamePhase = 'ready' | 'unit-selection' | 'playing' | 'ended';
export type MeasurementType = 'length' | 'weight' | 'volume';
export type MeasurementUnit = string;
export type MeasurementSystem = 'metric' | 'imperial';

// Visual elements for each measurement type
export const MEASUREMENT_VISUALS: Record<MeasurementType, string[]> = {
  'length': ['ruler', 'road', 'tape', 'map'],
  'weight': ['scale', 'weights', 'fruit', 'package'],
  'volume': ['cup', 'bottle', 'pitcher', 'container']
};

// Maps for conversion in metric system
export const METRIC_UNITS: Record<MeasurementType, Array<[MeasurementUnit, number]>> = {
  'length': [
    ['km', 1000], // 1 km = 1000 m
    ['m', 1],     // base unit
    ['cm', 0.01], // 1 cm = 0.01 m
    ['mm', 0.001] // 1 mm = 0.001 m
  ],
  'weight': [
    ['t', 1000],  // 1 t = 1000 kg
    ['kg', 1],    // base unit
    ['g', 0.001], // 1 g = 0.001 kg
    ['mg', 0.000001] // 1 mg = 0.000001 kg
  ],
  'volume': [
    ['hL', 100],  // 1 hL = 100 L
    ['L', 1],     // base unit
    ['dL', 0.1],  // 1 dL = 0.1 L
    ['cL', 0.01], // 1 cL = 0.01 L
    ['mL', 0.001] // 1 mL = 0.001 L
  ]
};

// Maps for conversion in imperial system
export const IMPERIAL_UNITS: Record<MeasurementType, Array<[MeasurementUnit, number]>> = {
  'length': [
    ['mi', 1760], // 1 mile = 1760 yards
    ['yd', 1],    // base unit
    ['ft', 1/3],  // 1 foot = 1/3 yard
    ['in', 1/36]  // 1 inch = 1/36 yard
  ],
  'weight': [
    ['lb', 1],    // base unit
    ['oz', 1/16], // 1 ounce = 1/16 pound
    ['g', 1/453.592] // 1 gram = 1/453.592 pounds (approx)
  ],
  'volume': [
    ['gal', 4],   // 1 gallon = 4 quarts
    ['qt', 1],    // base unit
    ['pt', 0.5],  // 1 pint = 0.5 quart
    ['cup', 0.25] // 1 cup = 0.25 quart
  ]
};

// Represents a conversion question
export interface MeasurementProblem {
  fromValue: number;
  fromUnit: MeasurementUnit;
  toUnit: MeasurementUnit;
  correctAnswer: number;
  type: MeasurementType;
  visual: string; // The visual element to display
}

export interface GameResult {
  id: number;
  correct: number;
  incorrect: number;
  title: string;
  score: number;
  system: MeasurementSystem;
}

interface MeasurementShowdownState {
  gamePhase: GamePhase;
  selectedSystem: MeasurementSystem;
  currentRound: number;
  problem: MeasurementProblem;
  answers: number[];
  correct: number;
  incorrect: number;
  gameHistory: GameResult[];
  currentGameId: number;
  score: number; // Running score during the game
  
  // Actions
  startGame: () => void;
  restartGame: () => void;
  selectSystem: (system: MeasurementSystem) => void;
  generateNewProblem: () => void;
  selectAnswer: (isCorrect: boolean) => void;
  getGameTitle: (correct: number, incorrect: number) => string;
}

// Helper function to convert between units
const convertMeasurement = (value: number, fromUnit: string, toUnit: string, unitsTable: Array<[string, number]>): number => {
  // Find the conversion factors
  const fromFactor = unitsTable.find(unit => unit[0] === fromUnit)?.[1] || 1;
  const toFactor = unitsTable.find(unit => unit[0] === toUnit)?.[1] || 1;
  
  // Convert to the common unit, then to the target unit
  const baseValue = value * fromFactor;
  const convertedValue = baseValue / toFactor;
  
  return Math.round(convertedValue * 100) / 100; // Round to 2 decimal places
};

// Helper function to generate a measurement problem based on current round and system
const generateMeasurementProblem = (round: number, system: MeasurementSystem): MeasurementProblem => {
  // Determine the measurement type based on round
  // Following the requirements: 4 length tests, 3 weight tests, 3 volume tests
  let type: MeasurementType;
  
  if (round <= 4) {
    type = 'length';
  } else if (round <= 7) {
    type = 'weight';
  } else {
    type = 'volume';
  }
  
  // Get the appropriate units table based on the selected system
  const unitsTable = system === 'metric' ? METRIC_UNITS[type] : IMPERIAL_UNITS[type];
  
  // Select two different units for conversion
  let fromUnitIndex = Math.floor(Math.random() * unitsTable.length);
  let toUnitIndex;
  
  do {
    toUnitIndex = Math.floor(Math.random() * unitsTable.length);
  } while (toUnitIndex === fromUnitIndex);
  
  const fromUnit = unitsTable[fromUnitIndex][0];
  const toUnit = unitsTable[toUnitIndex][0];
  
  // Generate a value that makes sense for the unit
  // Keep values simple for kids
  let fromValue: number;
  
  if (type === 'length') {
    fromValue = Math.floor(Math.random() * 10) + 1;
  } else if (type === 'weight') {
    fromValue = Math.floor(Math.random() * 5) + 1;
  } else { // volume
    fromValue = Math.floor(Math.random() * 8) + 1;
  }
  
  // Calculate the correct answer using the conversion function
  const correctAnswer = convertMeasurement(fromValue, fromUnit, toUnit, unitsTable);
  
  // Pick a random visual for this measurement type
  const visuals = MEASUREMENT_VISUALS[type];
  const visual = visuals[Math.floor(Math.random() * visuals.length)];
  
  return {
    fromValue,
    fromUnit,
    toUnit,
    correctAnswer,
    type,
    visual
  };
};

export const useMeasurementShowdown = create<MeasurementShowdownState>((set, get) => ({
  gamePhase: 'ready',
  selectedSystem: 'metric', // Default to metric system
  currentRound: 1,
  problem: {
    fromValue: 0,
    fromUnit: 'm',
    toUnit: 'cm',
    correctAnswer: 0,
    type: 'length',
    visual: 'ruler'
  },
  answers: [],
  correct: 0,
  incorrect: 0,
  score: 0,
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
        type: 'length',
        visual: 'ruler'
      },
      answers: [],
      correct: 0,
      incorrect: 0,
      score: 0
    });
  },
  
  selectSystem: (system: MeasurementSystem) => {
    set({
      selectedSystem: system,
      gamePhase: 'playing',
      currentRound: 1,
      correct: 0,
      incorrect: 0,
      score: 0
    });
    
    // Generate the first problem based on the selected system
    get().generateNewProblem();
  },
  
  generateNewProblem: () => {
    try {
      const { currentRound, selectedSystem } = get();
      
      // Validate the current round
      const safeRound = Math.max(1, Math.min(10, currentRound));
      
      // Generate a new problem based on current round and selected system
      const problem = generateMeasurementProblem(safeRound, selectedSystem);
      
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
        type: 'length' as MeasurementType,
        visual: 'ruler'
      };
      const fallbackAnswers = [500, 50, 5000, 5]; 
      
      set({ problem: fallbackProblem, answers: fallbackAnswers });
    }
  },
  
  selectAnswer: (isCorrect: boolean) => {
    const { currentRound, correct, incorrect, score, gameHistory, currentGameId, selectedSystem } = get();
    
    if (isCorrect) {
      // Update correct count and add 10 points
      const newCorrect = correct + 1;
      const newScore = score + 10;
      set({ correct: newCorrect, score: newScore });
      
      // Move to next round or end game only if answer was correct
      if (currentRound < 10) {
        set({ currentRound: currentRound + 1 });
        get().generateNewProblem();
      } else {
        // Game is completed - save result to history
        const title = get().getGameTitle(newCorrect, incorrect);
        
        // Create game result record with final score
        const gameResult: GameResult = {
          id: currentGameId,
          correct: newCorrect,
          incorrect: incorrect,
          title,
          score: score + 10, // Add points for the last correct answer
          system: selectedSystem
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
      // Update incorrect count and subtract 5 points
      const newScore = Math.max(0, score - 5); // Don't go below 0
      set({ 
        incorrect: incorrect + 1,
        score: newScore
      });
      // No round change, no new problem generation
    }
  }
}));