import { useEffect, useState, useRef } from 'react';

interface FireworkParticle {
  x: number;
  y: number;
  color: string;
  radius: number;
  velocityX: number;
  velocityY: number;
  alpha: number;
  trail?: boolean;
  spin?: number;
  scale?: number;
}

const Fireworks = () => {
  const [particles, setParticles] = useState<FireworkParticle[]>([]);
  const requestRef = useRef<number>();
  const previousTimeRef = useRef<number>(0);
  const intervalRef = useRef<NodeJS.Timeout>();
  
  useEffect(() => {
    // Create initial fireworks
    createFireworks();
    
    // Add new fireworks every 400ms for a continuous celebration effect
    intervalRef.current = setInterval(() => {
      if (Math.random() > 0.3) { // 70% chance to create new fireworks
        createFireworks();
      }
    }, 400);
    
    // Animation loop
    const animate = (time: number) => {
      if (previousTimeRef.current === 0) {
        previousTimeRef.current = time;
      }
      
      // Update particles with physics and effects
      setParticles(prevParticles => 
        prevParticles
          .map(particle => ({
            ...particle,
            x: particle.x + particle.velocityX,
            y: particle.y + particle.velocityY + 0.08, // Add gravity
            velocityX: particle.velocityX * 0.98, // Add air resistance
            velocityY: particle.velocityY * 0.98, // Add air resistance
            alpha: particle.alpha * 0.94, // Fade out
            radius: particle.trail ? particle.radius * 0.96 : particle.radius, // Shrink trail particles
            scale: particle.scale ? particle.scale * 0.99 : 1 // Scale effect for special particles
          }))
          .filter(particle => particle.alpha > 0.05) // Remove faded particles
      );
      
      requestRef.current = requestAnimationFrame(animate);
    };
    
    requestRef.current = requestAnimationFrame(animate);
    
    // Cleanup animation and interval
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);
  
  const createFireworks = () => {
    const newParticles: FireworkParticle[] = [];
    
    // Create 3-4 firework bursts at different positions across the viewbox
    const burstCount = Math.floor(Math.random() * 2) + 3;
    for (let i = 0; i < burstCount; i++) {
      const x = Math.random() * 80 + 10; // Position between 10-90% of width
      const y = Math.random() * 50 + 10; // Position in top half of screen
      createFireworkBurst(newParticles, x, y);
    }
    
    setParticles(prevParticles => [...prevParticles, ...newParticles]);
  };
  
  const createFireworkBurst = (particles: FireworkParticle[], x: number, y: number) => {
    // Bright, vibrant colors perfect for children's games
    const colors = [
      '#FF453A', // Red
      '#FF9F0A', // Orange
      '#FFD60A', // Yellow
      '#32D74B', // Green
      '#64D2FF', // Light Blue
      '#0A84FF', // Blue
      '#BF5AF2', // Purple
      '#FF2D55', // Pink
      '#FFFFFF'  // White
    ];
    
    // Choose a primary color for this burst
    const primaryColor = colors[Math.floor(Math.random() * colors.length)];
    
    // Create different firework patterns
    const burstType = Math.floor(Math.random() * 3);
    
    switch (burstType) {
      case 0: // Standard circular burst
        // Create 40-60 particles per standard burst
        const particleCount = Math.floor(Math.random() * 20) + 40;
        for (let i = 0; i < particleCount; i++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = Math.random() * 2.5 + 1;
          
          // 70% chance to use primary color, 30% for random color
          const particleColor = Math.random() > 0.3 
            ? primaryColor 
            : colors[Math.floor(Math.random() * colors.length)];
          
          particles.push({
            x,
            y,
            color: particleColor,
            radius: Math.random() * 3 + 1.5,
            velocityX: Math.cos(angle) * speed,
            velocityY: Math.sin(angle) * speed,
            alpha: 1
          });
          
          // Add smaller trail particles for some bursts
          if (Math.random() > 0.7) {
            particles.push({
              x,
              y,
              color: particleColor,
              radius: Math.random() * 1.5 + 0.5,
              velocityX: Math.cos(angle) * (speed * 0.3),
              velocityY: Math.sin(angle) * (speed * 0.3),
              alpha: 0.7,
              trail: true
            });
          }
        }
        break;
      
      case 1: // Ring burst
        // Create a perfect ring with 24-30 evenly spaced particles
        const ringCount = Math.floor(Math.random() * 6) + 24;
        for (let i = 0; i < ringCount; i++) {
          const angle = (i / ringCount) * Math.PI * 2;
          const speed = Math.random() * 0.5 + 1.8; // More uniform speed
          
          particles.push({
            x,
            y,
            color: primaryColor,
            radius: Math.random() * 2 + 2,
            velocityX: Math.cos(angle) * speed,
            velocityY: Math.sin(angle) * speed,
            alpha: 1,
            scale: 1.2
          });
        }
        break;
      
      case 2: // Star pattern
        // Create 5-8 arms of a star pattern
        const armCount = Math.floor(Math.random() * 3) + 5;
        for (let arm = 0; arm < armCount; arm++) {
          const baseAngle = (arm / armCount) * Math.PI * 2;
          
          // Create 6-8 particles along each arm
          for (let i = 0; i < 8; i++) {
            const speed = 0.5 + (i * 0.3); // Particles further out move faster
            
            particles.push({
              x,
              y, 
              color: primaryColor,
              radius: 3 - (i * 0.2), // Larger particles at center, smaller at edges
              velocityX: Math.cos(baseAngle) * speed,
              velocityY: Math.sin(baseAngle) * speed,
              alpha: 1,
              spin: Math.random() * 0.1
            });
          }
        }
        break;
    }
  };
  
  return (
    <div className="absolute inset-0 pointer-events-none z-20" style={{ mixBlendMode: 'screen' }}>
      <svg 
        width="100%" 
        height="100%" 
        viewBox="0 0 100 100" 
        overflow="visible"
      >
        {/* Add a subtle glow filter for particles */}
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        
        {/* Render all particles with glow effect */}
        <g filter="url(#glow)">
          {particles.map((particle, index) => (
            <circle
              key={index}
              cx={particle.x}
              cy={particle.y}
              r={particle.radius * (particle.scale || 1)}
              fill={particle.color}
              opacity={particle.alpha}
            />
          ))}
        </g>
      </svg>
    </div>
  );
};

export default Fireworks;
