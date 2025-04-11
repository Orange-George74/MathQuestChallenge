import React from 'react';
import { useChallengeMania } from '@/lib/stores/useChallengeMania';
import CardDeck from './CardDeck';
import OperationDisplay from './OperationDisplay';
import Timer from './Timer';
import { useLanguage } from '@/lib/i18n/LanguageContext';

const ChallengeManiaBoardv: React.FC = () => {
  const { currentRound } = useChallengeMania();
  const { t } = useLanguage();
  
  return (
    <div className="bg-white/90 rounded-xl p-4 sm:p-6 shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl sm:text-2xl font-bold text-blue-800">
          {t('round')} {currentRound} {t('of')} 10
        </h2>
        <Timer />
      </div>
      
      <div className="flex flex-col lg:flex-row gap-6 items-center">
        {/* Left side - card deck */}
        <div className="w-full lg:w-3/4">
          <CardDeck />
        </div>
        
        {/* Right side - operation display */}
        <div className="w-full lg:w-1/4 flex justify-center">
          <OperationDisplay />
        </div>
      </div>
      
      <div className="mt-4 text-center text-gray-700">
        <p>{t('selectTwoCards')}</p>
      </div>
    </div>
  );
};

export default ChallengeManiaBoardv;