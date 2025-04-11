import React, { createContext, useState, useContext, useEffect } from 'react';
import { LanguageCode, translations } from './translations';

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
  
  // Simplified translation function
  const t = (key: string): string | string[] => {
    // Check if language is valid
    if (!translations[language]) {
      console.warn(`Language ${language} not found in translations`);
      return key;
    }

    // Handle array indexing with dot notation (e.g., "colorfulProblems.0")
    if (key.includes('.')) {
      const [baseKey, indexStr] = key.split('.');
      const index = parseInt(indexStr, 10);
      
      // Safely access the array
      const currentTranslations = translations[language];
      const baseTranslation = currentTranslations[baseKey];
      
      // Check if it's an array and has the index
      if (Array.isArray(baseTranslation) && !isNaN(index) && index >= 0 && index < baseTranslation.length) {
        return baseTranslation[index];
      }
      
      // Fallback to English
      if (language !== 'en') {
        const englishTranslations = translations['en'];
        const englishBaseTranslation = englishTranslations[baseKey];
        
        if (Array.isArray(englishBaseTranslation) && !isNaN(index) && 
            index >= 0 && index < englishBaseTranslation.length) {
          return englishBaseTranslation[index];
        }
      }
      
      // Last resort, return the key
      return key;
    }

    // Get translation directly
    const currentTranslations = translations[language];
    const translation = currentTranslations[key];
    
    // Handle missing translations
    if (translation === undefined || translation === null) {
      // Try English fallback
      if (language !== 'en') {
        const englishTranslations = translations['en'];
        const englishTranslation = englishTranslations[key];
        
        if (englishTranslation !== undefined && englishTranslation !== null) {
          if (typeof englishTranslation === 'string' || Array.isArray(englishTranslation)) {
            return englishTranslation;
          }
        }
      }
      return key;
    }
    
    // Convert object translations to string if needed
    if (typeof translation === 'object' && !Array.isArray(translation)) {
      return JSON.stringify(translation);
    }
    
    return translation;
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

// Export the useLanguage hook
export function useLanguage() {
  return useContext(LanguageContext);
}

// Language selector component
export const LanguageSelector: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  
  return (
    <div className="language-selector p-3 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-bold text-blue-800 mb-3">Select Language</h2>
      <div className="flex gap-2">
        <button
          onClick={() => setLanguage('en')}
          className={`px-4 py-2 rounded ${language === 'en' 
            ? 'bg-blue-500 text-white' 
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
        >
          English
        </button>
        
        <button
          onClick={() => setLanguage('zh')}
          className={`px-4 py-2 rounded ${language === 'zh' 
            ? 'bg-blue-500 text-white' 
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
        >
          中文 (Chinese)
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
  
  return (
    <div className="relative w-full h-full">
      <div className="grid grid-cols-1 md:grid-cols-2 max-w-6xl mx-auto gap-4 px-4">
        {/* Left Column - Language Selection */}
        <div className="bg-white/95 rounded-xl shadow-2xl p-6 transform transition-all border-4 border-yellow-600 z-10">
          <h1 className="text-3xl font-bold text-center text-blue-800 mb-6">MathQuest</h1>
          
          <div className="flex flex-col gap-6 mb-6">
            {/* English Button */}
            <button
              onClick={() => handleLanguageSelect('en')}
              className="py-4 rounded-lg bg-blue-500 text-white font-bold text-lg hover:shadow-xl transition hover:bg-blue-600 flex items-center justify-center"
            >
              ENGLISH
            </button>
            
            {/* Chinese Button */}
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
          <div className="text-6xl font-bold text-blue-800 mb-8">
            MathQuest
          </div>
          <div className="text-4xl font-bold text-red-600">
            数学任务
          </div>
        </div>
      </div>
    </div>
  );
};