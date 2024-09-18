// Performance monitoring utilities for UI enhancements

export const startPerformanceMonitor = () => {
  const metrics = {
    loadTime: 0,
    firstContentfulPaint: 0,
    largestContentfulPaint: 0,
    componentRenderTimes: {},
    slowComponents: []
  };
  
  // Capture initial load performance
  window.addEventListener('load', () => {
    if (performance.timing) {
      metrics.loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
    } else if (performance.getEntriesByType) {
      const navigationEntry = performance.getEntriesByType('navigation')[0];
      if (navigationEntry) {
        metrics.loadTime = navigationEntry.loadEventEnd - navigationEntry.startTime;
      }
    }
    
    // Send to analytics or console
    if (metrics.loadTime > 3000) {
      console.warn(`⚠️ Load time exceeds 3s: ${metrics.loadTime.toFixed(2)}ms`);
    } else {
      console.log(`✅ Load time: ${metrics.loadTime.toFixed(2)}ms`);
    }
  });
  
  // Monitor First Contentful Paint
  if ('PerformanceObserver' in window) {
    const paintObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.name === 'first-contentful-paint') {
          metrics.firstContentfulPaint = entry.startTime;
          console.log(`🎨 First Contentful Paint: ${entry.startTime.toFixed(2)}ms`);
        }
        if (entry.name === 'largest-contentful-paint') {
          metrics.largestContentfulPaint = entry.startTime;
          console.log(`📏 Largest Contentful Paint: ${entry.startTime.toFixed(2)}ms`);
        }
      }
    });
    
    try {
      paintObserver.observe({ entryTypes: ['paint', 'largest-contentful-paint'] });
    } catch (e) {
      console.warn('PerformanceObserver not supported');
    }
  }
  
  // Monitor component render times
  const originalRender = React.Component.prototype.render;
  React.Component.prototype.render = function() {
    const start = performance.now();
    const result = originalRender.apply(this, arguments);
    const renderTime = performance.now() - start;
    
    const componentName = this.constructor.name;
    metrics.componentRenderTimes[componentName] = renderTime;
    
    if (renderTime > 50) {
      console.warn(`🐌 Slow render (${renderTime.toFixed(2)}ms) for ${componentName}`);
      metrics.slowComponents.push({
        name: componentName,
        time: renderTime,
        timestamp: Date.now()
      });
    }
    
    return result;
  };
  
  // Monitor memory usage
  if ('memory' in performance) {
    setInterval(() => {
      const memory = performance.memory;
      const usedMB = memory.usedJSHeapSize / 1024 / 1024;
      const totalMB = memory.totalJSHeapSize / 1024 / 1024;
      
      if (usedMB > 100) {
        console.warn(`💾 High memory usage: ${usedMB.toFixed(2)}MB / ${totalMB.toFixed(2)}MB`);
      }
    }, 30000); // Check every 30 seconds
  }
  
  // Monitor network requests
  if ('PerformanceObserver' in window) {
    const networkObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.duration > 5000) {
          console.warn(`🌐 Slow network request: ${entry.name} took ${entry.duration.toFixed(2)}ms`);
        }
      }
    });
    
    try {
      networkObserver.observe({ entryTypes: ['resource'] });
    } catch (e) {
      console.warn('Network PerformanceObserver not supported');
    }
  }
  
  // Monitor long tasks
  if ('PerformanceObserver' in window) {
    const longTaskObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        console.warn(`⏱️ Long task detected: ${entry.duration.toFixed(2)}ms`);
      }
    });
    
    try {
      longTaskObserver.observe({ entryTypes: ['longtask'] });
    } catch (e) {
      console.warn('LongTask PerformanceObserver not supported');
    }
  }
  
  // Expose metrics globally for debugging
  window.__PERFORMANCE_METRICS__ = metrics;
  
  return metrics;
};

// Component performance wrapper
export const withPerformanceTracking = (Component, componentName) => {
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
      
      if (renderTime > 50) {
        console.warn(`🐌 ${componentName} render #${this.renderCount}: ${renderTime.toFixed(2)}ms`);
      }
      
      return result;
    }
  };
};

