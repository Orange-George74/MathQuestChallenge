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
  previousTargetResults: number[]; // Store previous round target results
  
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
  previousTargetResults: [], // Track previous results to avoid repetition
  
  getGameTitle: (timeElapsed: number) => {
    // Award titles based on time
    if (timeElapsed < 30) return "Math Lightning Champ";
    if (timeElapsed < 40) return "Speedy Solver";
    if (timeElapsed < 50) return "Quick Thinker";
    if (timeElapsed < 60) return "Math Maverick";
    if (timeElapsed < 70) return "Problem Pro";
    if (timeElapsed < 80) return "Steady Solver";
    if (timeElapsed < 90) return "Patient Thinker";
    return "Little Math Whiz";
  },
  
  getGameScore: (timeElapsed: number) => {
    // Award scores based on time
    if (timeElapsed < 30) return 100; // Math Lightning Champ
    if (timeElapsed < 40) return 90;  // Speedy Solver
    if (timeElapsed < 50) return 80;  // Quick Thinker
    if (timeElapsed < 60) return 70;  // Math Maverick
    if (timeElapsed < 70) return 60;  // Problem Pro
    if (timeElapsed < 80) return 50;  // Steady Solver
    if (timeElapsed < 90) return 40;  // Patient Thinker
    if (timeElapsed < 100) return 30; // Little Math Whiz
    if (timeElapsed < 110) return 20; // Beginning Learner
    return 10;                        // Participation Award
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
      totalTimeElapsed: 0,
      previousTargetResults: [] // Reset previous target results when starting a new game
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
      totalTimeElapsed: 0,
      previousTargetResults: [] // Reset previous target results when restarting the game
    });
  },
  
  generateNewRound: () => {
    try {
      const { currentRound, previousTargetResults } = get();
      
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
      
      // Choose specific number ranges based on operation to make problems kid-friendly
      let num1: number;
      let num2: number;
      let firstCardIndex: number;
      let secondCardIndex: number;
      
      // For multiplication and division, use smaller numbers
      if (operation === '×') {
        // Use smaller numbers for multiplication to avoid large results
        // Ensure num1 and num2 are small so result is <= 20 for kid-friendly problems
        const smallNumbers = cards.filter(card => card.value <= 5);
        
        if (smallNumbers.length >= 2) {
          // Pick two small numbers
          const indices = smallNumbers.map(card => 
            cards.findIndex(c => c.id === card.id)
          ).filter(idx => idx !== -1);
          
          // Make sure we have 2 valid indices
          if (indices.length >= 2) {
            firstCardIndex = indices[0];
            secondCardIndex = indices[1];
          } else {
            // Fallback if we can't find enough small numbers
            firstCardIndex = Math.floor(Math.random() * 10);
            secondCardIndex = 10 + Math.floor(Math.random() * 10);
            
            // Force values to be small
            cards[firstCardIndex].value = Math.min(cards[firstCardIndex].value, 4);
            cards[secondCardIndex].value = Math.min(cards[secondCardIndex].value, 5);
          }
        } else {
          // Fallback
          firstCardIndex = Math.floor(Math.random() * 10);
          secondCardIndex = 10 + Math.floor(Math.random() * 10);
          
          // Force values to be small
          cards[firstCardIndex].value = 2;
          cards[secondCardIndex].value = 3;
        }
      } else if (operation === '÷') {
        // For division, find pairs where one is divisible by the other with small result
        // First look for good division pairs in the deck
        const divisiblePairs: [number, number][] = [];
        
        // Check all possible pairs for whole number division with small results
        for (let i = 0; i < cards.length; i++) {
          for (let j = i + 1; j < cards.length; j++) {
            const a = cards[i].value;
            const b = cards[j].value;
            
            // Check if one divides the other evenly and result is small (1-9)
            if ((a % b === 0 && a / b <= 9) || (b % a === 0 && b / a <= 9)) {
              divisiblePairs.push([i, j]);
            }
          }
        }
        
        if (divisiblePairs.length > 0) {
          // Pick a random good pair
          const randomPair = divisiblePairs[Math.floor(Math.random() * divisiblePairs.length)];
          firstCardIndex = randomPair[0];
          secondCardIndex = randomPair[1];
        } else {
          // Fallback: create a simple division with result = 2
          firstCardIndex = Math.floor(Math.random() * 10);
          secondCardIndex = 10 + Math.floor(Math.random() * 10);
          
          // Make the first number twice the second number for easy division
          cards[firstCardIndex].value = 8;
          cards[secondCardIndex].value = 4;
        }
      } else {
        // For addition and subtraction, use the regular approach
        firstCardIndex = Math.floor(Math.random() * 10); // From first half
        secondCardIndex = 10 + Math.floor(Math.random() * 10); // From second half
      }
      
      num1 = cards[firstCardIndex].value;
      num2 = cards[secondCardIndex].value;
      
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
          // Double-check multiplication result is kid-friendly (1-25)
          if (targetResult > 25) {
            // Adjust to make it simpler
            cards[firstCardIndex].value = 3;
            cards[secondCardIndex].value = 4;
            targetResult = 12;
          }
          break;
        case '÷':
          // Ensure division results in a whole number
          if (num1 % num2 === 0 && num1 / num2 <= 9) {
            targetResult = num1 / num2;
          } else if (num2 % num1 === 0 && num2 / num1 <= 9) {
            targetResult = num2 / num1;
          } else {
            // If neither division yields a simple whole number, use simple division
            cards[firstCardIndex].value = 6;
            cards[secondCardIndex].value = 3;
            targetResult = 2;
            // Keep division operation
          }
          break;
        default:
          targetResult = num1 + num2;
      }
      
      // Double-check target result is within 0-100 range and a whole number
      if (targetResult < 0 || targetResult > 100 || !Number.isInteger(targetResult)) {
        // If out of range or not an integer, switch to addition with simple numbers
        operation = '+';
        cards[firstCardIndex].value = 5;
        cards[secondCardIndex].value = 7;
        targetResult = 12;
      }
      
      // Check if this target result is the same as the previous round's result
      // If so, modify it to ensure variety
      if (previousTargetResults.length > 0 && 
          targetResult === previousTargetResults[previousTargetResults.length - 1]) {
        
        console.log("Avoiding duplicate target:", targetResult);
        
        // Change one of the card values to create a different result
        if (operation === '+') {
          // For addition, just increase one card by 1
          cards[firstCardIndex].value += 1;
          targetResult = cards[firstCardIndex].value + cards[secondCardIndex].value;
        } else if (operation === '-') {
          // For subtraction, adjust to ensure we still get a positive result
          const max = Math.max(cards[firstCardIndex].value, cards[secondCardIndex].value);
          const min = Math.min(cards[firstCardIndex].value, cards[secondCardIndex].value);
          
          if (max > min + 1) {
            // Can safely subtract 1 from max
            if (cards[firstCardIndex].value === max) {
              cards[firstCardIndex].value -= 1;
            } else {
              cards[secondCardIndex].value -= 1;
            }
            targetResult = Math.max(cards[firstCardIndex].value, cards[secondCardIndex].value) - 
                          Math.min(cards[firstCardIndex].value, cards[secondCardIndex].value);
          } else {
            // Add 1 to max instead
            if (cards[firstCardIndex].value === max) {
              cards[firstCardIndex].value += 1;
            } else {
              cards[secondCardIndex].value += 1;
            }
            targetResult = Math.max(cards[firstCardIndex].value, cards[secondCardIndex].value) - 
                          Math.min(cards[firstCardIndex].value, cards[secondCardIndex].value);
          }
        } else if (operation === '×') {
          // For multiplication, add 1 to a factor
          cards[firstCardIndex].value += 1;
          targetResult = cards[firstCardIndex].value * cards[secondCardIndex].value;
          
          // Make sure it's still kid-friendly
          if (targetResult > 25) {
            cards[firstCardIndex].value -= 1;
            cards[secondCardIndex].value -= 1;
            targetResult = cards[firstCardIndex].value * cards[secondCardIndex].value;
          }
        } else if (operation === '÷') {
          // For division, this is trickier as we need to maintain divisibility
          // Let's try to find a simple alternative
          const possibleDivisors = [2, 3, 4, 5];
          
          for (const divisor of possibleDivisors) {
            if (divisor !== cards[secondCardIndex].value && 
                cards[firstCardIndex].value % divisor === 0) {
              cards[secondCardIndex].value = divisor;
              targetResult = cards[firstCardIndex].value / cards[secondCardIndex].value;
              break;
            }
          }
        }
        
        console.log("New target result:", targetResult);
      }
      
      // Update the previousTargetResults array
      const updatedPreviousResults = [...previousTargetResults, targetResult];
      // Keep only the last 5 results
      const limitedResults = updatedPreviousResults.slice(-5);
      
      set({ 
        cards, 
        currentOperation: operation, 
        targetResult, 
        selectedCards: [],
        previousTargetResults: limitedResults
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
        selectedCards: [],
        previousTargetResults: [...get().previousTargetResults, 10]
      });
    }
  },
  
  selectCard: (cardId: number) => {
    const { cards, selectedCards } = get();
    
    // Find the card in the deck
    const cardIndex = cards.findIndex(card => card.id === cardId);
    if (cardIndex === -1) return;
    
    // If card is already selected, do nothing - user can't deselect a card
    if (selectedCards.includes(cardId)) {
      return;
    }
    
    // If we already have 1 card selected, this is the second card
    let updatedSelection: number[];
    if (selectedCards.length === 1) {
      // Add the second card
      updatedSelection = [...selectedCards, cardId];
      
      // Select the new card (both cards should turn yellow)
      const updatedCards = [...cards];
      updatedCards[cardIndex] = { ...cards[cardIndex], isSelected: true };
      
      set({ selectedCards: updatedSelection, cards: updatedCards });
      
      // Add a very short delay before checking the selected cards
      // Just enough to see the selection but not too long
      setTimeout(() => {
        // Automatically check if the two selected cards are correct
        get().checkSelectedCards();
      }, 300); // Just 0.3 seconds delay
    } else {
      // This is the first card or we're starting over
      
      // First deselect all cards
      const resetCards = cards.map(card => ({
        ...card,
        isSelected: card.id === cardId // Only select the current card
      }));
      
      // Set just this card as selected
      updatedSelection = [cardId];
      
      set({ selectedCards: updatedSelection, cards: resetCards });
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
    
    // First, update the counters immediately
    if (isCorrect) {
      set({ correct: correct + 1 });
    } else {
      set({ incorrect: incorrect + 1 });
    }
    
    // Now add a delay to let the user see the selected cards
    // This gives kids time to enjoy their selection and see the result
    if (isCorrect) {
      // For correct answers, show the cards for longer before moving on
      setTimeout(() => {
        const newCorrect = correct + 1;
        
        // Move to next round or end game if correct
        if (currentRound < 10) {
          set({ 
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
            totalTimeElapsed
          });
        }
      }, 1000); // 1 second delay for correct answers
    } else {
      // For incorrect answers, wait a second before resetting
      setTimeout(() => {
        // Reset selected cards
        const resetCards = cards.map(card => ({
          ...card,
          isSelected: false
        }));
        
        set({ 
          cards: resetCards,
          selectedCards: []
        });
      }, 1000); // 1 second delay for incorrect answers
    }
  }
}));