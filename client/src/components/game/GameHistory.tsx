import React from 'react';

interface GameResult {
  id: number;
  score: string; // Format: "correct/incorrect"
}

const GameHistory: React.FC = () => {
  // In a real application, this would be fetched from a database or localStorage
  const recentGames: GameResult[] = [
    { id: 1, score: '10/0' },
    { id: 2, score: '10/7' },
    { id: 3, score: '10/5' },
    { id: 4, score: '10/3' },
  ];

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-center text-blue-800 mb-4">
        Your Last 10 Games
      </h2>
      
      <div className="border-b-2 border-gray-200 pb-2 mb-2">
        <div className="grid grid-cols-2 gap-4">
          <div className="font-bold text-gray-700">Game</div>
          <div className="font-bold text-gray-700 text-right">Score (C/I)</div>
        </div>
      </div>
      
      {recentGames.map((game) => (
        <div key={game.id} className="border-b border-gray-200 py-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-gray-700">{game.id}</div>
            <div className="text-gray-700 text-right">{game.score}</div>
          </div>
        </div>
      ))}
      
      {/* Empty rows for visual consistency */}
      {Array.from({ length: Math.max(0, 10 - recentGames.length) }).map((_, index) => (
        <div key={`empty-${index}`} className="border-b border-gray-200 py-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-gray-300">-</div>
            <div className="text-gray-300 text-right">-</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default GameHistory;