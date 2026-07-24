import './Contact.css';
import { motion } from 'framer-motion';

export default function Contact() {
  const envelopes = [
    {
      id: 1,
      title: "LINKEDIN",
      detail: "linkedin.com/in/malak-ali-ab1b8536a",
      sealColor: "#1a365d",
      actions: [
        { label: "OPEN LINKEDIN", url: "https://www.linkedin.com/in/malak-ali-ab1b8536a?utm_source=share_via&utm_content=profile&utm_medium=member_android" }
      ]
    },
    {
      id: 2,
      title: "EMAIL",
      detail: "malak.a.personal@gmail.com",
      sealColor: "#721c24",
      actions: [
        { label: "SEND EMAIL", url: "mailto:malak.a.personal@gmail.com" }
      ]
    },
    {
      id: 3,
      title: "PHONE / WHATSAPP",
      detail: "+20 1019154612",
      sealColor: "#5c4033",
      actions: [
        { label: "CALL NOW", url: "tel:+201019154612" },
        { label: "WHATSAPP", url: "https://wa.me/201019154612" }
      ]
    }
  ];

  return (
    <section className="contact-section">
      <div className="contact-header">
        <h2 className="contact-title">CONTACT ME</h2>
        <div className="filigree-divider"></div>
        <p className="contact-subtitle">Send an owl, or choose a magical envelope below.</p>
      </div>

      <div className="desk-container">
        {envelopes.map((env) => (
          <div key={env.id} className="envelope-wrapper">
            
            <div className="envelope">
              {/* Back of Envelope */}
              <div className="env-back"></div>
              
              {/* The Letter (Parchment) */}
              <div className="env-letter">
                <div className="letter-content">
                  <h3 className="letter-title">{env.title}</h3>
                  <p className="letter-detail">{env.detail}</p>
                  <div className="letter-actions">
                    {env.actions.map((action, i) => (
                      <a 
                        key={i} 
                        href={action.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="letter-btn"
                      >
                        {action.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Front of Envelope */}
              <div className="env-front"></div>
              
              {/* Envelope Flap and Seal */}
              <div className="env-flap">
                <div className="env-seal" style={{ backgroundColor: env.sealColor }}>
                  <div className="seal-inner"></div>
                </div>
              </div>

            </div>

          </div>
        ))}
      </div>

    </section>
  );
}
