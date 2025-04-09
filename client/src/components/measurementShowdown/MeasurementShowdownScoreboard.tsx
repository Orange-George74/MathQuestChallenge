import React from 'react';
import { useMeasurementShowdown } from '@/lib/stores/useMeasurementShowdown';

const MeasurementShowdownScoreboard: React.FC = () => {
  const { 
    gamePhase,
    currentRound,
    correct,
    incorrect,
    score,
    selectedSystem
  } = useMeasurementShowdown();
  
  // Don't show scoreboard during unit selection phase
  if (gamePhase === 'unit-selection' || gamePhase === 'ready') {
    return null;
  }
  
  // Determine the measurement type for the current round
  const getCurrentCategory = () => {
    if (currentRound <= 4) return 'Length';
    if (currentRound <= 7) return 'Weight';
    return 'Volume';
  };

  return (
    <div className="bg-white/90 rounded-xl p-4 shadow-lg">
      <h2 className="text-xl font-bold text-blue-800 border-b border-blue-200 pb-2 mb-3">
        Game Status
      </h2>
      
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-blue-50 p-3 rounded-lg">
          <div className="text-blue-800 font-bold mb-1">Round</div>
          <div className="text-2xl font-bold">{currentRound} / 10</div>
          <div className="text-sm text-blue-600 mt-1">{getCurrentCategory()} Category</div>
        </div>
        
        <div className="bg-green-50 p-3 rounded-lg">
          <div className="text-green-800 font-bold mb-1">Score</div>
          <div className="text-2xl font-bold text-green-700">{score}</div>
          <div className="text-xs text-green-600 mt-1">
            +10 correct | -5 wrong
          </div>
        </div>
      </div>
      
      <div className="flex justify-between text-sm text-gray-600 border-t border-gray-200 pt-2">
        <div>
          <span className="text-green-600 font-semibold">{correct}</span> correct
        </div>
        <div>
          <span className="text-red-600 font-semibold">{incorrect}</span> incorrect
        </div>
        <div>
          System: <span className="font-semibold">{selectedSystem === 'metric' ? 'Metric' : 'Imperial'}</span>
        </div>
      </div>
    </div>
  );
};

export default MeasurementShowdownScoreboard;