import React from 'react';
import { motion } from 'framer-motion';
import { Truck, Shield, Award, Headphones } from 'lucide-react';
import './Features.css';

const Features: React.FC = () => {
  const features = [
    {
      icon: <Truck size={32} />,
      title: 'Livraison Express',
      description: 'Livraison gratuite en 24h pour toute commande supérieure à 50€',
      color: '#FF914D'
    },
    {
      icon: <Shield size={32} />,
      title: 'Garantie Qualité',
      description: 'Produits certifiés et garantis 2 ans contre tout défaut',
      color: '#4A90E2'
    },
    {
      icon: <Award size={32} />,
      title: 'Équipement Pro',
      description: 'Utilisé par plus de 100 clubs professionnels en France',
      color: '#9B59B6'
    },
    {
      icon: <Headphones size={32} />,
      title: 'Support 24/7',
      description: 'Une équipe dédiée pour répondre à toutes vos questions',
      color: '#27AE60'
    }
  ];

  return (
    <section className="features">
      <div className="features-container">
        <motion.div 
          className="features-grid"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              className="feature-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.05,
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)'
              }}
            >
              <motion.div 
                className="feature-icon"
                style={{ background: `${feature.color}15`, color: feature.color }}
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                {feature.icon}
              </motion.div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;