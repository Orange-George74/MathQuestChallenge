import React, { useState, useEffect } from 'react';
import { useMeasurementShowdown } from '@/lib/stores/useMeasurementShowdown';
import { useAudioStore } from '@/lib/stores/useAudioStore';
import MeasurementProblemDisplay from './MeasurementProblemDisplay';
import MeasurementAnswerOption from './MeasurementAnswerOption';
import CorrectFeedback from '../ui/CorrectFeedback';
import IncorrectFeedback from '../ui/IncorrectFeedback';
import SystemSelection from './SystemSelection';

const MeasurementShowdownBoard: React.FC = () => {
  const { 
    gamePhase,
    problem,
    answers,
    selectAnswer
  } = useMeasurementShowdown();
  
  const { playHitSound, playSuccessSound } = useAudioStore();
  
  // Local state to track selection and feedback
  const [selectedAnswerIndex, setSelectedAnswerIndex] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Handle initial loading after system selection
  useEffect(() => {
    if (gamePhase === 'playing' && answers.length === 0) {
      setIsLoading(true);
    } else {
      setIsLoading(false);
    }
  }, [gamePhase, answers]);
  
  // Reset local state when a new problem is presented
  useEffect(() => {
    setSelectedAnswerIndex(null);
    setIsCorrect(null);
    setShowFeedback(false);
  }, [problem]);
  
  // Handle answer selection
  const handleSelectAnswer = (index: number) => {
    try {
      if (selectedAnswerIndex !== null) return; // Prevent multiple selections
      if (!answers || answers.length === 0 || !problem) {
        console.error("Cannot select answer: answers or problem not available");
        return;
      }
      
      // Safely access the values with error handling
      const selectedValue = answers[index];
      if (selectedValue === undefined) {
        console.error(`Selected answer at index ${index} is undefined`);
        return;
      }
      
      const correctAnswer = problem.correctAnswer || 0;
      const correct = Math.abs(selectedValue - correctAnswer) < 0.01; // Allow small rounding differences
      
      setSelectedAnswerIndex(index);
      setIsCorrect(correct);
      setShowFeedback(true);
      
      // Play appropriate sound
      if (correct) {
        playSuccessSound();
      } else {
        playHitSound();
      }
      
      // After a delay, update the game state and proceed
      // Use a try/catch inside the timeout to prevent crashes
      setTimeout(() => {
        try {
          console.log(`Sending answer feedback to game state: ${correct ? 'correct' : 'incorrect'}`);
          selectAnswer(correct);
          
          // Only clear the feedback and selection if it was correct
          // For incorrect answers, we need to reset the UI so user can try again
          if (correct) {
            // For correct answers, the new problem will be loaded and the
            // useEffect hook will reset the UI
            setShowFeedback(false);
          } else {
            // For incorrect answers, we need to reset the UI manually
            // After a short delay to show the feedback
            setTimeout(() => {
              setSelectedAnswerIndex(null);
              setIsCorrect(null);
              setShowFeedback(false);
            }, 600);
          }
        } catch (error) {
          console.error("Error updating game after answer selection:", error);
          // Reset UI state on error
          setSelectedAnswerIndex(null);
          setIsCorrect(null);
          setShowFeedback(false);
        }
      }, 1500);
    } catch (error) {
      console.error("Error in handleSelectAnswer:", error);
    }
  };
  
  // Show system selection screen if in that phase
  if (gamePhase === 'unit-selection') {
    return <SystemSelection />;
  }
  
  // Show loading state while generating problem
  if (isLoading || answers.length === 0) {
    return (
      <div className="bg-white/90 rounded-xl p-4 sm:p-6 shadow-lg mb-4 flex flex-col items-center justify-center">
        <div className="animate-pulse flex flex-col items-center space-y-4">
          <div className="text-5xl mb-4">🔄</div>
          <div className="h-6 bg-blue-200 rounded w-3/4"></div>
          <div className="h-4 bg-blue-100 rounded w-1/2"></div>
          <div className="grid grid-cols-2 gap-4 w-full mt-4">
            <div className="h-12 bg-gray-200 rounded"></div>
            <div className="h-12 bg-gray-200 rounded"></div>
            <div className="h-12 bg-gray-200 rounded"></div>
            <div className="h-12 bg-gray-200 rounded"></div>
          </div>
          <div className="text-blue-600 font-medium">Loading your measurement challenge...</div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="bg-white/90 rounded-xl p-4 sm:p-6 shadow-lg mb-4 relative overflow-hidden">
      {/* Visual feedback overlays */}
      {showFeedback && isCorrect && <CorrectFeedback />}
      {showFeedback && !isCorrect && <IncorrectFeedback />}
      
      {/* Problem display */}
      <MeasurementProblemDisplay problem={problem} />
      
      {/* Answer options */}
      <div className="grid grid-cols-2 gap-3">
        {Array.isArray(answers) && answers.length > 0 && problem && answers.map((value, index) => (
          <MeasurementAnswerOption
            key={index}
            value={value}
            unit={problem.toUnit || ''}
            onClick={() => handleSelectAnswer(index)}
            isSelected={selectedAnswerIndex === index}
            isCorrect={selectedAnswerIndex === index && isCorrect !== null ? (isCorrect === true) : undefined}
          />
        ))}
      </div>
    </div>
  );
};

export default MeasurementShowdownBoard;