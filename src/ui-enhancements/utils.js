import React, { useState, useRef, useEffect } from 'react';

// Professional content refinement - humanize AI-generated text
const PROFESSIONAL_PHRASES = {
  "breathtaking destinations": "carefully curated destinations",
  "unforgettable memories": "personally crafted experiences",
  "excellent service": "dedicated concierge support",
  "amazing experience": "exceptional journey",
  "wonderful time": "memorable adventure",
  "fantastic trip": "extraordinary expedition",
  "incredible views": "stunning landscapes",
  "perfect holiday": "ideal getaway",
  "best experience": "premium adventure",
  "awesome service": "outstanding hospitality",
  "great time": "enjoyable experience",
  "beautiful place": "picturesque location",
  "amazing place": "remarkable destination",
  "wonderful experience": "delightful journey",
  "excellent trip": "superb expedition",
  "fantastic experience": "exceptional adventure",
  "incredible experience": "extraordinary journey",
  "perfect experience": "ideal adventure",
  "best trip": "premium expedition",
  "awesome experience": "outstanding journey"
};

export const refineContent = (text) => {
  if (!text || typeof text !== 'string') return text;
  
  let refined = text;
  Object.entries(PROFESSIONAL_PHRASES).forEach(([ai, human]) => {
    const regex = new RegExp(ai, 'gi');
    refined = refined.replace(regex, human);
  });
  
  return refined;
};

