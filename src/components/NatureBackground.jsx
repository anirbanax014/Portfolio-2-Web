import { useEffect, useState, useRef } from "react";

export const NatureBackground = () => {
  const [particles, setParticles] = useState([]);
  const [lightRays, setLightRays] = useState([]);
  const [butterflies, setButterflies] = useState([]);
  const [ripples, setRipples] = useState([]);
  const canvasRef = useRef(null);
  
  useEffect(() => {
    generateParticles();
    generateLightRays();
    generateButterflies();
    generateRipples();
    
    const handleResize = () => {
      generateParticles();
      generateLightRays();
      generateRipples();
    };
    
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    let time = 0;
    
    const animate = () => {
      time += 0.001;
      
      // Create subtle gradient background
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, `hsl(${200 + Math.sin(time) * 5}, 60%, 95%)`);
      gradient.addColorStop(1, `hsl(${180 + Math.cos(time * 0.7) * 5}, 70%, 98%)`);
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      requestAnimationFrame(animate);
    };
    
    animate();
  }, []);
  
  const generateParticles = () => {
    const particleCount = Math.floor((window.innerWidth * window.innerHeight) / 8000);
    const newParticles = [];
    
    for (let i = 0; i < particleCount; i++) {
      newParticles.push({
        id: i,
        size: Math.random() * 4 + 1,
        x: Math.random() * 100,
        y: Math.random() * 100,
        opacity: Math.random() * 0.5 + 0.1,
        animationDuration: Math.random() * 15 + 10,
        delay: Math.random() * 5,
        color: `hsl(${Math.random() * 30 + 40}, 70%, 80%)` // Soft yellows and greens
      });
    }
    
    setParticles(newParticles);
  };
  
  const generateLightRays = () => {
    const rayCount = 5;
    const newRays = [];
    
    for (let i = 0; i < rayCount; i++) {
      newRays.push({
        id: i,
        x: Math.random() * 100,
        y: 0,
        length: Math.random() * 30 + 20,
        width: Math.random() * 10 + 5,
        opacity: Math.random() * 0.2 + 0.05,
        angle: Math.random() * 30 + 30, // 30-60 degrees
        animationDuration: Math.random() * 20 + 15,
        delay: Math.random() * 10
      });
    }
    
    setLightRays(newRays);
  };
  
  const generateButterflies = () => {
    const butterflyCount = 3;
    const newButterflies = [];
    
    for (let i = 0; i < butterflyCount; i++) {
      newButterflies.push({
        id: i,
        size: Math.random() * 20 + 15,
        x: Math.random() * 100,
        y: Math.random() * 50 + 20,
        speed: Math.random() * 30 + 20,
        delay: Math.random() * 15,
        opacity: Math.random() * 0.6 + 0.3,
        color: `hsl(${Math.random() * 60 + 300}, 70%, 70%)` // Soft purples and pinks
      });
    }
    
    setButterflies(newButterflies);
  };
  
  const generateRipples = () => {
    const rippleCount = 4;
    const newRipples = [];
    
    for (let i = 0; i < rippleCount; i++) {
      newRipples.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 100 + 50,
        opacity: Math.random() * 0.2 + 0.05,
        animationDuration: Math.random() * 10 + 8,
        delay: Math.random() * 15,
        color: `hsl(${Math.random() * 40 + 180}, 60%, 80%)` // Soft blues and greens
      });
    }
    
    setRipples(newRipples);
  };
  
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Canvas for subtle gradient background */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full"
      />
      
      {/* Light rays */}
      {lightRays.map((ray) => (
        <div
          key={ray.id}
          className="absolute origin-top"
          style={{
            left: `${ray.x}%`,
            top: `${ray.y}%`,
            width: `${ray.length}vw`,
            height: `${ray.width}px`,
            background: `linear-gradient(to bottom, rgba(255,255,200,${ray.opacity}), transparent)`,
            transform: `rotate(${ray.angle}deg)`,
            animation: `subtle-pulse ${ray.animationDuration}s ease-in-out ${ray.delay}s infinite`,
            zIndex: 1
          }}
        />
      ))}
      
      {/* Ripples */}
      {ripples.map((ripple) => (
        <div
          key={ripple.id}
          className="absolute rounded-full border"
          style={{
            left: `${ripple.x}%`,
            top: `${ripple.y}%`,
            width: `${ripple.size}px`,
            height: `${ripple.size}px`,
            borderColor: ripple.color,
            opacity: ripple.opacity,
            animation: `ripple-expand ${ripple.animationDuration}s ease-out ${ripple.delay}s infinite`,
            zIndex: 2
          }}
        />
      ))}
      
      {/* Floating particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            backgroundColor: particle.color,
            opacity: particle.opacity,
            animation: `float-particle ${particle.animationDuration}s ease-in-out ${particle.delay}s infinite`,
            zIndex: 3
          }}
        />
      ))}
      
      {/* Butterflies */}
      {butterflies.map((butterfly) => (
        <div
          key={butterfly.id}
          className="absolute"
          style={{
            left: `${butterfly.x}%`,
            top: `${butterfly.y}%`,
            opacity: butterfly.opacity,
            animation: `fly-butterfly ${butterfly.speed}s ease-in-out ${butterfly.delay}s infinite`,
            zIndex: 4
          }}
        >
          <svg width={butterfly.size} height={butterfly.size * 0.7} viewBox="0 0 24 16">
            <path 
              d="M12,8 C6,4 3,6 3,8 C3,10 6,12 12,8 C18,12 21,10 21,8 C21,6 18,4 12,8 Z" 
              fill={butterfly.color} 
              opacity="0.7"
            />
          </svg>
        </div>
      ))}
    </div>
  );
};