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
    // Log initialization attempt
    console.log("Initializing audio system");
    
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
    
    // Create new audio elements with preload attribute
    const backgroundMusic = new Audio('/sounds/background.mp3');
    backgroundMusic.loop = true;
    backgroundMusic.volume = 0.4; // Slightly louder
    backgroundMusic.preload = 'auto';
    
    const hitSound = new Audio('/sounds/hit.mp3');
    hitSound.volume = 0.5;
    hitSound.preload = 'auto';
    
    const successSound = new Audio('/sounds/success.mp3');
    successSound.volume = 0.5;
    successSound.preload = 'auto';
    
    // Set state but preserve current mute settings
    set({
      backgroundMusic,
      hitSound,
      successSound,
      isLoaded: true,
      // Keep the current mute state instead of resetting it
    });
    
    // Apply current mute state to the new audio elements
    backgroundMusic.muted = get().isMuted;
    hitSound.muted = get().isMuted;
    successSound.muted = get().isMuted;
    
    // Try to play immediately if not muted
    if (!get().isMuted) {
      try {
        const playPromise = backgroundMusic.play();
        
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              console.log("Background music playing successfully");
            })
            .catch(error => {
              console.log("Background music play prevented:", error);
              
              // Retry on user interaction (first click)
              document.addEventListener('click', function playOnClick() {
                if (!get().isMuted) {
                  backgroundMusic.play()
                    .then(() => {
                      console.log("Background music playing after user interaction");
                      document.removeEventListener('click', playOnClick);
                    })
                    .catch(e => console.log("Still can't play background music:", e));
                }
              }, { once: true });
            });
        }
      } catch (error) {
        console.log("Error playing background music:", error);
      }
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
    const { backgroundMusic, isMuted, isLoaded } = get();
    
    // If audio isn't loaded yet, initialize it first
    if (!isLoaded) {
      console.log("Audio not initialized, initializing now");
      get().initializeAudio();
      return;
    }
    
    if (backgroundMusic) {
      // Always set the muted property to match the current state
      backgroundMusic.muted = isMuted;
      
      if (isMuted) {
        console.log("Background music play prevented (muted)");
        return;
      }
      
      // Force play regardless of current state
      // Reset to beginning to ensure consistent experience
      backgroundMusic.currentTime = 0;
      
      // Always try to play with a promise for better error handling
      const playPromise = backgroundMusic.play();
      
      if (playPromise !== undefined) {
        playPromise.then(() => {
          console.log("Background music playing successfully");
        }).catch(error => {
          console.log("Background music play prevented:", error);
          
          // Try to play again on user interaction (to overcome autoplay restrictions)
          document.addEventListener('click', function playOnClick() {
            if (!get().isMuted) {
              backgroundMusic.play()
                .then(() => {
                  console.log("Background music playing after user interaction");
                  document.removeEventListener('click', playOnClick);
                })
                .catch(e => console.log("Still can't play background music:", e));
            }
          }, { once: true });
        });
      }
    } else {
      console.log("No background music available, creating new instance");
      get().initializeAudio();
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
