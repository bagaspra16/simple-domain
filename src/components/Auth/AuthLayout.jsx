import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { LoginForm } from './LoginForm';

export function AuthLayout({ onLoginSuccess }) {
  const [dimensions, setDimensions] = useState({ width: 1920, height: 1080 });
  const canvasRef = useRef(null);

  useEffect(() => {
    const updateDimensions = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    
    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = dimensions.width;
    canvas.height = dimensions.height;

    const gridSize = 50;
    const lines = [];

    // Create grid lines
    for (let x = 0; x < canvas.width; x += gridSize) {
      lines.push({ type: 'vertical', x });
    }
    for (let y = 0; y < canvas.height; y += gridSize) {
      lines.push({ type: 'horizontal', y });
    }

    let animationFrame;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = 'rgba(0, 217, 255, 0.1)';
      ctx.lineWidth = 1;

      const time = Date.now() * 0.0005;

      lines.forEach((line) => {
        if (line.type === 'vertical') {
          ctx.beginPath();
          ctx.moveTo(line.x, 0);
          ctx.lineTo(line.x, canvas.height);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.moveTo(0, line.y);
          ctx.lineTo(canvas.width, line.y);
          ctx.stroke();
        }
      });

      // Add subtle glow effect
      const glowIntensity = Math.sin(time) * 0.05 + 0.1;
      ctx.strokeStyle = `rgba(0, 217, 255, ${glowIntensity})`;
      
      // Highlight some lines
      const highlightX = Math.floor((Math.sin(time) * 0.5 + 0.5) * (canvas.width / gridSize)) * gridSize;
      const highlightY = Math.floor((Math.cos(time * 0.7) * 0.5 + 0.5) * (canvas.height / gridSize)) * gridSize;
      
      ctx.beginPath();
      ctx.moveTo(highlightX, 0);
      ctx.lineTo(highlightX, canvas.height);
      ctx.stroke();
      
      ctx.beginPath();
      ctx.moveTo(0, highlightY);
      ctx.lineTo(canvas.width, highlightY);
      ctx.stroke();

      animationFrame = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [dimensions]);

  return (
    <div className="min-h-screen bg-[#0A0A0F] flex items-center justify-center p-4 relative overflow-hidden" style={{ background: 'radial-gradient(1200px circle at 10% -10%, rgba(77,163,255,0.18), transparent 40%), radial-gradient(900px circle at 85% 110%, rgba(16,85,201,0.18), transparent 35%), linear-gradient(135deg, #0A2240 0%, #0E2B62 50%, #0A2240 100%)' }}>
      {/* Animated grid canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ mixBlendMode: 'screen' }}
      />
      
      {/* Gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1055C9]/12 via-transparent to-[#0E3BAE]/12 pointer-events-none" />
      
      {/* Floating particles effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#1055C9] rounded-full"
            style={{ boxShadow: '0 0 10px rgba(16, 85, 201, 0.6)' }}
            initial={{
              x: Math.random() * dimensions.width,
              y: Math.random() * dimensions.height,
            }}
            animate={{
              y: [null, Math.random() * dimensions.height],
              x: [null, Math.random() * dimensions.width],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: Math.random() * 4 + 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 w-full flex justify-center">
        <LoginForm onSuccess={onLoginSuccess} />
      </div>
    </div>
  );
}

