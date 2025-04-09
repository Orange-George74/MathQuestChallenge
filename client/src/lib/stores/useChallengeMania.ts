import { create } from 'zustand';
import { getRandomNumber, shuffleArray } from '../math';

export type GamePhase = 'ready' | 'playing' | 'ended';
export type Operation = '+' | '-' | '×' | '÷';

export interface GameResult {
  id: number;
  correct: number;
  incorrect: number;
  title: string;
  score: number;
  timeElapsed: number; // Total seconds taken to complete
}

interface Card {
  id: number;
  value: number;
  isSelected: boolean;
}

interface Round {
  operation: Operation;
  targetResult: number;
  correctPair: [number, number]; // Two numbers that produce the target result
}

interface ChallengeManiagame {
  gamePhase: GamePhase;
  currentRound: number;
  cards: Card[];
  currentOperation: Operation;
  targetResult: number;
  selectedCards: number[]; // IDs of selected cards
  correct: number;
  incorrect: number;
  gameHistory: GameResult[];
  currentGameId: number;
  roundStartTime: number | null; // timestamp when the round started
  gameStartTime: number | null; // timestamp when the game started
  totalTimeElapsed: number; // Total seconds taken
  
  // Actions
  startGame: () => void;
  restartGame: () => void;
  generateNewRound: () => void;
  selectCard: (cardId: number) => void;
  checkSelectedCards: () => void;
  getGameTitle: (timeElapsed: number) => string;
  getGameScore: (timeElapsed: number) => number;
}

