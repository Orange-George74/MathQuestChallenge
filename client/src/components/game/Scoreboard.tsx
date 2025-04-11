import { useMathGame } from '@/lib/stores/useMathGame';
import { useLanguage } from '@/lib/i18n/LanguageContext';

const Scoreboard = () => {
  const { correct, incorrect, currentRound, gamePhase } = useMathGame();
  const { t } = useLanguage();
  
  return (
    <div className="bg-white/90 rounded-xl shadow-lg overflow-hidden">
      <div className="bg-blue-600 p-2">
        <h2 className="text-lg font-bold text-white text-center">{t('scoreboard')}</h2>
      </div>
      <div className="p-2 sm:p-3">
        <div className="grid grid-cols-2 gap-2 sm:gap-4">
          <div className="bg-green-100 text-center p-2 rounded-lg">
            <div className="text-xs sm:text-sm text-green-800 font-medium">{t('correct')}</div>
            <div className="text-2xl sm:text-3xl font-bold text-green-700">{correct}</div>
          </div>
          <div className="bg-red-100 text-center p-2 rounded-lg">
            <div className="text-xs sm:text-sm text-red-800 font-medium">{t('incorrect')}</div>
            <div className="text-2xl sm:text-3xl font-bold text-red-700">{incorrect}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Scoreboard;
