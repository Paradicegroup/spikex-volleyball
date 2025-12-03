import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Gift, Bell, TrendingUp } from 'lucide-react';
import './Newsletter.css';

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setTimeout(() => {
        setIsSubscribed(true);
        setEmail('');
        setTimeout(() => setIsSubscribed(false), 3000);
      }, 500);
    }
  };

  const benefits = [
    { icon: <Gift size={24} />, text: '10% de réduction sur votre première commande' },
    { icon: <Bell size={24} />, text: 'Accès anticipé aux nouvelles collections' },
    { icon: <TrendingUp size={24} />, text: 'Conseils d\'entraînement exclusifs' }
  ];

  return (
    <section className="newsletter">
      <div className="newsletter-container">
        <motion.div
          className="newsletter-content"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="newsletter-left">
            <motion.div
              className="newsletter-icon"
              animate={{ 
                rotate: [0, 10, -10, 10, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                repeatDelay: 2
              }}
            >
              <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="10" y="20" width="60" height="40" stroke="white" strokeWidth="3" rx="5"/>
                <path d="M10 25L40 45L70 25" stroke="white" strokeWidth="3"/>
                <circle cx="60" cy="20" r="10" fill="#FF914D" stroke="white" strokeWidth="2"/>
                <text x="60" y="25" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">!</text>
              </svg>
            </motion.div>
            
            <div className="newsletter-text">
              <h2>Rejoignez la Team SpikeX!</h2>
              <p>Recevez nos dernières offres et actualités directement dans votre boîte mail</p>
            </div>
          </div>

          <div className="newsletter-right">
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <div className="form-input-wrapper">
                <input
                  type="email"
                  placeholder="Votre adresse email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="newsletter-input"
                />
                <motion.button
                  type="submit"
                  className="newsletter-button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {isSubscribed ? 'Inscrit ✓' : <><Send size={20} /> S'abonner</>}
                </motion.button>
              </div>
            </form>

            <div className="benefits-list">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  className="benefit-item"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <span className="benefit-icon">{benefit.icon}</span>
                  <span>{benefit.text}</span>
                </motion.div>
              ))}
            </div>

            {isSubscribed && (
              <motion.div
                className="success-message"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                Merci de votre inscription! Vérifiez votre email pour confirmer.
              </motion.div>
            )}
          </div>
        </motion.div>

        <div className="newsletter-decoration">
          <motion.div
            className="decoration-ball"
            animate={{ 
              x: [0, 30, 0],
              y: [0, -20, 0],
              rotate: 360
            }}
            transition={{ 
              duration: 8,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default Newsletter;