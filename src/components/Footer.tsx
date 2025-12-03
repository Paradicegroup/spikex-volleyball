import React from 'react';
import { motion } from 'framer-motion';
import { 
  Facebook, 
  Instagram, 
  Twitter, 
  Youtube,
  Phone,
  Mail,
  MapPin,
  ChevronRight,
  Heart
} from 'lucide-react';
import './Footer.css';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    produits: [
      { name: 'Ballons', href: '#' },
      { name: 'Chaussures', href: '#' },
      { name: 'Protection', href: '#' },
      { name: 'Équipement', href: '#' },
      { name: 'Promotions', href: '#' }
    ],
    entreprise: [
      { name: 'À propos', href: '#à propos' },
      { name: 'Carrières', href: '#' },
      { name: 'Partenaires', href: '#' },
      { name: 'Presse', href: '#' },
      { name: 'Blog', href: '#' }
    ],
    support: [
      { name: 'Contact', href: '#contact' },
      { name: 'FAQ', href: '#' },
      { name: 'Livraison', href: '#' },
      { name: 'Retours', href: '#' },
      { name: 'Tailles', href: '#' }
    ],
    legal: [
      { name: 'Conditions', href: '#' },
      { name: 'Confidentialité', href: '#' },
      { name: 'Cookies', href: '#' },
      { name: 'Mentions légales', href: '#' }
    ]
  };

  const socialLinks = [
    { icon: <Facebook size={20} />, href: '#', name: 'Facebook' },
    { icon: <Instagram size={20} />, href: '#', name: 'Instagram' },
    { icon: <Twitter size={20} />, href: '#', name: 'Twitter' },
    { icon: <Youtube size={20} />, href: '#', name: 'YouTube' }
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <motion.div 
            className="footer-brand"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="footer-logo">
              <h3>Spike<span>X</span></h3>
              <div className="logo-volleyball">
                <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="15" cy="15" r="13" stroke="#FF914D" strokeWidth="2"/>
                  <path d="M15 2C15 2 15 10 15 15C15 20 15 28 15 28" stroke="#FF914D" strokeWidth="1.5"/>
                  <path d="M15 2C15 2 20 6 20 15C20 24 15 28 15 28" stroke="#FF914D" strokeWidth="1.5"/>
                  <path d="M15 2C15 2 10 6 10 15C10 24 15 28 15 28" stroke="#FF914D" strokeWidth="1.5"/>
                  <path d="M2 15H28" stroke="#FF914D" strokeWidth="1.5"/>
                </svg>
              </div>
            </div>
            <p className="footer-tagline">
              L'excellence du volleyball depuis 2015
            </p>
            <div className="footer-contact">
              <a href="tel:+33123456789">
                <Phone size={16} /> +33 1 23 45 67 89
              </a>
              <a href="mailto:contact@spikex.fr">
                <Mail size={16} /> contact@spikex.fr
              </a>
              <a href="#">
                <MapPin size={16} /> Paris, France
              </a>
            </div>
          </motion.div>

          <motion.div 
            className="footer-links"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <div className="link-column">
              <h4>Produits</h4>
              <ul>
                {footerLinks.produits.map((link, index) => (
                  <li key={index}>
                    <a href={link.href}>
                      <ChevronRight size={14} />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="link-column">
              <h4>Entreprise</h4>
              <ul>
                {footerLinks.entreprise.map((link, index) => (
                  <li key={index}>
                    <a href={link.href}>
                      <ChevronRight size={14} />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="link-column">
              <h4>Support</h4>
              <ul>
                {footerLinks.support.map((link, index) => (
                  <li key={index}>
                    <a href={link.href}>
                      <ChevronRight size={14} />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="link-column">
              <h4>Légal</h4>
              <ul>
                {footerLinks.legal.map((link, index) => (
                  <li key={index}>
                    <a href={link.href}>
                      <ChevronRight size={14} />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        <div className="footer-middle">
          <motion.div 
            className="payment-methods"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <span>Moyens de paiement acceptés:</span>
            <div className="payment-icons">
              <span className="payment-icon">💳</span>
              <span className="payment-icon">💰</span>
              <span className="payment-icon">🏦</span>
              <span className="payment-icon">📱</span>
            </div>
          </motion.div>

          <motion.div 
            className="social-links"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                className="social-link"
                aria-label={social.name}
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                {social.icon}
              </motion.a>
            ))}
          </motion.div>
        </div>

        <div className="footer-bottom">
          <p>
            © {currentYear} SpikeX. Tous droits réservés. 
            <span className="made-with">
              Fait avec <Heart size={14} fill="#FF914D" stroke="#FF914D" /> pour le volleyball
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;