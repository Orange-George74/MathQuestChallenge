import React from 'react';
import { useMeasurementShowdown } from '@/lib/stores/useMeasurementShowdown';

const MeasurementShowdownScoreboard: React.FC = () => {
  const { gamePhase, correct, incorrect } = useMeasurementShowdown();
  
  return (
    <div className="bg-white/90 rounded-xl p-4 shadow-lg">
      <h2 className="text-xl font-bold text-blue-800 mb-2 text-center">Your Score</h2>
      
      <div className="flex justify-between mb-2">
        <div className="text-green-600 font-bold">
          Correct:
        </div>
        <div className="text-green-600 font-bold">
          {correct}
        </div>
      </div>
      
      <div className="flex justify-between">
        <div className="text-red-500 font-bold">
          Incorrect:
        </div>
        <div className="text-red-500 font-bold">
          {incorrect}
        </div>
      </div>
      
      {gamePhase === 'playing' && (
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-600">
            Answer 10 conversion problems correctly to complete the game!
          </p>
        </div>
      )}
    </div>
  );
};

export default MeasurementShowdownScoreboard;