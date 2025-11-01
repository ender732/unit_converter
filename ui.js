/**
 * UI Module
 * Handles all UI updates and DOM manipulation
 */

import {
    CSS_CLASSES,
    ERROR_MESSAGES,
    UI_CONFIG,
    ELEMENT_IDS
} from '../config/constants.js';
import {
    addClass,
    removeClass,
    delay,
    copyToClipboard as copyToClipboardUtil
} from './utils.js';
import { sanitizeText } from './validator.js';

/**
 * Safely sets text content of an element (XSS prevention)
 * @param {HTMLElement} element - Target element
 * @param {string} text - Text to set
 */
export function safeSetText(element, text) {
    if (!element || typeof text !== 'string') {
        console.warn('Invalid element or text provided to safeSetText');
        return;
    }
    // Use textContent instead of innerHTML to prevent XSS
    element.textContent = sanitizeText(text);
}

/**
 * Updates the output display with conversion result
 * @param {HTMLElement} outputElement - Output value element
 * @param {HTMLElement} detailElement - Calculation detail element
 * @param {Object} result - Result object { result, formattedResult, formattedInput, fromUnit, toUnit }
 */
export function updateOutput(outputElement, detailElement, result) {
    const { formattedResult, formattedInput, fromUnit, toUnit } = result;

    safeSetText(outputElement, `${formattedResult} ${toUnit}`);
    safeSetText(
        detailElement,
        `${formattedInput} ${fromUnit} equals ${formattedResult} ${toUnit}`
    );
}

/**
 * Displays an error message in the output
 * @param {HTMLElement} outputElement - Output value element
 * @param {HTMLElement} detailElement - Calculation detail element
 * @param {string} errorMessage - Error message to display
 */
export function displayError(outputElement, detailElement, errorMessage) {
    safeSetText(outputElement, ERROR_MESSAGES.INVALID_INPUT);
    safeSetText(detailElement, errorMessage);
}

/**
 * Updates radio button visual states
 * @param {NodeList} radioButtons - NodeList of radio button elements
 */
export function updateRadioStyles(radioButtons) {
    radioButtons.forEach(radio => {
        const label = radio.parentElement;
        if (!label) return;

        if (radio.checked) {
            addClass(label, CSS_CLASSES.RADIO_SELECTED);
        } else {
            removeClass(label, CSS_CLASSES.RADIO_SELECTED);
        }
    });
}

/**
 * Shows copy success feedback
 * @param {HTMLElement} button - Copy button element
 */
export async function showCopySuccess(button) {
    if (!button) return;

    const originalText = button.textContent;

    // Update button appearance
    safeSetText(button, 'Copied!');
    addClass(button, CSS_CLASSES.SUCCESS_BG, CSS_CLASSES.SUCCESS_TEXT);
    removeClass(button, CSS_CLASSES.PRIMARY_BG, CSS_CLASSES.PRIMARY_TEXT);

    // Wait for feedback duration
    await delay(UI_CONFIG.COPY_FEEDBACK_DURATION);

    // Restore original state
    safeSetText(button, originalText);
    removeClass(button, CSS_CLASSES.SUCCESS_BG, CSS_CLASSES.SUCCESS_TEXT);
    addClass(button, CSS_CLASSES.PRIMARY_BG, CSS_CLASSES.PRIMARY_TEXT);
}

/**
 * Handles copy to clipboard action
 * @param {HTMLElement} outputElement - Element containing text to copy
 * @param {HTMLElement} copyButton - Copy button element
 */
export async function handleCopyToClipboard(outputElement, copyButton) {
    if (!outputElement) {
        console.error('Output element not found');
        return;
    }

    const textToCopy = outputElement.textContent;

    const success = await copyToClipboardUtil(textToCopy);

    if (success) {
        await showCopySuccess(copyButton);
    } else {
        alert(ERROR_MESSAGES.COPY_FAILED);
    }
}

/**
 * Sets input value
 * @param {HTMLElement} inputElement - Input element
 * @param {string|number} value - Value to set
 */
export function setInputValue(inputElement, value) {
    if (!inputElement) return;
    inputElement.value = value;
}

/**
 * Gets input value
 * @param {HTMLElement} inputElement - Input element
 * @returns {string} - Input value
 */
export function getInputValue(inputElement) {
    if (!inputElement) return '';
    return inputElement.value;
}

/**
 * Sets radio button checked state
 * @param {HTMLElement} radioElement - Radio button element
 * @param {boolean} checked - Checked state
 */
export function setRadioChecked(radioElement, checked) {
    if (!radioElement) return;
    radioElement.checked = checked;
}

/**
 * Gets selected radio button value
 * @param {NodeList} radioButtons - NodeList of radio buttons
 * @returns {string|null} - Value of checked radio button
 */
export function getSelectedRadioValue(radioButtons) {
    for (const radio of radioButtons) {
        if (radio.checked) {
            return radio.value;
        }
    }
    return null;
}

/**
 * Adds loading state to an element
 * @param {HTMLElement} element - Element to add loading state
 */
export function addLoadingState(element) {
    if (!element) return;
    addClass(element, CSS_CLASSES.LOADING);
}

/**
 * Removes loading state from an element
 * @param {HTMLElement} element - Element to remove loading state
 */
export function removeLoadingState(element) {
    if (!element) return;
    removeClass(element, CSS_CLASSES.LOADING);
}

/**
 * Initializes focus management for accessibility
 * @param {HTMLElement} firstFocusable - First focusable element
 */
export function initializeFocus(firstFocusable) {
    if (firstFocusable && typeof firstFocusable.focus === 'function') {
        firstFocusable.focus();
    }
}

export default {
    safeSetText,
    updateOutput,
    displayError,
    updateRadioStyles,
    showCopySuccess,
    handleCopyToClipboard,
    setInputValue,
    getInputValue,
    setRadioChecked,
    getSelectedRadioValue,
    addLoadingState,
    removeLoadingState,
    initializeFocus
};
