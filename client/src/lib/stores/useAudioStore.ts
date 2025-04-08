import { create } from 'zustand';

interface AudioStore {
  // Audio elements
  backgroundMusic: HTMLAudioElement | null;
  hitSound: HTMLAudioElement | null;
  successSound: HTMLAudioElement | null;
  
  // State
  isMuted: boolean;
  isLoaded: boolean;
  
  // Actions
  initializeAudio: () => void;
  toggleMute: () => void;
  playBackgroundMusic: () => void;
  playHitSound: () => void;
  playSuccessSound: () => void;
}

export const useAudioStore = create<AudioStore>((set, get) => ({
  backgroundMusic: null,
  hitSound: null,
  successSound: null,
  isMuted: false,
  isLoaded: false,
  
  initializeAudio: () => {
    if (get().isLoaded) return;
    
    // Create audio elements
    const backgroundMusic = new Audio('/sounds/background.mp3');
    backgroundMusic.loop = true;
    backgroundMusic.volume = 0.3;
    
    const hitSound = new Audio('/sounds/hit.mp3');
    hitSound.volume = 0.5;
    
    const successSound = new Audio('/sounds/success.mp3');
    successSound.volume = 0.5;
    
    // Set state
    set({
      backgroundMusic,
      hitSound,
      successSound,
      isLoaded: true
    });
    
    // Start playing background music
    get().playBackgroundMusic();
  },
  
  toggleMute: () => {
    const { isMuted, backgroundMusic } = get();
    const newMutedState = !isMuted;
    
    set({ isMuted: newMutedState });
    
    // Immediately affect background music that might be playing
    if (backgroundMusic) {
      if (newMutedState) {
        backgroundMusic.pause();
      } else {
        // Try to resume background music
        backgroundMusic.play().catch(error => {
          console.log("Background music play prevented:", error);
        });
      }
    }
    
    console.log("Audio muted:", newMutedState);
  },
  
  playBackgroundMusic: () => {
    const { backgroundMusic, isMuted } = get();
    
    if (backgroundMusic) {
      if (isMuted) {
        backgroundMusic.pause();
      } else {
        backgroundMusic.play().catch(error => {
          console.log("Background music play prevented:", error);
          // This might happen due to autoplay restrictions
        });
      }
    }
  },
  
  playHitSound: () => {
    const { hitSound, isMuted } = get();
    
    if (hitSound && !isMuted) {
      hitSound.currentTime = 0;
      hitSound.play().catch(error => {
        console.log("Hit sound play prevented:", error);
      });
    }
  },
  
  playSuccessSound: () => {
    const { successSound, isMuted } = get();
    
    if (successSound && !isMuted) {
      successSound.currentTime = 0;
      successSound.play().catch(error => {
        console.log("Success sound play prevented:", error);
      });
    }
  }
}));
