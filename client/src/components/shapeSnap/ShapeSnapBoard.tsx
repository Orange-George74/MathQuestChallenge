import React, { useEffect } from 'react';
import { Shape, useShapeSnap, ShapeType, ShapeColor, ShapeDimension } from '../../lib/stores/useShapeSnap';
import ShapeCard from './ShapeCard';
import GuaranteedShapeCard from './GuaranteedShapeCard';
import { Button } from '../ui/button';
import { useLanguage } from '../../lib/i18n/LanguageContext';

// Valid shape types for verification
const validShapeTypes = ['triangle', 'square', 'circle', 'rectangle', 'oval', 'hexagon', 'star', 'diamond', 'heart', 'crescent'];
const validShapeColors = ['red', 'blue', 'green', 'pink', 'purple', 'orange'];

// Helper to verify and fix a card if needed - more robust version
const verifyCard = (card: Shape): Shape => {
  // Defensive copy - ensure we're not working with null or undefined
  if (!card) {
    console.error("Received undefined or null card object");
    // Return a default valid card as fallback
    return {
      id: Math.floor(Math.random() * 10000) + 1000, // Random high ID to avoid collisions 
      type: 'circle',
      color: 'blue',
      dimension: '2d',
      isSelected: false
    };
  }
  
  // Create a proper copy of the card to avoid mutating the original
  const fixedCard = { ...card };
  
  // Ensure the card has a valid ID
  if (!fixedCard.id) {
    console.warn(`Card missing ID, assigning random ID`);
    fixedCard.id = Math.floor(Math.random() * 10000) + 1000;
  }
  
  // Ensure the card has a valid type - strict checking
  if (!fixedCard.type || typeof fixedCard.type !== 'string' || !validShapeTypes.includes(fixedCard.type)) {
    console.warn(`Card with ID ${fixedCard.id} has invalid type: ${fixedCard.type}, setting to circle`);
    fixedCard.type = 'circle';
  }
  
  // Ensure the card has a valid color - strict checking
  if (!fixedCard.color || typeof fixedCard.color !== 'string' || !validShapeColors.includes(fixedCard.color)) {
    console.warn(`Card with ID ${fixedCard.id} has invalid color: ${fixedCard.color}, setting to blue`);
    fixedCard.color = 'blue';
  }
  
  // Ensure dimension is set
  if (!fixedCard.dimension) {
    fixedCard.dimension = '2d';
  }
  
  return fixedCard;
};

