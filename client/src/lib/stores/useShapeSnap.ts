import { create } from 'zustand';
import { shuffleArray } from '../math';

// Define shape properties, types, and categories
export type ShapeType = 'triangle' | 'square' | 'circle' | 'rectangle' | 'oval' | 'hexagon' | 'cube' | 'sphere' | 'pyramid' | 'cone';
export type ShapeColor = 'red' | 'blue' | 'green' | 'yellow' | 'purple' | 'orange';
export type ShapeDimension = '2d' | '3d';

export interface Shape {
  id: number;
  type: ShapeType;
  color: ShapeColor;
  dimension: ShapeDimension;
  isSelected?: boolean;
}

export type MatchCriteria = 'type' | 'color' | 'dimension';

export interface ShapeSnapProblem {
  homeCard: Shape;
  cards: Shape[];
  matchingCriteria: MatchCriteria;
  matchingValue: string;
}

export interface GameResult {
  id: number;
  correctPicks: number;
  incorrectPicks: number;
  title: string;
  score: number;
  timeSpent: number;
}

export type GamePhase = 'ready' | 'playing' | 'ended';

// Define the store state
interface ShapeSnapState {
  gamePhase: GamePhase;
  currentRound: number;
  problem: ShapeSnapProblem | null;
  correctPicks: number;
  incorrectPicks: number;
  score: number;
  roundsCompleted: number;
  timeSpent: number;
  timerRunning: boolean;
  timerStartTime: number;
  gameHistory: GameResult[];
  currentGameId: number;
  
  // Actions
  startGame: () => void;
  restartGame: () => void;
  selectCard: (id: number) => void;
  checkRoundCompletion: () => void;
  endRound: () => void;
  generateNewProblem: () => void;
  getGameTitle: (correctPicks: number, incorrectPicks: number) => string;
  startTimer: () => void;
  stopTimer: () => void;
  updateTimer: () => void;
}

// Helper function to generate a collection of shapes for the game
const generateShapes = (): Shape[] => {
  const shapes: Shape[] = [];
  const shapeTypes: ShapeType[] = ['triangle', 'square', 'circle', 'rectangle', 'oval', 'hexagon', 'cube', 'sphere', 'pyramid', 'cone'];
  const colors: ShapeColor[] = ['red', 'blue', 'green', 'yellow', 'purple', 'orange'];
  const dimensions: ShapeDimension[] = ['2d', '3d'];
  
  // Generate a diverse set of 20 shapes with unique combinations
  let id = 1;
  
  // Generate at least one of each shape type
  for (const type of shapeTypes) {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    // Assign appropriate dimension based on shape type
    let dimension: ShapeDimension = '2d';
    if (type === 'cube' || type === 'sphere' || type === 'pyramid' || type === 'cone') {
      dimension = '3d';
    }
    
    shapes.push({
      id: id++,
      type,
      color: randomColor,
      dimension
    });
  }
  
  // Fill remaining slots with random combinations
  while (shapes.length < 20) {
    const type = shapeTypes[Math.floor(Math.random() * shapeTypes.length)];
    const color = colors[Math.floor(Math.random() * colors.length)];
    // Assign appropriate dimension based on shape type
    let dimension: ShapeDimension = '2d';
    if (type === 'cube' || type === 'sphere' || type === 'pyramid' || type === 'cone') {
      dimension = '3d';
    }
    
    // Avoid exact duplicates
    const isDuplicate = shapes.some(
      shape => shape.type === type && shape.color === color && shape.dimension === dimension
    );
    
    if (!isDuplicate) {
      shapes.push({
        id: id++,
        type,
        color,
        dimension
      });
    }
  }
  
  return shapes;
};

