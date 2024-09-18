import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { getDeviceType, isTouchDevice } from './utils';

const EnhancedNavbar = ({ 
  logo = "/logo.jpg",
  menuItems = [
    { label: 'Home', href: '/', icon: 'home' },
    { label: 'Packages', href: '/packages', icon: 'briefcase' },
    { label: 'Gallery', href: '/gallery', icon: 'camera' },
    { label: 'About', href: '/about', icon: 'info' },
    { label: 'Contact', href: '/contact', icon: 'phone' }
  ],
  ctaText = 'Book Now',
  ctaHref = '/contact',
  className = "",
  ...props 
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('');
  const deviceType = getDeviceType();
  const isTouch = isTouchDevice();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Set active item based on current path
    const path = window.location.pathname;
    const currentItem = menuItems.find(item => item.href === path);
    setActiveItem(currentItem ? currentItem.label : '');
  }, [menuItems]);

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleMenuItemClick = (item) => {
    setActiveItem(item.label);
    setIsMobileMenuOpen(false);
  };

  const getIcon = (iconName) => {
    const icons = {
      home: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
        </svg>
      ),
      briefcase: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
          <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" />
        </svg>
      ),
      camera: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
        </svg>
      ),
      info: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
        </svg>
      ),
      phone: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
        </svg>
      )
    };
    return icons[iconName] || null;
  };

  return (
    <header 
      className={`eh-container eh-fixed eh-top-0 eh-left-0 eh-right-0 eh-z-50 eh-transition ${
        isScrolled 
          ? 'eh-bg-white/95 eh-backdrop-blur-md eh-shadow-lg' 
          : 'eh-bg-transparent'
      } ${className}`}
      {...props}
    >
      <div className="eh-flex eh-justify-between eh-items-center eh-py-4">
        {/* Logo */}
        <div className="eh-flex eh-items-center">
          <a href="/" className="eh-flex eh-items-center eh-space-x-3">
            <img 
              src={logo} 
              alt="Aarohan Holidays" 
              className="eh-h-10 eh-w-auto eh-rounded-lg"
            />
            <div className="eh-hidden eh-md:block">
              <h1 className="eh-text-xl eh-font-bold eh-text-eh-primary">
                Aarohan Holidays
              </h1>
              <p className="eh-text-xs eh-text-eh-gray-600">
                Your Journey Begins Here
              </p>
            </div>
          </a>
        </div>

        {/* Desktop Navigation */}
        <nav className="eh-hidden eh-lg:flex eh-items-center eh-space-x-8">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`eh-flex eh-items-center eh-space-x-2 eh-text-sm eh-font-medium eh-transition ${
                activeItem === item.label
                  ? 'eh-text-eh-primary eh-border-b-2 eh-border-eh-primary'
                  : 'eh-text-eh-gray-700 hover:eh-text-eh-primary'
              }`}
              onClick={() => handleMenuItemClick(item)}
            >
              {getIcon(item.icon)}
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="eh-hidden eh-md:block">
          <a
            href={ctaHref}
            className="eh-btn eh-btn-primary eh-text-sm"
          >
            {ctaText}
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="eh-lg:hidden eh-flex eh-items-center eh-justify-center eh-w-10 eh-h-10 eh-rounded-lg eh-bg-eh-gray-100 hover:eh-bg-eh-gray-200 eh-transition"
          onClick={handleMobileMenuToggle}
          aria-label="Toggle mobile menu"
        >
          <svg 
            className={`eh-w-6 eh-h-6 eh-transition ${
              isMobileMenuOpen ? 'eh-rotate-90' : ''
            }`}
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            {isMobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`eh-lg:hidden eh-transition-all eh-duration-300 eh-overflow-hidden ${
        isMobileMenuOpen ? 'eh-max-h-96 eh-opacity-100' : 'eh-max-h-0 eh-opacity-0'
      }`}>
        <div className="eh-bg-white eh-shadow-lg eh-rounded-lg eh-mt-2 eh-p-4">
          <nav className="eh-space-y-2">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`eh-flex eh-items-center eh-space-x-3 eh-px-4 eh-py-3 eh-rounded-lg eh-transition ${
                  activeItem === item.label
                    ? 'eh-bg-eh-primary eh-text-white'
                    : 'eh-text-eh-gray-700 hover:eh-bg-eh-gray-100'
                }`}
                onClick={() => handleMenuItemClick(item)}
              >
                {getIcon(item.icon)}
                <span className="eh-font-medium">{item.label}</span>
              </a>
            ))}
          </nav>
          
          <div className="eh-mt-4 eh-pt-4 eh-border-t eh-border-eh-gray-200">
            <a
              href={ctaHref}
              className="eh-btn eh-btn-primary eh-w-full eh-justify-center"
            >
              {ctaText}
            </a>
          </div>
        </div>
      </div>

      {/* Device-specific enhancements */}
      {isTouch && (
        <style jsx>{`
          .eh-navbar-touch {
            -webkit-tap-highlight-color: transparent;
          }
        `}</style>
      )}
    </header>
  );
};

// PropTypes for type checking
EnhancedNavbar.propTypes = {
  logo: PropTypes.string,
  menuItems: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
      icon: PropTypes.string
    })
  ),
  ctaText: PropTypes.string,
  ctaHref: PropTypes.string,
  className: PropTypes.string
};

export default EnhancedNavbar; 