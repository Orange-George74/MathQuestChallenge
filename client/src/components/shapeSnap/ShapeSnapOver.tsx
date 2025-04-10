import React from 'react';
import { useShapeSnap } from '../../lib/stores/useShapeSnap';
import { Button } from '../ui/button';

interface ShapeSnapOverProps {
  onContinue?: () => void;
}

const ShapeSnapOver: React.FC<ShapeSnapOverProps> = ({ onContinue }) => {
  const { score, gameHistory } = useShapeSnap();
  
  // Get the latest game result (should be the first in the array)
  const latestResult = gameHistory.length > 0 ? gameHistory[0] : null;
  
  return (
    <div className="bg-white/90 rounded-xl p-4 sm:p-6 shadow-lg w-full max-w-2xl mx-auto">
      <h2 className="text-2xl sm:text-3xl font-bold text-blue-800 mb-3 text-center">
        Shape Challenge Complete!
      </h2>
      
      <div className="bg-blue-50 rounded-lg p-4 mb-6 text-center">
        <p className="text-lg font-bold text-blue-800 mb-2">
          {latestResult?.title || 'Shape Pro'}
        </p>
        <p className="text-3xl font-bold text-green-600 mb-2">
          {score} points
        </p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div className="bg-green-50 p-4 rounded-lg text-center">
          <p className="text-sm text-gray-600">Completed Rounds</p>
          <p className="text-xl font-bold text-green-600">10/10</p>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg text-center">
          <p className="text-sm text-gray-600">Average Score per Round</p>
          <p className="text-xl font-bold text-blue-600">
            {Math.round(score / 10)} points
          </p>
        </div>
      </div>
      
      <div className="bg-yellow-50 p-4 rounded-lg mb-6">
        <h3 className="font-bold text-yellow-800 mb-2">What you learned</h3>
        <ul className="list-disc pl-5 text-gray-700 space-y-1">
          <li>How to identify and categorize 2D and 3D shapes</li>
          <li>Shape attributes like type, color, and dimension</li>
          <li>Classification of shapes based on common characteristics</li>
          <li>Building pattern recognition skills</li>
        </ul>
      </div>
      
      <div className="flex justify-center">
        <Button
          onClick={onContinue}
          className="py-3 px-6 text-lg rounded-lg bg-gradient-to-r from-blue-500 to-green-500 text-white font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
        >
          Continue to Next Game
        </Button>
      </div>
    </div>
  );
};

export default ShapeSnapOver;