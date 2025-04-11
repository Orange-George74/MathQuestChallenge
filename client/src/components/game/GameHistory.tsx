import React from 'react';
import { useMathGame } from '@/lib/stores/useMathGame';
import { useChallengeMania } from '@/lib/stores/useChallengeMania';
import { useMeasurementShowdown } from '@/lib/stores/useMeasurementShowdown';
import { useShapeSnap } from '@/lib/stores/useShapeSnap';
import { useMathQuest } from '@/lib/stores/useMathQuest';
import { useGameSelector } from '@/lib/stores/useGameSelector';
import { useLanguage } from '@/lib/i18n/LanguageContext';

// Define the 5 games in the series - names will be translated
const GAME_TYPES = [
  { id: 'colorful', nameKey: 'colorfulChallenge', completed: true },
  { id: 'mania', nameKey: 'challengeMania', completed: true },
  { id: 'measurement', nameKey: 'measurementShowdown', completed: false },
  { id: 'shape', nameKey: 'shapeSnap', completed: false },
  { id: 'mathQuest', nameKey: 'mathQuest', completed: false }
];

const GameHistory: React.FC = () => {
  // Get current active game
  const { activeGame } = useGameSelector();
  const { t } = useLanguage();
  
  // Get phase from current game to detect game state
  const { gamePhase: colorfulPhase } = useMathGame();
  const { gamePhase: maniaPhase } = useChallengeMania();
  const { gamePhase: measurementPhase } = useMeasurementShowdown();
  const { gamePhase: shapeSnapPhase } = useShapeSnap();
  const { gamePhase: mathQuestPhase } = useMathQuest();
  
  // Get history from all games
  const { gameHistory: colorfulHistory } = useMathGame();
  const { gameHistory: maniaHistory } = useChallengeMania();
  const { gameHistory: measurementHistory } = useMeasurementShowdown();
  const { gameHistory: shapeSnapHistory } = useShapeSnap();
  const { gameHistory: mathQuestHistory } = useMathQuest();
  
  // Get the appropriate score based on active game
  const latestScore = activeGame === 'colorfulChallenge'
    ? (colorfulHistory.length > 0 ? colorfulHistory[0].score : 0)
    : activeGame === 'challengeMania'
    ? (maniaHistory.length > 0 ? maniaHistory[0].score : 0)
    : activeGame === 'measurementShowdown'
    ? (measurementHistory.length > 0 ? measurementHistory[0].score : 0)
    : activeGame === 'shapeSnap'
    ? (shapeSnapHistory.length > 0 ? shapeSnapHistory[0].score : 0)
    : (mathQuestHistory.length > 0 ? mathQuestHistory[0].score : 0);
    
  // Calculate total score (sum of all games)
  const colorfulScore = colorfulHistory.length > 0 ? colorfulHistory[0].score : 0;
  const maniaScore = maniaHistory.length > 0 ? maniaHistory[0].score : 0;
  const measurementScore = measurementHistory.length > 0 ? measurementHistory[0].score : 0;
  const shapeSnapScore = shapeSnapHistory.length > 0 ? shapeSnapHistory[0].score : 0;
  const mathQuestScore = mathQuestHistory.length > 0 ? mathQuestHistory[0].score : 0;
  const totalScore = colorfulScore + maniaScore + measurementScore + shapeSnapScore + mathQuestScore;
  
  // Check if all games have been completed
  const allGamesCompleted = colorfulHistory.length > 0 && 
                           maniaHistory.length > 0 && 
                           measurementHistory.length > 0 && 
                           shapeSnapHistory.length > 0 && 
                           mathQuestHistory.length > 0;

  return (
    <div className="bg-white rounded-lg shadow-lg p-3 sm:p-6">
      <h2 className="text-xl sm:text-2xl font-bold text-center text-blue-800 mb-3 sm:mb-4">
        {t('yourScore')}
      </h2>
      
      <div className="border-b-2 border-gray-200 pb-2 mb-2">
        <div className="grid grid-cols-2 gap-2 sm:gap-4">
          <div className="font-bold text-gray-700 text-sm sm:text-base">{t('game')}</div>
          <div className="font-bold text-gray-700 text-right text-sm sm:text-base">{t('points')}</div>
        </div>
      </div>
      
      {/* Show all 5 games in the series */}
      {GAME_TYPES.map((gameType) => (
        <div key={gameType.id} className="border-b border-gray-200 py-1 sm:py-2">
          <div className="grid grid-cols-2 gap-2 sm:gap-4">
            <div className="text-gray-700 flex items-center text-sm sm:text-base">
              {/* Current active game gets blue arrow */}
              {(gameType.id === 'colorful' && activeGame === 'colorfulChallenge') || 
               (gameType.id === 'mania' && activeGame === 'challengeMania') ||
               (gameType.id === 'measurement' && activeGame === 'measurementShowdown') ||
               (gameType.id === 'shape' && activeGame === 'shapeSnap') ||
               (gameType.id === 'mathQuest' && activeGame === 'mathQuest') ? (
                <span className="text-blue-500 mr-1 sm:mr-2">→</span>
              ) : /* Completed games get green checkmark */
              (gameType.id === 'colorful' && colorfulHistory.length > 0) ||
              (gameType.id === 'mania' && maniaHistory.length > 0) ||
              (gameType.id === 'measurement' && measurementHistory.length > 0) ||
              (gameType.id === 'shape' && shapeSnapHistory.length > 0) ||
              (gameType.id === 'mathQuest' && mathQuestHistory.length > 0) ? (
                <span className="text-green-600 mr-1 sm:mr-2">✓</span>
              ) : (
                <span className="text-gray-300 mr-1 sm:mr-2">○</span>
              )}
              {t(gameType.nameKey)}
            </div>
            <div className="text-gray-700 text-right font-bold text-sm sm:text-base">
              {gameType.id === 'colorful' && colorfulHistory.length > 0 ? 
                colorfulHistory[0].score : 
               gameType.id === 'mania' && maniaHistory.length > 0 ? 
                maniaHistory[0].score :
               gameType.id === 'measurement' && measurementHistory.length > 0 ?
                measurementHistory[0].score :
               gameType.id === 'shape' && shapeSnapHistory.length > 0 ?
                shapeSnapHistory[0].score :
               gameType.id === 'mathQuest' && mathQuestHistory.length > 0 ?
                mathQuestHistory[0].score :
                '-'}
            </div>
          </div>
        </div>
      ))}
      
      {/* Display total score summation */}
      <div className="mt-6 sm:mt-8 py-2 bg-blue-50 rounded-lg p-2 sm:p-3">
        <div className="grid grid-cols-2 gap-2 sm:gap-4">
          <div className="text-blue-800 font-bold text-sm sm:text-base">{t('totalScore')}</div>
          <div className="text-blue-800 font-bold text-right text-sm sm:text-base">
            {totalScore} / 500
          </div>
        </div>
        <div className="mt-1 sm:mt-2 bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-600 h-2 rounded-full" 
            style={{ width: `${Math.min(100, (totalScore / 500) * 100)}%` }}
          ></div>
        </div>
        
        {/* Show congratulatory message when all games are completed but hide during ready phase */}
        {allGamesCompleted && 
         // Only show when no game is in ready phase
         colorfulPhase !== 'ready' &&
         maniaPhase !== 'ready' &&
         measurementPhase !== 'ready' &&
         shapeSnapPhase !== 'ready' &&
         mathQuestPhase !== 'ready' &&
         (
          <div className="mt-4 text-center">
            <div className="bg-yellow-100 border-2 border-yellow-300 rounded-lg p-3">
              <h3 className="font-bold text-xl text-yellow-800 mb-2">{t('congratulations')}</h3>
              <p className="text-gray-700">
                {t('completedGames')}
              </p>
              <p className="text-gray-700 mt-2">
                {t('dedication')}
              </p>
              <button 
                onClick={() => window.location.reload()}
                className="mt-3 px-4 py-2 bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold rounded-lg shadow hover:shadow-lg"
              >
                {t('playAgain')}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GameHistory;