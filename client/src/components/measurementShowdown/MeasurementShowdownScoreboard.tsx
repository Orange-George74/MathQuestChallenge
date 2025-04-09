import React from 'react';
import { useMeasurementShowdown } from '@/lib/stores/useMeasurementShowdown';
import { useAudioStore } from '@/lib/stores/useAudioStore';

const MeasurementShowdownScoreboard: React.FC = () => {
  const { 
    gamePhase,
    currentRound,
    correct,
    incorrect,
    score,
    selectedSystem
  } = useMeasurementShowdown();
  
  const { isMuted, toggleMute } = useAudioStore();
  
  // Don't show scoreboard during unit selection phase
  if (gamePhase === 'unit-selection' || gamePhase === 'ready') {
    return null;
  }
  
  // Determine the measurement type for the current round
  // Based on our mixed problem sequence in the useMeasurementShowdown store
  const getCurrentCategory = () => {
    // Maps to the mixed sequence we defined in the store
    const roundToCategory = {
      1: 'Length',
      2: 'Weight',
      3: 'Length',
      4: 'Volume',
      5: 'Length',
      6: 'Weight',
      7: 'Volume',
      8: 'Weight',
      9: 'Length',
      10: 'Volume'
    };
    
    // Type assertion to access the index safely
    return roundToCategory[currentRound as keyof typeof roundToCategory] || 'Mixed';
  };

  return (
    <div className="bg-white/90 rounded-xl p-4 shadow-lg">
      <h2 className="text-xl font-bold text-blue-800 border-b border-blue-200 pb-2 mb-3">
        Game Status
      </h2>
      
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-blue-50 p-3 rounded-lg">
          <div className="text-blue-800 font-bold mb-1">Round</div>
          <div className="text-2xl font-bold">{currentRound} / 10</div>
          <div className="text-sm text-blue-600 mt-1">{getCurrentCategory()} Category</div>
        </div>
        
        <div className="bg-green-50 p-3 rounded-lg">
          <div className="text-green-800 font-bold mb-1">Score</div>
          <div className="text-2xl font-bold text-green-700">{score}</div>
          <div className="text-xs text-green-600 mt-1">
            +10 correct | +5 with help
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-3 mt-3">
        <div className="flex justify-between text-sm text-gray-600 border-t border-gray-200 pt-2">
          <div>
            <span className="text-green-600 font-semibold">{correct}</span> correct
          </div>
          <div>
            <span className="text-red-600 font-semibold">{incorrect}</span> incorrect
          </div>
        </div>
        
        <div className="flex justify-between items-center text-sm text-gray-600 border-t border-gray-200 pt-2">
          <div>
            System: <span className="font-semibold">{selectedSystem === 'metric' ? 'Metric' : 'Imperial'}</span>
          </div>
          
          <button
            onClick={toggleMute}
            className="p-1.5 rounded-md bg-purple-100 hover:bg-purple-200 transition-colors shadow-sm"
            aria-label={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 5L6 9H2v6h4l5 4V5z"></path>
                <line x1="23" y1="9" x2="17" y2="15"></line>
                <line x1="17" y1="9" x2="23" y2="15"></line>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MeasurementShowdownScoreboard;