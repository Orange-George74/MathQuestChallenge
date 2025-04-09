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
  
  // Reset local state when a new problem is presented
  useEffect(() => {
    setSelectedAnswerIndex(null);
    setIsCorrect(null);
    setShowFeedback(false);
  }, [problem]);
  
  // Handle answer selection
  const handleSelectAnswer = (index: number) => {
    if (selectedAnswerIndex !== null) return; // Prevent multiple selections
    
    const selectedValue = answers[index];
    const correct = Math.abs(selectedValue - problem.correctAnswer) < 0.01; // Allow small rounding differences
    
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
    setTimeout(() => {
      selectAnswer(correct);
      setShowFeedback(false);
    }, 1500);
  };
  
  // Show system selection screen if in that phase
  if (gamePhase === 'unit-selection') {
    return <SystemSelection />;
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
        {answers.map((value, index) => (
          <MeasurementAnswerOption
            key={index}
            value={value}
            unit={problem.toUnit}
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