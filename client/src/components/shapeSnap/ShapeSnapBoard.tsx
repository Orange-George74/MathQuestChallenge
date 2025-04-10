import React, { useEffect } from 'react';
import { useShapeSnap } from '../../lib/stores/useShapeSnap';
import ShapeCard from './ShapeCard';

const ShapeSnapBoard: React.FC = () => {
  const { 
    problem, 
    currentRound, 
    selectCard,
    generateNewProblem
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

  return (
    <div className="bg-white/90 rounded-xl p-4 shadow-lg">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-blue-800 text-center mb-2">
          Round {currentRound}: Find {formatCriteria(problem.matchingCriteria, problem.matchingValue)}
        </h2>
        <p className="text-sm text-gray-600 text-center mb-4">
          Click on all shapes that match the home card's {problem.matchingCriteria}.
        </p>
        
        {/* Home card */}
        <ShapeCard shape={problem.homeCard} isHomeCard={true} />
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 mt-8">
        {problem.cards.map(card => (
          <ShapeCard 
            key={card.id} 
            shape={card} 
            onClick={() => selectCard(card.id)} 
          />
        ))}
      </div>
    </div>
  );
};

export default ShapeSnapBoard;