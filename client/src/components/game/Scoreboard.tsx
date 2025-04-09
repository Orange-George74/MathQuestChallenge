import { useMathGame } from '@/lib/stores/useMathGame';

const Scoreboard = () => {
  const { correct, incorrect, currentRound, gamePhase } = useMathGame();
  
  return (
    <div className="bg-white/90 rounded-xl shadow-lg overflow-hidden w-full max-w-lg mx-auto">
      <div className="bg-blue-600 p-2">
        <h2 className="text-lg font-bold text-white text-center">Scoreboard</h2>
      </div>
      <div className="p-3">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-green-100 text-center p-2 sm:p-3 rounded-lg">
            <div className="text-sm text-green-800 font-medium">Correct</div>
            <div className="text-2xl sm:text-3xl font-bold text-green-700">{correct}</div>
          </div>
          <div className="bg-red-100 text-center p-2 sm:p-3 rounded-lg">
            <div className="text-sm text-red-800 font-medium">Incorrect</div>
            <div className="text-2xl sm:text-3xl font-bold text-red-700">{incorrect}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Scoreboard;
