import React, { useState, useEffect } from 'react';
import { useMathQuest } from '../../lib/stores/useMathQuest';
import { useLanguage } from '../../lib/i18n/LanguageContext';
import { Button } from '../ui/button';
import { cn } from '../../lib/utils';
import AlbertCharacter from './AlbertCharacter';

// SVG shape components for geometry questions
const TriangleSVG = () => (
  <svg className="w-24 h-24 mx-auto my-3" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <polygon 
      points="50,10 10,90 90,90" 
      fill="none" 
      stroke="#3B82F6" 
      strokeWidth="2"
    />
  </svg>
);

const SquareSVG = () => (
  <svg className="w-24 h-24 mx-auto my-3" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect 
      x="10" 
      y="10" 
      width="80" 
      height="80" 
      fill="none" 
      stroke="#3B82F6" 
      strokeWidth="2"
    />
  </svg>
);

const CircleSVG = () => (
  <svg className="w-24 h-24 mx-auto my-3" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <circle 
      cx="50" 
      cy="50" 
      r="40" 
      fill="none" 
      stroke="#3B82F6" 
      strokeWidth="2"
    />
  </svg>
);

const RectangleSVG = () => (
  <svg className="w-24 h-24 mx-auto my-3" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect 
      x="10" 
      y="20" 
      width="80" 
      height="60" 
      fill="none" 
      stroke="#3B82F6" 
      strokeWidth="2"
    />
  </svg>
);

const HouseSVG = () => (
  <svg className="w-24 h-24 mx-auto my-3" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect 
      x="20" 
      y="40" 
      width="60" 
      height="50" 
      fill="none" 
      stroke="#3B82F6" 
      strokeWidth="2"
    />
    <polygon 
      points="20,40 50,10 80,40" 
      fill="none" 
      stroke="#3B82F6" 
      strokeWidth="2"
    />
  </svg>
);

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
  const { t } = useLanguage();
  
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
    if (albertThinking) return t('albertThinking');
    if (!showResult) return t('albertWaiting');
    
    const playerCorrect = playerAnswer === correctAnswer;
    const albertCorrect = albertAnswer === correctAnswer;
    
    if (playerCorrect && albertCorrect) return t('bothCorrect');
    if (playerCorrect && !albertCorrect) return t('userCorrect');
    if (!playerCorrect && albertCorrect) return t('albertCorrect');
    return t('bothWrong');
  };
  
  // Determine if we should show a shape for this question
  const shouldShowShape = () => {
    if (!currentQuestion) return false;
    
    // Show shape based on the question content
    const q = currentQuestion.question.toLowerCase();
    return (
      q.includes('triangle') || 
      q.includes('square') || 
      q.includes('circle') || 
      q.includes('rectangle') || 
      q.includes('house') ||
      q.includes('angles') ||
      q.includes('corners') ||
      q.includes('sides')
    );
  };
  
  // Get the appropriate shape SVG
  const getShapeSVG = () => {
    if (!currentQuestion) return null;
    
    const q = currentQuestion.question.toLowerCase();
    
    if (q.includes('triangle')) return <TriangleSVG />;
    if (q.includes('square')) return <SquareSVG />;
    if (q.includes('circle')) return <CircleSVG />;
    if (q.includes('rectangle')) return <RectangleSVG />;
    if (q.includes('house')) return <HouseSVG />;
    
    // Default shapes based on other keywords
    if (q.includes('angles') || q.includes('corners')) {
      if (q.includes('3')) return <TriangleSVG />;
      if (q.includes('4')) return <SquareSVG />;
      if (q.includes('0')) return <CircleSVG />;
    }
    
    if (q.includes('sides')) {
      if (q.includes('3')) return <TriangleSVG />;
      if (q.includes('4')) return <SquareSVG />;
    }
    
    return null;
  };
  
  if (!currentQuestion) {
    return (
      <div className="flex items-center justify-center h-60 bg-white/90 rounded-xl p-4 shadow-lg">
        <p className="text-xl text-gray-600">{t('loadingQuestions')}</p>
      </div>
    );
  }
  
  return (
    <div className="bg-white/90 rounded-xl p-4 shadow-lg min-h-[500px]">
      {/* Albert at the top */}
      <div className="flex items-center justify-center mb-3">
        <div className="flex items-center space-x-3">
          <AlbertCharacter 
            size="sm" 
            state={
              albertThinking ? 'thinking' : 
              showResult ? 
                (albertAnswer === correctAnswer ? 'correct' : 'incorrect') : 
                'neutral'
            }
          />
          
          <p className={`font-bold ${
            !showResult && !albertThinking 
              ? 'text-red-600 text-lg sm:text-xl' 
              : 'text-gray-800 text-base'
            }`}>
            {getResultMessage()}
          </p>
        </div>
      </div>
      
      {/* Question area - more prominently displayed */}
      <div className="bg-blue-100 p-3 rounded-lg mb-4">
        <p className="text-xl text-center text-gray-800 font-medium">
          {currentQuestion.question}
        </p>
        
        {/* Shape illustration if applicable */}
        {shouldShowShape() && getShapeSVG()}
      </div>
      
      {/* Score display */}
      <div className="w-full grid grid-cols-2 gap-3 mb-4">
        <div className="bg-blue-50 p-2 rounded-lg text-center">
          <p className="text-sm text-blue-700 font-medium">{t('playerScore')}</p>
          <p className="text-2xl font-bold text-blue-700">{playerScore}</p>
        </div>
        <div className="bg-green-50 p-2 rounded-lg text-center">
          <p className="text-sm text-green-700 font-medium">{t('albertScore')}</p>
          <p className="text-2xl font-bold text-green-700">{albertScore}</p>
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
              playerAnswer === index ? "bg-green-100 border-2 border-green-600" : // User selected (green)
              showResult && index === albertAnswer ? "bg-blue-100 border-2 border-blue-600" : // Albert's answer (blue)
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
                  <span className="bg-green-200 text-green-800 font-medium px-2 py-1 rounded text-xs">{t('you')}</span>
                )}
                {albertAnswer === index && (
                  <span className="bg-blue-200 text-blue-800 font-medium px-2 py-1 rounded text-xs">{t('albert')}</span>
                )}
                {index === correctAnswer && (
                  <span className="bg-yellow-200 text-yellow-800 px-2 py-1 rounded text-xs">{t('correct')}</span>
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
            {t('nextQuestion')}
          </Button>
        )}
      </div>
    </div>
  );
};

export default MathQuestBoard;