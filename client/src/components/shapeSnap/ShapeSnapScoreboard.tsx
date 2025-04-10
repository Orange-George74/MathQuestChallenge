import React from 'react';
import { useShapeSnap } from '../../lib/stores/useShapeSnap';
import { Button } from '../ui/button';

const ShapeSnapScoreboard: React.FC = () => {
  const { 
    currentRound, 
    roundsCompleted,
    score
  } = useShapeSnap();

  return (
    <div className="bg-white/90 rounded-xl p-4 shadow-lg">
      <h2 className="text-xl font-bold text-blue-800 mb-3 text-center">Shape Snap Progress</h2>
      
      <div className="grid grid-cols-2 gap-3 mb-3">
        <div className="bg-blue-50 p-3 rounded-lg text-center">
          <p className="text-sm text-gray-600">Current Round</p>
          <p className="text-2xl font-bold text-blue-800">{currentRound} <span className="text-sm text-gray-600">/ 10</span></p>
        </div>
        <div className="bg-green-50 p-3 rounded-lg text-center">
          <p className="text-sm text-gray-600">Score</p>
          <p className="text-2xl font-bold text-green-700">{score}</p>
        </div>
      </div>
      
      <div className="bg-orange-50 p-3 rounded-lg text-center mb-3">
        <p className="text-sm text-gray-600">Rounds Complete</p>
        <p className="text-2xl font-bold text-orange-600">{roundsCompleted} <span className="text-sm text-gray-600">/ 10</span></p>
      </div>
      
      <div className="flex justify-center">
        <Button
          className="bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg"
        >
          <span className="mr-1">✨</span> Help
        </Button>
      </div>
      
      <div className="mt-3 p-2 bg-yellow-50 rounded-lg">
        <p className="text-xs text-center text-gray-700">
          <span className="font-semibold">Goal:</span> Find all matching shapes and press Check. 
          +10 points per correct round, -5 points per round if incorrect.
        </p>
      </div>
    </div>
  );
};

export default ShapeSnapScoreboard;