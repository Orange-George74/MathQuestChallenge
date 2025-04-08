import { useMathGame } from '@/lib/stores/useMathGame';

const Scoreboard = () => {
  const { correct, incorrect, currentRound, gamePhase } = useMathGame();
  
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-purple-700 mb-4">Scoreboard</h2>
      
      <div className="space-y-4">
        <div>
          <p className="text-lg text-gray-600">Round</p>
          <p className="text-3xl font-bold text-indigo-600">{currentRound} / 10</p>
        </div>
        
        <div className="flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-500">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
          <div>
            <p className="text-lg text-gray-600">Correct</p>
            <p className="text-3xl font-bold text-green-600">{correct}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-500">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="15" y1="9" x2="9" y2="15"></line>
            <line x1="9" y1="9" x2="15" y2="15"></line>
          </svg>
          <div>
            <p className="text-lg text-gray-600">Incorrect</p>
            <p className="text-3xl font-bold text-red-600">{incorrect}</p>
          </div>
        </div>
        
        {gamePhase === 'playing' && (
          <div className="mt-6">
            <p className="text-sm text-gray-500">
              Choose the correct answer from the squares surrounding the math problem.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Scoreboard;
