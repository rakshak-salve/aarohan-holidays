import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { LazyImage, refineContent, formatCurrency, formatDuration } from './utils';

const EnhancedPackageCard = ({ 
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

  const refinedTitle = refineContent(title);
  const refinedDescription = refineContent(description);

  return (
    <div
      className={`eh-card eh-transition ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
      {...props}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden">
        <LazyImage
          src={image}
          alt={refinedTitle}
          className="w-full h-48 object-cover eh-transition"
          onLoad={handleImageLoad}
          style={{
            transform: isHovered ? 'scale(1.05)' : 'scale(1)',
            filter: isImageLoaded ? 'none' : 'blur(10px)'
          }}
        />
        
        {/* Overlay with gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 eh-transition"
             style={{ opacity: isHovered ? 1 : 0 }} />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {isPopular && (
            <span className="bg-eh-secondary text-white text-xs font-semibold px-2 py-1 rounded-full">
              Popular
            </span>
          )}
          {isNew && (
            <span className="bg-eh-accent text-white text-xs font-semibold px-2 py-1 rounded-full">
              New
            </span>
          )}
          {discount && (
            <span className="bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
              {discount}% OFF
            </span>
          )}
        </div>
        
        {/* Category Badge */}
        {category && (
          <div className="absolute top-4 right-4">
            <span className="bg-white/90 text-eh-dark text-xs font-medium px-2 py-1 rounded-full">
              {category}
            </span>
          </div>
        )}
        
        {/* Location */}
        {location && (
          <div className="absolute bottom-4 left-4">
            <div className="flex items-center text-white text-sm">
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              {location}
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="eh-card-body">
        {/* Title and Rating */}
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-eh-dark leading-tight flex-1 mr-2">
            {refinedTitle}
          </h3>
          {rating && (
            <div className="flex items-center bg-eh-light px-2 py-1 rounded-full">
              <svg className="w-4 h-4 text-eh-accent mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-sm font-semibold text-eh-dark">{rating}</span>
              {reviews && (
                <span className="text-xs text-eh-gray-500 ml-1">({reviews})</span>
              )}
            </div>
          )}
        </div>

        {/* Description */}
        <p className="text-eh-gray-700 text-sm leading-relaxed mb-4 line-clamp-2">
          {refinedDescription}
        </p>

        {/* Duration and Features */}
        <div className="flex items-center justify-between mb-4">
          {duration && (
            <div className="flex items-center text-eh-gray-600 text-sm">
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
              </svg>
              {formatDuration(duration)}
            </div>
          )}
          
          <div className="flex items-center space-x-2">
            <div className="flex items-center text-eh-gray-600 text-sm">
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
              <span>All Inclusive</span>
            </div>
          </div>
        </div>

        {/* Price and CTA */}
        <div className="flex justify-between items-center">
          <div className="flex flex-col">
            {originalPrice && discount && (
              <span className="text-eh-gray-500 text-sm line-through">
                {formatCurrency(originalPrice)}
              </span>
            )}
            <span className="text-2xl font-bold text-eh-secondary">
              {formatCurrency(price)}
            </span>
            {duration && (
              <span className="text-xs text-eh-gray-500">
                per person
              </span>
            )}
          </div>
          
          <button className="eh-btn eh-btn-primary eh-transition"
                  style={{
                    transform: isHovered ? 'scale(1.05)' : 'scale(1)',
                    boxShadow: isHovered ? 'var(--eh-shadow-lg)' : 'var(--eh-shadow)'
                  }}>
            Explore
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

// PropTypes for type checking
EnhancedPackageCard.propTypes = {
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
  className: PropTypes.string
};

export default EnhancedPackageCard; 