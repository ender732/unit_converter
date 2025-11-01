/**
 * Validator Module
 * Handles all input validation and sanitization
 */

import { LIMITS, ERROR_MESSAGES } from '../config/constants.js';

/**
 * Sanitizes and validates numeric input
 * @param {string|number} value - The input value to validate
 * @returns {Object} - { isValid: boolean, value: number|null, error: string|null }
 */
export function validateNumericInput(value) {
    // Convert to number
    const num = Number(value);

    // Check if empty
    if (value === '' || value === null || value === undefined) {
        return {
            isValid: false,
            value: null,
            error: ERROR_MESSAGES.ENTER_NUMBER
        };
    }

    // Check if valid number
    if (!Number.isFinite(num)) {
        return {
            isValid: false,
            value: null,
            error: ERROR_MESSAGES.VALID_NUMBER
        };
    }

    // Check if negative
    if (num < LIMITS.MIN_SAFE_VALUE) {
        return {
            isValid: false,
            value: null,
            error: ERROR_MESSAGES.NON_NEGATIVE
        };
    }

    // Check if too large
    if (num > LIMITS.MAX_SAFE_VALUE) {
        return {
            isValid: false,
            value: null,
            error: ERROR_MESSAGES.NUMBER_TOO_LARGE + LIMITS.MAX_SAFE_VALUE.toLocaleString()
        };
    }

    // Valid input
    return {
        isValid: true,
        value: num,
        error: null
    };
}

/**
 * Validates conversion type against whitelist
 * @param {string} type - The conversion type to validate
 * @param {Object} allowedTypes - Object containing allowed conversion types
 * @returns {boolean} - True if valid, false otherwise
 */
export function validateConversionType(type, allowedTypes) {
    return Object.values(allowedTypes).includes(type);
}

/**
 * Sanitizes text output (defense in depth)
 * @param {string} text - Text to sanitize
 * @returns {string} - Sanitized text
 */
export function sanitizeText(text) {
    if (typeof text !== 'string') {
        return String(text);
    }

    // Create a temporary div element to leverage browser's built-in text sanitization
    const div = document.createElement('div');
    div.textContent = text;
    return div.textContent;
}

/**
 * Validates decimal places parameter
 * @param {number} decimals - Number of decimal places
 * @returns {number} - Safe number of decimal places (0-10)
 */
export function validateDecimals(decimals) {
    const num = Number(decimals);

    if (!Number.isFinite(num) || num < 0) {
        return LIMITS.DEFAULT_DECIMALS;
    }

    return Math.min(Math.max(0, Math.floor(num)), LIMITS.MAX_DECIMALS);
}

/**
 * Checks if a value is within safe number range
 * @param {number} value - Value to check
 * @returns {boolean} - True if safe, false otherwise
 */
export function isInSafeRange(value) {
    return Number.isFinite(value) &&
           value >= LIMITS.MIN_SAFE_VALUE &&
           value <= LIMITS.MAX_SAFE_VALUE;
}

/**
 * Validates DOM element existence
 * @param {HTMLElement|null} element - Element to validate
 * @param {string} elementName - Name of element for error message
 * @returns {boolean} - True if exists, false otherwise
 */
export function validateElement(element, elementName = 'Element') {
    if (!element) {
        console.error(`${elementName} not found in DOM`);
        return false;
    }
    return true;
}

export default {
    validateNumericInput,
    validateConversionType,
    sanitizeText,
    validateDecimals,
    isInSafeRange,
    validateElement
};
