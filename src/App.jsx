import { useState, useEffect, useRef } from 'react';
import Intro from './components/portfolio/Intro';
import About from './components/portfolio/About';
import Skills from './components/portfolio/Skills';
import Projects from './components/portfolio/Projects';
import Certificates from './components/portfolio/Certificates';
import Resume from './components/portfolio/Resume';
import Contact from './components/portfolio/Contact';
import Farewell from './components/portfolio/Farewell';
import Hero from './components/portfolio/Hero';
import MagicCursor from './components/portfolio/MagicCursor';
import { AnimatePresence, motion } from 'framer-motion';
import bgMusic from './assets/audio/music.mp3';

function App() {
  const [started, setStarted] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    // Only handle pause/play toggles when started is true
    if (started && audioRef.current) {
      if (isAudioPlaying) {
        audioRef.current.volume = 0.2;
        try {
          const playPromise = audioRef.current.play();
          if (playPromise !== undefined) {
            playPromise.catch(e => console.log('Audio playback prevented:', e));
          }
        } catch (e) {
          console.log('Audio play error:', e);
        }
      } else {
        audioRef.current.pause();
      }
    }
  }, [isAudioPlaying, started]);

  useEffect(() => {
    if (!started || !isAudioPlaying || !audioRef.current) return;

    let fadeInterval;
    const fadeAudio = (targetVolume) => {
      if (fadeInterval) clearInterval(fadeInterval);
      
      fadeInterval = setInterval(() => {
        if (!audioRef.current) {
          clearInterval(fadeInterval);
          return;
        }
        
        const currentVol = audioRef.current.volume;
        const step = 0.05;
        
        if (Math.abs(currentVol - targetVolume) < step) {
          audioRef.current.volume = targetVolume;
          clearInterval(fadeInterval);
        } else if (currentVol < targetVolume) {
          audioRef.current.volume = Math.min(1, currentVol + step);
        } else {
          audioRef.current.volume = Math.max(0, currentVol - step);
        }
      }, 50);
    };

    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (entry.isIntersecting) {
        fadeAudio(0); // Fade out to silent
      } else {
        fadeAudio(0.2); // Fade back up to 0.2
      }
    }, { threshold: 0.1 });

    // Give DOM time to mount main components
    const timeout = setTimeout(() => {
      const farewellNode = document.querySelector('.farewell-section');
      if (farewellNode) {
        observer.observe(farewellNode);
      }
    }, 1000);

    return () => {
      clearTimeout(timeout);
      observer.disconnect();
      if (fadeInterval) clearInterval(fadeInterval);
    };
  }, [started, isAudioPlaying]);

  const toggleAudio = () => {
    setIsAudioPlaying(!isAudioPlaying);
  };

  const handleStart = () => {
    setIsAudioPlaying(true);
    setStarted(true);
    // Explicit synchronous play trigger inside the user interaction handler
    if (audioRef.current) {
      audioRef.current.volume = 0.2;
      try {
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch(e => console.log('Audio playback prevented:', e));
        }
      } catch (e) {
        console.log('Audio play error:', e);
      }
    }
  };

  const handleReset = () => {
    setStarted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  return (
    <>
      <audio ref={audioRef} src={bgMusic} loop />
      
      {/* Global Audio Toggle */}
      <button 
        onClick={toggleAudio}
        style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          zIndex: 1000,
          background: 'rgba(15,10,5,0.7)',
          backdropFilter: 'blur(5px)',
          border: '1px solid var(--color-gold-muted)',
          color: 'var(--color-gold)',
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          fontSize: '1.2rem',
          transition: 'all 0.3s ease'
        }}
      >
        {isAudioPlaying ? 'ON' : 'OFF'}
      </button>

      <AnimatePresence>
        {!started ? (
          <Intro key="intro" onStart={handleStart} />
        ) : (
          <motion.main 
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
          >
            <MagicCursor />
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Certificates />
            <Resume />
            <Contact />
            <Farewell onReset={handleReset} />
          </motion.main>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
