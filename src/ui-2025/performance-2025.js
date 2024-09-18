// 2025 Performance monitoring with Web Vitals and RUM tracking
import { getCLS, getFID, getLCP, getFCP, getTTFB } from 'web-vitals';

// Performance budget thresholds
const PERFORMANCE_BUDGET_2025 = {
  LCP: 1500, // Largest Contentful Paint
  FID: 100,  // First Input Delay
  CLS: 0.1,  // Cumulative Layout Shift
  FCP: 1000, // First Contentful Paint
  TTFB: 600  // Time to First Byte
};

// Performance metrics storage
let performanceMetrics = {
  LCP: null,
  FID: null,
  CLS: null,
  FCP: null,
  TTFB: null,
  customMetrics: {}
};

// Report handler for Web Vitals
const reportHandler = (metric) => {
  const { name, value } = metric;
  
  // Store metric
  performanceMetrics[name] = value;
  
  // Check against budget
  const budget = PERFORMANCE_BUDGET_2025[name];
  if (budget && value > budget) {
    console.warn(`⚠️ ${name} threshold exceeded: ${value}ms > ${budget}ms`);
    
    // Send to analytics in production
    if (process.env.NODE_ENV === 'production') {
      reportToAnalytics(name, value, budget);
    }
  } else {
    console.log(`✅ ${name}: ${value}ms`);
  }
  
  // Store in localStorage for debugging
  try {
    localStorage.setItem('ah-2025-performance', JSON.stringify(performanceMetrics));
  } catch (error) {
    console.warn('Failed to store performance metrics:', error);
  }
};

// Analytics reporting (placeholder for production)
const reportToAnalytics = (metricName, value, threshold) => {
  // In production, send to your analytics service
  // Example: Google Analytics, DataDog, New Relic, etc.
  console.log(`📊 Performance Alert: ${metricName} = ${value}ms (threshold: ${threshold}ms)`);
};

// Initialize Web Vitals monitoring
export const initializeWebVitals2025 = () => {
  getCLS(reportHandler);
  getFID(reportHandler);
  getLCP(reportHandler);
  getFCP(reportHandler);
  getTTFB(reportHandler);
  
  console.log('📊 Web Vitals monitoring initialized');
};

// Custom performance monitoring
export const performanceMonitor2025 = {
  marks: {},
  measures: {},
  
  // Start timing
  start: (name) => {
    performanceMonitor2025.marks[name] = performance.now();
  },
  
  // End timing and report
  end: (name) => {
    if (performanceMonitor2025.marks[name]) {
      const duration = performance.now() - performanceMonitor2025.marks[name];
      performanceMetrics.customMetrics[name] = duration;
      
      console.log(`⏱️ ${name}: ${duration.toFixed(2)}ms`);
      
      // Check custom thresholds
      if (duration > 100) {
        console.warn(`🐌 Slow operation: ${name} took ${duration.toFixed(2)}ms`);
      }
      
      delete performanceMonitor2025.marks[name];
      return duration;
    }
    return 0;
  },
  
  // Measure function execution
  measure: (name, fn) => {
    performanceMonitor2025.start(name);
    const result = fn();
    performanceMonitor2025.end(name);
    return result;
  },
  
  // Async measurement
  measureAsync: async (name, asyncFn) => {
    performanceMonitor2025.start(name);
    const result = await asyncFn();
    performanceMonitor2025.end(name);
    return result;
  },
  
  // Get all metrics
  getMetrics: () => {
    return { ...performanceMetrics };
  },
  
  // Reset metrics
  reset: () => {
    performanceMetrics = {
      LCP: null,
      FID: null,
      CLS: null,
      FCP: null,
      TTFB: null,
      customMetrics: {}
    };
  }
};

