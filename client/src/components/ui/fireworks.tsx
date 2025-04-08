import { useEffect, useState } from 'react';

interface FireworkParticle {
  x: number;
  y: number;
  color: string;
  radius: number;
  velocityX: number;
  velocityY: number;
  alpha: number;
}

const Fireworks = () => {
  const [particles, setParticles] = useState<FireworkParticle[]>([]);
  
  useEffect(() => {
    // Create initial fireworks
    createFireworks();
    
    // Animation frame for updating particles
    let animationFrameId: number;
    let lastTime = 0;
    
    const animate = (time: number) => {
      const deltaTime = time - lastTime;
      lastTime = time;
      
      // Update particles
      setParticles(prevParticles => 
        prevParticles
          .map(particle => ({
            ...particle,
            x: particle.x + particle.velocityX,
            y: particle.y + particle.velocityY + 0.05, // Add gravity
            velocityX: particle.velocityX * 0.99, // Add air resistance
            velocityY: particle.velocityY * 0.99, // Add air resistance
            alpha: particle.alpha * 0.96 // Fade out
          }))
          .filter(particle => particle.alpha > 0.1) // Remove faded particles
      );
      
      animationFrameId = requestAnimationFrame(animate);
    };
    
    animationFrameId = requestAnimationFrame(animate);
    
    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);
  
  const createFireworks = () => {
    const newParticles: FireworkParticle[] = [];
    
    // Create 3 firework bursts at different positions
    createFireworkBurst(newParticles, Math.random() * 50 + 25, Math.random() * 50 + 25);
    createFireworkBurst(newParticles, Math.random() * 50 + 50, Math.random() * 50 + 50);
    createFireworkBurst(newParticles, Math.random() * 50 + 25, Math.random() * 50 + 75);
    
    setParticles(prevParticles => [...prevParticles, ...newParticles]);
  };
  
  const createFireworkBurst = (particles: FireworkParticle[], x: number, y: number) => {
    const colors = [
      '#FF5252', '#FF4081', '#E040FB', '#7C4DFF', 
      '#536DFE', '#448AFF', '#40C4FF', '#18FFFF',
      '#64FFDA', '#69F0AE', '#B2FF59', '#EEFF41'
    ];
    
    // Create 50 particles per burst
    for (let i = 0; i < 50; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 1.5 + 0.5;
      
      particles.push({
        x,
        y,
        color: colors[Math.floor(Math.random() * colors.length)],
        radius: Math.random() * 3 + 1,
        velocityX: Math.cos(angle) * speed,
        velocityY: Math.sin(angle) * speed,
        alpha: 1
      });
    }
  };
  
  return (
    <div className="absolute inset-0 pointer-events-none z-20">
      <svg width="100%" height="100%" viewBox="0 0 100 100">
        {particles.map((particle, index) => (
          <circle
            key={index}
            cx={particle.x}
            cy={particle.y}
            r={particle.radius}
            fill={particle.color}
            opacity={particle.alpha}
          />
        ))}
      </svg>
    </div>
  );
};

export default Fireworks;
