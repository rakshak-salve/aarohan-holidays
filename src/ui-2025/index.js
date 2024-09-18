// Main export file for 2025 UI components and utilities
// Aarohan Holidays 2025 Travel UI Standards

// Core 2025 components
export { default as PackageCard2025 } from './PackageCard2025';
export { default as LazyMedia } from './LazyMedia';
export { default as KineticText } from './KineticText';

// 2025 utilities
export {
  refineContent2025,
  formatCurrency2025,
  formatDuration2025,
  formatDate2025,
  debounce2025,
  throttle2025,
  optimizeImage2025,
  generateSrcSet2025,
  getDeviceType2025,
  isTouchDevice2025,
  getScreenSize2025,
  performanceMonitor2025,
  storage2025,
  validateEmail2025,
  validatePhone2025,
  validatePassword2025,
  truncateText2025,
  capitalizeWords2025,
  generateId2025,
  getContrastColor2025,
  getStaggerDelay2025,
  getRandomDelay2025,
  generateAriaLabel2025,
  isKeyboardNavigation2025,
  generateMetaDescription2025,
  generateSlug2025
} from './utils-2025';

// 2025 performance monitoring
export {
  initializeWebVitals2025,
  performanceMonitor2025 as perfMonitor2025,
  withPerformanceTracking2025,
  monitorImageLoading2025,
  monitorMemoryUsage2025,
  monitorNetworkPerformance2025,
  monitorLongTasks2025,
  monitorBundleSize2025,
  checkPerformanceBudget2025,
  reportPerformance2025,
  initializePerformanceMonitoring2025,
  getOptimizationSuggestions2025,
  PERFORMANCE_BUDGET_2025
} from './performance-2025';

// 2025 Design system CSS
import './design-system-2025.css';

// Feature flag check for 2025 UI
export const isUI2025Enabled = () => {
  return process.env.REACT_APP_UI_VERSION === 'v2';
};

// Initialize 2025 UI system
export const initializeUI2025 = () => {
  if (isUI2025Enabled()) {
    // Add 2025 class to body
    document.body.setAttribute('data-ui-2025', 'true');
    
    // Initialize performance monitoring
    initializePerformanceMonitoring2025();
    
    console.log('🎨 2025 UI System initialized');
  }
};

// Proxy component wrapper for 2025
export const withUI2025 = (OriginalComponent, EnhancedComponent2025) => {
  return function ProxyComponent2025(props) {
    if (isUI2025Enabled()) {
      return <EnhancedComponent2025 {...props} />;
    }
    return <OriginalComponent {...props} />;
  };
};

// Default export
export default {
  isUI2025Enabled,
  initializeUI2025,
  withUI2025
}; 