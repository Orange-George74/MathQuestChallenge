import React from 'react';
import { useMathGame, type GameResult } from '@/lib/stores/useMathGame';

const GameHistory: React.FC = () => {
  // Get actual game history from the store
  const { gameHistory } = useMathGame();

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-center text-blue-800 mb-4">
        Game Scoreboard
      </h2>
      
      <div className="border-b-2 border-gray-200 pb-2 mb-2">
        <div className="grid grid-cols-3 gap-4">
          <div className="font-bold text-gray-700">Game</div>
          <div className="font-bold text-gray-700 text-center">C/I</div>
          <div className="font-bold text-gray-700 text-right">Points</div>
        </div>
      </div>
      
      {gameHistory.map((game) => (
        <div key={game.id} className="border-b border-gray-200 py-2">
          <div className="grid grid-cols-3 gap-4">
            <div className="text-gray-700">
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
      
      {/* Empty rows for visual consistency */}
      {Array.from({ length: Math.max(0, 5 - gameHistory.length) }).map((_, index) => (
        <div key={`empty-${index}`} className="border-b border-gray-200 py-2">
          <div className="grid grid-cols-3 gap-4">
            <div className="text-gray-300">-</div>
            <div className="text-gray-300 text-center">-</div>
            <div className="text-gray-300 text-right">-</div>
          </div>
        </div>
      ))}
      
      {/* Display total score if there are any games */}
      {gameHistory.length > 0 && (
        <div className="mt-4 py-2 bg-blue-50 rounded-lg p-3">
          <div className="grid grid-cols-3 gap-4">
            <div className="col-span-2 text-blue-800 font-bold">Total Score:</div>
            <div className="text-blue-800 font-bold text-right">
              {gameHistory.reduce((total, game) => total + game.score, 0)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GameHistory;