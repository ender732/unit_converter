/**
 * Utilities Module
 * Helper functions for formatting, debouncing, etc.
 */

import { LIMITS } from '../config/constants.js';
import { validateDecimals } from './validator.js';

/**
 * Formats a number with specified decimal places
 * Removes trailing zeros for cleaner display
 * @param {number} num - Number to format
 * @param {number} decimals - Number of decimal places (default: 4)
 * @returns {string} - Formatted number as string
 */
export function formatNumber(num, decimals = LIMITS.DEFAULT_DECIMALS) {
    const safeDecimals = validateDecimals(decimals);
    return parseFloat(num.toFixed(safeDecimals)).toString();
}

/**
 * Debounces a function call
 * @param {Function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} - Debounced function
 */
export function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

/**
 * Throttles a function call
 * @param {Function} func - Function to throttle
 * @param {number} limit - Minimum time between calls in ms
 * @returns {Function} - Throttled function
 */
export function throttle(func, limit) {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * Safely gets an element by ID
 * @param {string} id - Element ID
 * @returns {HTMLElement|null} - Element or null if not found
 */
export function getElementById(id) {
    const element = document.getElementById(id);
    if (!element) {
        console.warn(`Element with ID "${id}" not found`);
    }
    return element;
}

/**
 * Safely gets elements by selector
 * @param {string} selector - CSS selector
 * @returns {NodeList} - NodeList of elements
 */
export function querySelectorAll(selector) {
    const elements = document.querySelectorAll(selector);
    if (elements.length === 0) {
        console.warn(`No elements found for selector "${selector}"`);
    }
    return elements;
}

/**
 * Checks if clipboard API is available
 * @returns {boolean} - True if available, false otherwise
 */
export function isClipboardAvailable() {
    return navigator.clipboard && typeof navigator.clipboard.writeText === 'function';
}

/**
 * Copies text to clipboard
 * @param {string} text - Text to copy
 * @returns {Promise<boolean>} - True if successful, false otherwise
 */
export async function copyToClipboard(text) {
    if (!isClipboardAvailable()) {
        console.error('Clipboard API not available');
        return false;
    }

    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (err) {
        console.error('Failed to copy to clipboard:', err);
        return false;
    }
}

/**
 * Adds a CSS class to an element
 * @param {HTMLElement} element - Target element
 * @param {...string} classNames - Class names to add
 */
export function addClass(element, ...classNames) {
    if (element && element.classList) {
        element.classList.add(...classNames);
    }
}

/**
 * Removes a CSS class from an element
 * @param {HTMLElement} element - Target element
 * @param {...string} classNames - Class names to remove
 */
export function removeClass(element, ...classNames) {
    if (element && element.classList) {
        element.classList.remove(...classNames);
    }
}

/**
 * Toggles a CSS class on an element
 * @param {HTMLElement} element - Target element
 * @param {string} className - Class name to toggle
 * @param {boolean} force - Force add (true) or remove (false)
 */
export function toggleClass(element, className, force) {
    if (element && element.classList) {
        element.classList.toggle(className, force);
    }
}

/**
 * Creates a delay promise
 * @param {number} ms - Milliseconds to delay
 * @returns {Promise} - Promise that resolves after delay
 */
export function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Formats a number with locale-specific formatting
 * @param {number} num - Number to format
 * @param {string} locale - Locale string (default: 'en-US')
 * @param {Object} options - Intl.NumberFormat options
 * @returns {string} - Formatted number
 */
export function formatNumberLocale(num, locale = 'en-US', options = {}) {
    try {
        return new Intl.NumberFormat(locale, options).format(num);
    } catch (err) {
        console.error('Number formatting error:', err);
        return num.toString();
    }
}

/**
 * Checks if code is running in a secure context (HTTPS)
 * @returns {boolean} - True if secure context
 */
export function isSecureContext() {
    return window.isSecureContext;
}

/**
 * Logs an error with timestamp
 * @param {string} message - Error message
 * @param {Error} error - Error object
 */
export function logError(message, error) {
    const timestamp = new Date().toISOString();
    console.error(`[${timestamp}] ${message}`, error);
}

export default {
    formatNumber,
    debounce,
    throttle,
    getElementById,
    querySelectorAll,
    isClipboardAvailable,
    copyToClipboard,
    addClass,
    removeClass,
    toggleClass,
    delay,
    formatNumberLocale,
    isSecureContext,
    logError
};
