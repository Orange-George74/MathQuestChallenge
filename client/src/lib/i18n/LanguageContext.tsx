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
  const { language, setLanguage, t } = useLanguage();
  
  const handleLanguageSelect = (lang: LanguageCode) => {
    setLanguage(lang);
    onSelect();
  };
  
  // SVG Math decoration elements
  const renderMathDecorations = () => {
    return (
      <>
        {/* Math symbols spread around */}
        <div className="absolute top-[10%] right-[15%] text-yellow-500/40 text-5xl rotate-12">+</div>
        <div className="absolute top-[20%] right-[30%] text-green-500/40 text-6xl rotate-45">÷</div>
        <div className="absolute top-[40%] right-[20%] text-red-500/40 text-7xl -rotate-12">×</div>
        <div className="absolute top-[60%] right-[25%] text-blue-500/40 text-5xl rotate-180">−</div>
        <div className="absolute top-[80%] right-[10%] text-purple-500/40 text-4xl -rotate-45">=</div>
        
        {/* Numbers floating around */}
        <div className="absolute top-[15%] right-[40%] text-blue-400/30 text-4xl">7</div>
        <div className="absolute top-[25%] right-[10%] text-green-400/30 text-5xl">3</div>
        <div className="absolute top-[45%] right-[35%] text-red-400/30 text-6xl">9</div>
        <div className="absolute top-[65%] right-[15%] text-yellow-400/30 text-5xl">5</div>
        <div className="absolute top-[75%] right-[40%] text-purple-400/30 text-4xl">1</div>
        
        {/* Shapes */}
        <div className="absolute top-[10%] right-[5%] w-16 h-16 border-4 border-red-400/20 rounded-full"></div>
        <div className="absolute top-[30%] right-[45%] w-14 h-14 border-4 border-blue-400/20 transform rotate-45"></div>
        <div className="absolute top-[50%] right-[5%] w-20 h-14 border-4 border-green-400/20 rounded-lg"></div>
        <div className="absolute top-[70%] right-[30%] w-12 h-12 border-4 border-yellow-400/20 transform rotate-45"></div>
      </>
    );
  };
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 max-w-6xl mx-auto gap-4 px-4">
      {/* Left Column - Language Selection */}
      <div className="bg-white/95 rounded-xl shadow-2xl p-6 transform transition-all border-4 border-yellow-600">
        <h1 className="text-3xl font-bold text-center text-blue-800 mb-6">MathQuest</h1>
        
        <h2 className="text-xl font-bold text-center text-blue-700 mb-6">{t('selectLanguage')}</h2>
        
        <div className="flex flex-col gap-6 mb-6">
          <button
            onClick={() => handleLanguageSelect('en')}
            className="px-6 py-4 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold text-lg hover:shadow-xl transition hover:scale-105 flex items-center justify-center gap-4"
          >
            <div className="w-10 h-6 rounded shadow-sm overflow-hidden flex-shrink-0 border border-gray-300">
              <div className="h-full bg-blue-900 w-1/3"></div>
              <div className="h-full bg-white w-1/3 absolute top-0 mx-auto left-0 right-0"></div>
              <div className="h-full bg-red-600 w-1/3 absolute right-0 top-0"></div>
            </div>
            <span>English</span>
          </button>
          
          <button
            onClick={() => handleLanguageSelect('zh')}
            className="px-6 py-4 rounded-lg bg-gradient-to-r from-red-500 to-red-600 text-white font-bold text-lg hover:shadow-xl transition hover:scale-105 flex items-center justify-center gap-4"
          >
            <div className="w-10 h-6 rounded shadow-sm overflow-hidden flex-shrink-0 border border-gray-300 bg-red-600 relative">
              <div className="absolute top-0 left-0 w-4 h-3">
                <div className="absolute top-0 left-0 w-2 h-2 bg-yellow-400"></div>
                <div className="absolute top-0 left-3 w-1 h-1 bg-yellow-400 transform rotate-36"></div>
                <div className="absolute top-2 left-3 w-1 h-1 bg-yellow-400 transform rotate-36"></div>
                <div className="absolute top-2 left-1 w-1 h-1 bg-yellow-400 transform rotate-36"></div>
                <div className="absolute top-1 left-2 w-1 h-1 bg-yellow-400 transform rotate-36"></div>
              </div>
            </div>
            <span>中文 (Chinese)</span>
          </button>
        </div>
        
        <p className="text-gray-600 text-center text-sm">
          Pick your preferred language to start the math adventure!
        </p>
      </div>
      
      {/* Right Column - Title Display and Decorations */}
      <div className="hidden md:flex flex-col items-center justify-center relative">
        <div className="text-6xl font-bold text-white text-center drop-shadow-lg mb-8">
          MathQuest
        </div>
        <div className="text-4xl font-bold text-white text-center drop-shadow-lg">
          数学任务
        </div>
        
        {/* Math decorations */}
        {renderMathDecorations()}
      </div>
    </div>
  );
};