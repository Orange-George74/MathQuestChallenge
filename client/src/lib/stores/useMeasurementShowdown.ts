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
    ['cm', 0.01]  // 1 cm = 0.01 m
  ],
  'weight': [
    ['t', 1000],  // 1 t = 1000 kg
    ['kg', 1],    // base unit
    ['g', 0.001]  // 1 g = 0.001 kg
  ],
  'volume': [
    ['L', 1],     // base unit
    ['dL', 0.1]   // 1 dL = 0.1 L
  ]
};

// Maps for conversion in imperial system
export const IMPERIAL_UNITS: Record<MeasurementType, Array<[MeasurementUnit, number]>> = {
  'length': [
    ['yd', 1],    // base unit 
    ['ft', 1/3],  // 1 foot = 1/3 yard
    ['in', 1/36]  // 1 inch = 1/36 yard
  ],
  'weight': [
    ['lb', 1],    // base unit
    ['oz', 1/16]  // 1 ounce = 1/16 pound
  ],
  'volume': [
    ['gal', 4],   // 1 gallon = 4 quarts
    ['qt', 1]     // base unit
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
  helpAvailable: boolean; // Whether the help button is available
  previousProblems: Array<{fromUnit: string, toUnit: string, type: MeasurementType}>; // Track previous unit pairs to avoid repetition
  
  // Actions
  startGame: () => void;
  restartGame: () => void;
  selectSystem: (system: MeasurementSystem) => void;
  generateNewProblem: () => void;
  selectAnswer: (isCorrect: boolean, helpUsed?: boolean) => void;
  getGameTitle: (correct: number, incorrect: number) => string;
  useHelpButton: () => void; // Function to use the help button
}

// Helper function to convert between units with robust error handling
const convertMeasurement = (value: number, fromUnit: string, toUnit: string, unitsTable: Array<[string, number]>): number => {
  try {
    // Validate input parameters
    if (typeof value !== 'number' || isNaN(value)) {
      throw new Error(`Invalid value: ${value}`);
    }
    
    if (!fromUnit || typeof fromUnit !== 'string') {
      throw new Error(`Invalid fromUnit: ${fromUnit}`);
    }
    
    if (!toUnit || typeof toUnit !== 'string') {
      throw new Error(`Invalid toUnit: ${toUnit}`);
    }
    
    if (!unitsTable || !Array.isArray(unitsTable) || unitsTable.length === 0) {
      throw new Error('Invalid units table');
    }
    
    // Find the conversion factors with validation
    const fromUnitEntry = unitsTable.find(unit => unit[0] === fromUnit);
    const toUnitEntry = unitsTable.find(unit => unit[0] === toUnit);
    
    if (!fromUnitEntry) {
      throw new Error(`Could not find fromUnit '${fromUnit}' in units table`);
    }
    
    if (!toUnitEntry) {
      throw new Error(`Could not find toUnit '${toUnit}' in units table`);
    }
    
    const fromFactor = fromUnitEntry[1];
    const toFactor = toUnitEntry[1];
    
    if (typeof fromFactor !== 'number' || isNaN(fromFactor) || fromFactor <= 0) {
      throw new Error(`Invalid fromFactor: ${fromFactor}`);
    }
    
    if (typeof toFactor !== 'number' || isNaN(toFactor) || toFactor <= 0) {
      throw new Error(`Invalid toFactor: ${toFactor}`);
    }
    
    // Convert to the common unit, then to the target unit
    const baseValue = value * fromFactor;
    const convertedValue = baseValue / toFactor;
    
    // Validate the result
    if (isNaN(convertedValue) || !isFinite(convertedValue)) {
      throw new Error(`Invalid conversion result: ${convertedValue}`);
    }
    
    // Round to 2 decimal places
    return Math.round(convertedValue * 100) / 100;
  } catch (error) {
    console.error('Error in convertMeasurement:', error);
    // Return a safe value (1) if conversion fails
    return 1;
  }
};

// Define the sequence of problem types (5 length, 3 weight, 2 volume) in mixed order
// Ensure that length problems are well distributed and not consecutive
const PROBLEM_TYPE_SEQUENCE: MeasurementType[] = [
  'length', 'weight', 'volume',  // First three problems
  'length', 'weight', 'length',  // Middle problems 
  'weight', 'length', 'volume',  // Last three problems
  'length'
];

// Helper function to generate a measurement problem based on current round and system
const generateMeasurementProblem = (round: number, system: MeasurementSystem): MeasurementProblem => {
  try {
    // Validate input parameters
    if (typeof round !== 'number' || isNaN(round) || round < 1 || round > 10) {
      console.error(`Invalid round: ${round}, using default value 1`);
      round = 1;
    }
    
    if (system !== 'metric' && system !== 'imperial') {
      console.error(`Invalid system: ${system}, using default 'metric'`);
      system = 'metric';
    }
    
    // Determine the measurement type based on the predefined mixed sequence
    // This gives us 5 length, 3 weight, 2 volume problems in a mixed order
    // Add extra safeguards to handle any invalid index access
    const typeIndex = round - 1;
    let type: MeasurementType;
    
    if (typeIndex >= 0 && typeIndex < PROBLEM_TYPE_SEQUENCE.length) {
      type = PROBLEM_TYPE_SEQUENCE[typeIndex];
    } else {
      // Fallback to a safe type if index is out of bounds
      console.error(`Invalid type index: ${typeIndex}, falling back to 'length'`);
      type = 'length';
    }
    
    // Double check that type is a valid measurement type
    if (type !== 'length' && type !== 'weight' && type !== 'volume') {
      console.error(`Invalid type: ${type}, falling back to 'length'`);
      type = 'length';
    }
    
    // Get the appropriate units table based on the selected system
    const unitsTable = system === 'metric' ? METRIC_UNITS[type] : IMPERIAL_UNITS[type];
    
    // Validate the units table
    if (!unitsTable || !Array.isArray(unitsTable) || unitsTable.length < 2) {
      throw new Error(`Invalid units table for ${type} / ${system}`);
    }
    
    // Select two different units for conversion - but make sure we use kid-friendly combinations
    // that result in whole numbers or very simple decimals
    const maxIndex = unitsTable.length - 1;
    
    // For each measurement type, we'll predefine specific conversion pairs
    // that are kid-friendly and result in clean answers
    let fromUnitIndex = 0;
    let toUnitIndex = 0;
    let presetValue = 0; // We'll use specific values for certain conversions
    let usePresetValue = false;
    
    // Get unit names for easy lookup
    const unitNames = unitsTable.map(unit => unit[0]);
    
    // Define kid-friendly conversion pairs with appropriate values
    if (type === 'length') {
      // For metric system
      if (system === 'metric') {
        // Create specific kid-friendly length conversions (avoiding 5s)
        const kidFriendlyConversions = [
          { from: 'km', to: 'm', values: [1, 2, 3, 4, 6, 8, 10] }, // 1km = 1000m (avoid 5km)
          { from: 'm', to: 'cm', values: [1, 2, 3, 4, 6, 8, 10, 20, 30, 40, 60, 80, 100] }, // 1m = 100cm (avoid 5, 50m)
          { from: 'cm', to: 'm', values: [100, 200, 300, 400, 600, 800] }  // 100cm = 1m (avoid 500cm)
        ];
        
        // Choose a random conversion
        const conversion = kidFriendlyConversions[Math.floor(Math.random() * kidFriendlyConversions.length)];
        fromUnitIndex = unitNames.indexOf(conversion.from);
        toUnitIndex = unitNames.indexOf(conversion.to);
        
        // If we found valid indices, use a preset value
        if (fromUnitIndex >= 0 && toUnitIndex >= 0) {
          presetValue = conversion.values[Math.floor(Math.random() * conversion.values.length)];
          usePresetValue = true;
        }
      } else {
        // Imperial system
        const kidFriendlyConversions = [
          { from: 'yd', to: 'ft', values: [1, 2, 3, 4, 6, 8, 10] }, // 1yd = 3ft (avoid 5yd)
          { from: 'ft', to: 'in', values: [1, 2, 3, 4, 6, 8, 9] }, // 1ft = 12in (avoid 5ft)
          { from: 'in', to: 'ft', values: [12, 24, 36, 48, 60, 72] }  // 12in = 1ft
        ];
        
        const conversion = kidFriendlyConversions[Math.floor(Math.random() * kidFriendlyConversions.length)];
        fromUnitIndex = unitNames.indexOf(conversion.from);
        toUnitIndex = unitNames.indexOf(conversion.to);
        
        if (fromUnitIndex >= 0 && toUnitIndex >= 0) {
          presetValue = conversion.values[Math.floor(Math.random() * conversion.values.length)];
          usePresetValue = true;
        }
      }
    } else if (type === 'weight') {
      // For metric system
      if (system === 'metric') {
        const kidFriendlyConversions = [
          { from: 'kg', to: 'g', values: [1, 2, 3, 4, 6, 8, 10] }, // 1kg = 1000g (avoid 5kg)
          { from: 'g', to: 'kg', values: [1000, 2000, 3000, 4000, 6000, 8000] }, // 1000g = 1kg (avoid 5000g)
          { from: 't', to: 'kg', values: [1, 2, 3, 4, 6, 8] }  // 1t = 1000kg (avoid 5t)
        ];
        
        const conversion = kidFriendlyConversions[Math.floor(Math.random() * kidFriendlyConversions.length)];
        fromUnitIndex = unitNames.indexOf(conversion.from);
        toUnitIndex = unitNames.indexOf(conversion.to);
        
        if (fromUnitIndex >= 0 && toUnitIndex >= 0) {
          presetValue = conversion.values[Math.floor(Math.random() * conversion.values.length)];
          usePresetValue = true;
        }
      } else {
        // Imperial system
        const kidFriendlyConversions = [
          { from: 'lb', to: 'oz', values: [1, 2, 3, 4, 6, 8] }, // 1lb = 16oz (avoid 5lb)
          { from: 'oz', to: 'lb', values: [16, 32, 48, 64, 80] } // 16oz = 1lb
        ];
        
        const conversion = kidFriendlyConversions[Math.floor(Math.random() * kidFriendlyConversions.length)];
        fromUnitIndex = unitNames.indexOf(conversion.from);
        toUnitIndex = unitNames.indexOf(conversion.to);
        
        if (fromUnitIndex >= 0 && toUnitIndex >= 0) {
          presetValue = conversion.values[Math.floor(Math.random() * conversion.values.length)];
          usePresetValue = true;
        }
      }
    } else { // volume
      // For metric system
      if (system === 'metric') {
        const kidFriendlyConversions = [
          { from: 'L', to: 'dL', values: [1, 2, 3, 4, 6, 8, 10] }, // 1L = 10dL (avoid 5L)
          { from: 'dL', to: 'L', values: [10, 20, 30, 40, 60, 80] } // 10dL = 1L (avoid 50dL)
        ];
        
        const conversion = kidFriendlyConversions[Math.floor(Math.random() * kidFriendlyConversions.length)];
        fromUnitIndex = unitNames.indexOf(conversion.from);
        toUnitIndex = unitNames.indexOf(conversion.to);
        
        if (fromUnitIndex >= 0 && toUnitIndex >= 0) {
          presetValue = conversion.values[Math.floor(Math.random() * conversion.values.length)];
          usePresetValue = true;
        }
      } else {
        // Imperial system
        const kidFriendlyConversions = [
          { from: 'gal', to: 'qt', values: [1, 2, 3] }, // 1gal = 4qt
          { from: 'qt', to: 'pt', values: [1, 2, 4] }, // 1qt = 2pt
          { from: 'pt', to: 'qt', values: [2, 4, 6] } // 2pt = 1qt
        ];
        
        const conversion = kidFriendlyConversions[Math.floor(Math.random() * kidFriendlyConversions.length)];
        fromUnitIndex = unitNames.indexOf(conversion.from);
        toUnitIndex = unitNames.indexOf(conversion.to);
        
        if (fromUnitIndex >= 0 && toUnitIndex >= 0) {
          presetValue = conversion.values[Math.floor(Math.random() * conversion.values.length)];
          usePresetValue = true;
        }
      }
    }
    
    // Fallback to random selection if our predefined pairs didn't work
    if (fromUnitIndex < 0 || toUnitIndex < 0 || fromUnitIndex === toUnitIndex) {
      console.log("Using fallback random unit selection");
      fromUnitIndex = Math.min(Math.floor(Math.random() * unitsTable.length), maxIndex);
      
      // Choose a different unit for "to"
      do {
        toUnitIndex = Math.min(Math.floor(Math.random() * unitsTable.length), maxIndex);
      } while (toUnitIndex === fromUnitIndex);
    }
    
    // Safely access unit data
    const fromUnitData = unitsTable[fromUnitIndex];
    const toUnitData = unitsTable[toUnitIndex];
    
    if (!fromUnitData || !toUnitData) {
      throw new Error(`Could not access units data at indices ${fromUnitIndex} / ${toUnitIndex}`);
    }
    
    const fromUnit = fromUnitData[0];
    const toUnit = toUnitData[0];
    
    // Generate a value that makes sense for the unit
    let fromValue: number;
    
    // If we have a preset value from our kid-friendly conversions, use it
    if (usePresetValue && presetValue > 0) {
      fromValue = presetValue;
    } else {
      // Otherwise generate a value
      // Generate non-round numbers that still make sense for educational purposes
      const roundNumbersAvoidance = Math.random() < 0.5; // 50% chance to avoid very round numbers
      
      if (type === 'length') {
        // Avoid consistently using specific numbers (like 5) for more variety
        if (roundNumbersAvoidance) {
          // Generate non-round numbers, specifically avoiding 5
          const nonRoundOptions = [1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12];
          fromValue = nonRoundOptions[Math.floor(Math.random() * nonRoundOptions.length)];
        } else {
          // Add more variety for whole numbers, but avoid 5
          fromValue = Math.floor(Math.random() * 12) + 1; // 1-12
          // Skip the number 5 if it comes up (to avoid overusing it)
          if (fromValue === 5) {
            fromValue = (fromValue + Math.floor(Math.random() * 5) + 1) % 12 + 1;
          }
        }
      } else if (type === 'weight') {
        if (roundNumbersAvoidance) {
          // Values like 1.5, 2.5, 3.25 etc., avoiding 5 as base value
          const baseOptions = [1, 2, 3, 4, 6, 7, 8];
          const baseValue = baseOptions[Math.floor(Math.random() * baseOptions.length)];
          const fraction = [0.25, 0.33, 0.5, 0.67, 0.75][Math.floor(Math.random() * 5)];
          fromValue = baseValue + (Math.random() > 0.4 ? fraction : 0);
        } else {
          // More varied options, avoid 5
          const weightOptions = [1, 2, 3, 4, 6, 7, 8];
          fromValue = weightOptions[Math.floor(Math.random() * weightOptions.length)];
        }
      } else { // volume
        if (roundNumbersAvoidance) {
          // Non-round volumes with more variety
          const baseOptions = [1, 2, 3, 4, 6, 7, 8];
          const baseValue = baseOptions[Math.floor(Math.random() * baseOptions.length)];
          const fraction = [0.25, 0.5, 0.75][Math.floor(Math.random() * 3)];
          fromValue = baseValue + (Math.random() > 0.4 ? fraction : 0);
        } else {
          // More volume options, avoiding 5
          const volumeOptions = [1, 2, 3, 4, 6, 7, 8, 9, 10];
          fromValue = volumeOptions[Math.floor(Math.random() * volumeOptions.length)];
        }
      }
      
      // Special case handling for certain conversions that are tricky for kids
      // We want to ensure these values produce clean, whole number answers
      if (fromUnit === 'm' && toUnit === 'km') {
        // For m to km, use multiples of 1000, avoiding 5000
        const kmOptions = [1, 2, 3, 4, 6, 7, 8]; // Avoid using 5
        fromValue = kmOptions[Math.floor(Math.random() * kmOptions.length)] * 1000; // 1000, 2000, 3000, etc.
      } else if (fromUnit === 'cm' && toUnit === 'm') {
        // For cm to m, use multiples of 100, avoiding 500
        const cmOptions = [1, 2, 3, 4, 6, 7, 8, 9]; // Avoid using 5
        fromValue = cmOptions[Math.floor(Math.random() * cmOptions.length)] * 100; // 100, 200, 300, etc.
      } else if (fromUnit === 'g' && toUnit === 'kg') {
        // For g to kg, use multiples of 1000, avoiding 5000
        const gOptions = [1, 2, 3, 4, 6, 7, 8]; // Avoid using 5
        fromValue = gOptions[Math.floor(Math.random() * gOptions.length)] * 1000; // 1000, 2000, 3000, etc.
      }
    }
    
    // Calculate the correct answer using the conversion function
    const correctAnswer = convertMeasurement(fromValue, fromUnit, toUnit, unitsTable);
    
    // Validate the correct answer
    if (typeof correctAnswer !== 'number' || isNaN(correctAnswer) || correctAnswer <= 0) {
      throw new Error(`Invalid conversion result: ${correctAnswer}`);
    }
    
    // Check if the answer is a very large number or a complex decimal
    // (avoiding difficult numbers for children)
    if (correctAnswer > 100000 || 
        (correctAnswer < 0.1 && correctAnswer > 0) || // Avoid small decimals like 0.01
        (correctAnswer !== Math.round(correctAnswer) && // If it's not a whole number
         Math.abs(correctAnswer - Math.round(correctAnswer)) > 0.1 && // Not close to a whole number 
         Math.abs(correctAnswer - Math.round(correctAnswer * 10) / 10) > 0.01) || // Not a simple decimal like 0.5
        correctAnswer === 5 || // Avoid the specific answer "5"
        correctAnswer === 50 || // Avoid the specific answer "50" 
        correctAnswer === 500 || // Avoid the specific answer "500"
        correctAnswer === 5000 // Avoid the specific answer "5000"
    ) {
      console.log(`Generated answer (${correctAnswer}) is either too large or contains the number 5, regenerating`);
      // Try again with a more suitable conversion
      return generateMeasurementProblem(round, system);
    }
    
    // If we have awkward conversions (like 9m to 0.01km), we need to regenerate with kid-friendly values
    // This ensures numbers are "nice" for kids
    const isAwkwardMtoKm = (fromUnit === 'm' && toUnit === 'km' && correctAnswer < 0.1);
    const isAwkwardCmToM = (fromUnit === 'cm' && toUnit === 'm' && correctAnswer < 0.1);
    const isAwkwardGToKg = (fromUnit === 'g' && toUnit === 'kg' && correctAnswer < 0.1);
    
    if (isAwkwardMtoKm || isAwkwardCmToM || isAwkwardGToKg) {
      console.log(`Found awkward conversion that's not kid-friendly, regenerating`);
      // Generate a new problem with better parameters specifically for this conversion type
      let newFromValue;
      let newProblem;
      
      // Try again with a better approach for kid-friendly numbers
      // Return a new problem using recursion with a simpler approach
      if (isAwkwardMtoKm) {
        // For m to km, use a straightforward multiple of 1000
        return generateMeasurementProblem(round, system);
      } else if (isAwkwardCmToM) {
        // For cm to m, use a straightforward multiple of 100
        return generateMeasurementProblem(round, system);
      } else if (isAwkwardGToKg) {
        // For g to kg, use a straightforward multiple of 1000
        return generateMeasurementProblem(round, system);
      }
    }
    
    // Pick a random visual for this measurement type
    const visuals = MEASUREMENT_VISUALS[type];
    if (!visuals || !Array.isArray(visuals) || visuals.length === 0) {
      throw new Error(`No visuals available for ${type}`);
    }
    
    const visualIndex = Math.floor(Math.random() * visuals.length);
    const visual = visuals[visualIndex] || visuals[0]; // Fallback to first visual if random access fails
    
    return {
      fromValue,
      fromUnit,
      toUnit,
      correctAnswer,
      type,
      visual
    };
  } catch (error) {
    console.error("Error in generateMeasurementProblem:", error);
    
    // Return a safe fallback problem (avoiding the number 5)
    return {
      fromValue: 4,
      fromUnit: 'm',
      toUnit: 'cm',
      correctAnswer: 400,
      type: 'length',
      visual: 'ruler'
    };
  }
};

export const useMeasurementShowdown = create<MeasurementShowdownState>((set, get) => ({
  gamePhase: 'ready', // Always start in ready mode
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
  helpAvailable: true,
  previousProblems: [], // Track previous problems to avoid repetition
  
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
      score: 0,
      previousProblems: [] // Reset the problem history
    });
  },
  
  selectSystem: (system: MeasurementSystem) => {
    set({
      selectedSystem: system,
      gamePhase: 'playing',
      currentRound: 1,
      correct: 0,
      incorrect: 0,
      score: 0,
      previousProblems: [] // Reset the problem history with new system
    });
    
    // Generate the first problem based on the selected system
    get().generateNewProblem();
  },
  
  generateNewProblem: () => {
    try {
      const { currentRound, selectedSystem, previousProblems } = get();
      
      // Validate the current round and system
      const safeRound = Math.max(1, Math.min(10, currentRound || 1));
      const safeSystem = selectedSystem === 'imperial' ? 'imperial' : 'metric';
      
      console.log(`Generating problem for round ${safeRound} with ${safeSystem} system`);
      
      // Generate a problem and check if it's a duplicate of previous problems
      let problem: MeasurementProblem = generateMeasurementProblem(safeRound, safeSystem);
      let problemAttempts = 0;
      let isDuplicate = false;
      
      // Check if this is a duplicate (same type + same unit conversion)
      // Only do this if we're not on the first round
      if (previousProblems.length > 0) {
        do {
          // Generate a new problem
          problem = generateMeasurementProblem(safeRound, safeSystem);
          
          // Check if this is a duplicate (same type + same unit conversion)
          isDuplicate = previousProblems.some(prevProblem => 
            prevProblem.type === problem.type && 
            prevProblem.fromUnit === problem.fromUnit && 
            prevProblem.toUnit === problem.toUnit
          );
          
          // If we've tried many times and still can't get a non-duplicate, just accept what we have
          problemAttempts++;
          if (problemAttempts > 10) break;
          
        } while (isDuplicate && problemAttempts < 10);
      }
      
      // Add this problem to the previous problems list
      const updatedPreviousProblems = [
        ...previousProblems, 
        { 
          type: problem.type, 
          fromUnit: problem.fromUnit, 
          toUnit: problem.toUnit 
        }
      ];
      
      // Log the full problem for debugging
      console.log(`Problem for round ${safeRound}:`, {
        fromValue: problem.fromValue,
        fromUnit: problem.fromUnit,
        toUnit: problem.toUnit,
        type: problem.type,
        visual: problem.visual,
        correctAnswer: problem.correctAnswer
      });
      
      // Validate the problem object
      if (!problem || typeof problem !== 'object' || 
          typeof problem.correctAnswer !== 'number' || 
          isNaN(problem.correctAnswer)) {
        throw new Error('Generated problem is invalid');
      }
      
      // Generate 4 possible answers (1 correct, 3 incorrect)
      const correctAnswer = problem.correctAnswer;
      const incorrectAnswers: number[] = [];
      
      // Safety check
      if (correctAnswer <= 0) {
        throw new Error(`Invalid correct answer: ${correctAnswer}`);
      }
      
      // Generate more meaningful incorrect answers that make sense for the conversion context
      // For example, if converting 1m to cm, use answers like 1, 10, 1000 (common conversion errors)
      // rather than arbitrary numbers like 92.3, 128.7, etc.
      
      // Get the appropriate units table based on the selected system
      // We already have a safeSystem variable defined above that is validated
      const currentUnitsTable = selectedSystem === 'metric' ? 
        (problem.type ? METRIC_UNITS[problem.type] : []) : 
        (problem.type ? IMPERIAL_UNITS[problem.type] : []);
        
      // Get conversion factors between units
      const fromFactor = currentUnitsTable.find((unit) => unit[0] === problem.fromUnit)?.[1] || 1;
      const toFactor = currentUnitsTable.find((unit) => unit[0] === problem.toUnit)?.[1] || 1;
      const conversionMultiplier = fromFactor / toFactor;
      
      // Helper to check if a potential answer would be a reasonable option
      const isReasonableOption = (value: number): boolean => {
        // Must be different from correct, positive, and not already included
        return (
          Math.abs(value - correctAnswer) >= 0.01 && // Different enough from correct
          value > 0 && // Must be positive
          !incorrectAnswers.includes(value) && // Not a duplicate
          value < 100000 && // Keep answers reasonably sized
          (
            // Maximum ratio between correct answer and option to avoid extreme values
            correctAnswer / value < 1000 && value / correctAnswer < 1000 &&
            // Prevent unrealistic conversions (like 8mm = 8000m)
            value !== problem.fromValue * 1000 && value !== problem.fromValue * 100000
          )
        );
      };
      
      // Generate pedagogically meaningful incorrect answers that are realistic
      // and represent common misconceptions children have with conversions
      const generateMeaningfulOptions = (): number[] => {
        const options: number[] = [];
        
        // Get info about the type of conversion to generate realistic wrong answers
        const isKgToG = problem.fromUnit === 'kg' && problem.toUnit === 'g';
        const isGToKg = problem.fromUnit === 'g' && problem.toUnit === 'kg';
        const isMToCm = problem.fromUnit === 'm' && problem.toUnit === 'cm';
        const isCmToM = problem.fromUnit === 'cm' && problem.toUnit === 'm';
        const isLToDl = problem.fromUnit === 'L' && problem.toUnit === 'dL';
        const isDlToL = problem.fromUnit === 'dL' && problem.toUnit === 'L';
        
        // Common error 1: Adding/removing just one zero (instead of correct number)
        if (isKgToG || isMToCm) {
          // For kg to g or m to cm, students often add just one zero (wrong)
          // Example: 2 kg = 20 g (instead of 2000 g)
          options.push(problem.fromValue * 10);
        } else if (isGToKg || isCmToM) {
          // For g to kg or cm to m, students often remove just one zero (wrong)
          // Example: 2000 g = 200 kg (instead of 2 kg)
          options.push(problem.fromValue / 10);
        } else if (isLToDl) {
          // For L to dL, common mistake is multiplying by 100 instead of 10
          options.push(problem.fromValue * 100);
        } else if (isDlToL) {
          // For dL to L, common mistake is dividing by 100 instead of 10
          options.push(problem.fromValue / 100);
        }

        // Common error 2: No conversion (direct value transfer)
        // Kids often just copy the number without converting
        options.push(problem.fromValue);
        
        // Common error 3: Specific to length/weight/volume depending on the problem type
        if (problem.type === 'length') {
          if (problem.fromUnit === 'km' && problem.toUnit === 'm') {
            // Instead of multiplying by 1000, add 1000
            options.push(problem.fromValue + 1000);
          } else if (problem.fromUnit === 'm' && problem.toUnit === 'km') {
            // Instead of dividing by 1000, subtract 1
            options.push(Math.max(1, problem.fromValue - 1));
          } else if (problem.fromUnit === 'cm' && problem.toUnit === 'm') {
            // For 100cm = 1m, common mistake is 100cm = 10m
            options.push(problem.fromValue / 10);
          } else if (problem.fromUnit === 'm' && problem.toUnit === 'cm') {
            // For 1m = 100cm, common mistake is 1m = 1000cm (confusing with mm)
            options.push(problem.fromValue * 1000);
          }
        } else if (problem.type === 'weight') {
          if (problem.fromUnit === 'kg' && problem.toUnit === 'g') {
            // Common mistake: adding 1, like 2kg = 3g instead of 2000g
            options.push(problem.fromValue + 1);
            // Another mistake: 2kg = 200g (adding only 2 zeros)
            options.push(problem.fromValue * 100);
          } else if (problem.fromUnit === 'g' && problem.toUnit === 'kg') {
            // Common mistake: 2000g = 20kg (removing only 2 zeros)
            options.push(problem.fromValue / 100);
            // 2000g = 2.001kg (incorrect decimal placement)
            options.push(correctAnswer + 0.001);
          }
        } else if (problem.type === 'volume') {
          if (problem.fromUnit === 'L' && problem.toUnit === 'dL') {
            // Common mistake: 2L = 2dL (no conversion)
            // Already added above, add another common mistake
            options.push(problem.fromValue * 2); // like 2L = 4dL
          } else if (problem.fromUnit === 'dL' && problem.toUnit === 'L') {
            // Common mistake: 20dL = 2.01L (incorrect rounding)
            options.push(correctAnswer + 0.01);
          }
        }
        
        // If we still need more options, add some general mistakes
        if (options.length < 3) {
          // Round to the nearest 10/100/1000 based on the magnitude of the correct answer
          const magnitude = Math.floor(Math.log10(correctAnswer));
          
          if (magnitude > 0) {
            // For larger numbers, generate options like 2001, 1999, etc.
            options.push(correctAnswer + 1);
            options.push(Math.max(1, correctAnswer - 1));
          } else {
            // For smaller numbers, generate options like 1.9, 2.1, etc.
            options.push(correctAnswer * 1.1);
            options.push(correctAnswer * 0.9);
          }
        }
        
        // Ensure we have whole numbers where appropriate
        return options.map(option => {
          // For larger numbers or units where whole numbers are expected, round to integers
          if (option > 10 || 
              problem.toUnit === 'g' || 
              problem.toUnit === 'cm' || 
              problem.toUnit === 'dL') {
            return Math.round(option);
          }
          // Otherwise, keep at most one decimal place for kid-friendliness
          return Math.round(option * 10) / 10;
        });
      };
      
      // Get meaningful options first
      const meaningfulOptions = generateMeaningfulOptions();
      for (const option of meaningfulOptions) {
        if (incorrectAnswers.length < 3) {
          incorrectAnswers.push(Number(option.toFixed(3))); // Limit to 3 decimal places for readability
        }
      }
      
      // If we still need more options, generate some with small variations
      let optionAttempts = 0;
      while (incorrectAnswers.length < 3 && optionAttempts < 20) {
        optionAttempts++;
        
        // Generate a variation of the correct answer
        let incorrectAnswer: number;
        
        if (optionAttempts % 3 === 0) {
          // Sometimes use a completely different power of 10
          incorrectAnswer = correctAnswer * (Math.pow(10, Math.floor(Math.random() * 3) + 1));
        } else {
          // Small variation around correct answer
          const variation = Math.max(0.1, correctAnswer * 0.2); // At least 0.1 or 20% variation
          incorrectAnswer = correctAnswer + (Math.random() > 0.5 ? 1 : -1) * variation;
        }
        
        // Round to make it look more natural
        incorrectAnswer = Number(incorrectAnswer.toFixed(2));
        
        // Only add if it's a reasonable option
        if (isReasonableOption(incorrectAnswer)) {
          incorrectAnswers.push(incorrectAnswer);
        }
      }
      
      // Final fallback if we still don't have enough options
      while (incorrectAnswers.length < 3) {
        const multiplier = incorrectAnswers.length + 2;
        const alternativeAnswer = Math.max(1, correctAnswer * multiplier);
        const roundedAnswer = Number(alternativeAnswer.toFixed(2));
        if (!incorrectAnswers.includes(roundedAnswer)) {
          incorrectAnswers.push(roundedAnswer);
        }
      }
      
      // Make sure we don't have any duplicates in the answer array
      // This fix ensures that we don't show the same answer twice (like in the case of "1 L" appearing twice)
      const uniqueIncorrectAnswers = Array.from(new Set(incorrectAnswers));
      
      // If removing duplicates left us with fewer than 3 incorrect answers, generate more
      while (uniqueIncorrectAnswers.length < 3) {
        // Generate a new unique incorrect answer that's different from the correct answer and any existing answers
        let newIncorrectAnswer = correctAnswer * (Math.random() < 0.5 ? 0.5 : 2);
        newIncorrectAnswer = Number(newIncorrectAnswer.toFixed(2));
        
        // Only add if it's not a duplicate and is a reasonable value
        if (!uniqueIncorrectAnswers.includes(newIncorrectAnswer) && 
            newIncorrectAnswer !== correctAnswer &&
            newIncorrectAnswer > 0) {
          uniqueIncorrectAnswers.push(newIncorrectAnswer);
        }
      }
      
      // Combine all answers and shuffle
      const allAnswers = [correctAnswer, ...uniqueIncorrectAnswers];
      const shuffledAnswers = allAnswers.sort(() => Math.random() - 0.5);
      
      // Log for debugging 
      console.log("Final answer options:", shuffledAnswers);
      
      console.log(`Problem generated successfully. Correct answer: ${correctAnswer}`);
      
      // Update state with the new problem and answers, reset help button, and save previous problems
      set({ 
        problem, 
        answers: shuffledAnswers, 
        helpAvailable: true,
        previousProblems: updatedPreviousProblems 
      });
    } catch (error) {
      console.error("Error in generateNewProblem:", error);
      
      // Provide a safe fallback in case of crash (avoiding the number 5)
      const fallbackProblem = {
        fromValue: 4,
        fromUnit: 'm',
        toUnit: 'cm',
        correctAnswer: 400,
        type: 'length' as MeasurementType,
        visual: 'ruler'
      };
      // Ensure all fallback answers are unique
      const fallbackAnswers = [400, 40, 4, 4000]; 
      
      set({ problem: fallbackProblem, answers: fallbackAnswers });
      
      // Also log the state that caused the error
      const state = get();
      console.log(`State at error: round=${state.currentRound}, system=${state.selectedSystem}, phase=${state.gamePhase}`);
    }
  },
  
  useHelpButton: () => {
    // Mark help as used for this problem
    set({ helpAvailable: false });
  },
  
  selectAnswer: (isCorrect: boolean, helpUsed: boolean = false) => {
    try {
      const { currentRound, correct, incorrect, score, gameHistory, currentGameId, selectedSystem } = get();
      
      if (isCorrect) {
        // Update correct count and add points (10 normally, 5 if help was used)
        const pointsToAdd = helpUsed ? 5 : 10;
        const newCorrect = correct + 1;
        
        // Add points
        let newScore = score + pointsToAdd;
        
        // Ensure scores always end in 0 or 5 for a cleaner scoreboard
        if (newScore % 5 !== 0) {
          newScore = Math.ceil(newScore / 5) * 5; // Round up to nearest 5
        }
        
        // Move to next round or end game only if answer was correct
        if (currentRound < 10) {
          // First update the score
          set({ 
            correct: newCorrect, 
            score: newScore,
            currentRound: currentRound + 1
          });
          
          // Then generate the new problem - do this in a try/catch to avoid crashes
          try {
            setTimeout(() => {
              get().generateNewProblem();
            }, 100); // Small delay to ensure state update is complete
          } catch (error) {
            console.error("Error generating new problem:", error);
            // Provide a safe fallback problem (avoiding the number 5)
            const fallbackProblem = {
              fromValue: 4,
              fromUnit: 'm',
              toUnit: 'cm',
              correctAnswer: 400,
              type: 'length' as MeasurementType,
              visual: 'ruler'
            };
            // Ensure all fallback answers are unique
            set({ 
              problem: fallbackProblem, 
              answers: [400, 40, 4, 4000]
            });
          }
        } else {
          // Game is completed - save result to history
          const title = get().getGameTitle(newCorrect, incorrect);
          
          // Create game result record with final score
          const gameResult: GameResult = {
            id: currentGameId,
            correct: newCorrect,
            incorrect: incorrect,
            title,
            score: newScore, // Use the already calculated score that ensures ending in 0 or 5
            system: selectedSystem
          };
          
          // Add to game history (keep most recent 10)
          const updatedHistory = [gameResult, ...gameHistory].slice(0, 10);
          
          // Update state with history and end game
          set({ 
            correct: newCorrect,
            score: newScore,
            gamePhase: 'ended',
            gameHistory: updatedHistory,
            currentGameId: currentGameId + 1
          });
        }
      } else {
        // Update incorrect count and subtract 5 points as penalty
        // This makes the help button (which only reduces reward to 5 points) 
        // a more strategic choice compared to risking a wrong answer
        const newScore = Math.max(0, score - 5); // Don't go below 0
        
        set({ 
          incorrect: incorrect + 1,
          score: newScore
        });
        // No round change, no new problem generation
      }
    } catch (error) {
      console.error("Error in selectAnswer:", error);
      // If there's an error, at least try to stay in the current game state
      // without crashing the entire game
    }
  }
}));