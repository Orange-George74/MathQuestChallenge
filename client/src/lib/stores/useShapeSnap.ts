import { create } from 'zustand';
import { shuffleArray } from '../math';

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
  timerStartTime: number;
  gameHistory: GameResult[];
  currentGameId: number;
  
  // Actions
  startGame: () => void;
  restartGame: () => void;
  selectCard: (id: number) => void;
  checkRoundCompletion: () => void;
  generateNewProblem: () => void;
  getGameTitle: (correctPicks: number, incorrectPicks: number) => string;
  checkAnswer: () => void;
}

// Helper function to generate a collection of shapes for the game
const generateShapes = (): Shape[] => {
  const shapes: Shape[] = [];
  const shapeTypes: ShapeType[] = ['triangle', 'square', 'circle', 'rectangle', 'oval', 'hexagon', 'cube', 'sphere', 'pyramid', 'cone'];
  const colors: ShapeColor[] = ['red', 'blue', 'green', 'yellow', 'purple', 'orange'];
  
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
  // Ensure there are between 3-7 matching cards (including the home card)
  
  // First, count how many cards naturally match the criteria
  const matchingCards = allShapes.filter(
    shape => shape.id !== homeCard.id && shape[matchingCriteria] === matchingValue
  );
  
  // Ensure we have at least 2 more matching cards (plus home card = 3 total minimum)
  while (matchingCards.length < 2) {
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
  
  // Limit to maximum 6 matching cards (plus home card = 7 total maximum)
  const limitedMatchingCards = matchingCards.slice(0, 6);
  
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
      timeSpent: 0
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
    
    // Update correct/incorrect picks counter
    if (updatedCards[cardIndex].isSelected) {
      if (isMatch) {
        set(state => ({ correctPicks: state.correctPicks + 1 }));
      } else {
        set(state => ({ incorrectPicks: state.incorrectPicks + 1 }));
      }
    } else {
      // If deselecting, reverse the previous count update
      if (isMatch) {
        set(state => ({ correctPicks: state.correctPicks - 1 }));
      } else {
        set(state => ({ incorrectPicks: state.incorrectPicks - 1 }));
      }
    }
  },
  
  checkRoundCompletion: () => {
    // This is now handled by the checkAnswer method
    return;
  },
  
  generateNewProblem: () => {
    const { currentRound } = get();
    const problem = generateProblem(currentRound);
    set({ problem });
  },
  
  getGameTitle: (correctPicks: number, incorrectPicks: number): string => {
    // Determine title based on final score instead of accuracy
    const { score } = get();
    
    if (score >= 90) {
      return "Shape Master";
    } else if (score >= 80) {
      return "Shape Expert";
    } else if (score >= 70) {
      return "Shape Pro";
    } else if (score >= 60) {
      return "Shape Apprentice";
    } else {
      return "Shape Novice";
    }
  },
  
  // Method to check if all correct cards are selected when the Check button is pressed
  checkAnswer: () => {
    const { problem } = get();
    if (!problem) return;
    
    // Get all cards that match the criteria
    const matchingCards = problem.cards.filter(
      card => card[problem.matchingCriteria] === problem.matchingValue
    );
    
    // Get all cards that don't match the criteria
    const nonMatchingCards = problem.cards.filter(
      card => card[problem.matchingCriteria] !== problem.matchingValue
    );
    
    // Check if all matching cards are selected and no non-matching cards are selected
    const allMatchingSelected = matchingCards.every(card => card.isSelected);
    const noNonMatchingSelected = nonMatchingCards.every(card => !card.isSelected);
    
    // The answer is correct if all matching cards are selected and no non-matching cards are selected
    const isCorrect = allMatchingSelected && noNonMatchingSelected;
    
    if (isCorrect) {
      // Award 10 points for completing the round
      set(state => ({
        score: state.score + 10,
        roundsCompleted: state.roundsCompleted + 1
      }));
      
      // If all 10 rounds are completed, end the game
      const { roundsCompleted } = get();
      if (roundsCompleted + 1 >= 10) {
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
        set(state => ({
          currentRound: state.currentRound + 1
        }));
        
        // Generate a new problem for the next round
        get().generateNewProblem();
      }
    } else {
      // If the answer is wrong, reset all card selections and deduct 5 points (only once per problem)
      const { incorrectPicks, problem } = get();
      
      // Track if the player has already been penalized for this problem
      // The track is against the problem's specific ID to ensure we only penalize once per problem
      const problemPenaltyKey = `penalty_${problem.homeCard.id}_${problem.matchingCriteria}`;
      const hasPenalized = localStorage.getItem(problemPenaltyKey) === 'true';
      
      // Only deduct points if this is the first incorrect attempt for this problem
      if (!hasPenalized) {
        // Update incorrect picks count and deduct 5 points (minimum score is 0)
        set(state => ({ 
          incorrectPicks: state.incorrectPicks + 1,
          score: Math.max(0, state.score - 5)
        }));
        
        // Mark this problem as already penalized
        localStorage.setItem(problemPenaltyKey, 'true');
      }
      
      // Reset all card selections
      const updatedCards = problem.cards.map(card => ({
        ...card,
        isSelected: false
      }));
      
      set({
        problem: {
          ...problem,
          cards: updatedCards
        }
      });
    }
  }
}));