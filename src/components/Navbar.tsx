import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, ShoppingBag } from 'lucide-react';
import './Navbar.css';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = ['Accueil', 'Produits', 'À propos', 'Contact'];

  return (
    <motion.nav 
      className="navbar"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="nav-container">
        <motion.div 
          className="logo"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="logo-text">Spike</span>
          <span className="logo-x">X</span>
          <div className="volleyball-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="10" stroke="#FF914D" strokeWidth="2"/>
              <path d="M12 2C12 2 12 7.5 12 12C12 16.5 12 22 12 22" stroke="#FF914D" strokeWidth="1.5"/>
              <path d="M12 2C12 2 16 5 16 12C16 19 12 22 12 22" stroke="#FF914D" strokeWidth="1.5"/>
              <path d="M12 2C12 2 8 5 8 12C8 19 12 22 12 22" stroke="#FF914D" strokeWidth="1.5"/>
              <path d="M2 12H22" stroke="#FF914D" strokeWidth="1.5"/>
            </svg>
          </div>
        </motion.div>

        <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          {navItems.map((item, index) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <a href={`#${item.toLowerCase()}`}>{item}</a>
            </motion.li>
          ))}
          <motion.li
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: navItems.length * 0.1 }}
          >
            <button className="cart-button">
              <ShoppingBag size={20} />
              <span className="cart-badge">0</span>
            </button>
          </motion.li>
        </ul>

        <div className="mobile-menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;