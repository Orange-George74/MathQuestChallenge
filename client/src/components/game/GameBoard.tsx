import { useMathGame } from '@/lib/stores/useMathGame';
import MathProblem from './MathProblem';
import GameSquare from './GameSquare';
import { useState, useEffect } from 'react';
import Fireworks from '../ui/fireworks';
import IncorrectFeedback from '../ui/IncorrectFeedback';
import CorrectFeedback from '../ui/CorrectFeedback';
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
  const [showCorrect, setShowCorrect] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isLastAnswerCorrect, setIsLastAnswerCorrect] = useState<boolean>(false);

  // Generate a new problem when the component mounts or round changes
  useEffect(() => {
    if (gamePhase === 'playing') {
      generateNewProblem();
    }
  }, [gamePhase, currentRound, generateNewProblem]);

  // Handle answer selection
  const handleAnswerSelect = (index: number) => {
    if (gamePhase !== 'playing') return;
    
    const isCorrect = answers[index] === problem.correctAnswer;
    
    // Set selection and correctness state
    setSelectedIndex(index);
    setIsLastAnswerCorrect(isCorrect);
    
    if (isCorrect) {
      // Play success sound and show fireworks and correct feedback for correct answer
      playSuccessSound();
      setShowFireworks(true);
      setShowCorrect(true);
      
      // Wait for animation then move to next question
      setTimeout(() => {
        selectAnswer(true);
        setSelectedIndex(null);
        setIsLastAnswerCorrect(false);
        setShowFireworks(false);
        setShowCorrect(false);
      }, 1500);
    } else {
      // Play hit sound and show incorrect feedback for wrong answer
      playHitSound();
      setShowIncorrect(true);
      
      // Wait for animation then clear selection
      setTimeout(() => {
        setSelectedIndex(null);
        setIsLastAnswerCorrect(false);
        setShowIncorrect(false);
        selectAnswer(false);
      }, 800);
    }
  };

  // Define the colors for the squares
  const colors = [
    'bg-red-500', 'bg-amber-500', 'bg-yellow-300',
    'bg-green-500', 'bg-blue-600', 'bg-purple-600',
    'bg-pink-500', 'bg-cyan-500', 'bg-indigo-600'
  ];

  return (
    <div className="relative mx-auto">
      {/* Fireworks animation overlay */}
      {showFireworks && <Fireworks />}
      
      {/* Correct answer feedback overlay */}
      {showCorrect && <CorrectFeedback />}
      
      {/* Incorrect answer feedback overlay */}
      {showIncorrect && <IncorrectFeedback />}
      
      {gamePhase === 'playing' && (
        <>
          {/* Round display */}
          <div className="bg-white/90 rounded-lg p-2 mb-4 text-center shadow-md w-full">
            <span className="font-bold text-blue-600">Round {currentRound}/10</span>
          </div>
          
          {/* Game grid */}
          <div className="grid grid-cols-3 grid-rows-3 gap-1 justify-center">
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
              
              // Create a mapping so each square shows a unique answer
              // We'll create a natural mapping from 0-7 to 0-3 that spreads out duplicate answers
              const squarePosition = index > 4 ? index - 1 : index;
              
              // Map each position to one of the four answers, ensuring duplicates are far apart
              // First four positions: [0->0, 1->1, 2->2, 3->3]
              // Last four positions: [5->2, 6->3, 7->0, 8->1]
              const answerIndex = squarePosition < 4 ? 
                squarePosition : // First four squares use indices 0,1,2,3
                (squarePosition - 1) % 4; // Last four squares use indices 0,1,2,3 in different order
              
              return (
                <GameSquare
                  key={`square-${index}`}
                  color={colors[index]}
                  value={answers[answerIndex]} 
                  onClick={() => handleAnswerSelect(answerIndex)}
                  isSelected={selectedIndex === answerIndex}
                  isCorrect={isLastAnswerCorrect === true}
                />
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

export default GameBoard;