const ShapeSnapBoard: React.FC = () => {
  const { 
    problem, 
    currentRound, 
    score,
    selectCard,
    generateNewProblem,
    checkAnswer
  } = useShapeSnap();
  const { t } = useLanguage();

  // Generate a new problem if none exists
  useEffect(() => {
    if (!problem) {
      generateNewProblem();
    }
  }, [problem, generateNewProblem]);

  if (!problem) {
    return (
      <div className="flex items-center justify-center h-60 bg-white/90 rounded-xl p-4 shadow-lg">
        <p className="text-xl text-gray-600">{t('loadingShapes')}</p>
      </div>
    );
  }

  // Format the criteria for display
  const formatCriteria = (criteria: string, value: string): string => {
    if (criteria === 'type') {
      // Capitalize the first letter of the shape type
      return `all ${value.charAt(0).toUpperCase() + value.slice(1)}s`;
    } else if (criteria === 'color') {
      // Capitalize the color name
      return `all ${value.charAt(0).toUpperCase() + value.slice(1)} shapes`;
    }
    return value;
  };

  // Count how many matching cards there are
  const matchingCardsCount = problem.cards.filter(
    card => card[problem.matchingCriteria] === problem.matchingValue
  ).length;

  // CRITICAL FIX: Extra-defensive home card verification
  console.log("Original home card:", problem.homeCard);
  
  // Ensure the home card always has a shape - this is critical!
  let verifiedHomeCard = verifyCard(problem.homeCard);
  
  // Force double-check the home card
  if (!verifiedHomeCard || !verifiedHomeCard.type || !verifiedHomeCard.color) {
    console.error("CRITICAL: Home card has invalid properties even after verification", verifiedHomeCard);
    // Create a guaranteed valid home card as fallback
    verifiedHomeCard = {
      id: 99999,
      type: 'circle', // Using string literal value directly
      color: 'blue',  // Using string literal value directly
      dimension: '2d',
      isSelected: false
    };
  }
  
  console.log("Verified home card:", verifiedHomeCard);
  
  // Verify and fix all game cards - critical: prevent any empty or invalid cards
  // Map each card through our verification function and ensure we have exactly 16 cards
  const verifiedCards = problem.cards
    .map((card, index) => {
      // Force add a console log to help with debugging
      if (!card || !card.type || !card.color) {
        console.error(`Found invalid card at index ${index}:`, card);
      }
      return verifyCard(card);
    })
    // Additional filter to ensure no undefined cards after verification
    .filter(card => !!card);

  return (
    <div className="bg-white/90 rounded-xl p-4 shadow-lg">
      <h2 className="text-xl font-bold text-blue-800 text-center mb-4 bg-yellow-100 py-2 px-4 rounded-lg shadow-sm inline-block mx-auto">
        {t('round')} {currentRound}: {t('findMatching')} {formatCriteria(problem.matchingCriteria, problem.matchingValue)}
      </h2>
      
      <div className="flex justify-between items-center mb-6">
        {/* Left side info */}
        <div className="bg-blue-50 p-3 rounded-lg text-center w-1/4">
          <p className="text-sm text-gray-600">{t('round')}</p>
          <p className="text-xl font-bold text-blue-800">{currentRound}/10</p>
          <p className="text-sm text-gray-600 mt-2">{t('score')}</p>
          <p className="text-xl font-bold text-green-600">{score}</p>
        </div>
        
        {/* Home card in center */}
        <div className="flex-1 flex justify-center">
          <GuaranteedShapeCard 
            shape={verifiedHomeCard}
            isHomeCard={true}
            index={999} 
          />
        </div>
        
        {/* Right side info with check button */}
        <div className="flex flex-col items-center w-1/4 gap-2">
          <div className="bg-purple-200 p-2 rounded-lg text-center w-full border-2 border-purple-400 shadow-md">
            <p className="text-xs font-semibold text-purple-700">{t('findMatching')}</p>
            <p className="text-2xl font-bold text-purple-800">{matchingCardsCount}</p>
            <p className="text-xs font-semibold text-purple-700">{t('matchingCards')}</p>
          </div>
          <Button
            onClick={checkAnswer}
            className="w-full py-3 px-4 bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold text-lg rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
          >
            {t('checkAnswer')}
          </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-3">
        {/* MODIFIED TO 4x4 GRID: Create exactly 16 valid cards - guarantee each has required properties */}
        {Array.from({ length: 16 }).map((_, index) => {
          // Look up the corresponding verified card if it exists
          const cardData = index < verifiedCards.length ? verifiedCards[index] : null;
          
          // ENHANCED VALIDATION: Verify card has ALL required properties before using it
          const hasValidProperties = cardData && 
                                    cardData.type && 
                                    typeof cardData.type === 'string' &&
                                    cardData.color && 
                                    typeof cardData.color === 'string';
                                    
          // Only use the data if it passes enhanced validation
          // If we have a valid card, use it; otherwise create a guaranteed placeholder
          const finalCard: Shape = hasValidProperties ? cardData : {
            id: 10000 + index,
            type: 'circle',
            color: 'blue',
            dimension: '2d',
            isSelected: false
          };
          
          // Triple check that the shape has all required properties
          if (!finalCard.type || !finalCard.color || !finalCard.dimension) {
            console.error(`Card at position ${index} is missing critical properties, applying emergency fix`);
            finalCard.type = finalCard.type || 'circle';
            finalCard.color = finalCard.color || 'blue';
            finalCard.dimension = finalCard.dimension || '2d';
          }
          
          // Add console debug for every card to find problematic one
          console.log(`Card at position ${index}:`, finalCard);
          
          // ADDITIONAL EMERGENCY FIX - Ultra-defensive approach
          // Instead of letting ShapeCard handle invalid states, guarantee shape here
          const guaranteedShape = {
            id: finalCard.id || 10000 + index,
            type: finalCard.type || 'circle',
            color: finalCard.color || 'blue',
            dimension: finalCard.dimension || '2d',
            isSelected: finalCard.isSelected || false
          };
          
          // Render the card with ultra-guaranteed properties
          // New solution: Use the GuaranteedShapeCard component that handles all recovery scenarios
          return (
            <GuaranteedShapeCard 
              key={guaranteedShape.id || `pos-${index}`}
              shape={guaranteedShape}
              index={index}
              onClick={() => selectCard(guaranteedShape.id)}
            />
          );
        })}
      </div>
    </div>
  );
};

export default ShapeSnapBoard;