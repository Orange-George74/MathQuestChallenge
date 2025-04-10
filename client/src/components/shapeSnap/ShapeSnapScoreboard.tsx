import React from 'react';
import { useShapeSnap } from '../../lib/stores/useShapeSnap';

const ShapeSnapScoreboard: React.FC = () => {
  const { 
    currentRound, 
    correctPicks, 
    incorrectPicks, 
    score,
    timeSpent
  } = useShapeSnap();

  // Format the time from seconds to mm:ss
  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-white/90 rounded-xl p-4 shadow-lg">
      <h2 className="text-xl font-bold text-blue-800 text-center mb-3">
        Your Progress
      </h2>
      
      <div className="grid grid-cols-2 gap-2 mb-4">
        <div className="bg-blue-50 p-3 rounded-lg text-center">
          <p className="text-sm text-gray-600">Round</p>
          <p className="text-2xl font-bold text-blue-800">{currentRound}/10</p>
        </div>
        
        <div className="bg-green-50 p-3 rounded-lg text-center">
          <p className="text-sm text-gray-600">Score</p>
          <p className="text-2xl font-bold text-green-700">{score}</p>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-2 mb-4">
        <div className="bg-green-50 p-3 rounded-lg text-center">
          <p className="text-sm text-gray-600">Correct Picks</p>
          <p className="text-xl font-bold text-green-700">{correctPicks}</p>
        </div>
        
        <div className="bg-red-50 p-3 rounded-lg text-center">
          <p className="text-sm text-gray-600">Incorrect Picks</p>
          <p className="text-xl font-bold text-red-600">{incorrectPicks}</p>
        </div>
      </div>
      
      <div className="bg-purple-50 p-3 rounded-lg text-center">
        <p className="text-sm text-gray-600">Time</p>
        <p className="text-xl font-bold text-purple-700">{formatTime(timeSpent)}</p>
      </div>
      
      <div className="mt-4 p-3 bg-yellow-50 rounded-lg">
        <h3 className="font-bold text-yellow-800 text-center mb-2">Your Goal</h3>
        <p className="text-sm text-gray-700 text-center">
          Find all matching shapes based on the home card's feature!
        </p>
        <p className="text-xs text-gray-600 text-center mt-1">
          +10 points per round completed, -1 point per incorrect pick
        </p>
      </div>
    </div>
  );
};

export default ShapeSnapScoreboard;