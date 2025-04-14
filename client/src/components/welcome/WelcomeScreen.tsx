import React, { useState } from 'react';
import { usePlayerName } from '@/lib/stores/usePlayerName';
import { useAudioStore } from '@/lib/stores/useAudioStore';
import ParentTeacherModal from '@/components/ui/ParentTeacherModal';

interface WelcomeScreenProps {
  onContinue: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onContinue }) => {
  const { setName, setHasEnteredName } = usePlayerName();
  const [inputName, setInputName] = useState('');
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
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