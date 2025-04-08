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
      // Show fireworks for correct answer
      playSuccessSound();
      setShowFireworks(true);
      setTimeout(() => {
        setShowFireworks(false);
        selectAnswer(true);
        setSelectedIndex(null);
      }, 2000);
    } else {
      // Show incorrect feedback
      playHitSound();
      setShowIncorrect(true);
      setTimeout(() => {
        setShowIncorrect(false);
        selectAnswer(false);
        setSelectedIndex(null);
      }, 1000);
    }
  };

  // Define the colors for the squares
  const colors = [
    'bg-pink-500', 'bg-blue-500', 'bg-green-500',
    'bg-yellow-500', '', 'bg-purple-500',
    'bg-teal-500', 'bg-orange-500', 'bg-indigo-500'
  ];

  if (gamePhase === 'ready') {
    return (
      <div className="relative w-full aspect-square max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-4 flex flex-col justify-center items-center">
        <h2 className="text-3xl font-bold text-purple-700 mb-6">Ready to start your math adventure?</h2>
        <p className="text-xl text-gray-600 text-center">
          Press the Start Game button to begin!
        </p>
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-square max-w-2xl mx-auto">
      {/* Fireworks animation overlay */}
      {showFireworks && <Fireworks />}
      
      {/* Incorrect feedback overlay */}
      {showIncorrect && <IncorrectFeedback />}
      
      {/* Game grid */}
      <div className="w-full h-full grid grid-cols-3 grid-rows-3 gap-4">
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
          
          // Calculate actual answer index (0-7) by skipping the center square
          const answerIndex = index > 4 ? index - 1 : index;
          
          return (
            <GameSquare
              key={`square-${index}`}
              color={colors[index]}
              value={answers[answerIndex]}
              onClick={() => handleAnswerSelect(answerIndex)}
              isSelected={selectedIndex === answerIndex}
            />
          );
        })}
      </div>
    </div>
  );
};

export default GameBoard;
