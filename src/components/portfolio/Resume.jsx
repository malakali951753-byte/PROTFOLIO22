import './Resume.css';
import { motion } from 'framer-motion';

export default function Resume() {
  return (
    <section className="resume-section">
      <h2 className="resume-main-title">CV</h2>
      <motion.div 
        className="parchment-scroll"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <div className="parchment-content">
          <div className="cv-header">
            <h3>MALAK ALI HASSAN AHMED</h3>
            <p>Business Technology Student | Front-End Development Enthusiast</p>
          </div>
          
          <div className="cv-grid">
            <div className="cv-col">
              <h4>Education</h4>
              <p><strong>Bachelor of Business Technology</strong></p>
              <p>Canadian International College (CIC)</p>
              <p>Third-Year Student (Expected 2028)</p>

              <h4>Experience</h4>
              <p><strong>Online Sales Representative</strong></p>
              <p>Velora Sportswear | Part-Time</p>
              <p><strong>Frontend Development Member</strong></p>
              <p>IT Committee, Enactus CIC | 2025 – 2026</p>
              <p><strong>Media & Video Editing Member</strong></p>
              <p>Enactus CIC | 2024 – 2025</p>
            </div>
            <div className="cv-col">
              <h4>Certifications</h4>
              <p>Applied Frontend Development (2026-05)</p>
              <p>Digital Awareness & Cybersecurity Workshop (2025-05)</p>
              <p>Foundations of Information Security Management (2026-01)</p>

              <h4>Technical Skills</h4>
              <p>Microsoft Office, Digital Media Production, Basic Frontend Development, Video Editing, Content Creation</p>
              
              <h4>Professional Skills</h4>
              <p>Communication, Sales, Problem Solving, Adaptability, Teamwork</p>

              <h4>Languages</h4>
              <p>Arabic (Native), English (B1)</p>
            </div>
          </div>
          
          <div className="cv-download">
            <a href="/assets/cv/cv1.pdf" download className="download-btn">DOWNLOAD MY RESUME</a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
