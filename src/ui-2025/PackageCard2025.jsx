import React, { useState } from 'react';
import { motion } from 'framer-motion';
import PropTypes from 'prop-types';
import LazyMedia from './LazyMedia';
import KineticText from './KineticText';
import { refineContent2025, formatCurrency2025, formatDuration2025 } from './utils-2025';

const PackageCard2025 = ({ 
  title, 
  description, 
  image, 
  price, 
  duration,
  location,
  rating,
  reviews,
  category,
  isPopular = false,
  isNew = false,
  discount,
  originalPrice,
  onClick,
  className = "",
  index = 0,
  ...props 
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  const handleCardClick = () => {
    if (onClick) {
      onClick();
    }
  };

  const handleImageLoad = () => {
    setIsImageLoaded(true);
  };

  const refinedTitle = refineContent2025(title);
  const refinedDescription = refineContent2025(description);

  // Staggered animation variants
  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 20,
      scale: 0.95
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    },
    hover: {
      y: -8,
      scale: 1.02,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  const imageVariants = {
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  const badgeVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: {
        duration: 0.3,
        delay: 0.2
      }
    }
  };

  return (
    <motion.div
      className={`ah-2025-card ah-2025-card-surface ah-2025-cursor-pointer ${className}`}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      whileHover="hover"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={handleCardClick}
      viewport={{ once: true, margin: "0px 0px -100px 0px" }}
      {...props}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden">
        <motion.div variants={imageVariants}>
          <LazyMedia
            src={image}
            alt={refinedTitle}
            className="w-full h-48"
            onLoad={handleImageLoad}
            priority={index < 3} // Prioritize first 3 images
          />
        </motion.div>
        
        {/* Gradient Overlay */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {isPopular && (
            <motion.span 
              variants={badgeVariants}
              className="bg-ah-2025-secondary text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg"
            >
              Popular
            </motion.span>
          )}
          {isNew && (
            <motion.span 
              variants={badgeVariants}
              className="bg-ah-2025-accent text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg"
            >
              New
            </motion.span>
          )}
          {discount && (
            <motion.span 
              variants={badgeVariants}
              className="bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg"
            >
              {discount}% OFF
            </motion.span>
          )}
        </div>
        
        {/* Category Badge */}
        {category && (
          <motion.div 
            className="absolute top-4 right-4"
            variants={badgeVariants}
          >
            <span className="bg-white/90 text-ah-2025-navy text-xs font-medium px-3 py-1 rounded-full shadow-lg">
              {category}
            </span>
          </motion.div>
        )}
        
        {/* Location */}
        {location && (
          <motion.div 
            className="absolute bottom-4 left-4"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center text-white text-sm">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              {location}
            </div>
          </motion.div>
        )}
      </div>

      {/* Content */}
      <div className="ah-2025-card-body">
        {/* Title and Rating */}
        <div className="flex justify-between items-start mb-4">
          <motion.h3 
            className="text-xl font-bold text-ah-2025-navy leading-tight flex-1 mr-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {refinedTitle}
          </motion.h3>
          {rating && (
            <motion.div 
              className="flex items-center bg-ah-2025-surface px-3 py-1 rounded-full shadow-sm"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              <svg className="w-4 h-4 text-ah-2025-accent mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-sm font-semibold text-ah-2025-navy">{rating}</span>
              {reviews && (
                <span className="text-xs text-ah-2025-text-muted ml-1">({reviews})</span>
              )}
            </motion.div>
          )}
        </div>

        {/* Description */}
        <motion.p 
          className="text-ah-2025-text-muted text-sm leading-relaxed mb-4 line-clamp-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {refinedDescription}
        </motion.p>

        {/* Duration and Features */}
        <motion.div 
          className="flex items-center justify-between mb-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          {duration && (
            <div className="flex items-center text-ah-2025-text-muted text-sm">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
              </svg>
              {formatDuration2025(duration)}
            </div>
          )}
          
          <div className="flex items-center space-x-2">
            <div className="flex items-center text-ah-2025-text-muted text-sm">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
              <span>All Inclusive</span>
            </div>
          </div>
        </motion.div>

        {/* Price and CTA */}
        <motion.div 
          className="flex justify-between items-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex flex-col">
            {originalPrice && discount && (
              <span className="text-ah-2025-text-muted text-sm line-through">
                {formatCurrency2025(originalPrice)}
              </span>
            )}
            <KineticText 
              className="text-2xl font-bold"
              gradient="secondary"
              duration={6}
            >
              {formatCurrency2025(price)}
            </KineticText>
            {duration && (
              <span className="text-xs text-ah-2025-text-muted">
                per person
              </span>
            )}
          </div>
          
          <motion.button 
            className="ah-2025-btn ah-2025-btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            Explore
            <motion.svg 
              className="w-4 h-4 ml-2" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
              animate={{ x: isHovered ? 4 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </motion.svg>
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
};

// PropTypes for type checking
PackageCard2025.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
  duration: PropTypes.number,
  location: PropTypes.string,
  rating: PropTypes.number,
  reviews: PropTypes.number,
  category: PropTypes.string,
  isPopular: PropTypes.bool,
  isNew: PropTypes.bool,
  discount: PropTypes.number,
  originalPrice: PropTypes.number,
  onClick: PropTypes.func,
  className: PropTypes.string,
  index: PropTypes.number
};

export default PackageCard2025; 