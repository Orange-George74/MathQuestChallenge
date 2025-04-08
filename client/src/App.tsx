import { useEffect } from "react";
import { useAudioStore } from "./lib/stores/useAudioStore";
import { useMathGame } from "./lib/stores/useMathGame";
import GameBoard from "./components/game/GameBoard";
import Scoreboard from "./components/game/Scoreboard";
import GameOver from "./components/game/GameOver";

function App() {
  const { gamePhase, startGame } = useMathGame();
  const { initializeAudio, toggleMute, isMuted } = useAudioStore();

  // Initialize audio when component mounts
  useEffect(() => {
    initializeAudio();
  }, [initializeAudio]);

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#aa7c59] p-4" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/wood-pattern.png")' }}>
      <div className="w-full max-w-5xl bg-white/90 rounded-xl p-6 shadow-xl">
        <header className="flex flex-col md:flex-row justify-between items-center mb-6">
          <div className="text-center md:text-left mb-4 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-bold text-blue-800 font-nunito">
              MathQuest: The Colorful Challenge
            </h1>
            <p className="text-orange-500 font-bold mt-2 text-xl">Orange Web3 Classroom</p>
          </div>
          <button
            onClick={toggleMute}
            className="p-3 rounded-full bg-purple-200 hover:bg-purple-300 transition-colors shadow-md"
            aria-label={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 5L6 9H2v6h4l5 4V5z"></path>
                <line x1="23" y1="9" x2="17" y2="15"></line>
                <line x1="17" y1="9" x2="23" y2="15"></line>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
              </svg>
            )}
          </button>
        </header>

        <main className="flex flex-col md:flex-row gap-8 items-start">
          {gamePhase === 'ended' ? (
            <GameOver />
          ) : (
            <>
              <div className="flex-grow flex flex-col gap-6">
                <GameBoard />
                <Scoreboard />
                {gamePhase === 'ready' && (
                  <>
                    <div className="mt-6 bg-white p-6 rounded-lg shadow-lg border-2 border-blue-200">
                      <h2 className="text-xl font-bold text-blue-800 mb-4">How to Play</h2>
                      <p className="text-gray-700 mb-4">
                        Solve the math problem in the blue square by clicking on the correct answer.
                        Find answers in the colored squares around the problem.
                      </p>
                      <ul className="list-disc pl-5 text-gray-700 space-y-1">
                        <li>Problems 1-2: Addition</li>
                        <li>Problems 3-4: Subtraction</li>
                        <li>Problems 5-6: Multiplication</li>
                        <li>Problems 7-8: Division</li>
                        <li>Problems 9-10: Combined operations</li>
                      </ul>
                    </div>
                    
                    <div className="mt-6">
                      <button
                        onClick={startGame}
                        className="w-full py-5 px-6 rounded-lg bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold text-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
                      >
                        START GAME
                      </button>
                    </div>
                  </>
                )}
              </div>
              <div className="w-full md:w-80">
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
                  
                  {Array.from({ length: 10 }).map((_, index) => (
                    <div key={`empty-${index}`} className="border-b border-gray-200 py-2">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-gray-300">-</div>
                        <div className="text-gray-300 text-right">-</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
