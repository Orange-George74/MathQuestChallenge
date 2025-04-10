import React, { useState, useEffect } from 'react';
import { useMathQuest } from '../../lib/stores/useMathQuest';
import { Button } from '../ui/button';
import { cn } from '../../lib/utils';
import AlbertCharacter from './AlbertCharacter';

const MathQuestBoard: React.FC = () => {
  const { 
    currentQuestionIndex,
    questions, 
    playerAnswers,
    albertAnswers,
    playerScore,
    albertScore,
    selectAnswer,
    goToNextQuestion
  } = useMathQuest();
  
  const [showResult, setShowResult] = useState(false);
  const [albertThinking, setAlbertThinking] = useState(false);
  
  const currentQuestion = questions[currentQuestionIndex];
  const playerAnswer = playerAnswers[currentQuestionIndex];
  const albertAnswer = albertAnswers[currentQuestionIndex];
  const correctAnswer = currentQuestion?.correctAnswer;
  
  // Player selects an answer
  const handleAnswerSelect = (answerIndex: number) => {
    if (playerAnswer === -1 && !showResult) {
      selectAnswer(currentQuestionIndex, answerIndex);
      setAlbertThinking(true);
      
      // Simulate Albert thinking
      setTimeout(() => {
        setAlbertThinking(false);
        setShowResult(true);
      }, 1500);
    }
  };
  
  // Move to next question
  const handleNextQuestion = () => {
    setShowResult(false);
    goToNextQuestion();
  };
  
  if (!currentQuestion) {
    return (
      <div className="flex items-center justify-center h-60 bg-white/90 rounded-xl p-4 shadow-lg">
        <p className="text-xl text-gray-600">Loading questions...</p>
      </div>
    );
  }
  
  return (
    <div className="bg-white/90 rounded-xl p-4 shadow-lg">
      <div className="bg-blue-100 p-3 rounded-lg mb-4">
        <h2 className="text-xl font-bold text-center text-blue-800 mb-2">
          Question {currentQuestionIndex + 1} of {questions.length}
        </h2>
        <p className="text-lg text-center text-gray-800 font-medium">
          {currentQuestion.question}
        </p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {/* Score display */}
        <div className="bg-purple-50 p-3 rounded-lg flex justify-between">
          <div className="text-center">
            <p className="text-sm text-gray-600">Your Score</p>
            <p className="text-2xl font-bold text-purple-700">{playerScore}</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600">Albert's Score</p>
            <p className="text-2xl font-bold text-blue-700">{albertScore}</p>
          </div>
        </div>
        
        {/* Albert's character display */}
        <div className="bg-blue-50 p-3 rounded-lg flex items-center justify-center">
          <div className="flex items-center">
            <div className="relative mr-3">
              {/* Import and use the new Albert character component */}
              <AlbertCharacter 
                size="sm" 
                state={
                  albertThinking ? 'thinking' : 
                  showResult ? 
                    (albertAnswer === correctAnswer ? 'correct' : 'incorrect') : 
                    'neutral'
                }
              />
            </div>
            
            <div>
              <p className="font-medium text-blue-800">
                {albertThinking ? 'Albert is thinking...' : 
                 showResult ? 
                  (albertAnswer === correctAnswer ? 
                    'Albert got it right!' : 
                    'Albert made a mistake!') : 
                  'Albert is waiting for your answer'}
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Answer options grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        {currentQuestion.options.map((option, index) => (
          <button
            key={index}
            className={cn(
              "p-3 rounded-lg text-center font-medium text-lg transition-all transform",
              showResult && index === correctAnswer ? "bg-green-100 border-2 border-green-500" : // Correct answer
              showResult && index === playerAnswer && playerAnswer !== correctAnswer ? "bg-red-100 border-2 border-red-500" : // Wrong player answer
              showResult && index === albertAnswer && index !== correctAnswer && index !== playerAnswer ? "bg-blue-100 border-2 border-blue-500" : // Wrong Albert answer
              playerAnswer === index ? "bg-yellow-100 border-2 border-yellow-500" : // Selected but not revealed
              "bg-gray-100 border-2 border-gray-300 hover:bg-gray-200", // Unselected
              showResult || playerAnswer !== -1 ? "cursor-default" : "cursor-pointer hover:scale-105"
            )}
            onClick={() => handleAnswerSelect(index)}
            disabled={playerAnswer !== -1 || showResult}
          >
            {option}
            
            {/* Show who picked what after revealing */}
            {showResult && (
              <div className="mt-2 flex justify-center gap-2">
                {playerAnswer === index && (
                  <span className="bg-yellow-200 text-yellow-800 px-2 py-1 rounded text-xs">You</span>
                )}
                {albertAnswer === index && (
                  <span className="bg-blue-200 text-blue-800 px-2 py-1 rounded text-xs">Albert</span>
                )}
              </div>
            )}
          </button>
        ))}
      </div>
      
      {/* Next question button */}
      <div className="flex justify-center">
        {showResult && (
          <Button
            onClick={handleNextQuestion}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-green-500 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
          >
            Next Question
          </Button>
        )}
      </div>
    </div>
  );
};

export default MathQuestBoard;