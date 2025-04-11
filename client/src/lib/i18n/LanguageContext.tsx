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
  
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-gradient-to-b from-blue-600 to-blue-800">
      <div className="bg-white rounded-xl shadow-2xl p-6 max-w-md mx-4 transform transition-all">
        <h1 className="text-3xl font-bold text-center text-blue-800 mb-6">MathQuest</h1>
        
        <h2 className="text-xl font-bold text-center text-blue-700 mb-4">{t('selectLanguage')}</h2>
        
        <div className="flex flex-col gap-4 mb-6">
          <button
            onClick={() => handleLanguageSelect('en')}
            className="px-6 py-4 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold text-lg hover:shadow-lg transition"
          >
            English
          </button>
          
          <button
            onClick={() => handleLanguageSelect('zh')}
            className="px-6 py-4 rounded-lg bg-gradient-to-r from-red-500 to-red-600 text-white font-bold text-lg hover:shadow-lg transition"
          >
            中文 (Chinese)
          </button>
        </div>
        
        <p className="text-gray-600 text-center text-sm">
          {language === 'en' 
            ? "Pick your preferred language to start the math adventure!"
            : "选择你喜欢的语言开始数学冒险！"}
        </p>
      </div>
    </div>
  );
};