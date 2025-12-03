import React from 'react';
import { motion } from 'framer-motion';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import './Products.css';

const Products: React.FC = () => {
  const products = [
    {
      id: 1,
      name: 'Ballon Pro Elite',
      category: 'Ballons',
      price: '79.99€',
      rating: 4.8,
      image: '🏐',
      badge: 'Nouveau',
      color: '#FF914D'
    },
    {
      id: 2,
      name: 'Genouillères Ultra',
      category: 'Protection',
      price: '34.99€',
      rating: 4.9,
      image: '🦵',
      badge: 'Best-seller',
      color: '#4A90E2'
    },
    {
      id: 3,
      name: 'Chaussures Spike Pro',
      category: 'Chaussures',
      price: '129.99€',
      rating: 4.7,
      image: '👟',
      badge: 'Promo -20%',
      color: '#E74C3C'
    },
    {
      id: 4,
      name: 'Filet Compétition',
      category: 'Équipement',
      price: '199.99€',
      rating: 5.0,
      image: '🥅',
      badge: 'Premium',
      color: '#9B59B6'
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section className="products" id="produits">
      <div className="products-container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <span className="section-badge">Nos produits phares</span>
          <h2 className="section-title">
            Équipement de <span className="highlight">Qualité Professionnelle</span>
          </h2>
          <p className="section-description">
            Découvrez notre sélection d'équipements approuvés par les champions
          </p>
        </motion.div>

        <motion.div 
          className="products-grid"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {products.map((product) => (
            <motion.div 
              key={product.id}
              className="product-card"
              variants={item}
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {product.badge && (
                <span className="product-badge" style={{ background: product.color }}>
                  {product.badge}
                </span>
              )}
              
              <button className="wishlist-btn">
                <Heart size={20} />
              </button>

              <div className="product-image">
                <div className="image-placeholder" style={{ background: `linear-gradient(135deg, ${product.color}20, ${product.color}10)` }}>
                  <span className="emoji-icon">{product.image}</span>
                </div>
              </div>

              <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3 className="product-name">{product.name}</h3>
                
                <div className="product-rating">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      fill={i < Math.floor(product.rating) ? '#FFD700' : 'none'}
                      stroke={i < Math.floor(product.rating) ? '#FFD700' : '#ddd'}
                    />
                  ))}
                  <span className="rating-number">{product.rating}</span>
                </div>

                <div className="product-footer">
                  <span className="product-price">{product.price}</span>
                  <motion.button 
                    className="add-to-cart"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ShoppingCart size={18} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="products-cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <button className="view-all-btn">
            Voir tous les produits
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Products;