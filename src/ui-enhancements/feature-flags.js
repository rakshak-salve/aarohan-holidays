import React from 'react';

// Feature flag management for UI enhancements

// Default feature flags
const DEFAULT_FLAGS = {
  UI_ENHANCED: process.env.REACT_APP_UI_ENHANCED === 'true',
  LAZY_LOADING: true,
  PERFORMANCE_MONITORING: true,
  CONTENT_REFINEMENT: true,
  ADVANCED_ANIMATIONS: true,
  MOBILE_OPTIMIZATIONS: true,
  ACCESSIBILITY_ENHANCEMENTS: true,
  PROFESSIONAL_TYPOGRAPHY: true,
  ENHANCED_COLORS: true,
  RESPONSIVE_IMPROVEMENTS: true
};

// Feature flag storage
let featureFlags = { ...DEFAULT_FLAGS };

// Initialize feature flags
export const initializeFeatureFlags = () => {
  // Load from localStorage if available
  try {
    const storedFlags = localStorage.getItem('eh-feature-flags');
    if (storedFlags) {
      const parsedFlags = JSON.parse(storedFlags);
      featureFlags = { ...DEFAULT_FLAGS, ...parsedFlags };
    }
  } catch (error) {
    console.warn('Failed to load feature flags from localStorage:', error);
  }
  
  // Apply flags to body
  applyFeatureFlags();
  
  console.log('🎛️ Feature flags initialized:', featureFlags);
};

// Apply feature flags to DOM
export const applyFeatureFlags = () => {
  const body = document.body;
  
  Object.entries(featureFlags).forEach(([flag, enabled]) => {
    if (enabled) {
      body.setAttribute(`data-${flag.toLowerCase()}`, 'true');
    } else {
      body.removeAttribute(`data-${flag.toLowerCase()}`);
    }
  });
  
  // Set main enhancement flag
  if (featureFlags.UI_ENHANCED) {
    body.setAttribute('data-ui-enhanced', 'true');
  } else {
    body.removeAttribute('data-ui-enhanced');
  }
};

// Check if a feature flag is enabled
export const isFeatureEnabled = (flagName) => {
  return featureFlags[flagName] === true;
};

// Set a feature flag
export const setFeatureFlag = (flagName, enabled) => {
  featureFlags[flagName] = enabled;
  
  // Save to localStorage
  try {
    localStorage.setItem('eh-feature-flags', JSON.stringify(featureFlags));
  } catch (error) {
    console.warn('Failed to save feature flags to localStorage:', error);
  }
  
  // Apply to DOM
  applyFeatureFlags();
  
  console.log(`🎛️ Feature flag ${flagName} set to ${enabled}`);
};

// Get all feature flags
export const getFeatureFlags = () => {
  return { ...featureFlags };
};

// Reset feature flags to defaults
export const resetFeatureFlags = () => {
  featureFlags = { ...DEFAULT_FLAGS };
  
  // Clear localStorage
  try {
    localStorage.removeItem('eh-feature-flags');
  } catch (error) {
    console.warn('Failed to clear feature flags from localStorage:', error);
  }
  
  // Apply to DOM
  applyFeatureFlags();
  
  console.log('🎛️ Feature flags reset to defaults');
};

// Feature flag component for conditional rendering
export const FeatureFlag = ({ flag, children, fallback = null }) => {
  if (isFeatureEnabled(flag)) {
    return children;
  }
  return fallback;
};

// Hook for feature flags
export const useFeatureFlag = (flagName) => {
  const [enabled, setEnabled] = React.useState(() => isFeatureEnabled(flagName));
  
  React.useEffect(() => {
    const checkFlag = () => {
      setEnabled(isFeatureEnabled(flagName));
    };
    
    // Check on mount
    checkFlag();
    
    // Listen for storage changes
    window.addEventListener('storage', checkFlag);
    
    return () => {
      window.removeEventListener('storage', checkFlag);
    };
  }, [flagName]);
  
  return enabled;
};

