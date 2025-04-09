import React from 'react';
import { useChallengeMania } from '@/lib/stores/useChallengeMania';
import { useAudioStore } from '@/lib/stores/useAudioStore';
import { useGameSelector } from '@/lib/stores/useGameSelector';

interface ChallengeManiaOverProps {
  onContinue?: () => void;
}

const ChallengeManiaOver: React.FC<ChallengeManiaOverProps> = ({ onContinue }) => {
  const { gameHistory, restartGame, correct, incorrect, totalTimeElapsed } = useChallengeMania();
  const { playSuccessSound } = useAudioStore();
  const { setActiveGame } = useGameSelector();
  
  // Get the most recent game result
  const result = gameHistory.length > 0 ? gameHistory[0] : null;
  
  // Format time as MM:SS
  const formatTime = (timeInSeconds: number): string => {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = timeInSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };
  
  // Handle restart button click
  const handleRestart = () => {
    restartGame();
    playSuccessSound();
  };
  
  // Handle continue to next game
  const handleContinue = () => {
    if (onContinue) {
      // Use the provided onContinue callback if available
      onContinue();
    } else {
      // Fallback to default behavior
      setActiveGame('colorfulChallenge');
      restartGame();
    }
  };
  
  return (
    <div className="w-full max-w-2xl mx-auto bg-white/95 rounded-xl p-6 sm:p-8 shadow-lg text-center">
      <h2 className="text-2xl sm:text-3xl font-bold text-blue-800 mb-2">
        Game Complete!
      </h2>
      
      <div className="mb-6">
        <div className="text-xl sm:text-2xl font-bold text-purple-700 mb-4">
          {result?.title || "Well Done!"}
        </div>
        
        <div className="text-4xl sm:text-5xl font-bold text-blue-600 mb-3">
          {result?.score || 0} Points
        </div>
        
        <div className="text-lg text-gray-700 mb-4">
          Completed in <span className="font-bold">{formatTime(totalTimeElapsed)}</span>
        </div>
        
        <div className="flex justify-center space-x-6 mb-4 text-lg">
          <div>
            <span className="text-green-600 font-bold">{correct}</span> Correct
          </div>
          <div>
            <span className="text-red-500 font-bold">{incorrect}</span> Incorrect
          </div>
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={handleRestart}
          className="py-3 px-6 rounded-lg bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold text-lg sm:text-xl shadow-md hover:shadow-lg transform hover:scale-105 transition-all"
        >
          Play Again
        </button>
        
        <button
          onClick={handleContinue}
          className="py-3 px-6 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-lg sm:text-xl shadow-md hover:shadow-lg transform hover:scale-105 transition-all"
        >
          Back to Menu
        </button>
      </div>
    </div>
  );
};

export default ChallengeManiaOver;