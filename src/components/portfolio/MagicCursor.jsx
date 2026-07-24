import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './MagicCursor.css';

export default function MagicCursor() {
  const [trail, setTrail] = useState([]);
  const [clicks, setClicks] = useState([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if the device is touch-based
    if (window.matchMedia("(pointer: coarse)").matches) {
      setIsMobile(true);
      return;
    }

    const handleMouseMove = (e) => {
      // Add new trail particle
      const newParticle = {
        id: Date.now() + Math.random(),
        x: e.clientX,
        y: e.clientY,
      };

      setTrail((prev) => {
        const updated = [...prev, newParticle];
        if (updated.length > 20) return updated.slice(updated.length - 20);
        return updated;
      });
    };

    const handleClick = (e) => {
      // Create a burst of particles on click
      const newClick = {
        id: Date.now(),
        x: e.clientX,
        y: e.clientY,
        particles: Array.from({ length: 8 }).map((_, i) => ({
          id: i,
          angle: (i * 45) * (Math.PI / 180),
          distance: Math.random() * 20 + 20
        }))
      };
      
      setClicks((prev) => [...prev, newClick]);
      
      // Cleanup click effect after 1 second
      setTimeout(() => {
        setClicks((prev) => prev.filter(c => c.id !== newClick.id));
      }, 1000);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);

    // Cleanup old trail particles periodically to prevent infinite growth when idle
    const cleanupInterval = setInterval(() => {
      setTrail((prev) => (prev.length > 0 ? prev.slice(1) : []));
    }, 50);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
      clearInterval(cleanupInterval);
    };
  }, []);

  if (isMobile) return null;

  return (
    <div className="magic-cursor-container">
      {/* Trail */}
      <AnimatePresence>
        {trail.map((p, index) => (
          <motion.div
            key={p.id}
            className="trail-particle"
            initial={{ opacity: 0.8, scale: 1 }}
            animate={{ opacity: 0, scale: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            style={{
              left: p.x,
              top: p.y,
              // Older particles are smaller
              transform: `translate(-50%, -50%) scale(${index / 20})`
            }}
          />
        ))}
      </AnimatePresence>

      {/* Click Bursts */}
      {clicks.map((click) => (
        <div key={click.id} className="click-burst" style={{ left: click.x, top: click.y }}>
          {click.particles.map((p) => (
            <motion.div
              key={p.id}
              className="burst-particle"
              initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
              animate={{
                x: Math.cos(p.angle) * p.distance,
                y: Math.sin(p.angle) * p.distance,
                opacity: 0,
                scale: 0
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
