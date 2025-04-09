import React, { useEffect } from 'react';
import { useMeasurementShowdown } from '@/lib/stores/useMeasurementShowdown';
import { useAudioStore } from '@/lib/stores/useAudioStore';

interface MeasurementShowdownOverProps {
  onContinue?: () => void;
}

const MeasurementShowdownOver: React.FC<MeasurementShowdownOverProps> = ({ onContinue }) => {
  const { 
    gameHistory, 
    correct, 
    incorrect,
    score,
    selectedSystem
  } = useMeasurementShowdown();
  
  const { playSuccessSound } = useAudioStore();
  
  // Play sound when the component mounts
  useEffect(() => {
    playSuccessSound();
  }, [playSuccessSound]);
  
  // Get the latest result (should be the first item in history)
  const latestResult = gameHistory[0];
  
  // Calculate the percentage of correct answers
  const totalAnswers = correct + incorrect;
  const correctPercentage = totalAnswers > 0 
    ? Math.round((correct / totalAnswers) * 100) 
    : 0;
  
  return (
    <div className="bg-white/90 rounded-xl p-4 sm:p-6 shadow-lg w-full max-w-2xl mx-auto relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-100 to-blue-100 opacity-50"></div>
      
      <div className="relative z-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-blue-800 text-center mb-6">
          Measurement Showdown Complete!
        </h2>
        
        <div className="bg-white/80 rounded-lg p-4 sm:p-6 shadow-md mb-6">
          <h3 className="text-xl font-bold text-center text-purple-700 mb-4">
            {latestResult?.title || "Unit Explorer"}
          </h3>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
            <div className="bg-blue-50 p-3 rounded text-center">
              <div className="text-sm text-blue-700 font-medium">Score</div>
              <div className="text-2xl font-bold text-blue-800">{score}</div>
            </div>
            
            <div className="bg-green-50 p-3 rounded text-center">
              <div className="text-sm text-green-700 font-medium">Correct</div>
              <div className="text-2xl font-bold text-green-800">{correct}</div>
            </div>
            
            <div className="bg-red-50 p-3 rounded text-center">
              <div className="text-sm text-red-700 font-medium">Incorrect</div>
              <div className="text-2xl font-bold text-red-800">{incorrect}</div>
            </div>
            
            <div className="bg-purple-50 p-3 rounded text-center">
              <div className="text-sm text-purple-700 font-medium">Accuracy</div>
              <div className="text-2xl font-bold text-purple-800">{correctPercentage}%</div>
            </div>
          </div>
          
          <div className="text-center text-gray-700 mb-2">
            System: <span className="font-semibold">{selectedSystem === 'metric' ? 'Metric' : 'Imperial'}</span>
          </div>
        </div>
        
        <div className="flex justify-center">
          <button
            onClick={onContinue}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
          >
            Continue to Next Game
          </button>
        </div>
      </div>
    </div>
  );
};

export default MeasurementShowdownOver;