// Lazy loading component with intersection observer
export const LazyImage = ({ src, alt, className = "", placeholder = null, ...props }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const ref = useRef();
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: '50px',
        threshold: 0.1
      }
    );
    
    if (ref.current) {
      observer.observe(ref.current);
    }
    
    return () => observer.disconnect();
  }, []);
  
  const handleLoad = () => {
    setIsLoaded(true);
  };
  
  const handleError = () => {
    setHasError(true);
  };
  
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      {!isVisible && (
        <div className="bg-gray-100 animate-pulse rounded-lg" style={{ aspectRatio: '16/9' }} />
      )}
      
      {isVisible && !isLoaded && !hasError && (
        <div className="bg-gray-100 animate-pulse rounded-lg" style={{ aspectRatio: '16/9' }} />
      )}
      
      {isVisible && (
        <img
          src={src}
          alt={alt}
          onLoad={handleLoad}
          onError={handleError}
          className={`w-full h-auto transition-opacity duration-300 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          {...props}
        />
      )}
      
      {hasError && placeholder && (
        <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-lg">
          {placeholder}
        </div>
      )}
    </div>
  );
};

// Performance optimization utilities
export const optimizeImages = () => {
  if (process.env.NODE_ENV === 'production') {
    const images = document.querySelectorAll('img[data-src]');
    images.forEach(img => {
      const src = img.getAttribute('data-src');
      if (src && !src.includes('.webp')) {
        const webpSrc = src.replace(/\.[a-z]+$/, '.webp');
        img.src = webpSrc;
        img.onerror = () => {
          img.src = src; // Fallback to original
        };
      }
    });
  }
};

// Debounce utility for performance
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Throttle utility for performance
export const throttle = (func, limit) => {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

// Format currency with proper Indian formatting
export const formatCurrency = (amount, currency = 'INR') => {
  if (typeof amount !== 'number') return '₹0';
  
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

// Format duration in human readable format
export const formatDuration = (days) => {
  if (days === 1) return '1 Day';
  if (days < 7) return `${days} Days`;
  if (days === 7) return '1 Week';
  if (days < 30) return `${Math.floor(days / 7)} Weeks`;
  if (days === 30) return '1 Month';
  return `${Math.floor(days / 30)} Months`;
};

// Format date in readable format
export const formatDate = (date) => {
  if (!date) return '';
  
  const d = new Date(date);
  return d.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

// Generate random ID for components
export const generateId = (prefix = 'eh') => {
  return `${prefix}-${Math.random().toString(36).substr(2, 9)}`;
};

// Validate email format
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

// Validate phone number (Indian format)
export const validatePhone = (phone) => {
  const re = /^[6-9]\d{9}$/;
  return re.test(phone.replace(/\D/g, ''));
};

// Sanitize HTML content
export const sanitizeHtml = (html) => {
  if (!html) return '';
  
  const div = document.createElement('div');
  div.textContent = html;
  return div.innerHTML;
};

// Truncate text with ellipsis
export const truncateText = (text, maxLength = 100) => {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
};

// Capitalize first letter of each word
export const capitalizeWords = (text) => {
  if (!text) return '';
  return text.replace(/\b\w/g, l => l.toUpperCase());
};

// Generate initials from name
export const getInitials = (name) => {
  if (!name) return '';
  return name
    .split(' ')
    .map(word => word.charAt(0))
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

// Check if element is in viewport
export const isInViewport = (element) => {
  if (!element) return false;
  
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
};

// Smooth scroll to element
export const scrollToElement = (elementId, offset = 0) => {
  const element = document.getElementById(elementId);
  if (element) {
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;
    
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
};

// Copy text to clipboard
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    // Fallback for older browsers
    const textArea = document.createElement('textarea');
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
      document.body.removeChild(textArea);
      return true;
    } catch (err) {
      document.body.removeChild(textArea);
      return false;
    }
  }
};

// Get device type
export const getDeviceType = () => {
  const ua = navigator.userAgent;
  if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(ua)) {
    return 'tablet';
  }
  if (/mobile|android|iphone|ipod|blackberry|opera mini|iemobile/i.test(ua)) {
    return 'mobile';
  }
  return 'desktop';
};

// Check if device supports touch
export const isTouchDevice = () => {
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
};

// Get screen size breakpoint
export const getScreenSize = () => {
  const width = window.innerWidth;
  if (width < 640) return 'sm';
  if (width < 768) return 'md';
  if (width < 1024) return 'lg';
  if (width < 1280) return 'xl';
  return '2xl';
};

// Add CSS class to body
export const addBodyClass = (className) => {
  document.body.classList.add(className);
};

// Remove CSS class from body
export const removeBodyClass = (className) => {
  document.body.classList.remove(className);
};

// Toggle CSS class on body
export const toggleBodyClass = (className) => {
  document.body.classList.toggle(className);
};

// Get query parameters from URL
export const getQueryParams = () => {
  const params = new URLSearchParams(window.location.search);
  const result = {};
  for (const [key, value] of params) {
    result[key] = value;
  }
  return result;
};

// Set query parameters in URL
export const setQueryParams = (params) => {
  const url = new URL(window.location);
  Object.entries(params).forEach(([key, value]) => {
    if (value === null || value === undefined) {
      url.searchParams.delete(key);
    } else {
      url.searchParams.set(key, value);
    }
  });
  window.history.replaceState({}, '', url);
};

// Local storage utilities
export const storage = {
  get: (key, defaultValue = null) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.warn('Error reading from localStorage:', error);
      return defaultValue;
    }
  },
  
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.warn('Error writing to localStorage:', error);
      return false;
    }
  },
  
  remove: (key) => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.warn('Error removing from localStorage:', error);
      return false;
    }
  },
  
  clear: () => {
    try {
      localStorage.clear();
      return true;
    } catch (error) {
      console.warn('Error clearing localStorage:', error);
      return false;
    }
  }
};

// Session storage utilities
export const sessionStorage = {
  get: (key, defaultValue = null) => {
    try {
      const item = window.sessionStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.warn('Error reading from sessionStorage:', error);
      return defaultValue;
    }
  },
  
  set: (key, value) => {
    try {
      window.sessionStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.warn('Error writing to sessionStorage:', error);
      return false;
    }
  },
  
  remove: (key) => {
    try {
      window.sessionStorage.removeItem(key);
      return true;
    } catch (error) {
      console.warn('Error removing from sessionStorage:', error);
      return false;
    }
  },
  
  clear: () => {
    try {
      window.sessionStorage.clear();
      return true;
    } catch (error) {
      console.warn('Error clearing sessionStorage:', error);
      return false;
    }
  }
};

// Event emitter for component communication
export class EventEmitter {
  constructor() {
    this.events = {};
  }
  
  on(event, callback) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(callback);
  }
  
  off(event, callback) {
    if (!this.events[event]) return;
    this.events[event] = this.events[event].filter(cb => cb !== callback);
  }
  
  emit(event, data) {
    if (!this.events[event]) return;
    this.events[event].forEach(callback => {
      try {
        callback(data);
      } catch (error) {
        console.error('Error in event callback:', error);
      }
    });
  }
  
  once(event, callback) {
    const onceCallback = (data) => {
      callback(data);
      this.off(event, onceCallback);
    };
    this.on(event, onceCallback);
  }
}

// Global event emitter instance
export const globalEventEmitter = new EventEmitter();

// Performance monitoring
export const performanceMonitor = {
  marks: {},
  
  start: (name) => {
    performanceMonitor.marks[name] = performance.now();
  },
  
  end: (name) => {
    if (performanceMonitor.marks[name]) {
      const duration = performance.now() - performanceMonitor.marks[name];
      console.log(`${name} took ${duration.toFixed(2)}ms`);
      delete performanceMonitor.marks[name];
      return duration;
    }
    return 0;
  },
  
  measure: (name, fn) => {
    performanceMonitor.start(name);
    const result = fn();
    performanceMonitor.end(name);
    return result;
  }
};

// Error boundary utility
export const withErrorBoundary = (Component, fallback = null) => {
  return class ErrorBoundary extends React.Component {
    constructor(props) {
      super(props);
      this.state = { hasError: false, error: null };
    }
    
    static getDerivedStateFromError(error) {
      return { hasError: true, error };
    }
    
    componentDidCatch(error, errorInfo) {
      console.error('Error caught by boundary:', error, errorInfo);
    }
    
    render() {
      if (this.state.hasError) {
        return fallback || <div>Something went wrong.</div>;
      }
      
      return <Component {...this.props} />;
    }
  };
};

// Retry utility for API calls
export const retry = async (fn, maxAttempts = 3, delay = 1000) => {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt === maxAttempts) {
        throw error;
      }
      await new Promise(resolve => setTimeout(resolve, delay * attempt));
    }
  }
};

// Deep clone utility
export const deepClone = (obj) => {
  if (obj === null || typeof obj !== 'object') return obj;
  if (obj instanceof Date) return new Date(obj.getTime());
  if (obj instanceof Array) return obj.map(item => deepClone(item));
  if (typeof obj === 'object') {
    const clonedObj = {};
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        clonedObj[key] = deepClone(obj[key]);
      }
    }
    return clonedObj;
  }
};

// Merge objects utility
export const mergeObjects = (target, ...sources) => {
  sources.forEach(source => {
    if (source) {
      Object.keys(source).forEach(key => {
        if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
          target[key] = mergeObjects(target[key] || {}, source[key]);
        } else {
          target[key] = source[key];
        }
      });
    }
  });
  return target;
};

// Generate random number between min and max
export const random = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

// Generate random color
export const randomColor = () => {
  const colors = [
    '#0a5f68', '#e55a2b', '#d4af37', '#1a2e35', '#f8f5f0',
    '#084a52', '#d14a24', '#c19b2e', '#374151', '#e5e7eb'
  ];
  return colors[random(0, colors.length - 1)];
};

// Check if object is empty
export const isEmpty = (obj) => {
  if (obj == null) return true;
  if (Array.isArray(obj) || typeof obj === 'string') return obj.length === 0;
  return Object.keys(obj).length === 0;
};

// Check if value is null or undefined
export const isNullOrUndefined = (value) => {
  return value === null || value === undefined;
};

// Check if value is a number
export const isNumber = (value) => {
  return typeof value === 'number' && !isNaN(value);
};

// Check if value is a string
export const isString = (value) => {
  return typeof value === 'string';
};

// Check if value is a boolean
export const isBoolean = (value) => {
  return typeof value === 'boolean';
};

// Check if value is a function
export const isFunction = (value) => {
  return typeof value === 'function';
};

// Check if value is an object
export const isObject = (value) => {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
};

// Check if value is an array
export const isArray = (value) => {
  return Array.isArray(value);
};

// Default export for convenience
export default {
  refineContent,
  LazyImage,
  optimizeImages,
  debounce,
  throttle,
  formatCurrency,
  formatDuration,
  formatDate,
  generateId,
  validateEmail,
  validatePhone,
  sanitizeHtml,
  truncateText,
  capitalizeWords,
  getInitials,
  isInViewport,
  scrollToElement,
  copyToClipboard,
  getDeviceType,
  isTouchDevice,
  getScreenSize,
  addBodyClass,
  removeBodyClass,
  toggleBodyClass,
  getQueryParams,
  setQueryParams,
  storage,
  sessionStorage,
  globalEventEmitter,
  performanceMonitor,
  withErrorBoundary,
  retry,
  deepClone,
  mergeObjects,
  random,
  randomColor,
  isEmpty,
  isNullOrUndefined,
  isNumber,
  isString,
  isBoolean,
  isFunction,
  isObject,
  isArray
}; 