// Component performance monitoring
export const withPerformanceTracking2025 = (Component, componentName) => {
  return class PerformanceTrackedComponent extends React.Component {
    constructor(props) {
      super(props);
      this.renderCount = 0;
      this.totalRenderTime = 0;
    }
    
    render() {
      const start = performance.now();
      const result = React.createElement(Component, this.props);
      const renderTime = performance.now() - start;
      
      this.renderCount++;
      this.totalRenderTime += renderTime;
      
      // Track component performance
      performanceMetrics.customMetrics[`${componentName}_render_${this.renderCount}`] = renderTime;
      
      if (renderTime > 50) {
        console.warn(`🐌 Slow render: ${componentName} #${this.renderCount} took ${renderTime.toFixed(2)}ms`);
      }
      
      return result;
    }
  };
};

// Image loading performance
export const monitorImageLoading2025 = () => {
  const images = document.querySelectorAll('img');
  let loadedImages = 0;
  let totalImages = images.length;
  let totalLoadTime = 0;
  
  const startTime = performance.now();
  
  images.forEach(img => {
    if (img.complete) {
      loadedImages++;
    } else {
      const imgStartTime = performance.now();
      
      img.addEventListener('load', () => {
        const loadTime = performance.now() - imgStartTime;
        totalLoadTime += loadTime;
        loadedImages++;
        
        if (loadTime > 1000) {
          console.warn(`🐌 Slow image load: ${img.src} took ${loadTime.toFixed(2)}ms`);
        }
        
        if (loadedImages === totalImages) {
          const totalTime = performance.now() - startTime;
          console.log(`🖼️ All ${totalImages} images loaded in ${totalTime.toFixed(2)}ms`);
          performanceMetrics.customMetrics['total_image_load_time'] = totalTime;
        }
      });
      
      img.addEventListener('error', () => {
        console.warn(`❌ Failed to load image: ${img.src}`);
        loadedImages++;
      });
    }
  });
  
  if (loadedImages === totalImages) {
    console.log(`🖼️ All ${totalImages} images already loaded`);
  }
};

// Memory usage monitoring
export const monitorMemoryUsage2025 = () => {
  if ('memory' in performance) {
    setInterval(() => {
      const memory = performance.memory;
      const usedMB = memory.usedJSHeapSize / 1024 / 1024;
      const totalMB = memory.totalJSHeapSize / 1024 / 1024;
      const limitMB = memory.jsHeapSizeLimit / 1024 / 1024;
      
      performanceMetrics.customMetrics['memory_used_mb'] = usedMB;
      performanceMetrics.customMetrics['memory_total_mb'] = totalMB;
      performanceMetrics.customMetrics['memory_limit_mb'] = limitMB;
      
      if (usedMB > 100) {
        console.warn(`💾 High memory usage: ${usedMB.toFixed(2)}MB / ${totalMB.toFixed(2)}MB`);
      }
      
      if (usedMB / limitMB > 0.8) {
        console.error(`🚨 Critical memory usage: ${(usedMB / limitMB * 100).toFixed(1)}% of limit`);
      }
    }, 30000); // Check every 30 seconds
  }
};

// Network performance monitoring
export const monitorNetworkPerformance2025 = () => {
  if ('PerformanceObserver' in window) {
    const networkObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const { name, duration, transferSize, decodedBodySize } = entry;
        
        // Track slow requests
        if (duration > 5000) {
          console.warn(`🌐 Slow network request: ${name} took ${duration.toFixed(2)}ms`);
        }
        
        // Track large transfers
        if (transferSize > 1024 * 1024) { // 1MB
          console.warn(`📦 Large transfer: ${name} - ${(transferSize / 1024 / 1024).toFixed(2)}MB`);
        }
        
        // Store metrics
        performanceMetrics.customMetrics[`network_${name}_duration`] = duration;
        performanceMetrics.customMetrics[`network_${name}_size`] = transferSize;
      }
    });
    
    try {
      networkObserver.observe({ entryTypes: ['resource'] });
    } catch (error) {
      console.warn('Network PerformanceObserver not supported');
    }
  }
};

