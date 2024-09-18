import React from 'react';
import { motion } from 'framer-motion';
import PropTypes from 'prop-types';

const KineticText = ({ 
  children, 
  className = "", 
  duration = 8,
  gradient = "primary",
  animate = true,
  ...props 
}) => {
  const gradients = {
    primary: "linear-gradient(135deg, #0a5f68 0%, #e55a2b 50%, #0a5f68 100%)",
    secondary: "linear-gradient(135deg, #e55a2b 0%, #d4af37 50%, #e55a2b 100%)",
    accent: "linear-gradient(135deg, #d4af37 0%, #7a9e7e 50%, #d4af37 100%)",
    rainbow: "linear-gradient(135deg, #0a5f68 0%, #e55a2b 25%, #d4af37 50%, #7a9e7e 75%, #0a5f68 100%)"
  };

  const selectedGradient = gradients[gradient] || gradients.primary;

  const animationVariants = {
    animate: {
      backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
      transition: {
        duration: duration,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    static: {
      backgroundPosition: '0% 50%'
    }
  };

  return (
    <motion.span
      className={`ah-2025-kinetic-text ${className}`}
      style={{
        background: selectedGradient,
        backgroundSize: '200% 200%',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text'
      }}
      variants={animationVariants}
      animate={animate ? 'animate' : 'static'}
      {...props}
    >
      {children}
    </motion.span>
  );
};

// PropTypes for type checking
KineticText.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  duration: PropTypes.number,
  gradient: PropTypes.oneOf(['primary', 'secondary', 'accent', 'rainbow']),
  animate: PropTypes.bool
};

export default KineticText; 