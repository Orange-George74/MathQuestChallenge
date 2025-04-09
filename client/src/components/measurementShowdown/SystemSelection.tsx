import React, { useEffect } from 'react';
import { MeasurementSystem, useMeasurementShowdown } from '@/lib/stores/useMeasurementShowdown';
import { useAudioStore } from '@/lib/stores/useAudioStore';

const SystemSelection: React.FC = () => {
  const { selectSystem } = useMeasurementShowdown();
  const { playHitSound, initializeAudio } = useAudioStore();
  
  // Initialize audio when component mounts
  useEffect(() => {
    initializeAudio();
  }, [initializeAudio]);
  
  const handleSystemSelect = (system: MeasurementSystem) => {
    try {
      // Play sound effect (with error handling)
      try {
        playHitSound();
      } catch (soundError) {
        console.error("Error playing sound:", soundError);
      }
      
      // Select the measurement system (using the store function)
      if (system !== 'metric' && system !== 'imperial') {
        console.error(`Invalid system: ${system}, defaulting to metric`);
        system = 'metric';
      }
      
      console.log(`Selecting measurement system: ${system}`);
      selectSystem(system);
    } catch (error) {
      console.error("Error in handleSystemSelect:", error);
      
      // Direct store update as fallback
      useMeasurementShowdown.setState({
        selectedSystem: system,
        gamePhase: 'playing',
        currentRound: 1,
        correct: 0,
        incorrect: 0,
        score: 0
      });
    }
  };
  
  return (
    <div className="bg-white/90 rounded-xl p-4 sm:p-6 shadow-lg mb-4">
      <h2 className="text-xl sm:text-2xl font-bold text-blue-800 mb-4 text-center">
        Choose Your Measurement System
      </h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <button
          onClick={() => handleSystemSelect('metric')}
          className="bg-gradient-to-r from-green-500 to-blue-500 text-white p-6 rounded-lg shadow-md hover:shadow-lg transform hover:scale-105 transition-all"
        >
          <h3 className="text-xl font-bold mb-2">Metric System</h3>
          <div className="flex flex-col space-y-2 text-sm mb-3">
            <div>Length: km, m, cm</div>
            <div>Weight: t, kg, g</div>
            <div>Volume: L, dL</div>
          </div>
          <p className="text-green-100 text-xs">Used in most countries worldwide</p>
        </button>
        
        <button
          onClick={() => handleSystemSelect('imperial')}
          className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white p-6 rounded-lg shadow-md hover:shadow-lg transform hover:scale-105 transition-all"
        >
          <h3 className="text-xl font-bold mb-2">Imperial System</h3>
          <div className="flex flex-col space-y-2 text-sm mb-3">
            <div>Length: yd, ft, in</div>
            <div>Weight: lb, oz</div>
            <div>Volume: gal, qt</div>
          </div>
          <p className="text-purple-100 text-xs">Used in the United States</p>
        </button>
      </div>
      
      <div className="text-center text-gray-600 text-sm">
        <p>
          Each game consists of 10 rounds of measurement conversions:<br />
          5 length problems, 3 weight problems, and 2 volume problems
        </p>
      </div>
    </div>
  );
};

export default SystemSelection;