// Long task monitoring
export const monitorLongTasks2025 = () => {
  if ('PerformanceObserver' in window) {
    const longTaskObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        console.warn(`⏱️ Long task detected: ${entry.duration.toFixed(2)}ms`);
        performanceMetrics.customMetrics['long_task_duration'] = entry.duration;
      }
    });
    
    try {
      longTaskObserver.observe({ entryTypes: ['longtask'] });
    } catch (error) {
      console.warn('LongTask PerformanceObserver not supported');
    }
  }
};

// Bundle size monitoring
export const monitorBundleSize2025 = () => {
  if (process.env.NODE_ENV === 'production') {
    // This would typically be done at build time
    console.log('📦 Bundle size monitoring enabled');
    
    // Track script loading times
    const scripts = document.querySelectorAll('script[src]');
    scripts.forEach(script => {
      const startTime = performance.now();
      script.addEventListener('load', () => {
        const loadTime = performance.now() - startTime;
        performanceMetrics.customMetrics[`script_load_${script.src}`] = loadTime;
        
        if (loadTime > 1000) {
          console.warn(`📦 Slow script load: ${script.src} took ${loadTime.toFixed(2)}ms`);
        }
      });
    });
  }
};

// Performance budget checking
export const checkPerformanceBudget2025 = () => {
  const violations = [];
  
  Object.entries(PERFORMANCE_BUDGET_2025).forEach(([metric, threshold]) => {
    const value = performanceMetrics[metric];
    if (value && value > threshold) {
      violations.push(`${metric}: ${value}ms > ${threshold}ms`);
    }
  });
  
  if (violations.length > 0) {
    console.error('🚨 Performance budget violations:', violations);
    return false;
  }
  
  return true;
};

// Performance reporting
export const reportPerformance2025 = () => {
  const report = {
    timestamp: Date.now(),
    userAgent: navigator.userAgent,
    url: window.location.href,
    metrics: performanceMetrics,
    budget: PERFORMANCE_BUDGET_2025
  };
  
  console.log('📊 Performance Report:', report);
  
  // In production, send to analytics
  if (process.env.NODE_ENV === 'production') {
    // Example: Send to analytics service
    // fetch('/api/performance', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(report)
    // });
  }
  
  return report;
};

// Initialize all performance monitoring
export const initializePerformanceMonitoring2025 = () => {
  // Initialize Web Vitals
  initializeWebVitals2025();
  
  // Initialize custom monitoring
  monitorImageLoading2025();
  monitorMemoryUsage2025();
  monitorNetworkPerformance2025();
  monitorLongTasks2025();
  monitorBundleSize2025();
  
  // Report performance after page load
  window.addEventListener('load', () => {
    setTimeout(() => {
      checkPerformanceBudget2025();
      reportPerformance2025();
    }, 1000);
  });
  
  console.log('📊 Performance monitoring initialized');
  
  return performanceMetrics;
};

// Performance optimization suggestions
export const getOptimizationSuggestions2025 = () => {
  const suggestions = [];
  
  if (performanceMetrics.LCP > PERFORMANCE_BUDGET_2025.LCP) {
    suggestions.push('Optimize Largest Contentful Paint: Consider code splitting and lazy loading');
  }
  
  if (performanceMetrics.FCP > PERFORMANCE_BUDGET_2025.FCP) {
    suggestions.push('Optimize First Contentful Paint: Reduce critical rendering path');
  }
  
  if (performanceMetrics.CLS > PERFORMANCE_BUDGET_2025.CLS) {
    suggestions.push('Reduce Cumulative Layout Shift: Set explicit dimensions for images and ads');
  }
  
  if (performanceMetrics.FID > PERFORMANCE_BUDGET_2025.FID) {
    suggestions.push('Improve First Input Delay: Reduce JavaScript execution time');
  }
  
  const slowComponents = Object.entries(performanceMetrics.customMetrics)
    .filter(([key, value]) => key.includes('_render_') && value > 50)
    .map(([key]) => key.replace('_render_', ''));
  
  if (slowComponents.length > 0) {
    suggestions.push(`Optimize slow components: ${slowComponents.join(', ')}`);
  }
  
  return suggestions;
};

// Export for use in components
export default {
  initializeWebVitals2025,
  performanceMonitor2025,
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
}; 