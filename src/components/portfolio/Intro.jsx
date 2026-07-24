import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Intro.css';

export default function Intro({ onStart }) {
  const [step, setStep] = useState(0);
  const [isFlashing, setIsFlashing] = useState(false);

  useEffect(() => {
    if (step === 0) {
      const timer = setTimeout(() => setStep(1), 3500);
      return () => clearTimeout(timer);
    }
  }, [step]);

  const handleStart = () => {
    if (step === 1 && !isFlashing) {
      setIsFlashing(true);
      // Wait for the spell explosion animation to peak before unmounting
      setTimeout(() => {
        onStart();
      }, 1500); 
    }
  };

  useEffect(() => {
    const handleKeyDown = () => {
      handleStart();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [step, isFlashing, onStart]);

  // Ambient particles
  const ambientParticles = Array.from({ length: 30 }).map((_, i) => ({
    id: i,
    size: Math.random() * 3 + 1,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 3 + 2,
    delay: Math.random() * 2,
  }));

  // Explosion burst particles
  const burstParticles = Array.from({ length: 50 }).map((_, i) => ({
    id: i,
    angle: (i * (360 / 50)) * (Math.PI / 180) + (Math.random() * 0.2),
    distance: Math.random() * 800 + 200,
    size: Math.random() * 6 + 2,
    duration: Math.random() * 0.8 + 0.6
  }));

  return (
    <motion.div 
      className="intro-container" 
      onClick={handleStart}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
    >
      {/* Background Particles */}
      <div className="intro-particles">
        {ambientParticles.map(p => (
          <motion.div
            key={p.id}
            className="intro-particle"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.x}%`,
              top: `${p.y}%`,
            }}
            animate={{
              opacity: [0, 0.8, 0],
              scale: [0.5, 1.2, 0.5],
              y: [0, -15, 0]
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 0 ? (
          <motion.div
            key="step1"
            initial={{ opacity: 0, filter: 'blur(10px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, filter: 'blur(10px)' }}
            transition={{ duration: 1.5 }}
            className="intro-step1-text"
          >
            Something magical is waiting...
          </motion.div>
        ) : (
          <motion.div
            key="step2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="intro-step2-content"
          >
            <h1 className="intro-main-title">MALAK ALI</h1>
            <h2 className="intro-main-subtitle">PORTFOLIO</h2>
            <p className="intro-tagline">Every journey begins with a little magic.</p>
            
            <button className="intro-begin-btn" onClick={(e) => { e.stopPropagation(); handleStart(); }}>
              ✦ TAP TO BEGIN
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cinematic Magical Expansion / Explosion */}
      <AnimatePresence>
        {isFlashing && (
          <div className="magical-explosion-container">
            {/* The Main Bloom */}
            <motion.div 
              className="magical-explosion-bloom"
              initial={{ scale: 0, opacity: 1 }}
              animate={{ scale: 4, opacity: 0 }}
              transition={{ duration: 1.8, ease: "easeOut" }}
            />
            {/* Burst Particles */}
            {burstParticles.map(p => (
              <motion.div
                key={p.id}
                className="explosion-burst-particle"
                initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                animate={{
                  x: Math.cos(p.angle) * p.distance,
                  y: Math.sin(p.angle) * p.distance,
                  opacity: 0,
                  scale: 0
                }}
                transition={{ duration: p.duration, ease: "easeOut" }}
                style={{ width: p.size, height: p.size }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
