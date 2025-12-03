import React from 'react';
import { motion } from 'framer-motion';
import { Users, Target, Trophy, Calendar } from 'lucide-react';
import './About.css';

const About: React.FC = () => {
  const stats = [
    { icon: <Users size={40} />, value: '10,000+', label: 'Clients Satisfaits' },
    { icon: <Trophy size={40} />, value: '50+', label: 'Trophées Remportés' },
    { icon: <Target size={40} />, value: '98%', label: 'Taux de Satisfaction' },
    { icon: <Calendar size={40} />, value: '2015', label: 'Depuis' }
  ];

  const timeline = [
    { year: '2015', title: 'Création de SpikeX', description: 'Lancement de notre première gamme de produits' },
    { year: '2018', title: 'Expansion Nationale', description: 'Ouverture de 10 points de vente en France' },
    { year: '2020', title: 'Partenariat Pro', description: 'Fournisseur officiel de la ligue professionnelle' },
    { year: '2023', title: 'Innovation Tech', description: 'Lancement de notre gamme smart équipée de capteurs' }
  ];

  return (
    <section className="about" id="à propos">
      <div className="about-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <span className="section-badge">Notre Histoire</span>
          <h2 className="section-title">
            L'Excellence du <span className="highlight">Volleyball</span> depuis 2015
          </h2>
        </motion.div>

        <div className="about-content">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3>Notre Mission</h3>
            <p>
              Chez SpikeX, nous sommes passionnés par le volleyball. Notre mission est de fournir 
              aux joueurs de tous niveaux l'équipement de la plus haute qualité pour améliorer 
              leurs performances et leur plaisir du jeu.
            </p>
            
            <h3>Nos Valeurs</h3>
            <ul className="values-list">
              <motion.li
                whileHover={{ x: 10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <span className="value-icon">🎯</span>
                <div>
                  <strong>Excellence</strong>
                  <p>Nous visons la perfection dans chaque produit</p>
                </div>
              </motion.li>
              <motion.li
                whileHover={{ x: 10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <span className="value-icon">🤝</span>
                <div>
                  <strong>Engagement</strong>
                  <p>Votre satisfaction est notre priorité absolue</p>
                </div>
              </motion.li>
              <motion.li
                whileHover={{ x: 10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <span className="value-icon">💡</span>
                <div>
                  <strong>Innovation</strong>
                  <p>Toujours à la pointe de la technologie sportive</p>
                </div>
              </motion.li>
            </ul>
          </motion.div>

          <motion.div
            className="about-image-section"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="team-image">
              <motion.div
                className="image-overlay"
                whileHover={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="overlay-content">
                  <h4>Notre Équipe</h4>
                  <p>Des experts passionnés à votre service</p>
                </div>
              </motion.div>
              <div className="volleyball-team-graphic">
                <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="400" height="300" fill="#FF914D" opacity="0.1" rx="20"/>
                  <circle cx="100" cy="100" r="30" fill="#FF914D"/>
                  <circle cx="200" cy="120" r="30" fill="#FF914D" opacity="0.8"/>
                  <circle cx="300" cy="100" r="30" fill="#FF914D"/>
                  <circle cx="150" cy="180" r="30" fill="#FF914D" opacity="0.9"/>
                  <circle cx="250" cy="180" r="30" fill="#FF914D" opacity="0.9"/>
                  <path d="M50 250H350" stroke="#FF914D" strokeWidth="3"/>
                  <circle cx="200" cy="50" r="15" fill="white" stroke="#FF914D" strokeWidth="3"/>
                </svg>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="stats-grid"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="stat-card"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="stat-icon-wrapper">{stat.icon}</div>
              <h3 className="stat-value">{stat.value}</h3>
              <p className="stat-label">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="timeline-section">
          <h3 className="timeline-title">Notre Parcours</h3>
          <div className="timeline">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                className="timeline-item"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="timeline-marker" />
                <motion.div 
                  className="timeline-content"
                  whileHover={{ scale: 1.05 }}
                >
                  <span className="timeline-year">{item.year}</span>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;