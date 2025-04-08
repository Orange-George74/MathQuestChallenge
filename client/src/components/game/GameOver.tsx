import { useMathGame } from '@/lib/stores/useMathGame';
import Confetti from 'react-confetti';
import { useState, useEffect } from 'react';

const GameOver = () => {
  const { correct, incorrect, restartGame } = useMathGame();
  const [showConfetti, setShowConfetti] = useState(true);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);
    
    // Stop confetti after 5 seconds
    const timer = setTimeout(() => {
      setShowConfetti(false);
    }, 5000);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timer);
    };
  }, []);

  // Calculate score and determine level
  const totalQuestions = correct + incorrect;
  const score = totalQuestions > 0 ? Math.round((correct / totalQuestions) * 100) : 0;
  
  let level = '';
  let icon = '';
  let description = '';
  
  if (score >= 90) {
    level = 'Math Champion';
    icon = 'crown';
    description = 'Outstanding! You have a brilliant math mind!';
  } else if (score >= 75) {
    level = 'Math Master';
    icon = 'wizard-hat';
    description = 'Excellent work! You have great math skills!';
  } else if (score >= 60) {
    level = 'Math Explorer';
    icon = 'compass';
    description = 'Good job! You\'re making progress on your math journey!';
  } else if (score >= 40) {
    level = 'Math Apprentice';
    icon = 'book';
    description = 'Keep practicing! You\'re on your way to becoming a math master!';
  } else {
    level = 'Little Math Ant';
    icon = 'ant';
    description = 'Everyone starts somewhere! Keep trying and you\'ll improve!';
  }

  return (
    <div className="w-full">
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={500}
        />
      )}
      
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-purple-700 mb-8">
          Game Over!
        </h2>
        
        <div className="flex flex-col items-center mb-8">
          <img 
            src={`/src/assets/${icon}.svg`}
            alt={level}
            className="w-32 h-32 mb-4"
          />
          <h3 className="text-2xl md:text-3xl font-bold text-indigo-600 mb-2">
            {level}
          </h3>
          <p className="text-lg text-gray-600 text-center">
            {description}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-purple-100 rounded-lg p-6 text-center">
            <h4 className="text-lg font-semibold text-purple-700 mb-2">
              Your Score
            </h4>
            <p className="text-4xl font-bold text-purple-800">
              {score}%
            </p>
          </div>
          
          <div className="bg-blue-100 rounded-lg p-6 text-center">
            <h4 className="text-lg font-semibold text-blue-700 mb-2">
              Correct Answers
            </h4>
            <p className="text-4xl font-bold text-blue-800">
              {correct} / {correct + incorrect}
            </p>
          </div>
        </div>
        
        <button
          onClick={restartGame}
          className="w-full py-4 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xl shadow-md hover:from-purple-700 hover:to-indigo-700 transition-all transform hover:scale-105"
        >
          Play Again
        </button>
      </div>
    </div>
  );
};

export default GameOver;
