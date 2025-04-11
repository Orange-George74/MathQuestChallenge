import { useState, useEffect } from "react";
import { useAudioStore } from "./lib/stores/useAudioStore";
import { useMathGame } from "./lib/stores/useMathGame";
import { useChallengeMania } from "./lib/stores/useChallengeMania";
import { useMeasurementShowdown } from "./lib/stores/useMeasurementShowdown";
import { useShapeSnap } from "./lib/stores/useShapeSnap";
import { useMathQuest } from "./lib/stores/useMathQuest";
import { useGameSelector, GameType } from "./lib/stores/useGameSelector";
import { useLanguage, LanguageMenu, LanguageSelector } from "./lib/i18n/LanguageContext";
import FinalCelebration from "./components/game/FinalCelebration";

// Colorful Challenge components
import GameBoard from "./components/game/GameBoard";
import Scoreboard from "./components/game/Scoreboard";
import GameOver from "./components/game/GameOver";

// Challenge Mania components
import ChallengeManiaBoard from "./components/challengeMania/ChallengeManiaBoard";
import ChallengeManiaScoreboard from "./components/challengeMania/ChallengeManiaScoreboard";
import ChallengeManiaOver from "./components/challengeMania/ChallengeManiaOver";

// Measurement Showdown components
import MeasurementShowdownBoard from "./components/measurementShowdown/MeasurementShowdownBoard";
import MeasurementShowdownScoreboard from "./components/measurementShowdown/MeasurementShowdownScoreboard";
import MeasurementShowdownOver from "./components/measurementShowdown/MeasurementShowdownOver";
import SystemSelection from "./components/measurementShowdown/SystemSelection";

// Shape Snap components
import ShapeSnapBoard from "./components/shapeSnap/ShapeSnapBoard";
import ShapeSnapScoreboard from "./components/shapeSnap/ShapeSnapScoreboard";
import ShapeSnapOver from "./components/shapeSnap/ShapeSnapOver";

// Math Quest components
import MathQuestBoard from "./components/mathQuest/MathQuestBoard";
import MathQuestScoreboard from "./components/mathQuest/MathQuestScoreboard";
import MathQuestOver from "./components/mathQuest/MathQuestOver";

import GameHistory from "./components/game/GameHistory";

