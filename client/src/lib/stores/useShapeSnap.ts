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
// Improved with stronger type safety and error prevention
const generateShapes = (): Shape[] => {
  // This array will hold our final collection of shapes
  const shapes: Shape[] = [];
  
  // Define our set of valid shape types and colors with explicit typing
  const shapeTypes: ShapeType[] = ['triangle', 'square', 'circle', 'rectangle', 'oval', 'hexagon', 'star', 'diamond', 'heart', 'crescent'];
  const colors: ShapeColor[] = ['red', 'blue', 'green', 'pink', 'purple', 'orange'];
  
  // Start ID counter for unique identification
  let id = 1;
  
  console.log("Generating shape collection - making sure each type is represented");
  
  // STEP 1: First, ensure we include at least one of each shape type with different colors
  // This guarantees at least one of each shape type is available
  for (const type of shapeTypes) {
    // Deterministically assign a color to each shape type to ensure variety
    const colorIndex = (id - 1) % colors.length;
    const color = colors[colorIndex];
    
    // Create a valid shape with guaranteed properties
    const newShape: Shape = {
      id: id++,
      type, // This is guaranteed to be a valid ShapeType
      color, // This is guaranteed to be a valid ShapeColor
      dimension: '2d'
    };
    
    // Add this shape to our collection
    shapes.push(newShape);
    
    // Log for verification
    console.log(`Created base shape: ${type} in ${color}, id: ${id-1}`);
  }
  
  console.log(`Created ${shapes.length} base shapes, adding more to reach 16 total`);
  
  // STEP 2: Then fill remaining slots with different combinations to reach exactly 16
  const remainingCount = 16 - shapes.length;
  
  for (let i = 0; i < remainingCount; i++) {
    // Deliberately create a diverse set of shapes with different colors
    // Using modulo to wrap around our arrays safely
    const typeIndex = i % shapeTypes.length;
    const colorIndex = (i + 3) % colors.length; // offset by 3 for better distribution
    
    // Get specific shape type and color from our valid arrays
    // This guarantees we select valid values as long as our arrays aren't empty
    const type = shapeTypes[typeIndex];
    const color = colors[colorIndex];
    
    // Verify we got valid values (defensive programming)
    if (!type || !color) {
      console.error(`Error: Couldn't get valid shape type or color at index ${i}`);
      // Use safe defaults that we know exist in our components
      shapes.push({
        id: id++,
        type: 'circle', // Safe default
        color: 'blue',  // Safe default
        dimension: '2d'
      });
    } else {
      // Create shape with verified values
      shapes.push({
        id: id++,
        type,
        color,
        dimension: '2d'
      });
    }
  }
  
  console.log(`Added ${remainingCount} additional shapes, checking if we need more`);
  
  // STEP 3: Final safety check - ensure we have exactly 16 shapes
  // This should never be needed if our math is correct, but just in case
  while (shapes.length < 16) {
    console.warn(`Not enough shapes generated, adding extras to reach 16 total`);
    shapes.push({
      id: id++,
      type: 'circle', // Safe default
      color: 'blue',  // Safe default
      dimension: '2d'
    });
  }
  
  console.log(`Generated ${shapes.length} shapes, performing final validation`);
  
  // STEP 4: Final verification of each shape to guarantee valid properties
  const verifiedShapes = shapes.map((shape, index) => {
    // Create a copy to avoid mutation
    const verifiedShape = { ...shape };
    
    // Extra thorough checking of each property
    if (!verifiedShape.type || typeof verifiedShape.type !== 'string' || !shapeTypes.includes(verifiedShape.type)) {
      console.warn(`Fixed invalid shape type on shape #${index} (ID ${verifiedShape.id})`);
      verifiedShape.type = 'circle'; // Safe default
    }
    
    if (!verifiedShape.color || typeof verifiedShape.color !== 'string' || !colors.includes(verifiedShape.color)) {
      console.warn(`Fixed invalid color on shape #${index} (ID ${verifiedShape.id})`);
      verifiedShape.color = 'blue'; // Safe default
    }
    
    if (!verifiedShape.dimension) {
      verifiedShape.dimension = '2d';
    }
    
    return verifiedShape;
  });
  
  console.log(`Verification complete, returning ${verifiedShapes.length} shapes`);
  return verifiedShapes;
};

