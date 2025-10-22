import { useMemo } from 'react';

/**
 * Custom hook to access theme tokens for preview components
 * @param {Object} tokens - The selected theme tokens
 * @returns {Object} - Formatted theme values for easy access
 */
export function useTheme(tokens) {
  return useMemo(() => {
    if (!tokens) {
      return {
        colors: {},
        typography: {},
        spacing: {},
        radius: {},
        shadows: {},
        componentTokens: {}
      };
    }

    // Helper to get color value (handle both array of objects and direct values)
    const getColor = (colorObj, index = 0) => {
      if (!colorObj) return '#000000';
      if (Array.isArray(colorObj)) {
        const item = colorObj[index] || colorObj[0];
        // If item has a 'value' property, use it; otherwise use the item itself
        return item?.value || item || '#000000';
      }
      // If it's an object with 'value', return the value
      if (typeof colorObj === 'object' && colorObj.value) {
        return colorObj.value;
      }
      return colorObj;
    };

    // Extract colors with fallbacks
    const colors = {
      primary: getColor(tokens.colors?.primary, 0),
      primaryDark: getColor(tokens.colors?.primary, 1),
      primaryLight: getColor(tokens.colors?.primary, 2),
      accent: getColor(tokens.colors?.accent, 0),
      accentDark: getColor(tokens.colors?.accent, 1),
      accentLight: getColor(tokens.colors?.accent, 2),
      neutral: getColor(tokens.colors?.neutral, 0),
      neutralDark: getColor(tokens.colors?.neutral, 1),
      neutralLight: getColor(tokens.colors?.neutral, 2),
      background: getColor(tokens.colors?.background, 0) || '#ffffff',
      backgroundAlt: getColor(tokens.colors?.background, 1) || '#f9fafb',
      border: getColor(tokens.colors?.border, 0) || '#e5e7eb',
      text: getColor(tokens.colors?.neutral, 8) || '#1f2937',
      textMuted: getColor(tokens.colors?.neutral, 6) || '#6b7280',
      success: getColor(tokens.colors?.semantic?.success) || '#10b981',
      warning: getColor(tokens.colors?.semantic?.warning) || '#f59e0b',
      error: getColor(tokens.colors?.semantic?.error) || '#ef4444',
    };

    // Extract typography
    const typography = {
      displayFont: tokens.typography?.fontFamilies?.display || 'serif',
      bodyFont: tokens.typography?.fontFamilies?.body || 'sans-serif',
      headingFont: tokens.typography?.fontFamilies?.heading || 'sans-serif',
      scales: tokens.typography?.scales || []
    };

    // Extract spacing
    const spacing = tokens.spacing || {};

    // Extract border radius
    const radius = tokens.borderRadius || {};

    // Extract shadows
    const shadows = tokens.shadows || {};

    // Extract component tokens (if available in Theme 4)
    const componentTokens = tokens.componentTokens || {};

    return {
      colors,
      typography,
      spacing,
      radius,
      shadows,
      componentTokens,
      raw: tokens // Keep raw tokens for advanced access
    };
  }, [tokens]);
}