function App() {
  const { activeGame, setActiveGame } = useGameSelector();
  const { t } = useLanguage();
  
  // For language selection menu
  const [showLanguageMenu, setShowLanguageMenu] = useState(true);
  
  // Track the game cycle (when all games have been completed)
  const [gameCycleCompleted, setGameCycleCompleted] = useState(false);
  // Track whether to show the final celebration
  const [showFinalCelebration, setShowFinalCelebration] = useState(false);
  // Store final score for celebration
  const [finalTotalScore, setFinalTotalScore] = useState(0);
  
  // Colorful Challenge state
  const { 
    gamePhase: colorfulPhase, 
    startGame: startColorful,
    restartGame: resetColorful
  } = useMathGame();
  
  // Challenge Mania state
  const { 
    gamePhase: maniaPhase, 
    startGame: startMania,
    restartGame: resetMania
  } = useChallengeMania();
  
  // Measurement Showdown state
  const {
    gamePhase: measurementPhase,
    startGame: startMeasurement,
    restartGame: resetMeasurement
  } = useMeasurementShowdown();
  
  // Shape Snap state
  const {
    gamePhase: shapeSnapPhase,
    startGame: startShapeSnap,
    restartGame: resetShapeSnap
  } = useShapeSnap();
  
  // Math Quest state
  const {
    gamePhase: mathQuestPhase,
    startGame: startMathQuest,
    restartGame: resetMathQuest
  } = useMathQuest();
  
  const { initializeAudio, toggleMute, isMuted } = useAudioStore();

  // Initialize audio when component mounts, but only once
  useEffect(() => {
    // Check if audio is already loaded to prevent duplicate initialization
    const { isLoaded } = useAudioStore.getState();
    if (!isLoaded) {
      console.log("Initializing audio system");
      initializeAudio();
    } else {
      console.log("Audio system already initialized");
    }
    
    // Clean up function to prevent memory leaks
    return () => {
      const { backgroundMusic } = useAudioStore.getState();
      if (backgroundMusic) {
        try {
          backgroundMusic.pause();
          backgroundMusic.src = '';
        } catch (e) {
          console.log("Error cleaning up audio:", e);
        }
      }
    };
  }, []);

  // Force reset measurement game phase if it's stuck
  useEffect(() => {
    if (activeGame === 'measurementShowdown') {
      useMeasurementShowdown.setState({ gamePhase: 'ready' });
    }
  }, [activeGame]);
  
  // Get current game phase based on active game
  const gamePhase = 
    activeGame === 'colorfulChallenge' ? colorfulPhase : 
    activeGame === 'challengeMania' ? maniaPhase : 
    activeGame === 'measurementShowdown' ? measurementPhase :
    activeGame === 'shapeSnap' ? shapeSnapPhase :
    mathQuestPhase;
  
  // Log the current game phase and audio state to debug
  console.log("Current game phase:", gamePhase);
  if (isMuted !== undefined) console.log("Audio muted:", isMuted);
  
  // Helper function to calculate total score
  const calculateTotalScore = () => {
    // Get scores from each game's history
    const colorfulHistory = useMathGame.getState().gameHistory;
    const maniaHistory = useChallengeMania.getState().gameHistory;
    const measurementHistory = useMeasurementShowdown.getState().gameHistory;
    const shapeSnapHistory = useShapeSnap.getState().gameHistory;
    const mathQuestHistory = useMathQuest.getState().gameHistory;
    
    // Calculate individual game scores
    const colorfulScore = colorfulHistory.length > 0 ? colorfulHistory[0].score : 0;
    const maniaScore = maniaHistory.length > 0 ? maniaHistory[0].score : 0;
    const measurementScore = measurementHistory.length > 0 ? measurementHistory[0].score : 0;
    const shapeSnapScore = shapeSnapHistory.length > 0 ? shapeSnapHistory[0].score : 0;
    const mathQuestScore = mathQuestHistory.length > 0 ? mathQuestHistory[0].score : 0;
    
    // Sum all scores
    return colorfulScore + maniaScore + measurementScore + shapeSnapScore + mathQuestScore;
  };
  
  // Handle the play again button from final celebration
  const handlePlayAgain = () => {
    setShowFinalCelebration(false);
    setActiveGame('colorfulChallenge');
    resetColorful();
    resetMania();
    resetMeasurement();
    resetShapeSnap();
    resetMathQuest();
    setGameCycleCompleted(false);
  };

  // Function to handle game completion and transition to the next game
  const handleGameCompletion = () => {
    if (activeGame === 'colorfulChallenge') {
      // First game complete, move to second
      setActiveGame('challengeMania');
      resetColorful();
      setGameCycleCompleted(false);
    } else if (activeGame === 'challengeMania') {
      // Second game complete, move to third
      setActiveGame('measurementShowdown');
      resetMania();
      setGameCycleCompleted(false);
    } else if (activeGame === 'measurementShowdown') {
      // Third game complete, move to fourth
      setActiveGame('shapeSnap');
      resetMeasurement();
      setGameCycleCompleted(false);
    } else if (activeGame === 'shapeSnap') {
      // Fourth game complete, move to fifth
      setActiveGame('mathQuest');
      resetShapeSnap();
      setGameCycleCompleted(false);
    } else {
      // Fifth game complete - all games have been completed!
      
      // Calculate the total score from all games
      const totalScore = calculateTotalScore();
      setFinalTotalScore(totalScore);
      
      // Show the final celebration screen
      setShowFinalCelebration(true);
      
      // Also set the game cycle completed flag for other tracking purposes
      setGameCycleCompleted(true);
      
      // Reset all games and prepare for a new cycle
      resetMathQuest();
      
      console.log("All games completed! Total score:", totalScore);
    }
  };
  

  // Set initial active game to colorfulChallenge (Game 1) if not set
  useEffect(() => {
    // This ensures the app starts with the first game 
    // after removing the testing setup that was switching to mathQuest
    if (activeGame !== 'colorfulChallenge') {
      setActiveGame('colorfulChallenge');
    }
  }, []);
  
  // Get current game number and title
  const gameNumber = 
    activeGame === 'colorfulChallenge' ? '1/5' : 
    activeGame === 'challengeMania' ? '2/5' : 
    activeGame === 'measurementShowdown' ? '3/5' :
    activeGame === 'shapeSnap' ? '4/5' :
    '5/5';
    
  const gameTitle = 
    activeGame === 'colorfulChallenge' ? t('colorfulTitle') : 
    activeGame === 'challengeMania' ? t('maniaTitle') : 
    activeGame === 'measurementShowdown' ? t('measurementTitle') :
    activeGame === 'shapeSnap' ? t('shapeSnapTitle') :
    t('albertTitle');
    
  // Add buttons to quickly switch between games for testing
  const switchToGame = (game: GameType) => {
    setActiveGame(game);
    // Reset all games when switching
    resetColorful();
    resetMania();
    resetMeasurement();
    resetShapeSnap();
    resetMathQuest();
  };
  
  // Function to handle starting the current game
  const startGame = () => {
    if (activeGame === 'colorfulChallenge') {
      startColorful();
    } else if (activeGame === 'challengeMania') {
      startMania();
    } else if (activeGame === 'measurementShowdown') {
      // For Measurement Showdown, go to unit selection phase first
      resetMeasurement(); // Reset first to clear any previous state
      // Use the proper setState method through the store reference
      useMeasurementShowdown.setState({ 
        gamePhase: 'unit-selection',
        currentRound: 1,
        correct: 0,
        incorrect: 0,
        score: 0
      });
    } else if (activeGame === 'shapeSnap') {
      // For Shape Snap, start the game directly
      startShapeSnap();
    } else if (activeGame === 'mathQuest') {
      // For Math Quest, start the game directly
      startMathQuest();
    }
  };
  
  return (
    <div className="min-h-screen w-full bg-[#aa7c59] overflow-y-auto overflow-x-hidden flex flex-col" style={{ 
      backgroundColor: '#aa7c59', 
      backgroundImage: 'url("https://www.transparenttextures.com/patterns/wood-pattern.png")',
    }}>
      {/* Show language selection menu at start */}
      {showLanguageMenu && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-gradient-to-b from-blue-600 to-blue-800">
          <div className="bg-white rounded-xl shadow-2xl p-6 max-w-md mx-4 transform transition-all">
            <h1 className="text-3xl font-bold text-center text-blue-800 mb-6">{t('title')}</h1>
            
            <h2 className="text-xl font-bold text-center text-blue-700 mb-4">{t('selectLanguage')}</h2>
            
            <div className="flex flex-col gap-4 mb-6">
              <button
                onClick={() => setShowLanguageMenu(false)}
                className="px-6 py-4 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold text-lg hover:shadow-lg transition"
              >
                {t('english')}
              </button>
              
              <button
                onClick={() => {
                  const { setLanguage } = useLanguage();
                  setLanguage('zh');
                  setShowLanguageMenu(false);
                }}
                className="px-6 py-4 rounded-lg bg-gradient-to-r from-red-500 to-red-600 text-white font-bold text-lg hover:shadow-lg transition"
              >
                {t('chinese')}
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Show the final celebration when all games are completed */}
      {showFinalCelebration && (
        <FinalCelebration 
          totalScore={finalTotalScore} 
          onPlayAgain={handlePlayAgain} 
        />
      )}
      <div className="flex-1 p-3 sm:p-4 pb-8 sm:pb-12">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-2">
          <div className="text-center sm:text-left">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-blue-800 font-nunito">
              {gameTitle} <span className="text-orange-500 text-lg sm:text-2xl">{gameNumber}</span>
            </h1>
            <p className="text-orange-500 font-bold text-lg sm:text-xl">{t('classroom')}</p>
          </div>
          <div className="flex gap-2">
            {/* Language selector button */}
            <button 
              onClick={() => setShowLanguageMenu(true)}
              className="p-2 sm:p-3 rounded-full bg-blue-200/90 hover:bg-blue-300/90 transition-colors shadow-md flex items-center justify-center"
              aria-label="Change Language"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-800">
                <path d="M2 5h12M2 10h6M2 15h8M14 12a4 4 0 1 0 8 0 4 4 0 0 0-8 0z"></path>
                <path d="M18 16v1a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1"></path>
              </svg>
            </button>
            
            {/* Mute button */}
            <button
              onClick={() => {
                // Simply toggle mute state - our improved toggle function handles the rest
                toggleMute();
              }}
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
        </div>

        <main className="flex flex-col lg:flex-row gap-4 items-start">
          {gamePhase === 'ended' ? (
            activeGame === 'colorfulChallenge' ? (
              <GameOver onContinue={handleGameCompletion} />
            ) : activeGame === 'challengeMania' ? (
              <ChallengeManiaOver onContinue={handleGameCompletion} />
            ) : activeGame === 'measurementShowdown' ? (
              <MeasurementShowdownOver onContinue={handleGameCompletion} />
            ) : activeGame === 'shapeSnap' ? (
              <ShapeSnapOver onContinue={handleGameCompletion} />
            ) : (
              <MathQuestOver onContinue={handleGameCompletion} />
            )
          ) : (
            <>
              <div className="flex-grow flex flex-col gap-4 w-full max-w-2xl mx-auto">
                {gamePhase === 'ready' ? (
                  <div className="bg-white/90 rounded-xl p-4 sm:p-6 shadow-lg mb-4">
                    <h2 className="text-xl sm:text-2xl font-bold text-blue-800 mb-3 sm:mb-4 text-center">
                      {t('ready')}
                    </h2>
                    <p className="text-base sm:text-lg text-gray-700 mb-4 sm:mb-6 text-center">
                      {t('pressStart')}
                    </p>
                    <button
                      onClick={() => {
                        // Use the store's playBackgroundMusic method which has proper checks
                        const { playBackgroundMusic } = useAudioStore.getState();
                        playBackgroundMusic();
                        
                        // Start the game
                        startGame();
                      }}
                      className="w-full py-3 sm:py-4 px-4 sm:px-6 rounded-lg bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold text-lg sm:text-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
                    >
                      {t('startGame')}
                    </button>

                  </div>
                ) : gamePhase === 'unit-selection' && activeGame === 'measurementShowdown' ? (
                  <SystemSelection />
                ) : (
                  activeGame === 'colorfulChallenge' ? (
                    <GameBoard />
                  ) : activeGame === 'challengeMania' ? (
                    <ChallengeManiaBoard />
                  ) : activeGame === 'measurementShowdown' ? (
                    <MeasurementShowdownBoard />
                  ) : activeGame === 'shapeSnap' ? (
                    <ShapeSnapBoard />
                  ) : (
                    <MathQuestBoard />
                  )
                )}

                {activeGame === 'colorfulChallenge' ? (
                  <Scoreboard />
                ) : activeGame === 'challengeMania' ? (
                  <ChallengeManiaScoreboard />
                ) : activeGame === 'measurementShowdown' ? (
                  <MeasurementShowdownScoreboard />
                ) : activeGame === 'shapeSnap' ? (
                  // Only show ShapeSnapScoreboard when game is in playing phase, not in ready phase
                  gamePhase === 'playing' && <ShapeSnapScoreboard />
                ) : (
                  // Show MathQuestScoreboard when game is in playing phase
                  gamePhase === 'playing' && <MathQuestScoreboard />
                )}
                
                {/* Make "How to Play" section more prominent */}
                {gamePhase === 'ready' && (
                  <div className="bg-white/90 rounded-xl p-4 sm:p-6 shadow-lg mt-4 border-2 border-blue-300">
                    <h2 className="text-lg sm:text-xl font-bold text-blue-800 mb-3 sm:mb-4 text-center">{t('howToPlay')}</h2>
                    
                    {activeGame === 'colorfulChallenge' ? (
                      <>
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
                      </>
                    ) : activeGame === 'challengeMania' ? (
                      <>
                        <p className="text-sm sm:text-base text-gray-700 mb-3 sm:mb-4">
                          A deck of 20 number cards appears on the left side of the screen.
                          On the right, you'll see two squares: the upper square displays a math operation 
                          (+, -, ×, ÷), and the lower square shows a target result.
                        </p>
                        <p className="text-sm sm:text-base text-gray-700 mb-3 sm:mb-4">
                          Your goal is to select two numbers from the card deck that, when combined 
                          using the operation in the upper square, equal the number in the lower square.
                        </p>
                        <p className="text-sm sm:text-base text-gray-700 mb-3 sm:mb-4">
                          Race against the timer to complete each round before time runs out!
                        </p>
                        <div className="bg-blue-50 p-3 rounded-lg mb-2">
                          <h3 className="font-bold text-blue-800 mb-2">Scoring:</h3>
                          <ul className="list-disc pl-5 text-gray-700 space-y-1 text-sm">
                            <li>Below 30 seconds: 100 points - Math Lightning Champ</li>
                            <li>30 to 35 seconds: 90 points - Speedy Solver</li>
                            <li>35 to 40 seconds: 80 points - Quick Thinker</li>
                            <li>40 to 45 seconds: 60 points - Math Maverick</li>
                            <li>45 to 50 seconds: 50 points - Problem Pro</li>
                            <li>Over 50 seconds: 40 points - Little Math Whiz</li>
                          </ul>
                        </div>
                      </>
                    ) : activeGame === 'measurementShowdown' ? (
                      <>
                        <p className="text-sm sm:text-base text-gray-700 mb-3 sm:mb-4">
                          Test your knowledge of different measurement units! First, choose between
                          the Metric or Imperial system. Then, convert values between different units.
                        </p>
                        <p className="text-sm sm:text-base text-gray-700 mb-3 sm:mb-4">
                          Each correct answer earns 10 points. Each incorrect answer costs 5 points.
                          Try to get the highest score!
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
                          <div className="bg-blue-50 p-2 rounded">
                            <h3 className="font-bold text-blue-700 text-sm mb-1">Metric System</h3>
                            <ul className="list-disc pl-4 text-gray-700 text-xs space-y-1">
                              <li>Length: km, m, cm, mm</li>
                              <li>Weight: t, kg, g, mg</li>
                              <li>Volume: L, dL, cL, mL</li>
                            </ul>
                          </div>
                          <div className="bg-purple-50 p-2 rounded">
                            <h3 className="font-bold text-purple-700 text-sm mb-1">Imperial System</h3>
                            <ul className="list-disc pl-4 text-gray-700 text-xs space-y-1">
                              <li>Length: mi, yd, ft, in</li>
                              <li>Weight: lb, oz</li>
                              <li>Volume: gal, qt, pt, cup</li>
                            </ul>
                          </div>
                        </div>
                        <p className="text-sm sm:text-base font-semibold text-gray-700">
                          Game includes 10 rounds: 4 length problems, 3 weight problems, and 3 volume problems.
                        </p>
                      </>
                    ) : activeGame === 'shapeSnap' ? (
                      <>
                        <p className="text-sm sm:text-base text-gray-700 mb-3 sm:mb-4">
                          Learn about shapes and their attributes! In this game, you'll see a home card and 
                          several shape cards. Your goal is to identify all the cards that match the home card 
                          based on a specific attribute.
                        </p>
                        <p className="text-sm sm:text-base text-gray-700 mb-3 sm:mb-4">
                          Click on cards that match the home card by sharing the same shape type or color. 
                          The matching criteria will be shown at the top of the game board.
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
                          <div className="bg-blue-50 p-2 rounded">
                            <h3 className="font-bold text-blue-700 text-sm mb-1">Shape Types</h3>
                            <div className="flex flex-wrap gap-1 text-xs text-gray-700">
                              <span className="px-1 bg-gray-100 rounded">triangle</span>
                              <span className="px-1 bg-gray-100 rounded">square</span>
                              <span className="px-1 bg-gray-100 rounded">circle</span>
                              <span className="px-1 bg-gray-100 rounded">rectangle</span>
                              <span className="px-1 bg-gray-100 rounded">oval</span>
                              <span className="px-1 bg-gray-100 rounded">hexagon</span>
                              <span className="px-1 bg-gray-100 rounded">star</span>
                              <span className="px-1 bg-gray-100 rounded">diamond</span>
                              <span className="px-1 bg-gray-100 rounded">heart</span>
                              <span className="px-1 bg-gray-100 rounded">crescent</span>
                            </div>
                          </div>
                          <div className="bg-purple-50 p-2 rounded">
                            <h3 className="font-bold text-purple-700 text-sm mb-1">Colors</h3>
                            <div className="flex flex-wrap gap-1 text-xs text-gray-700">
                              <span className="px-1 bg-red-100 rounded">red</span>
                              <span className="px-1 bg-blue-100 rounded">blue</span>
                              <span className="px-1 bg-green-100 rounded">green</span>
                              <span className="px-1 bg-pink-100 rounded">pink</span>
                              <span className="px-1 bg-purple-100 rounded">purple</span>
                              <span className="px-1 bg-orange-100 rounded">orange</span>
                            </div>
                          </div>
                        </div>
                        <div className="bg-green-50 p-2 rounded mb-2">
                          <h3 className="font-bold text-green-700 text-sm mb-1">Scoring:</h3>
                          <ul className="list-disc pl-4 text-gray-700 text-xs space-y-1">
                            <li>+10 points for each correct round</li>
                            <li>-5 points penalty for incorrect answers (once per round)</li>
                            <li>Use the Check Answer button when you've selected all matching cards</li>
                            <li>Complete all 10 rounds to finish the game</li>
                          </ul>
                        </div>
                      </>
                    ) : (
                      <>
                        <p className="text-sm sm:text-base text-gray-700 mb-3 sm:mb-4">
                          "101 with Albert" is a fun math game where you compete against a friendly math student named Albert!
                          You'll both answer a series of fun math and geometry questions, trying to earn the highest score!
                        </p>
                        <p className="text-sm sm:text-base text-gray-700 mb-3 sm:mb-4">
                          Each round presents a simple math problem with four possible answers. You'll select 
                          your answer first, then Albert will make his choice. Watch his face change as he thinks!
                          After both selections, you'll see who got it right.
                        </p>
                        <div className="bg-blue-50 p-3 rounded-lg mb-3">
                          <h3 className="font-bold text-blue-800 mb-2">Scoring:</h3>
                          <ul className="list-disc pl-5 text-gray-700 space-y-1 text-sm">
                            <li>+10 points for each correct answer</li>
                            <li>+5 bonus points when both you and Albert get the same correct answer</li>
                            <li>No points for incorrect answers</li>
                          </ul>
                        </div>
                        <p className="text-sm sm:text-base text-gray-700 font-semibold">
                          Complete all 10 rounds to see if you can get to 101 points before Albert!
                        </p>
                      </>
                    )}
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
