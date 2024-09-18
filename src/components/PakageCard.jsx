import React from 'react';
import { withUI2025 } from '../ui-2025';
import PackageCard2025 from '../ui-2025/PackageCard2025';

// Original PakageCard component (maintained for backward compatibility)
const OriginalPakageCard = ({ 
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
  return (
    <div
      className={`bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg ${className}`}
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
      {...props}
    >
      {/* Image */}
      <div className="relative">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-48 object-cover"
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {isPopular && (
            <span className="bg-orange-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
              Popular
            </span>
          )}
          {isNew && (
            <span className="bg-yellow-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
              New
            </span>
          )}
          {discount && (
            <span className="bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
              {discount}% OFF
            </span>
          )}
        </div>
        
        {/* Category */}
        {category && (
          <div className="absolute top-4 right-4">
            <span className="bg-white/90 text-gray-800 text-xs font-medium px-2 py-1 rounded-full">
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
      <div className="p-6">
        {/* Title and Rating */}
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-gray-900 leading-tight flex-1 mr-2">
            {title}
          </h3>
          {rating && (
            <div className="flex items-center bg-gray-100 px-2 py-1 rounded-full">
              <svg className="w-4 h-4 text-yellow-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-sm font-semibold text-gray-900">{rating}</span>
              {reviews && (
                <span className="text-xs text-gray-500 ml-1">({reviews})</span>
              )}
            </div>
          )}
        </div>

        {/* Description */}
        <p className="text-gray-700 text-sm leading-relaxed mb-4">
          {description}
        </p>

        {/* Duration and Features */}
        <div className="flex items-center justify-between mb-4">
          {duration && (
            <div className="flex items-center text-gray-600 text-sm">
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
              </svg>
              {duration} Days
            </div>
          )}
          
          <div className="flex items-center space-x-2">
            <div className="flex items-center text-gray-600 text-sm">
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
              <span className="text-gray-500 text-sm line-through">
                ₹{originalPrice.toLocaleString()}
              </span>
            )}
            <span className="text-2xl font-bold text-orange-600">
              ₹{price.toLocaleString()}
            </span>
            {duration && (
              <span className="text-xs text-gray-500">
                per person
              </span>
            )}
          </div>
          
          <button className="bg-blue-600 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-blue-700 transition-colors">
            Explore
            <svg className="w-4 h-4 ml-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

// Export the proxy component that switches between original and 2025 based on feature flag
export default withUI2025(OriginalPakageCard, PackageCard2025); 