// Feature flag toggle component
export const FeatureFlagToggle = ({ flag, label, description }) => {
  const enabled = useFeatureFlag(flag);
  
  const handleToggle = () => {
    setFeatureFlag(flag, !enabled);
  };
  
  return (
    <div className="eh-flex eh-items-center eh-justify-between eh-p-4 eh-bg-white eh-rounded-lg eh-shadow eh-mb-2">
      <div className="eh-flex-1">
        <h3 className="eh-text-lg eh-font-semibold eh-text-eh-dark">{label}</h3>
        {description && (
          <p className="eh-text-sm eh-text-eh-gray-600 eh-mt-1">{description}</p>
        )}
      </div>
      <button
        onClick={handleToggle}
        className={`eh-relative eh-inline-flex eh-h-6 eh-w-11 eh-items-center eh-rounded-full eh-transition-colors ${
          enabled ? 'eh-bg-eh-primary' : 'eh-bg-eh-gray-300'
        }`}
      >
        <span
          className={`eh-inline-block eh-h-4 eh-w-4 eh-transform eh-rounded-full eh-bg-white eh-transition-transform ${
            enabled ? 'eh-translate-x-6' : 'eh-translate-x-1'
          }`}
        />
      </button>
    </div>
  );
};

// Feature flag panel component
export const FeatureFlagPanel = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  
  const featureFlagConfigs = [
    {
      flag: 'UI_ENHANCED',
      label: 'Enhanced UI Components',
      description: 'Enable professional design system and enhanced components'
    },
    {
      flag: 'LAZY_LOADING',
      label: 'Lazy Loading',
      description: 'Enable lazy loading for images and components'
    },
    {
      flag: 'PERFORMANCE_MONITORING',
      label: 'Performance Monitoring',
      description: 'Enable performance tracking and optimization suggestions'
    },
    {
      flag: 'CONTENT_REFINEMENT',
      label: 'Content Refinement',
      description: 'Enable AI-generated content humanization'
    },
    {
      flag: 'ADVANCED_ANIMATIONS',
      label: 'Advanced Animations',
      description: 'Enable smooth animations and micro-interactions'
    },
    {
      flag: 'MOBILE_OPTIMIZATIONS',
      label: 'Mobile Optimizations',
      description: 'Enable mobile-specific enhancements'
    },
    {
      flag: 'ACCESSIBILITY_ENHANCEMENTS',
      label: 'Accessibility Enhancements',
      description: 'Enable improved accessibility features'
    },
    {
      flag: 'PROFESSIONAL_TYPOGRAPHY',
      label: 'Professional Typography',
      description: 'Enable enhanced typography system'
    },
    {
      flag: 'ENHANCED_COLORS',
      label: 'Enhanced Colors',
      description: 'Enable professional color palette'
    },
    {
      flag: 'RESPONSIVE_IMPROVEMENTS',
      label: 'Responsive Improvements',
      description: 'Enable enhanced responsive design'
    }
  ];
  
  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="eh-fixed eh-bottom-4 eh-right-4 eh-bg-eh-primary eh-text-white eh-p-3 eh-rounded-full eh-shadow-lg eh-z-50 hover:eh-bg-opacity-90 eh-transition-colors"
        title="Feature Flags"
      >
        <svg className="eh-w-6 eh-h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </button>
      
      {/* Panel */}
      {isOpen && (
        <div className="eh-fixed eh-bottom-20 eh-right-4 eh-w-80 eh-bg-white eh-rounded-lg eh-shadow-xl eh-z-50 eh-max-h-96 eh-overflow-y-auto">
          <div className="eh-p-4 eh-border-b eh-border-eh-gray-200">
            <div className="eh-flex eh-items-center eh-justify-between">
              <h2 className="eh-text-lg eh-font-semibold eh-text-eh-dark">Feature Flags</h2>
              <button
                onClick={() => setIsOpen(false)}
                className="eh-text-eh-gray-500 hover:eh-text-eh-gray-700"
              >
                <svg className="eh-w-5 eh-h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <p className="eh-text-sm eh-text-eh-gray-600 eh-mt-1">
              Toggle UI enhancement features
            </p>
          </div>
          
          <div className="eh-p-4">
            {featureFlagConfigs.map((config) => (
              <FeatureFlagToggle
                key={config.flag}
                flag={config.flag}
                label={config.label}
                description={config.description}
              />
            ))}
            
            <div className="eh-mt-4 eh-pt-4 eh-border-t eh-border-eh-gray-200">
              <button
                onClick={resetFeatureFlags}
                className="eh-w-full eh-bg-eh-gray-100 eh-text-eh-gray-700 eh-px-4 eh-py-2 eh-rounded-lg hover:eh-bg-eh-gray-200 eh-transition-colors"
              >
                Reset to Defaults
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// Export all feature flag utilities
export default {
  initializeFeatureFlags,
  isFeatureEnabled,
  setFeatureFlag,
  getFeatureFlags,
  resetFeatureFlags,
  FeatureFlag,
  useFeatureFlag,
  FeatureFlagToggle,
  FeatureFlagPanel
}; 