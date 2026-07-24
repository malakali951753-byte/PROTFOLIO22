import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Projects.css';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "Royal Dior Luxury Showcase",
      description: "A high-end luxury e-commerce experience crafted with smooth UI and elegant animations.",
      color: "#D4AF37", // Golden Rose / Gold Glow
      glowClass: "glow-gold",
      technologies: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS"],
      demoUrl: "https://dior-1.vercel.app/"
    },
    {
      id: 2,
      title: "Task & Productivity Dashboard",
      description: "An intuitive task management application designed for seamless daily productivity and organizing flow.",
      color: "#00F0FF", // Electric Cyan / Blue Glow
      glowClass: "glow-cyan",
      technologies: ["JavaScript", "DOM Manipulation", "CSS3", "HTML5"],
      demoUrl: "https://task-10-g97z.vercel.app/"
    },
    {
      id: 3,
      title: "Interactive Web Application",
      description: "A feature-rich dynamic web app featuring modern user interactions and clean layout.",
      color: "#A855F7", // Mystic Purple / Amethyst Glow
      glowClass: "glow-purple",
      technologies: ["Front-End Development", "JavaScript", "Responsive Design"],
      demoUrl: "https://final1-lf1o.vercel.app/"
    },
    {
      id: 4,
      title: "Speed Typing Challenge Game",
      description: "An interactive speed typing test game measuring WPM and accuracy with live visual feedback.",
      color: "#10B981", // Emerald Green / Speed Tonic
      glowClass: "glow-green",
      technologies: ["Vanilla JavaScript", "Game Logic", "CSS Animations"],
      demoUrl: "https://malakali951753-byte.github.io/java.task/"
    }
  ];

  return (
    <section className="projects-section">
      <div className="projects-header">
        <h2 className="projects-title">PROJECTS</h2>
        <div className="filigree-divider"></div>
        <p className="projects-subtitle">"Every project is a potion crafted with code and creativity."</p>
      </div>

      <div className="potions-grid">
        {projects.map((project) => (
          <motion.div
            key={project.id}
            className={`potion-bottle ${project.glowClass}`}
            whileHover={{ y: -8 }}
            onClick={() => setSelectedProject(project)}
          >
            {/* Potion Bottle Structure */}
            <div className="bottle-cork"></div>
            <div className="bottle-neck"></div>
            <div className="bottle-body">
              <div className="potion-liquid">
                <div className="liquid-surface"></div>
                <div className="bubbles">
                  <div className="bubble b1"></div>
                  <div className="bubble b2"></div>
                  <div className="bubble b3"></div>
                </div>
              </div>
              <div className="potion-label">
                <h3>{project.title}</h3>
              </div>
            </div>
            {/* Glowing Aura */}
            <div className="potion-glow" style={{ '--potion-color': project.color }}></div>
          </motion.div>
        ))}
      </div>

      {/* Glassmorphism Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="potion-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className={`potion-modal-content ${selectedProject.glowClass}`}
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              style={{ '--potion-color': selectedProject.color }}
            >
              <button className="modal-close" onClick={() => setSelectedProject(null)}>✕</button>
              
              <div className="modal-icon-wrapper">
                <div className="modal-bottle-icon" style={{ borderColor: selectedProject.color, boxShadow: `0 0 20px ${selectedProject.color}` }}></div>
              </div>

              <h2 className="modal-title">{selectedProject.title}</h2>
              <p className="modal-desc">{selectedProject.description}</p>
              
              <div className="modal-tech-stack">
                {selectedProject.technologies.map((tech, idx) => (
                  <span key={idx} className="tech-badge" style={{ borderColor: selectedProject.color, color: selectedProject.color }}>
                    {tech}
                  </span>
                ))}
              </div>

              <a 
                href={selectedProject.demoUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="modal-action-btn"
                style={{ backgroundColor: selectedProject.color, boxShadow: `0 0 15px ${selectedProject.color}80` }}
              >
                View Project
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
