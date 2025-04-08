import { useMathGame } from '@/lib/stores/useMathGame';

const Scoreboard = () => {
  const { correct, incorrect, currentRound, gamePhase } = useMathGame();
  
  return (
    <div className="bg-white rounded-lg shadow-lg px-6 py-3 max-w-[500px] mx-auto mt-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div>
            <p className="text-base font-medium text-gray-700">Correct: {correct}</p>
          </div>
          
          <div>
            <p className="text-base font-medium text-gray-700">Round: {currentRound}/10</p>
          </div>
        </div>
        
        <div>
          <p className="text-base font-medium text-gray-700">Incorrect: {incorrect}</p>
        </div>
      </div>
      
      {gamePhase === 'playing' && (
        <div className="mt-2 hidden">
          <p className="text-sm text-gray-500">
            Choose the correct answer from the squares surrounding the math problem.
          </p>
        </div>
      )}
    </div>
  );
};

export default Scoreboard;
