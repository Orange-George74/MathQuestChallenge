import React, { useState, useEffect } from 'react';
import { usePlayerName } from '@/lib/stores/usePlayerName';
import { useAudioStore } from '@/lib/stores/useAudioStore';
import ParentTeacherModal from '@/components/ui/ParentTeacherModal';
import { LoginPanel, useBedrockPassport } from '@bedrock_org/passport';
import '@bedrock_org/passport/dist/style.css';

interface WelcomeScreenProps {
  onContinue: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onContinue }) => {
  const { setName, setHasEnteredName } = usePlayerName();
  const [inputName, setInputName] = useState('');
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showLoginPanel, setShowLoginPanel] = useState(false);
  
  // Get authentication state from Bedrock Passport
  const bedrockAuth = useBedrockPassport();
  const isLoggedIn = bedrockAuth?.isLoggedIn || false;
  const user = bedrockAuth?.user;
  
  // Check if user is already logged in via Bedrock Passport
  useEffect(() => {
    if (isLoggedIn && user) {
      // User is authenticated, use their name from Bedrock
      const userName = user.name || '';
      
      if (userName) {
        setName(userName);
        setHasEnteredName(true);
        
        // Start the background music
        const { playBackgroundMusic } = useAudioStore.getState();
        playBackgroundMusic();
        
        // Continue to the main app
        onContinue();
      }
    }
  }, [isLoggedIn, user, setName, setHasEnteredName, onContinue]);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!inputName.trim()) {
      setError('Please enter your name to continue.');
      return;
    }
    
    // Name is valid, save it and continue
    setName(inputName.trim());
    setHasEnteredName(true);
    
    // Start the background music
    const { playBackgroundMusic } = useAudioStore.getState();
    playBackgroundMusic();
    
    // Continue to the main app
    onContinue();
  };

  const toggleLoginPanel = () => {
    setShowLoginPanel(!showLoginPanel);
  };
  
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-b from-blue-400 to-purple-500 z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 max-w-md w-full mx-4">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-blue-800 mb-3">Welcome to MathQuest!</h1>
          <div className="flex justify-center mb-2">
            {/* Simple animated characters */}
            <div className="w-16 h-16 bg-green-400 rounded-full mx-2 flex items-center justify-center relative animate-bounce" style={{ animationDelay: '0.1s' }}>
              <div className="text-3xl">🔢</div>
            </div>
            <div className="w-16 h-16 bg-yellow-400 rounded-full mx-2 flex items-center justify-center relative animate-bounce" style={{ animationDelay: '0.2s' }}>
              <div className="text-3xl">➗</div>
            </div>
            <div className="w-16 h-16 bg-blue-400 rounded-full mx-2 flex items-center justify-center relative animate-bounce" style={{ animationDelay: '0.3s' }}>
              <div className="text-3xl">📏</div>
            </div>
          </div>
          <p className="text-gray-700 text-lg">Get ready for an exciting math adventure!</p>
        </div>
        
        {showLoginPanel ? (
          // Bedrock Passport Login Panel
          <div>
            <LoginPanel
              title="Sign in to MathQuest"
              logo="https://i.imgur.com/YP3RFCW.png" // Replace with your actual logo URL
              logoAlt="MathQuest"
              walletButtonText="Connect Wallet"
              showConnectWallet={false}
              separatorText="OR"

              features={{
                enableWalletConnect: false,
                enableAppleLogin: true,
                enableGoogleLogin: true,
                enableEmailLogin: true,
              }}

              titleClass="text-xl font-bold text-blue-800"
              logoClass="ml-2 md:h-8 h-6"
              panelClass="container p-2 md:p-4 rounded-xl max-w-[480px]"
              buttonClass="hover:border-blue-500 font-semibold bg-white hover:bg-blue-50"
              separatorTextClass="bg-white text-gray-500"
              separatorClass="bg-gray-200"
              linkRowClass="justify-center space-y-2"
              headerClass="justify-center mb-4"
            />
            
            <div className="mt-4 text-center">
              <button 
                onClick={toggleLoginPanel}
                className="text-blue-600 hover:text-blue-800 underline"
              >
                Back to guest login
              </button>
            </div>
          </div>
        ) : (
          // Regular guest login form
          <>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="playerName" className="block text-lg font-medium text-gray-700 mb-2">
                  What's your name?
                </label>
                <input
                  type="text"
                  id="playerName"
                  value={inputName}
                  onChange={(e) => {
                    setInputName(e.target.value);
                    setError(''); // Clear error when typing
                  }}
                  className="w-full px-4 py-3 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                  placeholder="Enter your name"
                  maxLength={20}
                  autoFocus
                />
                {error && (
                  <p className="mt-2 text-red-600">{error}</p>
                )}
              </div>
              
              <button
                type="submit"
                className="w-full py-3 px-6 rounded-lg bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold text-xl shadow-lg hover:shadow-xl transform transition hover:scale-105"
              >
                Start My Adventure!
              </button>
            </form>
            
            <div className="mt-4 text-center">
              <button 
                onClick={toggleLoginPanel}
                className="text-blue-600 hover:text-blue-800"
              >
                Sign in with Orange ID
              </button>
            </div>
          </>
        )}
        
        <div className="mt-6 text-center text-xs text-gray-500">
          <p className="cursor-pointer hover:text-blue-600 transition-colors px-2 sm:px-4 break-words" onClick={() => setIsModalOpen(true)}>
            Parents & Teachers: See how Vibecoding can help create custom educational content for your children and students of all ages!
          </p>
        </div>
      </div>
      
      {/* Parent/Teacher Information Modal */}
      <ParentTeacherModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
};

export default WelcomeScreen;