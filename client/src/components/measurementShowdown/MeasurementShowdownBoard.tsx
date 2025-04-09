import React, { useState, useEffect } from 'react';
import { useMeasurementShowdown } from '@/lib/stores/useMeasurementShowdown';
import MeasurementProblemDisplay from '@/components/measurementShowdown/MeasurementProblemDisplay';
import MeasurementAnswerOption from '@/components/measurementShowdown/MeasurementAnswerOption';
import IncorrectFeedback from '@/components/ui/IncorrectFeedback';
import CorrectFeedback from '@/components/ui/CorrectFeedback';
import { useAudioStore } from '@/lib/stores/useAudioStore';

const MeasurementShowdownBoard = () => {
  const { 
    gamePhase, 
    currentRound, 
    problem, 
    answers, 
    selectAnswer 
  } = useMeasurementShowdown();
  
  const { playSuccessSound, playHitSound } = useAudioStore();
  
  const [showIncorrect, setShowIncorrect] = useState(false);
  const [showCorrect, setShowCorrect] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isLastAnswerCorrect, setIsLastAnswerCorrect] = useState<boolean>(false);

  // Handle answer selection
  const handleAnswerSelect = (answer: number) => {
    if (gamePhase !== 'playing') return;
    
    const isCorrect = answer === problem.correctAnswer;
    
    // Set selection and correctness state
    setSelectedAnswer(answer);
    setIsLastAnswerCorrect(isCorrect);
    
    if (isCorrect) {
      // Play success sound and show correct feedback
      playSuccessSound();
      setShowCorrect(true);
      
      // Wait for animation then move to next question
      setTimeout(() => {
        selectAnswer(true);
        setSelectedAnswer(null);
        setIsLastAnswerCorrect(false);
        setShowCorrect(false);
      }, 1000);
    } else {
      // Play hit sound and show incorrect feedback
      playHitSound();
      setShowIncorrect(true);
      
      // Wait for animation then clear selection
      setTimeout(() => {
        setSelectedAnswer(null);
        setIsLastAnswerCorrect(false);
        setShowIncorrect(false);
        selectAnswer(false);
      }, 800);
    }
  };

  return (
    <div className="relative mx-auto">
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
          
          {/* Problem display */}
          <div className="mb-6">
            <MeasurementProblemDisplay problem={problem} />
          </div>
          
          {/* Answer options */}
          <div className="grid grid-cols-2 gap-4">
            {answers.map((answer, index) => (
              <MeasurementAnswerOption
                key={`answer-${index}`}
                value={answer}
                onClick={() => handleAnswerSelect(answer)}
                isSelected={selectedAnswer === answer}
                isCorrect={isLastAnswerCorrect && selectedAnswer === answer}
                unit={problem.toUnit}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default MeasurementShowdownBoard;