export const useChallengeMania = create<ChallengeManiagame>((set, get) => ({
  gamePhase: 'ready',
  currentRound: 1,
  cards: [],
  currentOperation: '+',
  targetResult: 0,
  selectedCards: [],
  correct: 0,
  incorrect: 0,
  gameHistory: [],
  currentGameId: 1,
  roundStartTime: null,
  gameStartTime: null,
  totalTimeElapsed: 0,
  
  getGameTitle: (timeElapsed: number) => {
    // Award titles based on time
    if (timeElapsed < 30) return "Math Lightning Champ";
    if (timeElapsed < 35) return "Speedy Solver";
    if (timeElapsed < 40) return "Quick Thinker";
    if (timeElapsed < 45) return "Math Maverick";
    if (timeElapsed < 50) return "Problem Pro";
    return "Little Math Whiz";
  },
  
  getGameScore: (timeElapsed: number) => {
    // Award scores based on time
    if (timeElapsed < 30) return 100; // Math Lightning Champ
    if (timeElapsed < 35) return 90;  // Speedy Solver
    if (timeElapsed < 40) return 80;  // Quick Thinker
    if (timeElapsed < 45) return 60;  // Math Maverick
    if (timeElapsed < 50) return 50;  // Problem Pro
    return 40;                        // Little Math Whiz
  },
  
  startGame: () => {
    const now = Date.now();
    
    set({
      gamePhase: 'playing',
      currentRound: 1,
      correct: 0,
      incorrect: 0,
      selectedCards: [],
      roundStartTime: now,
      gameStartTime: now,
      totalTimeElapsed: 0
    });
    
    get().generateNewRound();
  },
  
  restartGame: () => {
    set({
      gamePhase: 'ready',
      currentRound: 1,
      cards: [],
      currentOperation: '+',
      targetResult: 0,
      selectedCards: [],
      correct: 0,
      incorrect: 0,
      roundStartTime: null,
      gameStartTime: null,
      totalTimeElapsed: 0
    });
  },
  
  generateNewRound: () => {
    try {
      const { currentRound } = get();
      
      // Set round start time
      set({ roundStartTime: Date.now() });
      
      // Validate the current round
      const safeRound = Math.max(1, Math.min(10, currentRound));
      
      // Choose operation based on round
      let operation: Operation;
      if (safeRound <= 2) {
        operation = '+';
      } else if (safeRound <= 4) {
        operation = '-';
      } else if (safeRound <= 6) {
        operation = '×';
      } else if (safeRound <= 8) {
        operation = '÷';
      } else {
        // For rounds 9-10, randomly choose any operation
        const operations: Operation[] = ['+', '-', '×', '÷'];
        operation = operations[Math.floor(Math.random() * operations.length)];
      }
      
      // Generate 20 cards with values from 1 to 20
      const cardValues = Array.from({ length: 20 }, (_, i) => i + 1);
      const shuffledValues = shuffleArray([...cardValues]);
      
      // Create card objects
      const cards = shuffledValues.map((value, index) => ({
        id: index + 1,
        value,
        isSelected: false
      }));
      
      // Choose two cards for the correct answer (from different positions in the deck)
      const firstCardIndex = Math.floor(Math.random() * 10); // From first half
      const secondCardIndex = 10 + Math.floor(Math.random() * 10); // From second half
      
      const num1 = cards[firstCardIndex].value;
      const num2 = cards[secondCardIndex].value;
      
      // Calculate target result based on operation
      let targetResult: number;
      switch (operation) {
        case '+':
          targetResult = num1 + num2;
          break;
        case '-':
          // Ensure positive result
          targetResult = Math.max(num1, num2) - Math.min(num1, num2);
          break;
        case '×':
          targetResult = num1 * num2;
          break;
        case '÷':
          // Ensure division results in a whole number
          if (num1 % num2 === 0 && num1 / num2 <= 100) {
            targetResult = num1 / num2;
          } else if (num2 % num1 === 0 && num2 / num1 <= 100) {
            targetResult = num2 / num1;
          } else {
            // If neither division yields a whole number, switch to multiplication
            targetResult = num1 * num2;
            operation = '×';
          }
          break;
        default:
          targetResult = num1 + num2;
      }
      
      // Ensure target result is within 0-100 range
      if (targetResult < 0 || targetResult > 100 || !Number.isInteger(targetResult)) {
        // If out of range or not an integer, switch to addition
        operation = '+';
        targetResult = num1 + num2;
        
        // If still out of range, adjust the numbers
        if (targetResult > 100) {
          cards[firstCardIndex].value = 5;
          cards[secondCardIndex].value = 10;
          targetResult = 15;
        }
      }
      
      set({ 
        cards, 
        currentOperation: operation, 
        targetResult, 
        selectedCards: []
      });
    } catch (error) {
      console.error("Error in generateNewRound:", error);
      
      // Provide a safe fallback in case of crash
      const fallbackCards = Array.from({ length: 20 }, (_, i) => ({
        id: i + 1,
        value: i + 1,
        isSelected: false
      }));
      
      set({ 
        cards: fallbackCards,
        currentOperation: '+',
        targetResult: 10,
        selectedCards: []
      });
    }
  },
  
  selectCard: (cardId: number) => {
    const { cards, selectedCards } = get();
    
    // Find the card in the deck
    const cardIndex = cards.findIndex(card => card.id === cardId);
    if (cardIndex === -1) return;
    
    // If card is already selected, deselect it
    if (selectedCards.includes(cardId)) {
      const updatedSelection = selectedCards.filter(id => id !== cardId);
      const updatedCards = [...cards];
      updatedCards[cardIndex] = { ...cards[cardIndex], isSelected: false };
      
      set({ selectedCards: updatedSelection, cards: updatedCards });
      return;
    }
    
    // If we already have 2 cards selected, replace the oldest one
    let updatedSelection: number[];
    if (selectedCards.length >= 2) {
      updatedSelection = [selectedCards[1], cardId]; // Keep the most recently selected and add the new one
      
      // Deselect the oldest card
      const oldCardIndex = cards.findIndex(card => card.id === selectedCards[0]);
      if (oldCardIndex !== -1) {
        cards[oldCardIndex] = { ...cards[oldCardIndex], isSelected: false };
      }
    } else {
      updatedSelection = [...selectedCards, cardId];
    }
    
    // Select the new card
    const updatedCards = [...cards];
    updatedCards[cardIndex] = { ...cards[cardIndex], isSelected: true };
    
    set({ selectedCards: updatedSelection, cards: updatedCards });
    
    // If we now have exactly 2 cards selected, check if they're correct
    if (updatedSelection.length === 2) {
      get().checkSelectedCards();
    }
  },
  
  checkSelectedCards: () => {
    const { 
      cards, 
      selectedCards, 
      currentOperation, 
      targetResult, 
      currentRound, 
      correct,
      incorrect,
      gameStartTime,
      gameHistory, 
      currentGameId 
    } = get();
    
    if (selectedCards.length !== 2) return;
    
    // Find selected card values
    const cardValues = selectedCards.map(id => {
      const card = cards.find(c => c.id === id);
      return card ? card.value : 0;
    });
    
    if (cardValues.includes(0)) return; // Safeguard against invalid card IDs
    
    // Calculate result based on operation
    let calculatedResult: number;
    switch (currentOperation) {
      case '+':
        calculatedResult = cardValues[0] + cardValues[1];
        break;
      case '-':
        calculatedResult = Math.abs(cardValues[0] - cardValues[1]); // Use absolute difference
        break;
      case '×':
        calculatedResult = cardValues[0] * cardValues[1];
        break;
      case '÷':
        // Check which division order gives a whole number
        if (cardValues[0] % cardValues[1] === 0) {
          calculatedResult = cardValues[0] / cardValues[1];
        } else if (cardValues[1] % cardValues[0] === 0) {
          calculatedResult = cardValues[1] / cardValues[0];
        } else {
          // If neither works, use the closest result
          calculatedResult = Math.round(Math.max(cardValues[0], cardValues[1]) / 
                                       Math.min(cardValues[0], cardValues[1]));
        }
        break;
      default:
        calculatedResult = cardValues[0] + cardValues[1];
    }
    
    // Check if the calculated result matches the target
    const isCorrect = calculatedResult === targetResult;
    
    if (isCorrect) {
      // Update correct count
      const newCorrect = correct + 1;
      
      // Move to next round or end game if correct
      if (currentRound < 10) {
        set({ 
          correct: newCorrect,
          currentRound: currentRound + 1,
          selectedCards: [] // Reset selected cards
        });
        
        // Reset all cards to unselected state
        const resetCards = cards.map(card => ({
          ...card,
          isSelected: false
        }));
        
        set({ cards: resetCards });
        
        // Generate new round
        get().generateNewRound();
      } else {
        // Game is completed
        const now = Date.now();
        const totalTimeElapsed = gameStartTime ? Math.floor((now - gameStartTime) / 1000) : 0;
        
        const title = get().getGameTitle(totalTimeElapsed);
        const score = get().getGameScore(totalTimeElapsed);
        
        // Create game result record
        const gameResult: GameResult = {
          id: currentGameId,
          correct: newCorrect,
          incorrect,
          title,
          score,
          timeElapsed: totalTimeElapsed
        };
        
        // Add to game history (keep most recent 10)
        const updatedHistory = [gameResult, ...gameHistory].slice(0, 10);
        
        // Update state with history and end game
        set({ 
          gamePhase: 'ended',
          gameHistory: updatedHistory,
          currentGameId: currentGameId + 1,
          correct: newCorrect,
          totalTimeElapsed
        });
      }
    } else {
      // Only update incorrect count, stay on same problem
      set({ incorrect: incorrect + 1 });
      
      // Reset selected cards
      const resetCards = cards.map(card => ({
        ...card,
        isSelected: false
      }));
      
      set({ 
        cards: resetCards,
        selectedCards: []
      });
    }
  }
}));