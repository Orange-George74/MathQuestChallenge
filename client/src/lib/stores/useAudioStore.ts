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
    // First, stop any existing audio from playing to prevent multiple tracks
    const { backgroundMusic: existingMusic, isMuted } = get();
    if (existingMusic) {
      try {
        existingMusic.pause();
        existingMusic.src = '';
      } catch (e) {
        console.log("Error stopping existing audio:", e);
      }
    }
    
    // Create new audio elements
    const backgroundMusic = new Audio('/sounds/background.mp3');
    backgroundMusic.loop = true;
    backgroundMusic.volume = 0.3;
    
    const hitSound = new Audio('/sounds/hit.mp3');
    hitSound.volume = 0.5;
    
    const successSound = new Audio('/sounds/success.mp3');
    successSound.volume = 0.5;
    
    // Set state but preserve current mute settings
    set({
      backgroundMusic,
      hitSound,
      successSound,
      isLoaded: true,
      // Keep the current mute state instead of resetting it
      // isMuted: existing mute state remains unchanged
    });
    
    // Apply current mute state to the new audio elements
    backgroundMusic.muted = get().isMuted;
    hitSound.muted = get().isMuted;
    successSound.muted = get().isMuted;
    
    // Only try to play if not muted
    if (!get().isMuted) {
      // Attempt to play with a slight delay
      setTimeout(() => {
        try {
          backgroundMusic.play()
            .then(() => console.log("Background music playing successfully"))
            .catch(error => console.log("Background music play prevented:", error));
        } catch (error) {
          console.log("Error playing background music:", error);
        }
      }, 100);
    }
  },
  
  toggleMute: () => {
    const { isMuted, backgroundMusic, hitSound, successSound } = get();
    const newMutedState = !isMuted;
    
    // Properly handle audio states for muting
    if (backgroundMusic) {
      if (newMutedState) {
        // When muting, we don't stop the music, just mute it
        // This way when unmuted, it continues from where it left off
        backgroundMusic.muted = true;
      } else {
        // When unmuting, restore sound but don't restart
        backgroundMusic.muted = false;
        
        // If it wasn't playing, try to start it
        if (backgroundMusic.paused) {
          backgroundMusic.play().catch(error => {
            console.log("Background music play prevented:", error);
          });
        }
      }
    }
    
    // Make sure all sound effects are properly muted/unmuted
    if (hitSound) {
      hitSound.muted = newMutedState;
    }
    
    if (successSound) {
      successSound.muted = newMutedState;
    }
    
    // Update state after changing the audio elements
    set({ isMuted: newMutedState });
    
    console.log("Audio muted:", newMutedState);
  },
  
  playBackgroundMusic: () => {
    const { backgroundMusic, isMuted } = get();
    
    if (backgroundMusic) {
      // Always set the muted property to match the current state
      backgroundMusic.muted = isMuted;
      
      // Only play if it's not already playing to avoid duplicate sounds
      if (backgroundMusic.paused) {
        // Reset to beginning to ensure consistent experience
        backgroundMusic.currentTime = 0;
        
        // Try to play the music
        backgroundMusic.play().catch(error => {
          console.log("Background music play prevented:", error);
          // This might happen due to autoplay restrictions
        });
      } else {
        console.log("Background music is already playing");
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
