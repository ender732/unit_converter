/**
 * Configuration Constants
 * All application constants and conversion factors
 */

// Conversion Factors (Exact values)
export const CONVERSION_FACTORS = Object.freeze({
    MI_PER_KM: 0.621371192,  // 1 kilometer = 0.621371192 miles
    KM_PER_MI: 1.609344      // 1 mile = 1.609344 kilometers (exact)
});

// Validation Limits
export const LIMITS = Object.freeze({
    MAX_SAFE_VALUE: 999999999999999,  // Maximum input value (15 digits)
    MIN_SAFE_VALUE: 0,                 // Minimum input value
    MAX_DECIMALS: 10,                  // Maximum decimal places
    DEFAULT_DECIMALS: 4,               // Default decimal places for results
    INPUT_DECIMALS: 2                  // Decimal places for input display
});

// Conversion Types (Whitelist)
export const CONVERSION_TYPES = Object.freeze({
    KM_TO_MI: 'km_to_mi',
    MI_TO_KM: 'mi_to_km'
});

// Unit Names
export const UNITS = Object.freeze({
    KILOMETERS: 'kilometers',
    MILES: 'miles',
    KM_SHORT: 'km',
    MI_SHORT: 'mi'
});

// UI Configuration
export const UI_CONFIG = Object.freeze({
    DEBOUNCE_DELAY: 50,           // Input debounce delay in ms
    COPY_FEEDBACK_DURATION: 2000,  // Duration to show "Copied!" message
    ERROR_MESSAGE_DURATION: 3000   // Duration to show error messages
});

// DOM Element IDs (for better maintainability)
export const ELEMENT_IDS = Object.freeze({
    INPUT_VALUE: 'input-value',
    OUTPUT_VALUE: 'output-value',
    CALCULATION_DETAIL: 'calculation-detail',
    RESET_BTN: 'reset-btn',
    COPY_BTN: 'copy-btn',
    KM_TO_MI_RADIO: 'km_to_mi',
    MI_TO_KM_RADIO: 'mi_to_km',
    LABEL_KM_TO_MI: 'label-km-to-mi',
    LABEL_MI_TO_KM: 'label-mi-to-km'
});

// Error Messages
export const ERROR_MESSAGES = Object.freeze({
    INVALID_INPUT: 'Invalid Input',
    ENTER_NUMBER: 'Please enter a number.',
    NON_NEGATIVE: 'Please enter a non-negative number.',
    NUMBER_TOO_LARGE: 'Number too large. Maximum: ',
    VALID_NUMBER: 'Please enter a valid number.',
    INVALID_CONVERSION: 'Invalid conversion type.',
    CLIPBOARD_UNAVAILABLE: 'Clipboard API not available in this browser',
    COPY_FAILED: 'Failed to copy to clipboard. Please try again.'
});

// Default Values
export const DEFAULTS = Object.freeze({
    INPUT_VALUE: '10',
    CONVERSION_TYPE: CONVERSION_TYPES.KM_TO_MI
});

// Keyboard Shortcuts
export const KEYBOARD_SHORTCUTS = Object.freeze({
    KM_TO_MI: 'k',
    MI_TO_KM: 'm',
    RESET: 'r'
});

// CSS Classes
export const CSS_CLASSES = Object.freeze({
    RADIO_SELECTED: 'radio-selected',
    LOADING: 'loading',
    SUCCESS_BG: 'bg-green-100',
    SUCCESS_TEXT: 'text-green-700',
    PRIMARY_BG: 'bg-indigo-100',
    PRIMARY_TEXT: 'text-indigo-700'
});

// Export all as a single config object (optional convenience export)
export default {
    CONVERSION_FACTORS,
    LIMITS,
    CONVERSION_TYPES,
    UNITS,
    UI_CONFIG,
    ELEMENT_IDS,
    ERROR_MESSAGES,
    DEFAULTS,
    KEYBOARD_SHORTCUTS,
    CSS_CLASSES
};
