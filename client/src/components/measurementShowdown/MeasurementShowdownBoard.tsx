import React, { useState, useEffect } from 'react';
import { useMeasurementShowdown } from '@/lib/stores/useMeasurementShowdown';
import { useAudioStore } from '@/lib/stores/useAudioStore';
import MeasurementProblemDisplay from './MeasurementProblemDisplay';
import MeasurementAnswerOption from './MeasurementAnswerOption';
import CorrectFeedback from '../ui/CorrectFeedback';
import IncorrectFeedback from '../ui/IncorrectFeedback';
import SystemSelection from './SystemSelection';
import { Button } from '../ui/button';
import { useLanguage } from '@/lib/i18n/LanguageContext';

const MeasurementShowdownBoard: React.FC = () => {
  const { 
    gamePhase,
    problem,
    answers,
    selectAnswer,
    useHelpButton,
    helpAvailable
  } = useMeasurementShowdown();
  
  const { playHitSound, playSuccessSound, initializeAudio } = useAudioStore();
  const { t } = useLanguage();
  
  // Initialize audio when component mounts
  useEffect(() => {
    initializeAudio();
  }, [initializeAudio]);
  
  // Local state to track selection and feedback
  const [selectedAnswerIndex, setSelectedAnswerIndex] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [helpUsed, setHelpUsed] = useState(false);
  const [eliminatedOptions, setEliminatedOptions] = useState<number[]>([]);
  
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
    setHelpUsed(false);
    setEliminatedOptions([]);
  }, [problem]);
  
  // Find the correct answer index
  const findCorrectAnswerIndex = (): number => {
    if (!answers || !problem || !problem.correctAnswer) return -1;
    
    for (let i = 0; i < answers.length; i++) {
      // Allow small rounding differences
      if (Math.abs(answers[i] - problem.correctAnswer) < 0.01) {
        return i;
      }
    }
    return -1;
  };
  
  // Handle using the help button
  const handleUseHelp = () => {
    try {
      if (helpUsed || !answers || answers.length === 0 || !problem) {
        return;
      }
      
      // Find correct answer index
      const correctIndex = findCorrectAnswerIndex();
      if (correctIndex === -1) {
        console.error("Could not find correct answer");
        return;
      }
      
      // Find two indices that are not the correct answer
      const incorrectIndices: number[] = [];
      const availableIndices = [0, 1, 2, 3].filter(i => i !== correctIndex);
      
      // Randomly select 2 out of the 3 incorrect answers
      while (incorrectIndices.length < 2 && availableIndices.length > 0) {
        const randomIndex = Math.floor(Math.random() * availableIndices.length);
        incorrectIndices.push(availableIndices[randomIndex]);
        availableIndices.splice(randomIndex, 1);
      }
      
      // Update state
      setHelpUsed(true);
      setEliminatedOptions(incorrectIndices);
      
      // Notify the store that help was used
      useHelpButton();
      
      // Play sound
      playHitSound();
      
    } catch (error) {
      console.error("Error using help button:", error);
    }
  };

  // Handle answer selection
  const handleSelectAnswer = (index: number) => {
    try {
      if (selectedAnswerIndex !== null) return; // Prevent multiple selections
      if (eliminatedOptions.includes(index)) return; // Can't select eliminated options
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
          selectAnswer(correct, helpUsed);
          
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
      
      {/* Help button */}
      <div className="flex justify-end mb-4">
        <Button 
          onClick={handleUseHelp}
          disabled={!helpAvailable || helpUsed}
          variant={helpUsed ? "outline" : "default"}
          size="sm"
          className={`rounded-full px-4 py-2 ${
            helpUsed 
              ? "bg-gray-100 text-gray-500 border-gray-300 cursor-not-allowed" 
              : "bg-purple-600 text-white hover:bg-purple-700 transform hover:scale-105 transition-all shadow-md"
          }`}
        >
          <span role="img" aria-label="help" className="mr-1 text-lg">
            {helpUsed ? "🔍" : "✨"}
          </span>
          {helpUsed ? "Help Used" : "Magic Help! (5 pts)"}
        </Button>
      </div>
      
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
            className={eliminatedOptions.includes(index) ? "opacity-30 cursor-not-allowed" : ""}
          />
        ))}
      </div>
    </div>
  );
};

export default MeasurementShowdownBoard;