import React from 'react';
import { useChallengeMania } from '@/lib/stores/useChallengeMania';

const ChallengeManiaScoreboard: React.FC = () => {
  const { currentRound, correct, incorrect, selectedCards, cards } = useChallengeMania();
  
  // Get the selected card values
  const selectedValues = selectedCards.map(id => {
    const card = cards.find(c => c.id === id);
    return card ? card.value : null;
  }).filter(Boolean); // Remove null values
  
  return (
    <div className="bg-white/90 rounded-xl p-4 sm:p-6 shadow-lg">
      <h2 className="text-lg sm:text-xl font-bold text-blue-800 mb-3">Current Score</h2>
      
      <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-4">
        <div className="bg-green-100 p-3 rounded-lg text-center">
          <div className="text-green-800 font-bold mb-1">Correct</div>
          <div className="text-3xl font-bold text-green-600">{correct}</div>
        </div>
        
        <div className="bg-red-100 p-3 rounded-lg text-center">
          <div className="text-red-800 font-bold mb-1">Incorrect</div>
          <div className="text-3xl font-bold text-red-500">{incorrect}</div>
        </div>
      </div>
      
      <div className="mt-3">
        <div className="text-sm font-medium text-gray-700 mb-1">Round Progress</div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div 
            className="bg-blue-600 h-2.5 rounded-full" 
            style={{ width: `${(currentRound / 10) * 100}%` }}
          ></div>
        </div>
        <div className="text-xs text-gray-500 text-right mt-1">
          {currentRound} of 10
        </div>
      </div>
      
      <div className="mt-4">
        <div className="text-sm font-medium text-gray-700 mb-1">Selected Cards</div>
        <div className="flex justify-center space-x-3">
          {selectedValues.length > 0 ? (
            selectedValues.map((value, index) => (
              <div 
                key={index}
                className="w-12 h-12 bg-blue-500 text-white rounded-lg flex items-center justify-center font-bold text-xl"
              >
                {value}
              </div>
            ))
          ) : (
            <div className="text-gray-500 italic">No cards selected</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChallengeManiaScoreboard;