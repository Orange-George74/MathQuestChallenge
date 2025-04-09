import React from 'react';
import { useMathGame, type GameResult } from '@/lib/stores/useMathGame';

// Define the 5 games in the series
const GAME_TYPES = [
  { id: 'colorful', name: 'The Colorful Challenge', completed: true },
  { id: 'number', name: 'Number Navigator', completed: false },
  { id: 'fraction', name: 'Fraction Frenzy', completed: false },
  { id: 'shape', name: 'Shape Shifter', completed: false },
  { id: 'word', name: 'Word Problem Wizard', completed: false }
];

const GameHistory: React.FC = () => {
  // Get actual game history from the store
  const { gameHistory } = useMathGame();
  
  // Get the total score from completed Colorful Challenge games
  const colorfulChallengeTotal = gameHistory.reduce((total, game) => total + game.score, 0);

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-center text-blue-800 mb-4">
        Your Score
      </h2>
      
      <div className="border-b-2 border-gray-200 pb-2 mb-2">
        <div className="grid grid-cols-2 gap-4">
          <div className="font-bold text-gray-700">Game</div>
          <div className="font-bold text-gray-700 text-right">Points</div>
        </div>
      </div>
      
      {/* Show all 5 games in the series */}
      {GAME_TYPES.map((gameType) => (
        <div key={gameType.id} className="border-b border-gray-200 py-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-gray-700 flex items-center">
              {gameType.id === 'colorful' && gameHistory.length > 0 ? (
                <span className="text-green-600 mr-2">✓</span>
              ) : gameType.id === 'colorful' ? (
                <span className="text-blue-500 mr-2">→</span>
              ) : (
                <span className="text-gray-300 mr-2">○</span>
              )}
              {gameType.name}
            </div>
            <div className="text-gray-700 text-right font-bold">
              {gameType.id === 'colorful' && gameHistory.length > 0 ? colorfulChallengeTotal : '-'}
            </div>
          </div>
        </div>
      ))}
      
      {/* Recent Game History Section */}
      <div className="mt-6 pt-4 border-t-2 border-gray-200">
        <h3 className="text-lg font-bold text-blue-700 mb-3">
          Recent Colorful Challenge Games
        </h3>
        
        <div className="border-b-2 border-gray-200 pb-2 mb-2">
          <div className="grid grid-cols-3 gap-2 text-sm">
            <div className="font-semibold text-gray-700">Result</div>
            <div className="font-semibold text-gray-700 text-center">C/I</div>
            <div className="font-semibold text-gray-700 text-right">Points</div>
          </div>
        </div>
        
        {gameHistory.slice(0, 3).map((game) => (
          <div key={game.id} className="border-b border-gray-200 py-1">
            <div className="grid grid-cols-3 gap-2 text-sm">
              <div className="text-gray-700 truncate" title={game.title}>
                {game.title}
              </div>
              <div className="text-gray-700 text-center">
                {game.correct}/{game.incorrect}
              </div>
              <div className="text-gray-700 text-right font-bold">
                {game.score}
              </div>
            </div>
          </div>
        ))}
        
        {/* Empty rows if needed */}
        {gameHistory.length === 0 && (
          <div className="text-gray-400 text-center py-2 italic">
            No games completed yet
          </div>
        )}
      </div>
      
      {/* Display total score summation */}
      <div className="mt-4 py-2 bg-blue-50 rounded-lg p-3">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-blue-800 font-bold">Total Series Score:</div>
          <div className="text-blue-800 font-bold text-right">
            {colorfulChallengeTotal} / 500
          </div>
        </div>
        <div className="mt-2 bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-600 h-2 rounded-full" 
            style={{ width: `${Math.min(100, (colorfulChallengeTotal / 500) * 100)}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default GameHistory;