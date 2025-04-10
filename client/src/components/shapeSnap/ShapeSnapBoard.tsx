import React, { useEffect } from 'react';
import { useShapeSnap } from '../../lib/stores/useShapeSnap';
import ShapeCard from './ShapeCard';
import { Button } from '../ui/button';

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
    } else if (criteria === 'dimension') {
      // Format dimension
      return value === '2d' ? 'all 2D shapes' : 'all 3D shapes';
    }
    return value;
  };

  // Count how many matching cards there are
  const matchingCardsCount = problem.cards.filter(
    card => card[problem.matchingCriteria] === problem.matchingValue
  ).length;

  return (
    <div className="bg-white/90 rounded-xl p-4 shadow-lg">
      <h2 className="text-xl font-bold text-blue-800 text-center mb-4">
        Round {currentRound}: Find {formatCriteria(problem.matchingCriteria, problem.matchingValue)}
      </h2>
      <p className="text-sm text-gray-600 text-center mb-4">
        Click on all shapes that match the home card's {problem.matchingCriteria}.
      </p>
      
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
          <ShapeCard shape={problem.homeCard} isHomeCard={true} />
        </div>
        
        {/* Right side info */}
        <div className="bg-purple-50 p-3 rounded-lg text-center w-1/4">
          <p className="text-sm text-gray-600">Find</p>
          <p className="text-2xl font-bold text-purple-700">{matchingCardsCount}</p>
          <p className="text-sm text-gray-600">matching cards</p>
        </div>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 mb-6">
        {problem.cards.map(card => (
          <ShapeCard 
            key={card.id} 
            shape={card} 
            onClick={() => selectCard(card.id)} 
          />
        ))}
      </div>
      
      <div className="flex justify-center">
        <Button
          onClick={checkAnswer}
          className="py-3 px-8 text-lg bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold rounded-lg shadow-lg hover:shadow-xl"
        >
          Check Answer
        </Button>
      </div>
    </div>
  );
};

export default ShapeSnapBoard;