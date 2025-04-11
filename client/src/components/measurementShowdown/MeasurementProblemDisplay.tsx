import React from 'react';
import { MeasurementProblem, MeasurementType } from '@/lib/stores/useMeasurementShowdown';
import { useLanguage } from '@/lib/i18n/LanguageContext';

interface MeasurementProblemDisplayProps {
  problem: MeasurementProblem;
}

const MeasurementProblemDisplay: React.FC<MeasurementProblemDisplayProps> = ({ problem }) => {
  const { t } = useLanguage();
  // Get the appropriate icon based on the measurement type and visual
  const getVisualIcon = () => {
    try {
      if (!problem || !problem.type || !problem.visual) {
        return '📊'; // Default fallback icon
      }
      
      const { type, visual } = problem;
      
      // Maps problem type and visual to appropriate emoji/icon
      const visualMap: Record<string, Record<string, string>> = {
        'length': {
          'ruler': '📏',
          'road': '🛣️',
          'tape': '📐',
          'map': '🗺️'
        },
        'weight': {
          'scale': '⚖️',
          'weights': '🏋️',
          'fruit': '🍎',
          'package': '📦'
        },
        'volume': {
          'cup': '☕',
          'bottle': '🍶',
          'pitcher': '🫖',
          'container': '🧪'
        }
      };
      
      return visualMap[type]?.[visual] || '📊';
    } catch (error) {
      console.error("Error getting visual icon:", error);
      return '📊'; // Fallback icon
    }
  };
  
  // Safety checks for the problem object
  if (!problem) {
    return <div>{t('loadingMeasurement')}</div>;
  }
  
  // Safe access to properties with fallbacks
  const fromValue = problem.fromValue || 0;
  const fromUnit = problem.fromUnit || '';
  const toUnit = problem.toUnit || '';
  
  return (
    <div className="flex flex-col items-center mb-6">
      <div className="text-6xl sm:text-8xl mb-4">
        {getVisualIcon()}
      </div>
      
      <div className="text-xl sm:text-2xl font-bold text-blue-800 text-center mb-3">
        {t('convert')}:
      </div>
      
      <div className="flex items-center justify-center gap-2 text-lg sm:text-2xl font-bold">
        <span className="bg-blue-100 text-blue-800 px-3 py-2 rounded-lg">
          {fromValue} {fromUnit}
        </span>
        <span className="px-2">{t('to')}</span>
        <span className="bg-green-100 text-green-800 px-3 py-2 rounded-lg">
          ? {toUnit}
        </span>
      </div>
    </div>
  );
};

export default MeasurementProblemDisplay;