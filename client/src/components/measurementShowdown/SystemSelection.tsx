import React, { useEffect } from 'react';
import { MeasurementSystem, useMeasurementShowdown } from '@/lib/stores/useMeasurementShowdown';
import { useAudioStore } from '@/lib/stores/useAudioStore';
import { useLanguage } from '@/lib/i18n/LanguageContext';

const SystemSelection: React.FC = () => {
  const { selectSystem } = useMeasurementShowdown();
  const { playHitSound, initializeAudio } = useAudioStore();
  const { t } = useLanguage();
  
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
        {t('metricSystemChoice')}
      </h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <button
          onClick={() => handleSystemSelect('metric')}
          className="bg-gradient-to-r from-green-500 to-blue-500 text-white p-6 rounded-lg shadow-md hover:shadow-lg transform hover:scale-105 transition-all"
        >
          <h3 className="text-xl font-bold mb-2">{t('metricSystem')}</h3>
          <div className="flex flex-col space-y-2 text-sm mb-3">
            <div>{t('metricLength')}</div>
            <div>{t('metricWeight')}</div>
            <div>{t('metricVolume')}</div>
          </div>
          <p className="text-green-100 text-xs">{t('metricUsage')}</p>
        </button>
        
        <button
          onClick={() => handleSystemSelect('imperial')}
          className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white p-6 rounded-lg shadow-md hover:shadow-lg transform hover:scale-105 transition-all"
        >
          <h3 className="text-xl font-bold mb-2">{t('imperialSystem')}</h3>
          <div className="flex flex-col space-y-2 text-sm mb-3">
            <div>{t('imperialLength')}</div>
            <div>{t('imperialWeight')}</div>
            <div>{t('imperialVolume')}</div>
          </div>
          <p className="text-purple-100 text-xs">{t('imperialUsage')}</p>
        </button>
      </div>
      
      <div className="text-center text-gray-600 text-sm">
        <p>
          {t('measurementRounds')}
        </p>
      </div>
    </div>
  );
};

export default SystemSelection;