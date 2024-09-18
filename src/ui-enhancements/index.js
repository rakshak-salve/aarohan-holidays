// Main export file for UI enhancements
// This provides a centralized way to import all enhanced components

// Core utilities
export {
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
} from './utils';

// Performance monitoring
export {
  startPerformanceMonitor,
  withPerformanceTracking,
  monitorImageLoading,
  monitorBundleSize,
  detectMemoryLeaks,
  checkPerformanceBudget,
  reportPerformance,
  getOptimizationSuggestions,
  initializePerformanceMonitoring,
  performanceBudget
} from './performance-monitor';

// Enhanced components
export { default as EnhancedPackageCard } from './EnhancedPackageCard';
export { default as EnhancedNavbar } from './EnhancedNavbar';

// Design system CSS
import './design-system.css';

// Feature flag check
export const isUIEnhanced = () => {
  return process.env.REACT_APP_UI_ENHANCED === 'true';
};

// Initialize enhancements if enabled
export const initializeEnhancements = () => {
  if (isUIEnhanced()) {
    // Add enhanced class to body
    document.body.setAttribute('data-ui-enhanced', 'true');
    
    // Initialize performance monitoring
    initializePerformanceMonitoring();
    
    // Optimize images
    window.addEventListener('load', optimizeImages);
    
    console.log('🎨 UI Enhancements initialized');
  }
};

// Proxy component wrapper
export const withEnhancements = (OriginalComponent, EnhancedComponent) => {
  return function ProxyComponent(props) {
    if (isUIEnhanced()) {
      return <EnhancedComponent {...props} />;
    }
    return <OriginalComponent {...props} />;
  };
};

// Default export
export default {
  isUIEnhanced,
  initializeEnhancements,
  withEnhancements
}; 