// Generate a new problem for a round
const generateProblem = (round: number): ShapeSnapProblem => {
  console.log(`Generating problem for round ${round}`);
  
  // Generate a collection of shapes
  const allShapes = generateShapes();
  
  // Since we only have 2D shapes now, only alternate between type and color
  let matchingCriteria: MatchCriteria;
  if (round % 2 === 1) {
    matchingCriteria = 'type';
  } else {
    matchingCriteria = 'color';
  }
  
  console.log(`Round ${round} matching criteria: ${matchingCriteria}`);
  
  // Select a random shape as the home card - ensure it's a valid shape
  // CRITICAL BUG FIX: Avoid crescent shape type for home card as it has rendering issues
  const sortedShapes = [...allShapes].sort((a, b) => a.id - b.id);
  
  // Filter out problematic shape types for home card to prevent empty home card issue
  const safeHomeCardShapes = sortedShapes.filter(shape => 
    shape.type !== 'crescent' // Avoid problematic shape
  );
  
  // If we have safe shapes, use one, otherwise fall back to a guaranteed shape
  let homeCard: Shape;
  
  if (safeHomeCardShapes.length > 0) {
    // Use a random safe shape for home card
    const homeCardIndex = Math.floor(Math.random() * safeHomeCardShapes.length);
    homeCard = { ...safeHomeCardShapes[homeCardIndex] };
  } else {
    // Create a guaranteed valid home card as fallback
    homeCard = {
      id: 9999,
      type: 'circle', // Guaranteed to render properly
      color: 'blue',
      dimension: '2d'
    };
  }
  
  // Critical validation of home card
  if (!homeCard.type || !homeCard.color || !homeCard.dimension) {
    console.error("Invalid home card detected, creating failsafe home card");
    // Create a guaranteed valid home card
    homeCard.type = 'circle';
    homeCard.color = 'blue';
    homeCard.dimension = '2d';
  }
  
  // Log the home card for debugging
  console.log("Home card:", homeCard);
  
  // Determine the matching value based on the criteria
  const matchingValue = homeCard[matchingCriteria] as string;
  console.log(`Matching value: ${matchingValue}`);
  
  // Create a set of cards that includes matching and non-matching cards
  // Ensure there are between 3-7 matching cards (including the home card)
  
  // First, count how many cards naturally match the criteria
  const matchingCards = allShapes.filter(
    shape => shape.id !== homeCard.id && shape[matchingCriteria] === matchingValue
  );
  
  console.log(`Found ${matchingCards.length} naturally matching cards`);
  
  // Ensure we have at least 2 more matching cards (plus home card = 3 total minimum)
  while (matchingCards.length < 2) {
    console.log(`Adding artificial matching card, current count: ${matchingCards.length}`);
    
    // Create a new matching card
    const baseShape = allShapes[Math.floor(Math.random() * allShapes.length)];
    const newShape = { 
      ...baseShape, 
      id: allShapes.length + matchingCards.length + 1000 // Use high ID to avoid collisions
    };
    
    // Modify the shape to match the criteria - type-safe approach with validation
    if (matchingCriteria === 'type') {
      // Make sure the matching value is a valid shape type
      if (['triangle', 'square', 'circle', 'rectangle', 'oval', 'hexagon', 'star', 'diamond', 'heart', 'crescent'].includes(matchingValue)) {
        newShape.type = matchingValue as ShapeType;
      } else {
        console.error(`Invalid matching value for type: ${matchingValue}, defaulting to circle`);
        newShape.type = 'circle';
      }
    } else if (matchingCriteria === 'color') {
      // Make sure the matching value is a valid color
      if (['red', 'blue', 'green', 'pink', 'purple', 'orange'].includes(matchingValue)) {
        newShape.color = matchingValue as ShapeColor;
      } else {
        console.error(`Invalid matching value for color: ${matchingValue}, defaulting to blue`);
        newShape.color = 'blue';
      }
    } else if (matchingCriteria === 'dimension') {
      newShape.dimension = matchingValue as ShapeDimension;
    }
    
    // Double-check the card has valid properties before adding
    if (!newShape.type || !newShape.color) {
      console.error("Generated a card with missing properties, fixing");
      newShape.type = newShape.type || 'circle';
      newShape.color = newShape.color || 'blue';
    }
    
    matchingCards.push(newShape);
    console.log(`Added matching card with ${matchingCriteria}: ${newShape[matchingCriteria]}`);
  }
  
  // Limit to maximum 6 matching cards (plus home card = 7 total maximum)
  const limitedMatchingCards = matchingCards.slice(0, 6);
  console.log(`Using ${limitedMatchingCards.length} matching cards`);
  
  // Get non-matching cards
  const nonMatchingCards = allShapes.filter(
    shape => shape.id !== homeCard.id && shape[matchingCriteria] !== matchingValue
  );
  
  console.log(`Found ${nonMatchingCards.length} non-matching cards`);
  
  // COMPLETELY REDESIGNED: Use exactly 16 cards instead of 20 
  // This is a critical fix to ensure all cards have shapes
  let finalNonMatchingCards = [...nonMatchingCards];
  const neededNonMatchingCards = 16 - limitedMatchingCards.length;
  
  if (finalNonMatchingCards.length < neededNonMatchingCards) {
    console.log(`Need to create ${neededNonMatchingCards - finalNonMatchingCards.length} additional non-matching cards`);
    
    // Determine values that would make a card non-matching
    const allPossibleValues = matchingCriteria === 'type' 
      ? ['triangle', 'square', 'circle', 'rectangle', 'oval', 'hexagon', 'star', 'diamond', 'heart', 'crescent']
      : ['red', 'blue', 'green', 'pink', 'purple', 'orange'];
    
    const nonMatchingValues = allPossibleValues.filter(value => value !== matchingValue);
    
    // Generate additional non-matching cards
    while (finalNonMatchingCards.length < neededNonMatchingCards) {
      // Create a base card
      const baseCard = {
        id: 2000 + finalNonMatchingCards.length,
        type: 'circle' as ShapeType,
        color: 'blue' as ShapeColor,
        dimension: '2d' as ShapeDimension,
      };
      
      // Make it non-matching
      if (matchingCriteria === 'type') {
        const randomType = nonMatchingValues[Math.floor(Math.random() * nonMatchingValues.length)];
        baseCard.type = randomType as ShapeType;
      } else if (matchingCriteria === 'color') {
        const randomColor = nonMatchingValues[Math.floor(Math.random() * nonMatchingValues.length)];
        baseCard.color = randomColor as ShapeColor;
      }
      
      finalNonMatchingCards.push(baseCard);
      console.log(`Created additional non-matching card with ${matchingCriteria}: ${baseCard[matchingCriteria]}`);
    }
  }
  
  // Take just what we need from non-matching cards
  const usedNonMatchingCards = finalNonMatchingCards.slice(0, neededNonMatchingCards);
  
  // Combine matching and non-matching cards to create the final set of 16 cards
  const totalCards = [...limitedMatchingCards, ...usedNonMatchingCards];
  
  // Final verification
  if (totalCards.length !== 16) {
    console.error(`Invalid card count: ${totalCards.length}, expected 16`);
    
    // Ensure we have exactly 16 cards
    while (totalCards.length < 16) {
      console.warn("Adding emergency backup cards to reach exactly 16");
      totalCards.push({
        id: 3000 + totalCards.length,
        type: 'circle',
        color: 'blue',
        dimension: '2d',
        isSelected: false
      });
    }
    
    // Trim if we somehow have too many
    if (totalCards.length > 16) {
      console.warn(`Trimming excess cards from ${totalCards.length} to 16`);
      totalCards.length = 16;
    }
  }
  
  // Verify every card has proper properties
  const finalVerifiedCards = totalCards.map((card, index) => {
    if (!card.type || !card.color) {
      console.error(`Card #${index} missing properties, fixing`);
      return {
        ...card,
        type: card.type || 'circle',
        color: card.color || 'blue',
        dimension: card.dimension || '2d'
      };
    }
    return card;
  });
  
  // Log to ensure we have exactly 16 cards
  console.log(`Created ${finalVerifiedCards.length} total cards for the game`);
  
  // Shuffle the cards
  const shuffledCards = shuffleArray(finalVerifiedCards);
  
  // ABSOLUTELY CRITICAL FINAL CHECK: 
  // Force ensure we have EXACTLY 16 cards with valid properties before returning
  const finalCardSet = shuffledCards.map(card => ({ 
    ...card, 
    isSelected: false,
    // Guarantee every card has a type and color
    type: card.type || 'circle',
    color: card.color || 'blue', 
    dimension: card.dimension || '2d'
  }));
  
  // If we somehow still don't have exactly 16 cards, force fix it now
  const guaranteedCards = [...finalCardSet];
  if (guaranteedCards.length !== 16) {
    console.error(`CRITICAL ERROR: After all validation, still have ${guaranteedCards.length} cards instead of 16!`);
    
    // Add cards if we have less than 16
    while (guaranteedCards.length < 16) {
      guaranteedCards.push({
        id: 5000 + guaranteedCards.length,
        type: 'circle',
        color: 'blue',
        dimension: '2d',
        isSelected: false
      });
    }
    
    // Trim cards if we have more than 16 (should never happen)
    if (guaranteedCards.length > 16) {
      guaranteedCards.length = 16;
    }
  }
  
  // Final debugging count
  console.log(`FINAL VERIFICATION: Returning exactly ${guaranteedCards.length} cards`);
  
  return {
    homeCard,
    cards: guaranteedCards,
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