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
  const { t, setLanguage } = useLanguage();
  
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
    const { isLoaded, playBackgroundMusic } = useAudioStore.getState();
    if (!isLoaded) {
      console.log("Initializing audio system");
      initializeAudio();
    } else {
      console.log("Audio system already initialized");
      // Try to play background music if already initialized
      playBackgroundMusic();
    }
    
    // Set up a backup initialization system for audio
    const handleUserInteraction = () => {
      const { backgroundMusic, isMuted } = useAudioStore.getState();
      if (backgroundMusic && !isMuted && backgroundMusic.paused) {
        backgroundMusic.play()
          .then(() => console.log("Background music started after user interaction"))
          .catch(e => console.log("Failed to play background music after interaction:", e));
      }
      
      // Only need this once
      document.removeEventListener('click', handleUserInteraction);
      document.removeEventListener('touchstart', handleUserInteraction);
    };
    
    // Add user interaction listeners to help with autoplay restrictions
    document.addEventListener('click', handleUserInteraction);
    document.addEventListener('touchstart', handleUserInteraction);
    
    // Clean up function to prevent memory leaks
    return () => {
      document.removeEventListener('click', handleUserInteraction);
      document.removeEventListener('touchstart', handleUserInteraction);
      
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
    
    // Clear all game histories to ensure a fresh start
    useMathGame.setState({ gameHistory: [] });
    useChallengeMania.setState({ gameHistory: [] });
    useMeasurementShowdown.setState({ gameHistory: [] });
    useShapeSnap.setState({ gameHistory: [] });
    useMathQuest.setState({ gameHistory: [] });
    
    setGameCycleCompleted(false);
  };

  // Function to handle game completion and transition to the next game
  const handleGameCompletion = () => {
    if (activeGame === 'colorfulChallenge') {
      // First game complete, move to second
      setActiveGame('challengeMania');
      resetColorful();
      // Clear challenges history before starting
      useChallengeMania.setState({ gameHistory: [] });
      setGameCycleCompleted(false);
    } else if (activeGame === 'challengeMania') {
      // Second game complete, move to third
      setActiveGame('measurementShowdown');
      resetMania();
      // Clear measurement history before starting
      useMeasurementShowdown.setState({ gameHistory: [] });
      setGameCycleCompleted(false);
    } else if (activeGame === 'measurementShowdown') {
      // Third game complete, move to fourth
      setActiveGame('shapeSnap');
      resetMeasurement();
      // Clear shape snap history before starting
      useShapeSnap.setState({ gameHistory: [] });
      setGameCycleCompleted(false);
    } else if (activeGame === 'shapeSnap') {
      // Fourth game complete, move to fifth
      setActiveGame('mathQuest');
      resetShapeSnap();
      // Clear math quest history before starting
      useMathQuest.setState({ gameHistory: [] });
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
    
  // Helper function to get title safely
  const getTitleSafely = (key: string, fallback: string): string => {
    const translated = t(key);
    // Check if translated value is the same as key (indicating translation failed)
    // This happens when the translation system returns the key because it couldn't find a translation
    if (translated === key) {
      return fallback;
    }
    return typeof translated === 'string' ? translated : fallback;
  };
  
  const gameTitle = 
    activeGame === 'colorfulChallenge' ? getTitleSafely('colorfulTitle', 'Colorful Challenge') : 
    activeGame === 'challengeMania' ? getTitleSafely('maniaTitle', 'Challenge Mania') : 
    activeGame === 'measurementShowdown' ? getTitleSafely('measurementTitle', 'Measurement Showdown') :
    activeGame === 'shapeSnap' ? getTitleSafely('shapeSnapTitle', 'Shape Snap') :
    getTitleSafely('albertTitle', '101 with Albert');
    
  // Add buttons to quickly switch between games for testing
  const switchToGame = (game: GameType) => {
    setActiveGame(game);
    
    // Reset all games when switching
    resetColorful();
    resetMania();
    resetMeasurement();
    resetShapeSnap();
    resetMathQuest();
    
    // Also clear all game histories to ensure a fresh start
    useMathGame.setState({ gameHistory: [] });
    useChallengeMania.setState({ gameHistory: [] });
    useMeasurementShowdown.setState({ gameHistory: [] });
    useShapeSnap.setState({ gameHistory: [] });
    useMathQuest.setState({ gameHistory: [] });
    
    // Set gameCycleCompleted to false when switching to a new game
    setGameCycleCompleted(false);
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
        <div className="fixed inset-0 flex items-center justify-center z-50" style={{ 
          backgroundColor: '#aa7c59', 
          backgroundImage: 'url("https://www.transparenttextures.com/patterns/wood-pattern.png")',
        }}>
          <div className="w-full max-w-6xl">
            <LanguageMenu onSelect={() => setShowLanguageMenu(false)} />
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
                          {typeof t('colorfulInstructions') === 'string' ? t('colorfulInstructions') : ''}
                        </p>
                        <ul className="list-disc pl-5 text-gray-700 space-y-1 text-sm sm:text-base">
                          {(() => {
                            const problems = t('colorfulProblems');
                            if (Array.isArray(problems)) {
                              return problems.map((problem: string, index: number) => (
                                <li key={index}>{problem}</li>
                              ));
                            } else if (typeof problems === 'string') {
                              // If we got a string, it might be the raw key which means translation failed
                              if (problems === 'colorfulProblems') {
                                // Try to use English as fallback for array translations
                                const englishProblems = [
                                  "Problems 1-2: Addition",
                                  "Problems 3-4: Subtraction",
                                  "Problems 5-6: Multiplication",
                                  "Problems 7-8: Division",
                                  "Problems 9-10: Combined operations"
                                ];
                                return englishProblems.map((problem: string, index: number) => (
                                  <li key={index}>{problem}</li>
                                ));
                              }
                              return <li>{problems}</li>;
                            }
                            return null;
                          })()}
                        </ul>
                      </>
                    ) : activeGame === 'challengeMania' ? (
                      <>
                        <p className="text-sm sm:text-base text-gray-700 mb-3 sm:mb-4">
                          {typeof t('maniaInstructions1') === 'string' ? t('maniaInstructions1') : ''}
                        </p>
                        <p className="text-sm sm:text-base text-gray-700 mb-3 sm:mb-4">
                          {typeof t('maniaInstructions2') === 'string' ? t('maniaInstructions2') : ''}
                        </p>
                        <p className="text-sm sm:text-base text-gray-700 mb-3 sm:mb-4">
                          {typeof t('maniaInstructions3') === 'string' ? t('maniaInstructions3') : ''}
                        </p>
                        <div className="bg-blue-50 p-3 rounded-lg mb-2">
                          <h3 className="font-bold text-blue-800 mb-2">
                            {typeof t('maniaScoring') === 'string' ? t('maniaScoring') : ''}
                          </h3>
                          <ul className="list-disc pl-5 text-gray-700 space-y-1 text-sm">
                            {(() => {
                              const details = t('maniaScoringDetails');
                              if (Array.isArray(details)) {
                                return details.map((detail: string, index: number) => (
                                  <li key={index}>{detail}</li>
                                ));
                              } else if (typeof details === 'string') {
                                // If we got a string, it might be the raw key which means translation failed
                                if (details === 'maniaScoringDetails') {
                                  // Try to use English as fallback for array translations
                                  const englishDetails = [
                                    "Correct matches: +10 points",
                                    "Quick matches (within 3 seconds): +5 bonus points",
                                    "Incorrect matches: -5 points",
                                    "Time bonus: Up to +10 points for time remaining"
                                  ];
                                  return englishDetails.map((detail: string, index: number) => (
                                    <li key={index}>{detail}</li>
                                  ));
                                }
                                return <li>{details}</li>;
                              }
                              return null;
                            })()}
                          </ul>
                        </div>
                      </>
                    ) : activeGame === 'measurementShowdown' ? (
                      <>
                        <p className="text-sm sm:text-base text-gray-700 mb-3 sm:mb-4">
                          {typeof t('measurementInstructions1') === 'string' ? t('measurementInstructions1') : ''}
                        </p>
                        <p className="text-sm sm:text-base text-gray-700 mb-3 sm:mb-4">
                          {typeof t('measurementInstructions2') === 'string' ? t('measurementInstructions2') : ''}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
                          <div className="bg-blue-50 p-2 rounded">
                            <h3 className="font-bold text-blue-700 text-sm mb-1">
                              {typeof t('metricSystem') === 'string' ? t('metricSystem') : ''}
                            </h3>
                            <ul className="list-disc pl-4 text-gray-700 text-xs space-y-1">
                              <li>{typeof t('metricLength') === 'string' ? t('metricLength') : ''}</li>
                              <li>{typeof t('metricWeight') === 'string' ? t('metricWeight') : ''}</li>
                              <li>{typeof t('metricVolume') === 'string' ? t('metricVolume') : ''}</li>
                            </ul>
                          </div>
                          <div className="bg-purple-50 p-2 rounded">
                            <h3 className="font-bold text-purple-700 text-sm mb-1">
                              {typeof t('imperialSystem') === 'string' ? t('imperialSystem') : ''}
                            </h3>
                            <ul className="list-disc pl-4 text-gray-700 text-xs space-y-1">
                              <li>{typeof t('imperialLength') === 'string' ? t('imperialLength') : ''}</li>
                              <li>{typeof t('imperialWeight') === 'string' ? t('imperialWeight') : ''}</li>
                              <li>{typeof t('imperialVolume') === 'string' ? t('imperialVolume') : ''}</li>
                            </ul>
                          </div>
                        </div>
                        <p className="text-sm sm:text-base font-semibold text-gray-700">
                          {typeof t('measurementRounds') === 'string' ? t('measurementRounds') : ''}
                        </p>
                      </>
                    ) : activeGame === 'shapeSnap' ? (
                      <>
                        <p className="text-sm sm:text-base text-gray-700 mb-3 sm:mb-4">
                          {typeof t('shapeSnapInstructions1') === 'string' ? t('shapeSnapInstructions1') : ''}
                        </p>
                        <p className="text-sm sm:text-base text-gray-700 mb-3 sm:mb-4">
                          {typeof t('shapeSnapInstructions2') === 'string' ? t('shapeSnapInstructions2') : ''}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
                          <div className="bg-blue-50 p-2 rounded">
                            <h3 className="font-bold text-blue-700 text-sm mb-1">
                              {typeof t('shapeTypes') === 'string' ? t('shapeTypes') : ''}
                            </h3>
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
                            <h3 className="font-bold text-purple-700 text-sm mb-1">
                              {typeof t('colors') === 'string' ? t('colors') : ''}
                            </h3>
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
                          <h3 className="font-bold text-green-700 text-sm mb-1">
                            {typeof t('shapeSnapScoring') === 'string' ? t('shapeSnapScoring') : ''}
                          </h3>
                          <ul className="list-disc pl-4 text-gray-700 text-xs space-y-1">
                            {(() => {
                              const details = t('shapeSnapScoringDetails');
                              if (Array.isArray(details)) {
                                return details.map((detail: string, index: number) => (
                                  <li key={index}>{detail}</li>
                                ));
                              } else if (typeof details === 'string') {
                                // If we got a string, it might be the raw key which means translation failed
                                if (details === 'shapeSnapScoringDetails') {
                                  // Try to use English as fallback for array translations
                                  const englishDetails = [
                                    "Correct match: +10 points",
                                    "Match by color: +5 points",
                                    "Match by shape: +5 points",
                                    "No match: 0 points",
                                    "Complete all rounds for bonus points!"
                                  ];
                                  return englishDetails.map((detail: string, index: number) => (
                                    <li key={index}>{detail}</li>
                                  ));
                                }
                                return <li>{details}</li>;
                              }
                              return null;
                            })()}
                          </ul>
                        </div>
                      </>
                    ) : (
                      <>
                        <p className="text-sm sm:text-base text-gray-700 mb-3 sm:mb-4">
                          {typeof t('albertInstructions1') === 'string' ? t('albertInstructions1') : ''}
                        </p>
                        <p className="text-sm sm:text-base text-gray-700 mb-3 sm:mb-4">
                          {typeof t('albertInstructions2') === 'string' ? t('albertInstructions2') : ''}
                        </p>
                        <div className="bg-blue-50 p-3 rounded-lg mb-3">
                          <h3 className="font-bold text-blue-800 mb-2">
                            {typeof t('albertScoring') === 'string' ? t('albertScoring') : ''}
                          </h3>
                          <ul className="list-disc pl-5 text-gray-700 space-y-1 text-sm">
                            {(() => {
                              const details = t('albertScoringDetails');
                              if (Array.isArray(details)) {
                                return details.map((detail: string, index: number) => (
                                  <li key={index}>{detail}</li>
                                ));
                              } else if (typeof details === 'string') {
                                // If we got a string, it might be the raw key which means translation failed
                                if (details === 'albertScoringDetails') {
                                  // Try to use English as fallback for array translations
                                  const englishDetails = [
                                    "Correct answer: +10 points",
                                    "Answer before Albert: +5 bonus points",
                                    "First to reach 101 points wins the game!",
                                    "Win the game for a big bonus to your series score!"
                                  ];
                                  return englishDetails.map((detail: string, index: number) => (
                                    <li key={index}>{detail}</li>
                                  ));
                                }
                                return <li>{details}</li>;
                              }
                              return null;
                            })()}
                          </ul>
                        </div>
                        <p className="text-sm sm:text-base text-gray-700 font-semibold">
                          {typeof t('albertCompletion') === 'string' ? t('albertCompletion') : ''}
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
