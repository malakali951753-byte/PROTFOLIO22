import './About.css';
import { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';

export default function About() {
  const [isRevealed, setIsRevealed] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth the mouse values for the 3D tilt effect
  const smoothX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const smoothY = useSpring(mouseY, { stiffness: 100, damping: 30 });

  // Map mouse position to rotation angles (subtle effect)
  const rotateX = useTransform(smoothY, [-windowSize.height / 2, windowSize.height / 2], [5, -5]);
  const rotateY = useTransform(smoothX, [-windowSize.width / 2, windowSize.width / 2], [-5, 5]);

  useEffect(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleMouseMove = (e) => {
    // Only apply 3D effect on desktop sizes
    if (windowSize.width > 900) {
      mouseX.set(e.clientX - windowSize.width / 2);
      mouseY.set(e.clientY - windowSize.height / 2);
    }
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section 
      className="about-section" 
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div 
        className={`magical-book ${isRevealed ? 'revealed' : ''}`} 
        onClick={() => setIsRevealed(true)}
        style={{ rotateX, rotateY, perspective: 1000 }}
      >
        {/* Animated Map Background (always visible, behind content) */}
        <div className="living-map-background">
          <svg className="map-paths" viewBox="0 0 1000 600" preserveAspectRatio="none">
            <motion.path 
              d="M 100 500 Q 250 400 400 450 T 700 200 T 900 100" 
              fill="none" 
              stroke="rgba(92, 64, 51, 0.15)" 
              strokeWidth="2" 
              strokeDasharray="10 10"
              animate={{ strokeDashoffset: [200, 0] }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            />
            <motion.path 
              d="M 200 100 C 300 150 400 50 500 200 S 600 400 800 350" 
              fill="none" 
              stroke="rgba(92, 64, 51, 0.1)" 
              strokeWidth="1.5" 
              strokeDasharray="5 15"
              animate={{ strokeDashoffset: [-200, 0] }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            />
            {/* Animated footsteps moving along a path */}
            <motion.circle
              cx="0" cy="0" r="2" fill="rgba(92, 64, 51, 0.3)"
              animate={{
                offsetDistance: ["0%", "100%"],
                opacity: [0, 1, 1, 0]
              }}
              style={{
                offsetPath: "path('M 100 500 Q 250 400 400 450 T 700 200 T 900 100')"
              }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            />
          </svg>
          <div className="map-markings"></div>
        </div>

        {!isRevealed && (
          <div className="reveal-hint">
            <motion.p
              animate={{ opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              The secrets are hidden... Tap to reveal.
            </motion.p>
          </div>
        )}
        
        <div className="book-page left-page">
          <motion.div 
            className="portrait-frame"
            initial={{ opacity: 0, filter: 'blur(10px)', scale: 0.95 }}
            animate={isRevealed ? { opacity: 1, filter: 'blur(0px)', scale: 1 } : {}}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          >
            <img src="/assets/images/mee.jpeg" alt="Malak Ali" className="portrait-image" />
          </motion.div>
        </div>
        
        <div className="book-page right-page">
          <motion.div
            className="about-content"
            initial={{ opacity: 0, filter: 'blur(10px)', scale: 0.95 }}
            animate={isRevealed ? { opacity: 1, filter: 'blur(0px)', scale: 1 } : {}}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          >
            <h2 className="about-title handwritten">MALAK ALI</h2>
            
            <p className="about-text ink-text">
              A Business Technology student with a passion for technology, creativity, and continuous growth. I'm constantly developing my skills, exploring new technologies, and turning ideas into meaningful digital experiences.
            </p>
            
            <p className="about-quote">Every journey begins with a little magic.</p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
