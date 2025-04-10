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
  
  // Function to get the result message
  const getResultMessage = () => {
    if (albertThinking) return 'Albert is thinking...';
    if (!showResult) return 'Albert is waiting for your answer';
    
    const playerCorrect = playerAnswer === correctAnswer;
    const albertCorrect = albertAnswer === correctAnswer;
    
    if (playerCorrect && albertCorrect) return 'You both got it right!';
    if (playerCorrect && !albertCorrect) return 'You got it right! Albert made a mistake.';
    if (!playerCorrect && albertCorrect) return 'Albert got it right! Try again next time.';
    return 'Neither of you got it right this time.';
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
        <h2 className="text-xl font-bold text-center text-blue-800 mb-1">
          Question {currentQuestionIndex + 1} of {questions.length}
        </h2>
        <p className="text-lg text-center text-gray-800 font-medium">
          {currentQuestion.question}
        </p>
      </div>
      
      {/* Reorganized layout with Albert in the center */}
      <div className="flex flex-col items-center mb-4">
        {/* Albert character in the center */}
        <div className="flex flex-col items-center justify-center mb-3">
          <AlbertCharacter 
            size="md" 
            state={
              albertThinking ? 'thinking' : 
              showResult ? 
                (albertAnswer === correctAnswer ? 'correct' : 'incorrect') : 
                'neutral'
            }
          />
          
          <p className="font-medium text-gray-800 mt-2 text-center">
            {getResultMessage()}
          </p>
        </div>
        
        {/* Score display */}
        <div className="w-full grid grid-cols-2 gap-3 mt-2">
          <div className="bg-blue-50 p-2 rounded-lg text-center">
            <p className="text-sm text-blue-700 font-medium">Your Score</p>
            <p className="text-2xl font-bold text-blue-700">{playerScore}</p>
          </div>
          <div className="bg-green-50 p-2 rounded-lg text-center">
            <p className="text-sm text-green-700 font-medium">Albert's Score</p>
            <p className="text-2xl font-bold text-green-700">{albertScore}</p>
          </div>
        </div>
      </div>
      
      {/* Answer options grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        {currentQuestion.options.map((option, index) => (
          <button
            key={index}
            className={cn(
              "p-3 rounded-lg text-center font-medium text-lg transition-all",
              // Highlighting with green for user's answer and blue for Albert's
              showResult && index === correctAnswer ? "bg-gray-100 border-2 border-yellow-500 font-bold" : // Correct answer highlighted in yellow
              showResult && index === playerAnswer && playerAnswer !== correctAnswer ? "bg-red-50 border-2 border-red-300" : // Wrong player answer
              playerAnswer === index ? "bg-green-100 border-2 border-green-500" : // User selected (green)
              showResult && index === albertAnswer ? "bg-blue-100 border-2 border-blue-500" : // Albert's answer (blue)
              "bg-gray-100 border-2 border-gray-300 hover:bg-gray-200", // Unselected
              showResult || playerAnswer !== -1 ? "cursor-default" : "cursor-pointer hover:translate-y-[-2px]"
            )}
            onClick={() => handleAnswerSelect(index)}
            disabled={playerAnswer !== -1 || showResult}
          >
            {option}
            
            {/* Show who picked what after revealing */}
            {showResult && (
              <div className="mt-2 flex justify-center gap-2">
                {playerAnswer === index && (
                  <span className="bg-green-200 text-green-800 px-2 py-1 rounded text-xs">You</span>
                )}
                {albertAnswer === index && (
                  <span className="bg-blue-200 text-blue-800 px-2 py-1 rounded text-xs">Albert</span>
                )}
                {index === correctAnswer && (
                  <span className="bg-yellow-200 text-yellow-800 px-2 py-1 rounded text-xs">✓ Correct</span>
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