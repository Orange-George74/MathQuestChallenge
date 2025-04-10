import React from 'react';
import { useShapeSnap } from '../../lib/stores/useShapeSnap';
import { formatTime } from '../../lib/utils';

const ShapeSnapScoreboard: React.FC = () => {
  const { 
    currentRound, 
    roundsCompleted,
    score, 
    correctPicks, 
    incorrectPicks,
    timeSpent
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
      
      <div className="grid grid-cols-2 gap-3 mb-3">
        <div className="bg-purple-50 p-3 rounded-lg text-center">
          <p className="text-sm text-gray-600">Time</p>
          <p className="text-2xl font-bold text-purple-700">{formatTime(timeSpent)}</p>
        </div>
        <div className="bg-orange-50 p-3 rounded-lg text-center">
          <p className="text-sm text-gray-600">Rounds Complete</p>
          <p className="text-2xl font-bold text-orange-600">{roundsCompleted} <span className="text-sm text-gray-600">/ 10</span></p>
        </div>
      </div>
      
      <div className="flex justify-between items-center px-3 py-2 bg-gray-50 rounded-lg">
        <div className="text-center">
          <p className="text-xs text-gray-600">Correct Picks</p>
          <p className="text-lg font-bold text-green-600">{correctPicks}</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-600">Incorrect Picks</p>
          <p className="text-lg font-bold text-red-600">{incorrectPicks}</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-600">Accuracy</p>
          <p className="text-lg font-bold text-blue-600">
            {correctPicks + incorrectPicks === 0 
              ? '0%' 
              : `${Math.round((correctPicks / (correctPicks + incorrectPicks)) * 100)}%`
            }
          </p>
        </div>
      </div>
      
      <div className="mt-3 p-2 bg-yellow-50 rounded-lg">
        <p className="text-xs text-center text-gray-700">
          <span className="font-semibold">Goal:</span> Match all shapes with the home card 
          and complete all 10 rounds. +10 points per round, -1 point per incorrect pick.
        </p>
      </div>
    </div>
  );
};

export default ShapeSnapScoreboard;