// Generate a new problem for a round
const generateProblem = (round: number): ShapeSnapProblem => {
  // Generate a collection of shapes
  const allShapes = generateShapes();
  
  // Determine the matching criteria based on the round
  // Alternate between type, color, and dimension to ensure variety
  let matchingCriteria: MatchCriteria;
  if (round % 3 === 1) {
    matchingCriteria = 'type';
  } else if (round % 3 === 2) {
    matchingCriteria = 'color';
  } else {
    matchingCriteria = 'dimension';
  }
  
  // Select a random shape as the home card
  const homeCardIndex = Math.floor(Math.random() * allShapes.length);
  const homeCard = { ...allShapes[homeCardIndex] };
  
  // Determine the matching value based on the criteria
  const matchingValue = homeCard[matchingCriteria] as string;
  
  // Create a set of cards that includes matching and non-matching cards
  // Ensure there are between 4-6 matching cards (including the home card)
  
  // First, count how many cards naturally match the criteria
  const matchingCards = allShapes.filter(
    shape => shape.id !== homeCard.id && shape[matchingCriteria] === matchingValue
  );
  
  // Ensure we have at least 3 more matching cards (plus home card = 4 total minimum)
  while (matchingCards.length < 3) {
    // Create a new matching card
    const baseShape = allShapes[Math.floor(Math.random() * allShapes.length)];
    const newShape = { ...baseShape, id: allShapes.length + matchingCards.length + 1 };
    
    // Modify the shape to match the criteria - type-safe approach
    if (matchingCriteria === 'type') {
      newShape.type = matchingValue as ShapeType;
    } else if (matchingCriteria === 'color') {
      newShape.color = matchingValue as ShapeColor;
    } else if (matchingCriteria === 'dimension') {
      newShape.dimension = matchingValue as ShapeDimension;
    }
    
    matchingCards.push(newShape);
  }
  
  // Limit to maximum 5 matching cards (plus home card = 6 total maximum)
  const limitedMatchingCards = matchingCards.slice(0, 5);
  
  // Get non-matching cards
  const nonMatchingCards = allShapes.filter(
    shape => shape.id !== homeCard.id && shape[matchingCriteria] !== matchingValue
  );
  
  // Combine matching and non-matching cards to create the final set of cards
  const totalCards = [...limitedMatchingCards, ...nonMatchingCards.slice(0, 19 - limitedMatchingCards.length)];
  
  // Shuffle the cards
  const shuffledCards = shuffleArray(totalCards);
  
  return {
    homeCard,
    cards: shuffledCards.map(card => ({ ...card, isSelected: false })),
    matchingCriteria,
    matchingValue
  };
};

