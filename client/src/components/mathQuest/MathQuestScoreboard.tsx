import React from 'react';
import { useMathQuest } from '../../lib/stores/useMathQuest';
import { Button } from '../ui/button';
import { cn } from '../../lib/utils';

const MathQuestScoreboard: React.FC = () => {
  const { 
    currentQuestionIndex, 
    questions,
    playerScore,
    albertScore,
    startGame 
  } = useMathQuest();
  
  // Calculate progress percentage
  const progress = questions.length > 0 ? 
    Math.round((currentQuestionIndex / questions.length) * 100) : 0;
  
  // Determine who's currently winning
  const playerWinning = playerScore > albertScore;
  const tied = playerScore === albertScore;
  
  return (
    <div className="bg-white shadow-lg rounded-lg p-4 mb-4">
      <div className="text-center mb-3">
        <h2 className="text-xl font-bold text-blue-800">101 with Albert</h2>
        <p className="text-gray-600">
          Race to 101 points!
        </p>
      </div>
      
      {questions.length > 0 ? (
        <>
          {/* Progress bar */}
          <div className="mb-3">
            <div className="h-2 bg-gray-200 rounded-full">
              <div 
                className="h-full bg-blue-600 rounded-full" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
          
          {/* Title for score section */}
          <div className="text-center mb-2">
            <div className="text-base text-blue-800 font-medium">101 with Albert</div>
          </div>
          
          {/* Score comparison */}
          <div className="flex justify-between items-center">
            <div className="text-center">
              <div className="text-sm text-blue-700 font-medium">Your Score</div>
              <div className={cn(
                "text-2xl font-bold",
                playerWinning ? "text-blue-700" : 
                tied ? "text-purple-600" : "text-blue-700"
              )}>
                {playerScore}
              </div>
            </div>
            
            <div className="px-4 py-1 bg-gray-100 rounded-full text-sm font-medium">
              VS
            </div>
            
            <div className="text-center">
              <div className="text-sm text-green-700 font-medium">Albert's Score</div>
              <div className={cn(
                "text-2xl font-bold",
                !playerWinning && !tied ? "text-green-700" : 
                tied ? "text-purple-600" : "text-green-700"
              )}>
                {albertScore}
              </div>
            </div>
          </div>
          
          {/* Removed timer as requested */}
        </>
      ) : (
        <div className="flex justify-center mt-4">
          <Button
            onClick={startGame}
            className="bg-gradient-to-r from-blue-500 to-green-500 text-white font-bold py-2 px-6 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
          >
            Start Game
          </Button>
        </div>
      )}
    </div>
  );
};

export default MathQuestScoreboard;