// Image loading performance monitor
export const monitorImageLoading = () => {
  const images = document.querySelectorAll('img');
  let loadedImages = 0;
  let totalImages = images.length;
  
  images.forEach(img => {
    if (img.complete) {
      loadedImages++;
    } else {
      img.addEventListener('load', () => {
        loadedImages++;
        if (loadedImages === totalImages) {
          console.log(`🖼️ All ${totalImages} images loaded`);
        }
      });
      
      img.addEventListener('error', () => {
        console.warn(`❌ Failed to load image: ${img.src}`);
      });
    }
  });
  
  if (loadedImages === totalImages) {
    console.log(`🖼️ All ${totalImages} images already loaded`);
  }
};

// Bundle size monitoring
export const monitorBundleSize = () => {
  if (process.env.NODE_ENV === 'production') {
    // This would typically be done at build time
    console.log('📦 Bundle size monitoring enabled');
  }
};

// Memory leak detection
export const detectMemoryLeaks = () => {
  let lastMemory = 0;
  let increasingCount = 0;
  
  setInterval(() => {
    if ('memory' in performance) {
      const currentMemory = performance.memory.usedJSHeapSize;
      
      if (currentMemory > lastMemory) {
        increasingCount++;
        if (increasingCount > 5) {
          console.warn('🚨 Potential memory leak detected - memory usage consistently increasing');
        }
      } else {
        increasingCount = 0;
      }
      
      lastMemory = currentMemory;
    }
  }, 10000); // Check every 10 seconds
};

// Performance budget monitoring
export const performanceBudget = {
  loadTime: 3000, // 3 seconds
  firstContentfulPaint: 1500, // 1.5 seconds
  largestContentfulPaint: 2500, // 2.5 seconds
  componentRenderTime: 50, // 50ms
  memoryUsage: 100 * 1024 * 1024 // 100MB
};

export const checkPerformanceBudget = (metrics) => {
  const violations = [];
  
  if (metrics.loadTime > performanceBudget.loadTime) {
    violations.push(`Load time exceeds budget: ${metrics.loadTime}ms > ${performanceBudget.loadTime}ms`);
  }
  
  if (metrics.firstContentfulPaint > performanceBudget.firstContentfulPaint) {
    violations.push(`FCP exceeds budget: ${metrics.firstContentfulPaint}ms > ${performanceBudget.firstContentfulPaint}ms`);
  }
  
  if (metrics.largestContentfulPaint > performanceBudget.largestContentfulPaint) {
    violations.push(`LCP exceeds budget: ${metrics.largestContentfulPaint}ms > ${performanceBudget.largestContentfulPaint}ms`);
  }
  
  if (violations.length > 0) {
    console.error('🚨 Performance budget violations:', violations);
    return false;
  }
  
  return true;
};

// Performance reporting
export const reportPerformance = (metrics) => {
  // In a real application, this would send data to analytics
  const report = {
    timestamp: Date.now(),
    userAgent: navigator.userAgent,
    url: window.location.href,
    metrics: metrics
  };
  
  console.log('📊 Performance Report:', report);
  
  // Example: Send to analytics service
  // fetch('/api/performance', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(report)
  // });
};

// Performance optimization suggestions
export const getOptimizationSuggestions = (metrics) => {
  const suggestions = [];
  
  if (metrics.loadTime > 3000) {
    suggestions.push('Consider code splitting and lazy loading');
  }
  
  if (metrics.firstContentfulPaint > 1500) {
    suggestions.push('Optimize critical rendering path');
  }
  
  if (metrics.slowComponents.length > 0) {
    suggestions.push('Consider memoizing slow components');
  }
  
  if (metrics.componentRenderTimes && Object.keys(metrics.componentRenderTimes).length > 0) {
    const avgRenderTime = Object.values(metrics.componentRenderTimes).reduce((a, b) => a + b, 0) / Object.keys(metrics.componentRenderTimes).length;
    if (avgRenderTime > 30) {
      suggestions.push('Consider using React.memo for expensive components');
    }
  }
  
  return suggestions;
};

// Initialize all performance monitoring
export const initializePerformanceMonitoring = () => {
  const metrics = startPerformanceMonitor();
  monitorImageLoading();
  monitorBundleSize();
  detectMemoryLeaks();
  
  // Report performance after page load
  window.addEventListener('load', () => {
    setTimeout(() => {
      checkPerformanceBudget(metrics);
      reportPerformance(metrics);
      
      const suggestions = getOptimizationSuggestions(metrics);
      if (suggestions.length > 0) {
        console.log('💡 Performance optimization suggestions:', suggestions);
      }
    }, 1000);
  });
  
  return metrics;
};

// Export for use in components
export default {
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
}; 