// Create the store
export const useShapeSnap = create<ShapeSnapState>((set, get) => ({
  gamePhase: 'ready',
  currentRound: 1,
  problem: null,
  correctPicks: 0,
  incorrectPicks: 0,
  score: 0,
  roundsCompleted: 0,
  timeSpent: 0,
  timerRunning: false,
  timerStartTime: 0,
  gameHistory: [],
  currentGameId: 1,
  
  startGame: () => {
    // Reset game state
    set({
      gamePhase: 'playing',
      currentRound: 1,
      correctPicks: 0,
      incorrectPicks: 0,
      score: 0,
      roundsCompleted: 0,
      timeSpent: 0
    });
    
    // Generate the first problem
    get().generateNewProblem();
    
    // Start the timer
    get().startTimer();
  },
  
  restartGame: () => {
    // Reset to ready state
    set({
      gamePhase: 'ready',
      currentRound: 1,
      problem: null,
      correctPicks: 0,
      incorrectPicks: 0,
      score: 0,
      roundsCompleted: 0,
      timeSpent: 0,
      timerRunning: false
    });
  },
  
  selectCard: (id: number) => {
    const { problem } = get();
    if (!problem) return;
    
    // Find the card
    const cardIndex = problem.cards.findIndex(card => card.id === id);
    if (cardIndex === -1) return;
    
    // Toggle selection state
    const updatedCards = [...problem.cards];
    updatedCards[cardIndex] = {
      ...updatedCards[cardIndex],
      isSelected: !updatedCards[cardIndex].isSelected
    };
    
    // Update the problem with updated cards
    set({
      problem: {
        ...problem,
        cards: updatedCards
      }
    });
    
    // Check if the card matches the criteria
    const isMatch = updatedCards[cardIndex][problem.matchingCriteria] === problem.matchingValue;
    
    // Update correct/incorrect picks based on selection state
    if (updatedCards[cardIndex].isSelected) {
      if (isMatch) {
        set(state => ({ correctPicks: state.correctPicks + 1 }));
      } else {
        set(state => ({ 
          incorrectPicks: state.incorrectPicks + 1,
          score: Math.max(0, state.score - 1) // Deduct 1 point for incorrect pick, minimum 0
        }));
      }
    } else {
      // If deselecting, reverse the previous count update
      if (isMatch) {
        set(state => ({ correctPicks: state.correctPicks - 1 }));
      } else {
        set(state => ({ incorrectPicks: state.incorrectPicks - 1 }));
      }
    }
    
    // Check if the round is complete
    get().checkRoundCompletion();
  },
  
  checkRoundCompletion: () => {
    const { problem } = get();
    if (!problem) return;
    
    // Check if all matching cards are selected
    const matchingCards = problem.cards.filter(
      card => card[problem.matchingCriteria] === problem.matchingValue
    );
    
    const allMatchingSelected = matchingCards.every(card => card.isSelected);
    
    // Check if any non-matching cards are selected
    const nonMatchingCards = problem.cards.filter(
      card => card[problem.matchingCriteria] !== problem.matchingValue
    );
    
    const noNonMatchingSelected = nonMatchingCards.every(card => !card.isSelected);
    
    // If all matching cards are selected and no non-matching cards are selected, the round is complete
    if (allMatchingSelected && noNonMatchingSelected) {
      get().endRound();
    }
  },
  
  endRound: () => {
    const { currentRound, roundsCompleted } = get();
    
    // Award 10 points for completing the round
    set(state => ({
      score: state.score + 10,
      roundsCompleted: state.roundsCompleted + 1
    }));
    
    // If all 10 rounds are completed, end the game
    if (roundsCompleted + 1 >= 10) {
      get().stopTimer();
      
      // Calculate final score and save game result
      const { correctPicks, incorrectPicks, score, timeSpent, gameHistory, currentGameId } = get();
      
      const title = get().getGameTitle(correctPicks, incorrectPicks);
      
      // Create game result
      const gameResult: GameResult = {
        id: currentGameId,
        correctPicks,
        incorrectPicks,
        title,
        score,
        timeSpent
      };
      
      // Add to game history (keep most recent 10)
      const updatedHistory = [gameResult, ...gameHistory].slice(0, 10);
      
      // Update state with history and end game
      set({
        gamePhase: 'ended',
        gameHistory: updatedHistory,
        currentGameId: currentGameId + 1
      });
    } else {
      // Move to the next round
      set({
        currentRound: currentRound + 1
      });
      
      // Generate a new problem for the next round
      get().generateNewProblem();
    }
  },
  
  generateNewProblem: () => {
    const { currentRound } = get();
    const problem = generateProblem(currentRound);
    set({ problem });
  },
  
  getGameTitle: (correctPicks: number, incorrectPicks: number): string => {
    // Calculate accuracy percentage
    const totalPicks = correctPicks + incorrectPicks;
    const accuracy = totalPicks === 0 ? 0 : Math.round((correctPicks / totalPicks) * 100);
    
    if (accuracy >= 90) {
      return "Shape Master";
    } else if (accuracy >= 80) {
      return "Shape Expert";
    } else if (accuracy >= 70) {
      return "Shape Pro";
    } else if (accuracy >= 60) {
      return "Shape Apprentice";
    } else {
      return "Shape Novice";
    }
  },
  
  startTimer: () => {
    set({
      timerRunning: true,
      timerStartTime: Date.now()
    });
    
    // Use an interval to update the timer
    const intervalId = setInterval(() => {
      const { timerRunning } = get();
      if (timerRunning) {
        get().updateTimer();
      } else {
        clearInterval(intervalId);
      }
    }, 1000);
  },
  
  stopTimer: () => {
    set({ timerRunning: false });
  },
  
  updateTimer: () => {
    const { timerStartTime } = get();
    const timeSpent = Math.floor((Date.now() - timerStartTime) / 1000);
    set({ timeSpent });
  }
}));