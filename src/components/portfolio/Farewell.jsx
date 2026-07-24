import './Farewell.css';
import { motion } from 'framer-motion';

export default function Farewell({ onReset }) {
  return (
    <section className="farewell-section">
      <motion.div 
        className="farewell-content"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 2 }}
      >
        <h2 className="mischief">Mischief Managed.</h2>
        <p className="farewell-text">Until our paths cross again...</p>
        <p className="farewell-text">Safe travels, young wizard.</p>
        <p className="signature">— Malak Ali</p>

        <button className="reset-btn" onClick={onReset}>
          Return to Hogwarts
        </button>
      </motion.div>
    </section>
  );
}
