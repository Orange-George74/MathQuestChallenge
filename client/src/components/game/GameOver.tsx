import { useMathGame } from '@/lib/stores/useMathGame';
import Confetti from 'react-confetti';
import { useState, useEffect } from 'react';

interface GameOverProps {
  onContinue?: () => void;
}

const GameOver = ({ onContinue }: GameOverProps) => {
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

  // Calculate score based on our updated scoring system
  let scorePoints: number;
  
  if (incorrect === 0) { 
    scorePoints = 100; // Perfect score
  } else if (incorrect <= 2) {
    scorePoints = 90; // Excellent
  } else if (incorrect <= 5) {
    scorePoints = 75; // Very Good
  } else if (incorrect <= 8) {
    scorePoints = 50; // Good
  } else {
    scorePoints = 25; // Needs Improvement
  }
  
  let level = '';
  let description = '';
  
  // Determine level based on total score points
  if (scorePoints === 100) {
    level = 'Math Champion';
    description = 'Outstanding! You have a brilliant math mind!';
  } else if (scorePoints >= 90) {
    level = 'Math Master';
    description = 'Excellent work! You have great math skills!';
  } else if (scorePoints >= 75) {
    level = 'Math Explorer';
    description = 'Good job! You\'re making progress on your math journey!';
  } else if (scorePoints >= 50) {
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
          numberOfPieces={300}
        />
      )}
      
      <div className="bg-white/90 rounded-xl shadow-lg p-4 sm:p-6 max-w-3xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-blue-800 mb-4 sm:mb-6 relative">
          Game Complete!
          <div className="absolute -top-2 -right-2 w-8 h-8 sm:w-10 sm:h-10 bg-yellow-400 rounded-full flex items-center justify-center transform rotate-12 shadow-lg">
            <span className="text-base sm:text-lg font-bold">🏆</span>
          </div>
        </h2>
        
        <div className="flex flex-col items-center mb-4 sm:mb-6 bg-blue-50/80 rounded-xl p-3 sm:p-4 shadow-sm">
          <div className="flex items-center mb-1 sm:mb-2">
            {level === "Math Champion" && <span className="text-lg sm:text-xl mr-2">👑</span>}
            <h3 className="text-xl sm:text-2xl font-bold text-indigo-600">
              {level}
            </h3>
            {level === "Math Champion" && <span className="text-lg sm:text-xl ml-2">👑</span>}
          </div>
          <p className="text-sm sm:text-base text-gray-600 text-center">
            {description}
          </p>
        </div>
        
        <div className="grid grid-cols-2 gap-2 sm:gap-4 mb-4 sm:mb-6">
          <div className="bg-purple-100 rounded-lg p-2 sm:p-4 text-center shadow-sm">
            <h4 className="text-xs sm:text-base font-semibold text-purple-700 mb-1">
              Your Score
            </h4>
            <div className="flex items-center justify-center">
              <div className="relative">
                <p className="text-2xl sm:text-4xl font-bold text-purple-800">
                  {scorePoints}
                </p>
                {scorePoints >= 90 && (
                  <div className="absolute -top-2 -right-2 sm:-top-3 sm:-right-3 text-lg sm:text-xl">✨</div>
                )}
              </div>
            </div>
          </div>
          
          <div className="bg-blue-100 rounded-lg p-2 sm:p-4 text-center shadow-sm">
            <h4 className="text-xs sm:text-base font-semibold text-blue-700 mb-1">
              Correct Answers
            </h4>
            <div className="flex items-center justify-center">
              <p className="text-2xl sm:text-4xl font-bold text-blue-800">
                {correct} <span className="text-xl sm:text-3xl text-blue-600">/</span> {correct + incorrect}
              </p>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Only show Play Again button if onContinue is not provided */}
          {!onContinue && (
            <button
              onClick={restartGame}
              className="flex-1 py-3 sm:py-4 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-lg sm:text-xl shadow-md hover:from-blue-700 hover:to-indigo-700 transition-all transform hover:scale-105"
            >
              Play Again
            </button>
          )}
          
          {onContinue && (
            <button
              onClick={onContinue}
              className="flex-1 py-3 sm:py-4 rounded-lg bg-gradient-to-r from-green-600 to-teal-600 text-white font-bold text-lg sm:text-xl shadow-md hover:from-green-700 hover:to-teal-700 transition-all transform hover:scale-105"
            >
              Next Game
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default GameOver;
