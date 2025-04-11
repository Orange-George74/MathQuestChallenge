import React, { createContext, useState, useContext, useEffect } from 'react';
import { LanguageCode, getTranslation } from './translations';

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: string) => string | string[];
}

// Create a context with default values
const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  t: (key) => key,
});

// Storage key for language preference
const LANGUAGE_STORAGE_KEY = 'mathquest-language';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Try to get stored language preference or default to English
  const getInitialLanguage = (): LanguageCode => {
    if (typeof window === 'undefined') return 'en';
    
    const storedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return (storedLanguage === 'zh' ? 'zh' : 'en') as LanguageCode;
  };
  
  const [language, setLanguageState] = useState<LanguageCode>(getInitialLanguage);
  
  // Function to set language and save preference
  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    if (typeof window !== 'undefined') {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    }
  };
  
  // Translation function with improved raw key detection and debugging
  const t = (key: string): string | string[] => {
    try {
      if (!key) {
        console.error('Empty translation key provided');
        return '';
      }
      
      // Get the translation
      const translation = getTranslation(language, key);
      
      // Special handling for array index access (e.g., 'colorfulProblems.0')
      const arrayMatch = key.match(/^(.+)\.(\d+)$/);
      if (arrayMatch) {
        const [, arrayKey, indexStr] = arrayMatch;
        const index = parseInt(indexStr, 10);
        const arrayTranslation = getTranslation(language, arrayKey);
        
        if (Array.isArray(arrayTranslation) && index < arrayTranslation.length) {
          return arrayTranslation[index];
        }
      }
      
      // Check if the translation is the same as the key (indicating no translation found)
      if (translation === key || (Array.isArray(translation) && translation.length === 1 && translation[0] === key)) {
        console.warn(`Translation not found for key: "${key}" in language: ${language}`);
        
        // Try to get English version as fallback
        if (language !== 'en') {
          const englishTranslation = getTranslation('en', key);
          if (englishTranslation !== key) {
            return englishTranslation;
          }
        }
        
        // For common UI elements, provide hard-coded fallbacks
        const fallbacks: Record<string, string> = {
          // Common UI elements
          'ready': 'Ready',
          'pressStart': 'Press Start Button to Begin!',
          'startGame': 'Start Game',
          'scoreboard': 'Scoreboard',
          'correct': 'Correct',
          'incorrect': 'Incorrect',
          'howToPlay': 'How to Play',
          'colorfulInstructions': 'Solve the math problem in the blue square and click on the correct answer.',
          'yourScore': 'Your Score',
          'yourScoreText': 'Your Score',
          'game': 'Game',
          'points': 'Points',
          'totalScore': 'Total Score',
          'classroom': 'Orange Web 3 Classroom',
          
          // Game titles
          'colorfulTitle': 'Colorful Challenge',
          'maniaTitle': 'Challenge Mania',
          'measurementTitle': 'Measurement Showdown',
          'shapeSnapTitle': 'Shape Snap',
          'albertTitle': '101 with Albert',
          
          // Problem types in instructions list
          'colorfulProblems.0': 'Problems 1-2: Addition',
          'colorfulProblems.1': 'Problems 3-4: Subtraction',
          'colorfulProblems.2': 'Problems 5-6: Multiplication',
          'colorfulProblems.3': 'Problems 7-8: Division',
          'colorfulProblems.4': 'Problems 9-10: Combined operations',
          
          // Albert scoring
          'albertScoringDetails.0': '+10 points for each correct answer',
          'albertScoringDetails.1': '+5 bonus points when you answer before Albert',
          'albertScoringDetails.2': 'First to reach 101 points wins the game!',
          'albertScoringDetails.3': 'Win the game for a big bonus to your series score!',
          
          // Mania scoring
          'maniaScoringDetails.0': 'Below 30 seconds: 100 points - Math Lightning Champ',
          'maniaScoringDetails.1': '30 to 35 seconds: 90 points - Speedy Solver',
          'maniaScoringDetails.2': '35 to 40 seconds: 80 points - Quick Thinker',
          'maniaScoringDetails.3': '40 to 45 seconds: 60 points - Math Maverick',
          'maniaScoringDetails.4': '45 to 50 seconds: 50 points - Problem Pro',
          'maniaScoringDetails.5': 'Over 50 seconds: 40 points - Little Math Whiz',
          
          // Shape snap scoring
          'shapeSnapScoringDetails.0': '+10 points for each correct round',
          'shapeSnapScoringDetails.1': '-5 points penalty for incorrect answers (once per round)',
          'shapeSnapScoringDetails.2': 'Use the Check Answer button when you\'ve selected all matching cards',
          'shapeSnapScoringDetails.3': 'Complete all 10 rounds to finish the game'
        };
        
        if (fallbacks[key]) {
          return fallbacks[key];
        }
      }
      
      return translation;
    } catch (error) {
      console.error(`Error in translation function for key: ${key}`, error);
      return key; // Return the key as last resort
    }
  };
  
  // Effect for HTML lang attribute
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  
  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

