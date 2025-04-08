import React, { useState, useEffect, useMemo } from 'react';
import { useMathGame } from '@/lib/stores/useMathGame';
import MathProblem from './MathProblem';
import GameSquare from './GameSquare';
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

  // Create an expanded array of answers to ensure no duplicates appear in the UI
  // We need 8 unique values for the 8 squares around the center
  const expandedAnswers = useMemo(() => {
    // First, add the 4 existing answers (including the correct one)
    const result = [...answers];
    
    // Make sure we have enough unique answers for all 8 positions
    // Generate 4 more unique values that are different from our answers
    while (result.length < 8) {
      const variation = Math.floor(Math.random() * 5) + 1;
      const baseValue = answers[result.length % 4]; // Use each answer as a base
      
      // Generate a new value with some variation
      let newValue = baseValue + (Math.random() > 0.5 ? variation : -variation);
      
      // Make sure it's a valid positive number
      newValue = Math.max(0, newValue);
      
      // Only add if it's not already in our array
      if (!result.includes(newValue)) {
        result.push(newValue);
      }
    }
    
    // Shuffle the expanded array to distribute values randomly
    return result.sort(() => Math.random() - 0.5);
  }, [answers]);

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
              
              // Get the position in the expandedAnswers array (0-7)
              // For positions 0-3 and 5-8 (skipping the center at 4)
              const squarePosition = index > 4 ? index - 1 : index;
              
              // Map to original answers array for click handling
              // We need to find if this expanded answer matches one of the original ones
              const expandedValue = expandedAnswers[squarePosition];
              
              // Find the index in the original answers array, defaulting to 0 if not found
              let originalIndex = answers.findIndex(a => a === expandedValue);
              if (originalIndex === -1) {
                // If we can't find it in the original answers (it's one of our new unique values),
                // we'll just use a random valid index since clicking on these should be wrong anyway
                originalIndex = Math.floor(Math.random() * answers.length);
                
                // Make sure it's not accidentally the correct answer
                if (answers[originalIndex] === problem.correctAnswer) {
                  originalIndex = (originalIndex + 1) % answers.length;
                }
              }
              
              return (
                <GameSquare
                  key={`square-${index}`}
                  color={colors[index]}
                  value={expandedValue} 
                  onClick={() => handleAnswerSelect(originalIndex)}
                  isSelected={selectedIndex === originalIndex && answers[originalIndex] === expandedValue}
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
