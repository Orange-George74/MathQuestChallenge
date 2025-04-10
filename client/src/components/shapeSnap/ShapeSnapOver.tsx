import React from 'react';
import { useShapeSnap } from '../../lib/stores/useShapeSnap';

interface ShapeSnapOverProps {
  onContinue?: () => void;
}

const ShapeSnapOver: React.FC<ShapeSnapOverProps> = ({ onContinue }) => {
  const { correctPicks, incorrectPicks, score, timeSpent } = useShapeSnap();
  
  // Calculate accuracy percentage
  const totalPicks = correctPicks + incorrectPicks;
  const accuracy = totalPicks === 0 ? 0 : Math.round((correctPicks / totalPicks) * 100);
  
  // Format the time from seconds to mm:ss
  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };
  
  // Determine the title based on accuracy
  const getTitle = () => {
    if (accuracy >= 90) {
      return "Shape Master";
    } else if (accuracy >= 80) {
      return "Shape Expert";
    } else if (accuracy >= 70) {
      return "Shape Pro";
    } else if (accuracy >= 60) {
      return "Shape Apprentice";
    } else {
      return "Shape Novice";
    }
  };
  
  return (
    <div className="bg-white/90 rounded-xl p-6 shadow-lg w-full max-w-2xl mx-auto">
      <h2 className="text-2xl sm:text-3xl font-bold text-blue-800 text-center mb-3">
        Game Complete!
      </h2>
      
      <div className="bg-blue-50 rounded-lg p-4 mb-4 text-center">
        <h3 className="text-lg font-bold text-blue-700">Your Title</h3>
        <p className="text-2xl text-blue-900 font-bold">{getTitle()}</p>
      </div>
      
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="bg-green-50 p-4 rounded-lg text-center">
          <p className="text-gray-600 text-sm">Final Score</p>
          <p className="text-3xl font-bold text-green-700">{score}</p>
        </div>
        
        <div className="bg-purple-50 p-4 rounded-lg text-center">
          <p className="text-gray-600 text-sm">Time Taken</p>
          <p className="text-3xl font-bold text-purple-700">{formatTime(timeSpent)}</p>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-green-50 p-3 rounded-lg text-center">
          <p className="text-gray-600 text-sm">Correct Picks</p>
          <p className="text-2xl font-bold text-green-700">{correctPicks}</p>
        </div>
        
        <div className="bg-red-50 p-3 rounded-lg text-center">
          <p className="text-gray-600 text-sm">Incorrect Picks</p>
          <p className="text-2xl font-bold text-red-600">{incorrectPicks}</p>
        </div>
      </div>
      
      <div className="bg-yellow-50 p-4 rounded-lg text-center mb-6">
        <p className="text-gray-700 text-sm">Accuracy</p>
        <div className="flex items-center justify-center">
          <div className="w-full bg-gray-200 rounded-full h-4 mt-1 mb-2">
            <div 
              className="bg-green-600 h-4 rounded-full" 
              style={{ width: `${accuracy}%` }}
            ></div>
          </div>
          <span className="ml-2 text-green-700 font-bold">{accuracy}%</span>
        </div>
      </div>
      
      <button
        onClick={onContinue}
        className="w-full py-3 px-4 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
      >
        Next Game
      </button>
    </div>
  );
};

export default ShapeSnapOver;