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
  let description = '';
  
  if (score >= 90) {
    level = 'Math Champion';
    description = 'Outstanding! You have a brilliant math mind!';
  } else if (score >= 75) {
    level = 'Math Master';
    description = 'Excellent work! You have great math skills!';
  } else if (score >= 60) {
    level = 'Math Explorer';
    description = 'Good job! You\'re making progress on your math journey!';
  } else if (score >= 40) {
    level = 'Math Apprentice';
    description = 'Keep practicing! You\'re on your way to becoming a math master!';
  } else {
    level = 'Little Math Ant';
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
      
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-3xl mx-auto border-4 border-blue-200">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-800 mb-8 relative">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">Game Complete!</span>
          <div className="absolute -top-2 -right-2 w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center transform rotate-12 shadow-lg">
            <span className="text-xl font-bold">🏆</span>
          </div>
        </h2>
        
        <div className="flex flex-col items-center mb-8 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl p-6 shadow-inner">
          <div className="flex items-center mb-2">
            {level === "Math Champion" && (
              <span className="text-2xl mr-2">👑</span>
            )}
            <h3 className="text-2xl md:text-3xl font-bold text-indigo-600">
              {level}
            </h3>
            {level === "Math Champion" && (
              <span className="text-2xl ml-2">👑</span>
            )}
          </div>
          <p className="text-lg text-gray-600 text-center">
            {description}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-gradient-to-br from-purple-100 to-purple-50 rounded-lg p-6 text-center shadow-md transform hover:scale-105 transition-transform">
            <h4 className="text-lg font-semibold text-purple-700 mb-2">
              Your Score
            </h4>
            <div className="flex items-center justify-center">
              <div className="relative">
                <p className="text-5xl font-bold text-purple-800">
                  {score}%
                </p>
                {score > 80 && (
                  <div className="absolute -top-4 -right-4 text-2xl">✨</div>
                )}
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-lg p-6 text-center shadow-md transform hover:scale-105 transition-transform">
            <h4 className="text-lg font-semibold text-blue-700 mb-2">
              Correct Answers
            </h4>
            <div className="flex items-center justify-center">
              <p className="text-5xl font-bold text-blue-800">
                {correct} <span className="text-3xl text-blue-600">/</span> {correct + incorrect}
              </p>
            </div>
          </div>
        </div>
        
        <button
          onClick={restartGame}
          className="w-full py-5 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-xl shadow-lg hover:from-blue-700 hover:to-indigo-700 transition-all transform hover:scale-105"
        >
          Play Again
        </button>
      </div>
    </div>
  );
};

export default GameOver;
