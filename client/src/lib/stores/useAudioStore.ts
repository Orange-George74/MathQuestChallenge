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
    // Create audio elements - even if already loaded, reinitialize them
    // This helps prevent audio issues after browser autoplay policy blocks initial load
    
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
      isLoaded: true,
      // Reset to unmuted when initializing
      isMuted: false
    });
    
    // Attempt to start playing background music with user interaction
    // We'll try to play after a slight delay
    setTimeout(() => {
      try {
        backgroundMusic.play()
          .then(() => console.log("Background music playing successfully"))
          .catch(error => console.log("Background music play prevented:", error));
      } catch (error) {
        console.log("Error playing background music:", error);
      }
    }, 100);
  },
  
  toggleMute: () => {
    const { isMuted, backgroundMusic, hitSound, successSound } = get();
    const newMutedState = !isMuted;
    
    // Thoroughly handle audio states for complete muting
    if (backgroundMusic) {
      if (newMutedState) {
        // When muting, we pause all audio completely
        backgroundMusic.pause();
        backgroundMusic.currentTime = 0;
      } else {
        // Try to resume background music if unmuting
        backgroundMusic.play().catch(error => {
          console.log("Background music play prevented:", error);
        });
      }
    }
    
    // Make sure all sound effects are silenced if muted
    if (hitSound) {
      hitSound.muted = newMutedState;
      if (newMutedState) {
        hitSound.pause();
        hitSound.currentTime = 0;
      }
    }
    
    if (successSound) {
      successSound.muted = newMutedState;
      if (newMutedState) {
        successSound.pause();
        successSound.currentTime = 0;
      }
    }
    
    // Update state after changing the audio elements
    set({ isMuted: newMutedState });
    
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
    
    // Only play sounds if not in muted state
    if (hitSound && !isMuted) {
      hitSound.currentTime = 0;
      hitSound.play().catch(error => {
        console.log("Hit sound play prevented:", error);
      });
    }
  },
  
  playSuccessSound: () => {
    const { successSound, isMuted } = get();
    
    // Only play sounds if not in muted state  
    if (successSound && !isMuted) {
      successSound.currentTime = 0;
      successSound.play().catch(error => {
        console.log("Success sound play prevented:", error);
      });
    }
  }
}));
