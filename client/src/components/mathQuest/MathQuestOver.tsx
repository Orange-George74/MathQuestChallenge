import React from 'react';
import { useMathQuest } from '../../lib/stores/useMathQuest';
import { Button } from '../ui/button';
import { formatTime } from '../../lib/utils';

interface MathQuestOverProps {
  onContinue?: () => void;
}

const MathQuestOver: React.FC<MathQuestOverProps> = ({ onContinue }) => {
  const { 
    gameHistory,
    playerScore,
    albertScore,
    questions,
    playerAnswers,
    timer
  } = useMathQuest();
  
  // Get the latest game result
  const latestResult = gameHistory.length > 0 ? gameHistory[0] : null;
  
  // Calculate player performance
  const totalQuestions = questions.length;
  const correctAnswers = playerAnswers.filter(
    (answer, index) => answer === questions[index]?.correctAnswer
  ).length;
  
  const correctPercentage = Math.round((correctAnswers / totalQuestions) * 100);
  
  // Determine game outcome message
  let outcomeMessage = "";
  let outcomeClass = "";
  
  if (playerScore > albertScore) {
    outcomeMessage = "Congratulations! You outscored Albert!";
    outcomeClass = "text-green-600";
  } else if (playerScore === albertScore) {
    outcomeMessage = "It's a tie! You matched Albert's performance!";
    outcomeClass = "text-blue-600";
  } else {
    outcomeMessage = "Good effort! Albert won this round, but keep practicing!";
    outcomeClass = "text-purple-600";
  }

  return (
    <div className="bg-white/90 rounded-xl p-4 sm:p-6 shadow-lg w-full max-w-2xl mx-auto">
      <h2 className="text-2xl sm:text-3xl font-bold text-center text-blue-800 mb-3">
        Math Quest Complete!
      </h2>
      
      <p className={`text-center text-xl font-bold mb-6 ${outcomeClass}`}>
        {outcomeMessage}
      </p>
      
      <div className="bg-blue-50 rounded-lg p-4 mb-6 text-center">
        <p className="text-lg font-bold text-blue-800 mb-2">
          {latestResult?.title || 'Math Explorer'}
        </p>
        <p className="text-3xl font-bold text-green-600 mb-2">
          {playerScore} points
        </p>
        <p className="text-sm text-gray-600">
          Time: {formatTime(timer)}
        </p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div className="bg-green-50 p-4 rounded-lg text-center">
          <p className="text-sm text-gray-600">Correct Answers</p>
          <p className="text-xl font-bold text-green-600">{correctAnswers}/{totalQuestions}</p>
          <div className="h-2 bg-gray-200 rounded-full mt-2">
            <div 
              className="h-full bg-green-500 rounded-full" 
              style={{ width: `${correctPercentage}%` }}
            ></div>
          </div>
        </div>
        
        <div className="bg-purple-50 p-4 rounded-lg text-center">
          <p className="text-sm text-gray-600">Final Score Comparison</p>
          <div className="flex justify-around items-center">
            <div>
              <p className="text-xs text-gray-500">You</p>
              <p className="text-lg font-bold text-purple-700">{playerScore}</p>
            </div>
            <div className="text-gray-400">vs</div>
            <div>
              <p className="text-xs text-gray-500">Albert</p>
              <p className="text-lg font-bold text-blue-700">{albertScore}</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-yellow-50 p-4 rounded-lg mb-6">
        <h3 className="font-bold text-yellow-800 mb-2">What you learned</h3>
        <ul className="list-disc pl-5 text-gray-700 space-y-1">
          <li>Basic arithmetic operations (addition, subtraction, multiplication, division)</li>
          <li>Geometry concepts (area, perimeter, angles)</li>
          <li>Problem-solving and critical thinking skills</li>
          <li>Speed and accuracy in mathematical calculations</li>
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

export default MathQuestOver;