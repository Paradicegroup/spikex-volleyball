import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import './Testimonials.css';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Marie Dubois',
      role: 'Joueuse Professionnelle',
      avatar: '👩‍🦰',
      rating: 5,
      text: "Les produits SpikeX ont transformé ma façon de jouer. La qualité est exceptionnelle et le service client est toujours à l'écoute. Je recommande vivement!",
      team: 'Équipe de France'
    },
    {
      id: 2,
      name: 'Thomas Martin',
      role: 'Entraîneur',
      avatar: '👨‍🏫',
      rating: 5,
      text: "En tant qu'entraîneur, j'ai équipé toute mon équipe avec SpikeX. La durabilité des produits est remarquable et mes joueurs adorent le confort.",
      team: 'Club de Paris'
    },
    {
      id: 3,
      name: 'Sophie Leroy',
      role: 'Joueuse Amateur',
      avatar: '👩',
      rating: 5,
      text: "J'ai découvert SpikeX il y a 2 ans et je ne peux plus m'en passer. Le rapport qualité-prix est imbattable et la livraison est toujours rapide.",
      team: 'Ligue Régionale'
    },
    {
      id: 4,
      name: 'Lucas Bernard',
      role: 'Capitaine d\'équipe',
      avatar: '🧑‍🦱',
      rating: 5,
      text: "SpikeX nous accompagne depuis nos débuts. Leur expertise et leurs conseils nous ont aidés à choisir le meilleur équipement pour progresser.",
      team: 'Université de Lyon'
    }
  ];

  return (
    <section className="testimonials">
      <div className="testimonials-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <span className="section-badge">Témoignages</span>
          <h2 className="section-title">
            Ce que disent nos <span className="highlight">Champions</span>
          </h2>
          <p className="section-description">
            Plus de 10 000 joueurs nous font confiance
          </p>
        </motion.div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              className="testimonial-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <div className="quote-icon">
                <Quote size={30} />
              </div>
              
              <div className="testimonial-header">
                <div className="avatar">
                  <span>{testimonial.avatar}</span>
                </div>
                <div className="author-info">
                  <h4>{testimonial.name}</h4>
                  <p className="role">{testimonial.role}</p>
                  <p className="team">{testimonial.team}</p>
                </div>
              </div>

              <div className="rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} fill="#FFD700" stroke="#FFD700" />
                ))}
              </div>

              <p className="testimonial-text">{testimonial.text}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="testimonials-stats"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="stat-box">
            <h3>4.9/5</h3>
            <p>Note moyenne</p>
          </div>
          <div className="stat-box">
            <h3>2,500+</h3>
            <p>Avis vérifiés</p>
          </div>
          <div className="stat-box">
            <h3>98%</h3>
            <p>Clients satisfaits</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;