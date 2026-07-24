import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Certificates.css';

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [clicks, setClicks] = useState([]);
  const [isMobile, setIsMobile] = useState(false);

  const certificates = [
    { id: 1, src: '/assets/images/certificates/1.jpeg', alt: 'Certificate 1' },
    { id: 2, src: '/assets/images/certificates/2.jpeg', alt: 'Certificate 2' },
    { id: 3, src: '/assets/images/certificates/3.jpeg', alt: 'Certificate 3' },
  ];

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) {
      setIsMobile(true);
      return;
    }

    const handleMouseMove = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleSectionClick = (e) => {
    if (isMobile) return;
    const newClick = {
      id: Date.now(),
      x: mousePosition.x, // Originates from snitch position
      y: mousePosition.y,
      particles: Array.from({ length: 12 }).map((_, i) => ({
        id: i,
        angle: (i * 30) * (Math.PI / 180),
        distance: Math.random() * 30 + 20
      }))
    };
    
    setClicks((prev) => [...prev, newClick]);
    
    setTimeout(() => {
      setClicks((prev) => prev.filter(c => c.id !== newClick.id));
    }, 800);
  };

  return (
    <section className="certificates-section" onClick={handleSectionClick}>
      <div className="cert-header">
        <h2 className="cert-title">MY MAGICAL ACHIEVEMENTS</h2>
        <div className="filigree-divider"></div>
        <p className="cert-subtitle">Every achievement is another step in the journey.</p>
      </div>

      <div className="cert-gallery">
        {certificates.map((cert) => (
          <motion.div
            key={cert.id}
            className="cert-frame-wrapper"
            whileHover={{ scale: 1.05, zIndex: 10, translateZ: 20 }}
            onClick={(e) => {
              e.stopPropagation(); // don't trigger section click twice
              setSelectedCert(cert.src);
            }}
          >
            <div className="cert-frame">
              <img src={cert.src} alt={cert.alt} className="cert-image" />
              <div className="frame-overlay"></div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Realistic Golden Snitch */}
      {!isMobile && (
        <>
          <motion.div
            className="golden-snitch"
            animate={{
              x: mousePosition.x,
              y: mousePosition.y,
              rotate: [0, 15, -15, 0],
              yOffset: [0, -10, 10, 0] // subtle floating
            }}
            transition={{
              x: { type: "spring", stiffness: 40, damping: 25, mass: 1.5 }, // slight delay and weight
              y: { type: "spring", stiffness: 40, damping: 25, mass: 1.5 },
              rotate: { duration: 3, repeat: Infinity, ease: "easeInOut" },
              yOffset: { duration: 2.5, repeat: Infinity, ease: "easeInOut" }
            }}
          >
            {/* Click spark effect specifically for Snitch area */}
            <AnimatePresence>
              {clicks.map((click) => (
                <div key={click.id} className="snitch-click-burst">
                  {click.particles.map((p) => (
                    <motion.div
                      key={p.id}
                      className="snitch-burst-particle"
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
            </AnimatePresence>

            <div className="snitch-body">
              <div className="snitch-detail-line-1"></div>
              <div className="snitch-detail-line-2"></div>
            </div>
            <div className="snitch-wing left"></div>
            <div className="snitch-wing right"></div>
          </motion.div>
        </>
      )}

      {/* Modal for full view */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            className="cert-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              className="modal-content"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={selectedCert} alt="Enlarged Certificate" className="full-cert-image" />
              <button className="close-modal" onClick={() => setSelectedCert(null)}>✕</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
