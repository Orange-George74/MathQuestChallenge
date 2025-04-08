import { useMathGame } from '@/lib/stores/useMathGame';

const Scoreboard = () => {
  const { correct, incorrect, currentRound, gamePhase } = useMathGame();
  
  return (
    <div className="bg-white rounded-lg shadow-lg p-4 max-w-[500px] w-full mx-auto mt-4">
      <h2 className="text-lg font-bold text-blue-700 text-center mb-2">Scoreboard</h2>
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-green-100 text-center p-3 rounded-lg shadow-md">
          <p className="text-sm font-medium text-green-800">Correct</p>
          <p className="text-3xl font-bold text-green-700">{correct}</p>
        </div>
        
        <div className="bg-red-100 text-center p-3 rounded-lg shadow-md">
          <p className="text-sm font-medium text-red-800">Incorrect</p>
          <p className="text-3xl font-bold text-red-700">{incorrect}</p>
        </div>
      </div>
    </div>
  );
};

export default Scoreboard;
