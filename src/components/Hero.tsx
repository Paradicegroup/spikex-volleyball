import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Users, Zap } from 'lucide-react';
import './Hero.css';

const Hero: React.FC = () => {
  return (
    <section className="hero" id="accueil">
      <div className="hero-background">
        <motion.div 
          className="volleyball-bg"
          animate={{ 
            rotate: 360,
            y: [0, -20, 0]
          }}
          transition={{ 
            rotate: { duration: 20, repeat: Infinity, ease: "linear" },
            y: { duration: 3, repeat: Infinity, ease: "easeInOut" }
          }}
        >
          <svg width="400" height="400" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="200" cy="200" r="180" stroke="#FF914D" strokeWidth="3" opacity="0.1"/>
            <path d="M200 20C200 20 200 150 200 200C200 250 200 380 200 380" stroke="#FF914D" strokeWidth="2" opacity="0.1"/>
            <path d="M200 20C200 20 280 90 280 200C280 310 200 380 200 380" stroke="#FF914D" strokeWidth="2" opacity="0.1"/>
            <path d="M200 20C200 20 120 90 120 200C120 310 200 380 200 380" stroke="#FF914D" strokeWidth="2" opacity="0.1"/>
            <path d="M20 200H380" stroke="#FF914D" strokeWidth="2" opacity="0.1"/>
          </svg>
        </motion.div>
      </div>

      <div className="hero-container">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.span 
            className="hero-badge"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            ⚡ La passion du volleyball
          </motion.span>
          
          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Équipez-vous avec <span className="highlight">SpikeX</span>
          </motion.h1>
          
          <motion.p 
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Découvrez notre collection exclusive d'équipements de volleyball 
            conçus pour les champions. Des produits de qualité professionnelle 
            pour élever votre jeu au niveau supérieur.
          </motion.p>

          <motion.div 
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <motion.button 
              className="btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Découvrir nos produits
              <ArrowRight size={20} />
            </motion.button>
            <motion.button 
              className="btn-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              En savoir plus
            </motion.button>
          </motion.div>

          <motion.div 
            className="hero-stats"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <div className="stat-item">
              <Award className="stat-icon" />
              <div>
                <span className="stat-number">500+</span>
                <span className="stat-label">Produits</span>
              </div>
            </div>
            <div className="stat-item">
              <Users className="stat-icon" />
              <div>
                <span className="stat-number">10k+</span>
                <span className="stat-label">Clients</span>
              </div>
            </div>
            <div className="stat-item">
              <Zap className="stat-icon" />
              <div>
                <span className="stat-number">24h</span>
                <span className="stat-label">Livraison</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          className="hero-image"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div 
            className="image-container"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="volleyball-hero">
              <svg width="300" height="300" viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="volleyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FF914D" />
                    <stop offset="100%" stopColor="#FF6B35" />
                  </linearGradient>
                </defs>
                <circle cx="150" cy="150" r="140" fill="url(#volleyGradient)"/>
                <path d="M150 10C150 10 150 115 150 150C150 185 150 290 150 290" stroke="white" strokeWidth="4"/>
                <path d="M150 10C150 10 215 70 215 150C215 230 150 290 150 290" stroke="white" strokeWidth="4"/>
                <path d="M150 10C150 10 85 70 85 150C85 230 150 290 150 290" stroke="white" strokeWidth="4"/>
                <path d="M10 150H290" stroke="white" strokeWidth="4"/>
                <circle cx="150" cy="150" r="140" stroke="white" strokeWidth="6" fill="none"/>
              </svg>
            </div>
            <motion.div 
              className="decoration-circle"
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;