import React, { useEffect, useState } from 'react';
import { useMathGame } from '@/lib/stores/useMathGame';
import { useChallengeMania } from '@/lib/stores/useChallengeMania';
import { useMeasurementShowdown } from '@/lib/stores/useMeasurementShowdown';
import { useShapeSnap } from '@/lib/stores/useShapeSnap';
import { useMathQuest } from '@/lib/stores/useMathQuest';
import { usePlayerName } from '@/lib/stores/usePlayerName';
import confetti from 'canvas-confetti';
import ParentTeacherModal from '@/components/ui/ParentTeacherModal';

interface FinalCelebrationProps {
  totalScore: number;
  onPlayAgain: () => void;
}

const FinalCelebration: React.FC<FinalCelebrationProps> = ({ totalScore, onPlayAgain }) => {
  const [animate, setAnimate] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Trigger animations when component mounts
  useEffect(() => {
    // Short delay before starting animations
    const timer = setTimeout(() => {
      setAnimate(true);
      
      // Launch confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
      
      // Launch another burst after a delay
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0.2, y: 0.6 }
        });
      }, 500);
      
      // And another
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 0.8, y: 0.6 }
        });
      }, 1000);
    }, 300);
    
    return () => clearTimeout(timer);
  }, []);
  
  // Calculate star rating based on total score
  const starRating = Math.ceil((totalScore / 500) * 5);
  
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-blue-900/80 backdrop-blur-sm">
      <div className={`bg-white rounded-xl shadow-2xl p-6 max-w-2xl mx-4 transform transition-all duration-700 ${animate ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`}>
        <div className="text-center mb-6">
          <h1 className="text-3xl sm:text-4xl font-bold text-blue-800 mb-2">
            Congratulations {usePlayerName.getState().name ? usePlayerName.getState().name : ""}! 🎓
          </h1>
          <p className="text-xl text-blue-600 font-semibold">
            You've finished all five math games!
          </p>
        </div>
        
        <div className="flex justify-center mb-6">
          <div className={`w-48 h-48 relative transition-all duration-1000 delay-300 ${animate ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            {/* Winner podium and character */}
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-lg flex items-end justify-center">
              <div className="text-white font-bold">1ST PLACE</div>
            </div>
            
            {/* Character */}
            <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2">
              <div className="relative">
                {/* Body */}
                <div className="w-24 h-32 bg-blue-500 rounded-t-full flex items-center justify-center">
                  <div className="w-20 h-28 bg-blue-400 rounded-t-full flex items-center justify-center">
                    {/* Face */}
                    <div className="w-16 h-16 bg-orange-200 rounded-full relative">
                      {/* Eyes */}
                      <div className="absolute top-4 left-3 w-3 h-3 bg-white rounded-full">
                        <div className="absolute top-1 left-1 w-1 h-1 bg-black rounded-full"></div>
                      </div>
                      <div className="absolute top-4 right-3 w-3 h-3 bg-white rounded-full">
                        <div className="absolute top-1 left-1 w-1 h-1 bg-black rounded-full"></div>
                      </div>
                      {/* Smile */}
                      <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 w-8 h-3 border-b-2 border-black rounded-full"></div>
                    </div>
                  </div>
                </div>
                
                {/* Graduation cap */}
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="w-28 h-6 bg-black"></div>
                  <div className="w-20 h-6 bg-black absolute -top-6 left-4"></div>
                  <div className="w-0 h-0 
                      border-l-8 border-l-transparent
                      border-b-16 border-b-black
                      border-r-8 border-r-transparent
                      absolute -top-12 left-10"></div>
                  <div className="w-4 h-12 bg-yellow-400 absolute -top-8 left-12 transform rotate-12"></div>
                  <div className="w-6 h-6 bg-yellow-600 rounded-full absolute -top-14 left-11"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className={`bg-blue-50 rounded-lg p-4 mb-6 text-center transition-all duration-1000 delay-500 ${animate ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="text-lg text-blue-700 font-bold mb-2">Your Final Score</div>
          <div className="text-4xl font-bold text-blue-800 mb-3">{totalScore} <span className="text-blue-500 text-2xl">/ 500</span></div>
          
          {/* Star rating */}
          <div className="flex justify-center space-x-1 mb-2">
            {[1, 2, 3, 4, 5].map(star => (
              <svg 
                key={star} 
                xmlns="http://www.w3.org/2000/svg" 
                viewBox="0 0 24 24" 
                fill={star <= starRating ? "#FFD700" : "#E2E8F0"} 
                className={`w-8 h-8 transition-all duration-1000 delay-${star*100 + 500}`}
              >
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
            ))}
          </div>
          
          {/* Progress bar */}
          <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
            <div 
              className="bg-gradient-to-r from-green-500 to-blue-500 h-4 rounded-full transition-all duration-1500 ease-out"
              style={{ width: `${Math.min(100, (totalScore / 500) * 100)}%` }}
            ></div>
          </div>
        </div>
        
        <div className={`text-center mb-6 transition-all duration-1000 delay-700 ${animate ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <p className="text-gray-700 mb-3">
            You've demonstrated amazing math skills! Keep practicing and studying mathematics - it's the key to unlocking many exciting opportunities in life.
          </p>
          <p className="text-gray-700 mb-6">
            Remember, every great mathematician started just like you - one problem at a time!
          </p>
          
          <button
            onClick={onPlayAgain}
            className="px-8 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transform transition-all hover:scale-105"
          >
            Play Again
          </button>
        </div>
        
        {/* Message for parents and teachers */}
        <div className={`border-t border-gray-200 pt-4 mt-2 text-center transition-all duration-1000 delay-800 ${animate ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h3 className="text-sm font-semibold text-blue-800 mb-2">For Parents & Teachers</h3>
          <p className="text-xs sm:text-sm md:px-4 lg:px-8 text-gray-600 cursor-pointer hover:text-blue-600 transition-colors break-words" onClick={() => setIsModalOpen(true)}>
            Parents & Teachers: See how Vibecoding can help create custom educational content for your children and students of all ages!
          </p>
        </div>
      </div>
      
      {/* Parent/Teacher Information Modal */}
      <ParentTeacherModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
};

export default FinalCelebration;