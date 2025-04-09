import { useEffect } from "react";
import { useAudioStore } from "./lib/stores/useAudioStore";
import { useMathGame } from "./lib/stores/useMathGame";
import GameBoard from "./components/game/GameBoard";
import Scoreboard from "./components/game/Scoreboard";
import GameOver from "./components/game/GameOver";
import GameHistory from "./components/game/GameHistory";

function App() {
  const { gamePhase, startGame } = useMathGame();
  const { initializeAudio, toggleMute, isMuted } = useAudioStore();

  // Initialize audio when component mounts
  useEffect(() => {
    initializeAudio();
  }, [initializeAudio]);

  // Log the current game phase to debug
  console.log("Current game phase:", gamePhase);
  
  return (
    <div className="min-h-screen w-full bg-[#aa7c59] overflow-y-auto overflow-x-hidden flex flex-col" style={{ 
      backgroundColor: '#aa7c59', 
      backgroundImage: 'url("https://www.transparenttextures.com/patterns/wood-pattern.png")',
    }}>
      <div className="flex-1 p-3 sm:p-4 pb-8 sm:pb-12">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-2">
          <div className="text-center sm:text-left">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-blue-800 font-nunito">
              MathQuest: The Colorful Challenge <span className="text-orange-500 text-lg sm:text-2xl">1/5</span>
            </h1>
            <p className="text-orange-500 font-bold text-lg sm:text-xl">Orange Web3 Classroom</p>
          </div>
          <button
            onClick={toggleMute}
            className="p-2 sm:p-3 rounded-full bg-purple-200/90 hover:bg-purple-300/90 transition-colors shadow-md"
            aria-label={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 5L6 9H2v6h4l5 4V5z"></path>
                <line x1="23" y1="9" x2="17" y2="15"></line>
                <line x1="17" y1="9" x2="23" y2="15"></line>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
              </svg>
            )}
          </button>
        </div>

        <main className="flex flex-col lg:flex-row gap-4 items-start">
          {gamePhase === 'ended' ? (
            <GameOver />
          ) : (
            <>
              <div className="flex-grow flex flex-col gap-4 w-full max-w-2xl mx-auto">
                {gamePhase === 'ready' ? (
                  <div className="bg-white/90 rounded-xl p-4 sm:p-6 shadow-lg mb-4">
                    <h2 className="text-xl sm:text-2xl font-bold text-blue-800 mb-3 sm:mb-4 text-center">
                      Ready to start your math adventure?
                    </h2>
                    <p className="text-base sm:text-lg text-gray-700 mb-4 sm:mb-6 text-center">
                      Press the START GAME button below to begin!
                    </p>
                    <button
                      onClick={startGame}
                      className="w-full py-3 sm:py-4 px-4 sm:px-6 rounded-lg bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold text-lg sm:text-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
                    >
                      START GAME
                    </button>
                  </div>
                ) : (
                  <GameBoard />
                )}

                <Scoreboard />
                
                {/* Make "How to Play" section more prominent */}
                {gamePhase === 'ready' && (
                  <div className="bg-white/90 rounded-xl p-4 sm:p-6 shadow-lg mt-4 border-2 border-blue-300">
                    <h2 className="text-lg sm:text-xl font-bold text-blue-800 mb-3 sm:mb-4 text-center">How to Play</h2>
                    <p className="text-sm sm:text-base text-gray-700 mb-3 sm:mb-4">
                      Solve the math problem in the blue square by clicking on the correct answer.
                      Find answers in the colored squares around the problem.
                    </p>
                    <ul className="list-disc pl-5 text-gray-700 space-y-1 text-sm sm:text-base">
                      <li>Problems 1-2: Addition</li>
                      <li>Problems 3-4: Subtraction</li>
                      <li>Problems 5-6: Multiplication</li>
                      <li>Problems 7-8: Division</li>
                      <li>Problems 9-10: Combined operations</li>
                    </ul>
                  </div>
                )}
              </div>
              
              <div className="lg:w-72 w-full mt-4 lg:mt-0">
                <GameHistory />
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
