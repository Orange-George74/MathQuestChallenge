import React, { useEffect } from 'react';
import { Shape, useShapeSnap } from '../../lib/stores/useShapeSnap';
import ShapeCard from './ShapeCard';
import { Button } from '../ui/button';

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

  // Generate a new problem if none exists
  useEffect(() => {
    if (!problem) {
      generateNewProblem();
    }
  }, [problem, generateNewProblem]);

  if (!problem) {
    return (
      <div className="flex items-center justify-center h-60 bg-white/90 rounded-xl p-4 shadow-lg">
        <p className="text-xl text-gray-600">Loading shapes...</p>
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

  // Verify and fix the home card
  const verifiedHomeCard = verifyCard(problem.homeCard);
  
  // Verify and fix all game cards
  const verifiedCards = problem.cards.map(verifyCard);

  return (
    <div className="bg-white/90 rounded-xl p-4 shadow-lg">
      <h2 className="text-xl font-bold text-blue-800 text-center mb-4 bg-yellow-100 py-2 px-4 rounded-lg shadow-sm inline-block mx-auto">
        Round {currentRound}: Find {formatCriteria(problem.matchingCriteria, problem.matchingValue)}
      </h2>
      
      <div className="flex justify-between items-center mb-6">
        {/* Left side info */}
        <div className="bg-blue-50 p-3 rounded-lg text-center w-1/4">
          <p className="text-sm text-gray-600">Round</p>
          <p className="text-xl font-bold text-blue-800">{currentRound}/10</p>
          <p className="text-sm text-gray-600 mt-2">Score</p>
          <p className="text-xl font-bold text-green-600">{score}</p>
        </div>
        
        {/* Home card in center */}
        <div className="flex-1 flex justify-center">
          <ShapeCard 
            shape={verifiedHomeCard}
            isHomeCard={true} 
          />
        </div>
        
        {/* Right side info with check button */}
        <div className="flex flex-col items-center w-1/4 gap-2">
          <div className="bg-purple-200 p-2 rounded-lg text-center w-full border-2 border-purple-400 shadow-md">
            <p className="text-xs font-semibold text-purple-700">Find</p>
            <p className="text-2xl font-bold text-purple-800">{matchingCardsCount}</p>
            <p className="text-xs font-semibold text-purple-700">matching cards</p>
          </div>
          <Button
            onClick={checkAnswer}
            className="w-full py-3 px-4 bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold text-lg rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
          >
            Check Answer
          </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {/* Ensure we render exactly 20 valid cards */}
        {verifiedCards.slice(0, 20).map(card => (
          <ShapeCard 
            key={card.id} 
            shape={card} 
            onClick={() => selectCard(card.id)} 
          />
        ))}
        
        {/* Add default placeholder cards if we have less than 20 */}
        {Array.from({ length: Math.max(0, 20 - verifiedCards.length) }).map((_, index) => (
          <ShapeCard 
            key={`placeholder-${index}`} 
            shape={{
              id: 1000 + index,
              type: 'circle',
              color: 'blue',
              dimension: '2d',
              isSelected: false
            }}
            onClick={() => {}} 
          />
        ))}
      </div>
    </div>
  );
};

export default ShapeSnapBoard;