import React from 'react';
import { useMeasurementShowdown } from '@/lib/stores/useMeasurementShowdown';

interface MeasurementShowdownOverProps {
  onContinue?: () => void;
}

const MeasurementShowdownOver: React.FC<MeasurementShowdownOverProps> = ({ onContinue }) => {
  const { gameHistory } = useMeasurementShowdown();
  
  // Get most recent game result
  const lastGame = gameHistory.length > 0 ? gameHistory[0] : null;
  
  return (
    <div className="bg-white/90 rounded-xl p-4 sm:p-6 shadow-lg w-full max-w-2xl mx-auto">
      <h2 className="text-2xl sm:text-3xl font-bold text-blue-800 mb-4 text-center">
        Game Complete!
      </h2>
      
      {lastGame && (
        <>
          <div className="mb-6 text-center">
            <div className="inline-block bg-blue-100 rounded-lg p-3 mb-4">
              <h3 className="text-xl sm:text-2xl font-bold text-blue-700">{lastGame.title}</h3>
              <p className="text-blue-600">Score: {lastGame.score} points</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto mb-6">
              <div className="bg-green-100 rounded-lg p-3">
                <div className="text-green-700 font-bold">Correct</div>
                <div className="text-2xl font-bold text-green-600">{lastGame.correct}</div>
              </div>
              <div className="bg-red-100 rounded-lg p-3">
                <div className="text-red-700 font-bold">Incorrect</div>
                <div className="text-2xl font-bold text-red-600">{lastGame.incorrect}</div>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center">
            {onContinue && (
              <button
                onClick={onContinue}
                className="py-3 px-6 rounded-lg bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
              >
                Continue to Next Game
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default MeasurementShowdownOver;