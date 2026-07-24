import './Skills.css';
import { motion } from 'framer-motion';

export default function Skills() {
  const skillsList = [
    { name: "HTML5", icon: "🔥" },
    { name: "CSS3", icon: "✨" },
    { name: "JavaScript", icon: "⚡" },
    { name: "React.js", icon: "🔮" },
    { name: "Framer Motion", icon: "🪄" },
    { name: "Tailwind CSS", icon: "🌪️" },
    { name: "Responsive Design", icon: "🌌" },
    { name: "Git & GitHub", icon: "📜" }
  ];

  return (
    <section className="skills-section">
      <motion.div 
        className="skills-container"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h2 className="skills-title">Skills</h2>
        <div className="skills-grid">
          {skillsList.map((skill, index) => (
            <motion.div 
              key={index}
              className="skill-item"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className="skill-icon">{skill.icon}</div>
              <div className="skill-name">{skill.name}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