// Custom hook to use the language context
export function useLanguage() {
  return useContext(LanguageContext);
}

// Language selector component
export const LanguageSelector: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  
  return (
    <div className="language-selector p-3 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-bold text-blue-800 mb-3">{t('selectLanguage')}</h2>
      <div className="flex gap-2">
        <button
          onClick={() => setLanguage('en')}
          className={`px-4 py-2 rounded ${language === 'en' 
            ? 'bg-blue-500 text-white' 
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
        >
          {t('english')}
        </button>
        
        <button
          onClick={() => setLanguage('zh')}
          className={`px-4 py-2 rounded ${language === 'zh' 
            ? 'bg-blue-500 text-white' 
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
        >
          {t('chinese')}
        </button>
      </div>
    </div>
  );
};

// Language switching menu for initial screen
export const LanguageMenu: React.FC<{ onSelect: () => void }> = ({ onSelect }) => {
  const { setLanguage } = useLanguage();
  
  const handleLanguageSelect = (lang: LanguageCode) => {
    setLanguage(lang);
    onSelect();
  };
  
  // Background math decorations spread over the entire screen
  const renderBackgroundDecorations = () => {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Math symbols - Left side */}
        <div className="absolute top-[8%] left-[15%] text-yellow-500/50 text-6xl rotate-12">+</div>
        <div className="absolute top-[25%] left-[10%] text-green-500/50 text-5xl rotate-45">÷</div>
        <div className="absolute top-[40%] left-[18%] text-red-500/50 text-7xl -rotate-12">×</div>
        <div className="absolute top-[65%] left-[12%] text-blue-500/50 text-5xl rotate-180">−</div>
        <div className="absolute top-[80%] left-[20%] text-purple-500/50 text-6xl -rotate-45">=</div>
        <div className="absolute top-[55%] left-[7%] text-orange-500/50 text-5xl rotate-15">+</div>
        <div className="absolute top-[35%] left-[3%] text-teal-500/50 text-7xl rotate-90">÷</div>
        
        {/* Math symbols - Right side */}
        <div className="absolute top-[12%] right-[15%] text-pink-500/50 text-6xl rotate-12">+</div>
        <div className="absolute top-[30%] right-[20%] text-blue-500/50 text-6xl rotate-45">÷</div>
        <div className="absolute top-[48%] right-[12%] text-yellow-500/50 text-7xl -rotate-12">×</div>
        <div className="absolute top-[70%] right-[25%] text-green-500/50 text-5xl rotate-180">−</div>
        <div className="absolute top-[85%] right-[10%] text-red-500/50 text-6xl -rotate-45">=</div>
        <div className="absolute top-[52%] right-[4%] text-indigo-500/50 text-5xl rotate-33">+</div>
        <div className="absolute top-[22%] right-[8%] text-cyan-500/50 text-5xl -rotate-60">−</div>
        
        {/* Math symbols - Mid sections */}
        <div className="absolute top-[30%] left-[45%] text-rose-500/40 text-7xl rotate-22">+</div>
        <div className="absolute top-[75%] left-[60%] text-amber-500/40 text-6xl -rotate-15">÷</div>
        <div className="absolute top-[92%] left-[45%] text-emerald-500/40 text-5xl rotate-5">×</div>
        <div className="absolute top-[45%] right-[45%] text-fuchsia-500/40 text-6xl -rotate-25">−</div>
        <div className="absolute top-[88%] right-[55%] text-violet-500/40 text-5xl rotate-30">=</div>
        
        {/* Numbers - Top rows */}
        <div className="absolute top-[5%] left-[35%] text-blue-400/50 text-6xl">7</div>
        <div className="absolute top-[10%] left-[55%] text-green-400/50 text-5xl">3</div>
        <div className="absolute top-[15%] left-[75%] text-red-400/50 text-7xl">9</div>
        <div className="absolute top-[8%] left-[90%] text-yellow-400/50 text-6xl">5</div>
        <div className="absolute top-[18%] left-[25%] text-purple-400/50 text-5xl">1</div>
        <div className="absolute top-[3%] left-[12%] text-orange-400/50 text-6xl">6</div>
        <div className="absolute top-[16%] left-[45%] text-teal-400/50 text-5xl">2</div>
        <div className="absolute top-[25%] left-[65%] text-pink-400/50 text-6xl">8</div>
        
        {/* Numbers - Mid sections */}
        <div className="absolute top-[40%] left-[5%] text-sky-400/50 text-5xl">3</div>
        <div className="absolute top-[45%] left-[80%] text-lime-400/50 text-6xl">9</div>
        <div className="absolute top-[50%] left-[25%] text-amber-400/50 text-5xl">4</div>
        <div className="absolute top-[58%] left-[75%] text-violet-400/50 text-6xl">7</div>
        <div className="absolute top-[60%] left-[45%] text-fuchsia-400/50 text-5xl">1</div>
        
        {/* Numbers - Bottom rows */}
        <div className="absolute bottom-[15%] left-[30%] text-pink-400/50 text-6xl">4</div>
        <div className="absolute bottom-[10%] left-[50%] text-blue-400/50 text-7xl">8</div>
        <div className="absolute bottom-[5%] left-[70%] text-green-400/50 text-5xl">6</div>
        <div className="absolute bottom-[15%] left-[85%] text-yellow-400/50 text-6xl">2</div>
        <div className="absolute bottom-[8%] left-[10%] text-purple-400/50 text-5xl">0</div>
        <div className="absolute bottom-[20%] left-[2%] text-indigo-400/50 text-6xl">5</div>
        <div className="absolute bottom-[3%] left-[25%] text-red-400/50 text-5xl">3</div>
        <div className="absolute bottom-[18%] right-[2%] text-emerald-400/50 text-6xl">7</div>
        
        {/* Shapes - Top sections */}
        <div className="absolute top-[20%] left-[5%] w-16 h-16 border-4 border-red-400/40 rounded-full"></div>
        <div className="absolute top-[5%] left-[40%] w-20 h-20 border-4 border-blue-400/40 transform rotate-45"></div>
        <div className="absolute top-[15%] right-[35%] w-20 h-14 border-4 border-green-400/40 rounded-lg"></div>
        <div className="absolute top-[8%] right-[5%] w-16 h-16 border-4 border-yellow-400/40 transform rotate-12 rounded-full"></div>
        <div className="absolute top-[12%] right-[50%] w-12 h-12 border-4 border-purple-400/40 rounded-full"></div>
        <div className="absolute top-[28%] right-[28%] w-14 h-14 border-4 border-indigo-400/40 transform rotate-45"></div>
        
        {/* Shapes - Mid sections */}
        <div className="absolute top-[35%] left-[35%] w-16 h-10 border-4 border-cyan-400/40 rounded-lg"></div>
        <div className="absolute top-[45%] right-[38%] w-14 h-14 border-4 border-amber-400/40 transform rotate-90"></div>
        <div className="absolute top-[55%] left-[55%] w-16 h-16 border-4 border-pink-400/40 rounded-full"></div>
        <div className="absolute top-[42%] right-[2%] w-12 h-16 border-4 border-lime-400/40 rounded-lg"></div>
        <div className="absolute top-[62%] left-[28%] w-20 h-14 border-4 border-emerald-400/40 transform -rotate-15"></div>
        
        {/* Shapes - Bottom sections */}
        <div className="absolute bottom-[20%] left-[15%] w-14 h-14 border-4 border-purple-400/40 rounded-lg"></div>
        <div className="absolute bottom-[10%] left-[40%] w-16 h-14 border-4 border-pink-400/40 transform -rotate-15"></div>
        <div className="absolute bottom-[25%] right-[15%] w-20 h-20 border-4 border-blue-400/40 rounded-full"></div>
        <div className="absolute bottom-[5%] right-[25%] w-14 h-14 border-4 border-green-400/40 transform rotate-45"></div>
        <div className="absolute bottom-[28%] left-[5%] w-10 h-10 border-4 border-orange-400/40 rounded-full"></div>
        <div className="absolute bottom-[14%] right-[40%] w-16 h-10 border-4 border-teal-400/40 transform rotate-30"></div>
        <div className="absolute bottom-[4%] right-[5%] w-14 h-14 border-4 border-violet-400/40 rounded-lg"></div>
        
        {/* Mathematical formulas and triangles */}
        <div className="absolute top-[70%] left-[35%] text-sky-500/40 text-3xl">x²+y²</div>
        <div className="absolute top-[25%] left-[80%] text-amber-500/40 text-3xl">a+b=c</div>
        <div className="absolute top-[82%] right-[35%] text-rose-500/40 text-3xl">E=mc²</div>
        
        {/* Triangle shapes */}
        <div className="absolute top-[62%] right-[18%] border-l-[20px] border-r-[20px] border-b-[30px] border-l-transparent border-r-transparent border-b-indigo-400/40"></div>
        <div className="absolute top-[22%] left-[22%] border-l-[15px] border-r-[15px] border-b-[25px] border-l-transparent border-r-transparent border-b-pink-400/40 transform rotate-180"></div>
        <div className="absolute bottom-[35%] right-[55%] border-l-[18px] border-r-[18px] border-b-[28px] border-l-transparent border-r-transparent border-b-green-400/40 transform rotate-45"></div>
      </div>
    );
  };
  
  return (
    <div className="relative w-full h-full">
      {/* Background decorations */}
      {renderBackgroundDecorations()}
      
      <div className="grid grid-cols-1 md:grid-cols-2 max-w-6xl mx-auto gap-4 px-4">
        {/* Left Column - Language Selection */}
        <div className="bg-white/95 rounded-xl shadow-2xl p-6 transform transition-all border-4 border-yellow-600 z-10">
          <h1 className="text-3xl font-bold text-center text-blue-800 mb-6">MathQuest</h1>
          
          <div className="flex flex-col gap-6 mb-6">
            {/* English Button - Simple blue background */}
            <button
              onClick={() => handleLanguageSelect('en')}
              className="py-4 rounded-lg bg-blue-500 text-white font-bold text-lg hover:shadow-xl transition hover:bg-blue-600 flex items-center justify-center"
            >
              ENGLISH
            </button>
            
            {/* Chinese Button - Simple red background */}
            <button
              onClick={() => handleLanguageSelect('zh')}
              className="py-4 rounded-lg bg-red-500 text-white font-bold text-lg hover:shadow-xl transition hover:bg-red-600 flex items-center justify-center"
            >
              中文 (CHINESE)
            </button>
          </div>
        </div>
        
        {/* Right Column - Title Display */}
        <div className="hidden md:flex flex-col items-center justify-center relative z-10">
          <div className="text-6xl font-bold bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent drop-shadow-lg mb-8">
            MathQuest
          </div>
          <div className="text-4xl font-bold bg-gradient-to-r from-red-500 to-purple-500 bg-clip-text text-transparent drop-shadow-lg">
            数学任务
          </div>
        </div>
      </div>
    </div>
  );
};