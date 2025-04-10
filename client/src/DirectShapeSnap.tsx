import React, { useEffect } from 'react';
import { useShapeSnap } from './lib/stores/useShapeSnap';
import ShapeSnapBoard from './components/shapeSnap/ShapeSnapBoard';
import ShapeSnapOver from './components/shapeSnap/ShapeSnapOver';
import ShapeSnapScoreboard from './components/shapeSnap/ShapeSnapScoreboard';
import { useAudioStore } from './lib/stores/useAudioStore';

/**
 * A standalone component to directly test the ShapeSnap game
 */
const DirectShapeSnap: React.FC = () => {
  const { gamePhase, startGame, restartGame } = useShapeSnap();
  const { initializeAudio, playBackgroundMusic, toggleMute, isMuted } = useAudioStore();

  // Initialize audio system on component mount
  useEffect(() => {
    initializeAudio();
    // Start the game automatically
    if (gamePhase === 'ready') {
      startGame();
    }
  }, []);

  // Handle game completion
  const handleGameCompletion = () => {
    restartGame();
    // Auto-restart the game
    setTimeout(() => {
      startGame();
    }, 500);
  };

  return (
    <div className="min-h-screen w-full overflow-y-auto overflow-x-hidden bg-[#aa7c59]" style={{ 
      backgroundImage: 'url("https://www.transparenttextures.com/patterns/wood-pattern.png")',
    }}>
      <div className="container mx-auto p-4">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-3xl font-bold text-blue-800">
            ShapeSnap Game Test
          </h1>
          <button
            onClick={toggleMute}
            className="p-3 rounded-full bg-purple-200 hover:bg-purple-300 transition-colors"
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

        <div className="mb-4">
          {gamePhase === 'playing' && (
            <div className="flex flex-col gap-4">
              <ShapeSnapBoard />
              <ShapeSnapScoreboard />
            </div>
          )}

          {gamePhase === 'ended' && (
            <ShapeSnapOver onContinue={handleGameCompletion} />
          )}

          {gamePhase === 'ready' && (
            <div className="bg-white/90 rounded-xl p-6 shadow-lg">
              <h2 className="text-2xl font-bold text-blue-800 mb-4 text-center">
                Ready to start Shape Snap?
              </h2>
              <p className="text-lg text-gray-700 mb-6 text-center">
                This is a direct test of the ShapeSnap game. Press START to begin!
              </p>
              <button
                onClick={() => {
                  playBackgroundMusic();
                  startGame();
                }}
                className="w-full py-4 px-6 rounded-lg bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold text-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
              >
                START GAME
              </button>
            </div>
          )}
        </div>
        
        <div className="text-center mt-8">
          <button 
            onClick={restartGame}
            className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded shadow"
          >
            Reset Game
          </button>
        </div>
      </div>
    </div>
  );
};

export default DirectShapeSnap;