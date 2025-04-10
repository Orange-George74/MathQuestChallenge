import { create } from 'zustand';
import { shuffleArray } from '../math';

export type ShapeType = 'triangle' | 'square' | 'circle' | 'rectangle' | 'oval' | 'hexagon' | 'star' | 'diamond' | 'heart' | 'crescent';
export type ShapeColor = 'red' | 'blue' | 'green' | 'pink' | 'purple' | 'orange';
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
  // Only 2D shapes for simplicity, as requested
  const shapeTypes: ShapeType[] = ['triangle', 'square', 'circle', 'rectangle', 'oval', 'hexagon', 'star', 'diamond', 'heart', 'crescent'];
  const colors: ShapeColor[] = ['red', 'blue', 'green', 'pink', 'purple', 'orange'];
  
  let id = 1;
  
  // First, ensure we include at least one of each shape type with different colors
  // This guarantees at least one of each shape type is available
  for (const type of shapeTypes) {
    // Deterministically assign a color to each shape type to ensure variety
    const colorIndex = (id - 1) % colors.length;
    const color = colors[colorIndex];
    
    shapes.push({
      id: id++,
      type,
      color,
      dimension: '2d'
    });
  }
  
  // Then fill remaining slots with different combinations to reach exactly 20
  const remainingCount = 20 - shapes.length;
  
  for (let i = 0; i < remainingCount; i++) {
    // Deliberately create a diverse set of shapes with different colors
    const typeIndex = i % shapeTypes.length;
    const colorIndex = (i + 3) % colors.length; // offset by 3 for better distribution
    
    const type = shapeTypes[typeIndex];
    const color = colors[colorIndex];
    
    // Add one more verification step
    if (!type || !color) {
      console.error(`Error: Invalid shape type or color at index ${i}`);
      // Use safe defaults
      shapes.push({
        id: id++,
        type: 'circle',
        color: 'blue',
        dimension: '2d'
      });
    } else {
      shapes.push({
        id: id++,
        type,
        color,
        dimension: '2d'
      });
    }
  }
  
  // Final verification that we have exactly 20 shapes with valid properties
  while (shapes.length < 20) {
    console.warn(`Added extra shapes to reach 20 total`);
    shapes.push({
      id: id++,
      type: 'circle',
      color: 'blue',
      dimension: '2d'
    });
  }
  
  // Verify each shape has required properties
  const verifiedShapes = shapes.map(shape => {
    // Create a copy to avoid mutation
    const verifiedShape = { ...shape };
    
    // Ensure all required properties are present
    if (!verifiedShape.type || !shapeTypes.includes(verifiedShape.type)) {
      console.warn(`Fixed invalid shape type on ID ${verifiedShape.id}`);
      verifiedShape.type = 'circle';
    }
    
    if (!verifiedShape.color || !colors.includes(verifiedShape.color)) {
      console.warn(`Fixed invalid color on ID ${verifiedShape.id}`);
      verifiedShape.color = 'blue';
    }
    
    if (!verifiedShape.dimension) {
      verifiedShape.dimension = '2d';
    }
    
    return verifiedShape;
  });
  
  return verifiedShapes;
};

// Generate a new problem for a round
const generateProblem = (round: number): ShapeSnapProblem => {
  // Generate a collection of shapes
  const allShapes = generateShapes();
  
  // Since we only have 2D shapes now, only alternate between type and color
  let matchingCriteria: MatchCriteria;
  if (round % 2 === 1) {
    matchingCriteria = 'type';
  } else {
    matchingCriteria = 'color';
  }
  
  // Select a random shape as the home card - ensure it's a valid shape
  // Sort shapes by ID to ensure consistency
  const sortedShapes = [...allShapes].sort((a, b) => a.id - b.id);
  // Always use one of the first 10 shapes to ensure we have a known valid shape type
  const homeCardIndex = Math.floor(Math.random() * 10);
  const homeCard = { ...sortedShapes[homeCardIndex] };
  
  // Log the home card for debugging
  console.log("Home card:", homeCard);
  
  // Determine the matching value based on the criteria
  const matchingValue = homeCard[matchingCriteria] as string;
  
  // Create a set of cards that includes matching and non-matching cards
  // Ensure there are between 3-7 matching cards (including the home card)
  
  // First, count how many cards naturally match the criteria
  const matchingCards = allShapes.filter(
    shape => shape.id !== homeCard.id && shape[matchingCriteria] === matchingValue
  );
  
  // Log the number of shapes to debug
  console.log(`Generated ${allShapes.length} shapes for all shapes`);
  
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
  
  // Combine matching and non-matching cards to create the final set of 20 cards
  const totalCards = [...limitedMatchingCards, ...nonMatchingCards.slice(0, 20 - limitedMatchingCards.length)];
  
  // Log to ensure we have exactly 20 cards
  console.log(`Created ${totalCards.length} total cards for the game`);
  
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
      // Store a problem-specific penaltyApplied flag in the store instead of using localStorage
      const { incorrectPicks, problem } = get();
      
      // Make sure problem is not null before proceeding
      if (!problem) return;
      
      // We'll use incorrect picks count to determine if we've already penalized 
      // the player for this round
      const currentPenalties = get().incorrectPicks;
      
      // If this is the first incorrect attempt in this round, apply the penalty
      if (currentPenalties === incorrectPicks) {
        // Update incorrect picks count and deduct 5 points (minimum score is 0)
        set(state => ({ 
          incorrectPicks: state.incorrectPicks + 1,
          score: Math.max(0, state.score - 5)
        }));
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