import React, { createContext, useState, useContext, useEffect } from 'react';
import { LanguageCode, getTranslation } from './translations';

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: string) => string;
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
  
  // Translation function
  const t = (key: string): string => {
    return getTranslation(language, key);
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
export const useLanguage = () => useContext(LanguageContext);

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
        <div className="absolute top-[8%] left-[15%] text-yellow-500/40 text-6xl rotate-12">+</div>
        <div className="absolute top-[25%] left-[10%] text-green-500/40 text-5xl rotate-45">÷</div>
        <div className="absolute top-[40%] left-[18%] text-red-500/40 text-7xl -rotate-12">×</div>
        <div className="absolute top-[65%] left-[12%] text-blue-500/40 text-5xl rotate-180">−</div>
        <div className="absolute top-[80%] left-[20%] text-purple-500/40 text-6xl -rotate-45">=</div>
        
        {/* Math symbols - Right side */}
        <div className="absolute top-[12%] right-[15%] text-pink-500/40 text-6xl rotate-12">+</div>
        <div className="absolute top-[30%] right-[20%] text-blue-500/40 text-6xl rotate-45">÷</div>
        <div className="absolute top-[48%] right-[12%] text-yellow-500/40 text-7xl -rotate-12">×</div>
        <div className="absolute top-[70%] right-[25%] text-green-500/40 text-5xl rotate-180">−</div>
        <div className="absolute top-[85%] right-[10%] text-red-500/40 text-6xl -rotate-45">=</div>
        
        {/* Numbers - Top */}
        <div className="absolute top-[5%] left-[35%] text-blue-400/40 text-6xl">7</div>
        <div className="absolute top-[10%] left-[55%] text-green-400/40 text-5xl">3</div>
        <div className="absolute top-[15%] left-[75%] text-red-400/40 text-7xl">9</div>
        <div className="absolute top-[8%] left-[90%] text-yellow-400/40 text-6xl">5</div>
        <div className="absolute top-[18%] left-[25%] text-purple-400/40 text-5xl">1</div>
        
        {/* Numbers - Bottom */}
        <div className="absolute bottom-[15%] left-[30%] text-pink-400/40 text-6xl">4</div>
        <div className="absolute bottom-[10%] left-[50%] text-blue-400/40 text-7xl">8</div>
        <div className="absolute bottom-[5%] left-[70%] text-green-400/40 text-5xl">6</div>
        <div className="absolute bottom-[15%] left-[85%] text-yellow-400/40 text-6xl">2</div>
        <div className="absolute bottom-[8%] left-[10%] text-purple-400/40 text-5xl">0</div>
        
        {/* Shapes - Top Left */}
        <div className="absolute top-[20%] left-[5%] w-16 h-16 border-4 border-red-400/30 rounded-full"></div>
        <div className="absolute top-[5%] left-[40%] w-20 h-20 border-4 border-blue-400/30 transform rotate-45"></div>
        
        {/* Shapes - Top Right */}
        <div className="absolute top-[15%] right-[35%] w-20 h-14 border-4 border-green-400/30 rounded-lg"></div>
        <div className="absolute top-[8%] right-[5%] w-16 h-16 border-4 border-yellow-400/30 transform rotate-12 rounded-full"></div>
        
        {/* Shapes - Bottom */}
        <div className="absolute bottom-[20%] left-[15%] w-14 h-14 border-4 border-purple-400/30 rounded-lg"></div>
        <div className="absolute bottom-[10%] left-[40%] w-16 h-14 border-4 border-pink-400/30 transform -rotate-15"></div>
        <div className="absolute bottom-[25%] right-[15%] w-20 h-20 border-4 border-blue-400/30 rounded-full"></div>
        <div className="absolute bottom-[5%] right-[25%] w-14 h-14 border-4 border-green-400/30 transform rotate-45"></div>
        
        {/* Center area */}
        <div className="absolute top-[40%] left-[60%] w-24 h-24 border-4 border-yellow-400/20 rounded-lg transform rotate-12"></div>
        <div className="absolute top-[35%] left-[30%] w-12 h-12 border-4 border-purple-400/20 transform rotate-45"></div>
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