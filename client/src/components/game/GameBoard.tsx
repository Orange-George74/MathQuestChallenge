import { useMathGame } from '@/lib/stores/useMathGame';
import MathProblem from './MathProblem';
import GameSquare from './GameSquare';
import { useState, useEffect } from 'react';
import Fireworks from '../ui/fireworks';
import IncorrectFeedback from '../ui/IncorrectFeedback';
import { useAudioStore } from '@/lib/stores/useAudioStore';

const GameBoard = () => {
  const { 
    gamePhase, 
    currentRound, 
    problem, 
    answers, 
    selectAnswer,
    generateNewProblem
  } = useMathGame();
  
  const { playSuccessSound, playHitSound } = useAudioStore();
  
  const [showFireworks, setShowFireworks] = useState(false);
  const [showIncorrect, setShowIncorrect] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  // Generate a new problem when the component mounts or round changes
  useEffect(() => {
    if (gamePhase === 'playing') {
      generateNewProblem();
    }
  }, [gamePhase, currentRound, generateNewProblem]);

  // Handle answer selection
  const handleAnswerSelect = (index: number) => {
    if (gamePhase !== 'playing') return;
    
    setSelectedIndex(index);
    
    const isCorrect = answers[index] === problem.correctAnswer;
    
    if (isCorrect) {
      // Play sound for correct answer but don't show animation
      playSuccessSound();
      // Wait briefly then move to next question
      setTimeout(() => {
        selectAnswer(true);
        setSelectedIndex(null);
      }, 300);
    } else {
      // Play sound for incorrect answer
      playHitSound();
      // Don't move to next question, just clear selection
      setTimeout(() => {
        setSelectedIndex(null);
      }, 300);
    }
  };

  // Define the colors for the squares
  const colors = [
    'bg-red-500', 'bg-amber-500', 'bg-yellow-300',
    'bg-green-500', 'bg-blue-600', 'bg-purple-600',
    'bg-pink-500', 'bg-cyan-500', 'bg-indigo-600'
  ];

  if (gamePhase === 'ready') {
    return (
      <div className="relative w-full max-w-[500px] mx-auto bg-white rounded-2xl shadow-xl p-4 flex flex-col justify-center items-center">
        <h2 className="text-3xl font-bold text-blue-800 mb-6">Ready to start your math adventure?</h2>
        <p className="text-xl text-gray-600 text-center">
          Press the START GAME button below to begin!
        </p>
      </div>
    );
  }

  return (
    <div className="relative w-full max-w-[500px] mx-auto">
      {/* Fireworks animation overlay */}
      {showFireworks && <Fireworks />}
      
      {/* Incorrect feedback overlay */}
      {showIncorrect && <IncorrectFeedback />}
      
      {/* Round display */}
      <div className="bg-white rounded-lg p-2 mb-4 text-center shadow-md">
        <span className="font-bold text-blue-600">Round {currentRound}/10</span>
      </div>
      
      {/* Game grid */}
      <div className="w-full grid grid-cols-3 grid-rows-3 gap-4">
        {Array.from({ length: 9 }).map((_, index) => {
          const isCenter = index === 4;
          
          if (isCenter) {
            return (
              <MathProblem
                key={`problem-${index}`}
                problem={problem.text}
                round={currentRound}
              />
            );
          }
          
          // For the 8 surrounding squares (not the center)
          // We need to map them to our 4 answer options (doubling each)
          const answerSquareIndex = Math.floor(index > 4 ? (index - 1) / 2 : index / 2);
          
          return (
            <GameSquare
              key={`square-${index}`}
              color={colors[index]}
              value={answers[answerSquareIndex]} // Use only indexes 0-3 from answers
              onClick={() => handleAnswerSelect(answerSquareIndex)}
              isSelected={selectedIndex === answerSquareIndex}
            />
          );
        })}
      </div>
    </div>
  );
};

export default GameBoard;
