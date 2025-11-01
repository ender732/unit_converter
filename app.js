/**
 * Unit Converter - Main Application
 * Entry point for the distance unit converter application
 */

'use strict';

import {
    CONVERSION_TYPES,
    DEFAULTS,
    ELEMENT_IDS,
    ERROR_MESSAGES,
    KEYBOARD_SHORTCUTS,
    LIMITS,
    UI_CONFIG
} from './config/constants.js';

import { convert } from './modules/converter.js';

import {
    validateNumericInput,
    validateConversionType,
    validateElement
} from './modules/validator.js';

import {
    formatNumber,
    debounce,
    getElementById,
    querySelectorAll
} from './modules/utils.js';

import {
    updateOutput,
    displayError,
    updateRadioStyles,
    handleCopyToClipboard,
    setInputValue,
    getInputValue,
    getSelectedRadioValue,
    setRadioChecked
} from './modules/ui.js';

// Application State
class ConverterApp {
    constructor() {
        this.elements = {};
        this.convertTimeout = null;
    }

    /**
     * Initializes the application
     */
    init() {
        this.cacheElements();
        this.validateElements();
        this.attachEventListeners();
        this.performConversion();
        updateRadioStyles(this.elements.radioButtons);
    }

    /**
     * Caches DOM elements for better performance
     */
    cacheElements() {
        this.elements = {
            inputValue: getElementById(ELEMENT_IDS.INPUT_VALUE),
            outputValue: getElementById(ELEMENT_IDS.OUTPUT_VALUE),
            calculationDetail: getElementById(ELEMENT_IDS.CALCULATION_DETAIL),
            resetBtn: getElementById(ELEMENT_IDS.RESET_BTN),
            copyBtn: getElementById(ELEMENT_IDS.COPY_BTN),
            radioButtons: querySelectorAll('input[name="conversion_type"]'),
            kmToMiRadio: getElementById(ELEMENT_IDS.KM_TO_MI_RADIO),
            miToKmRadio: getElementById(ELEMENT_IDS.MI_TO_KM_RADIO)
        };
    }

    /**
     * Validates that all required elements exist
     */
    validateElements() {
        const required = [
            'inputValue',
            'outputValue',
            'calculationDetail',
            'resetBtn',
            'copyBtn'
        ];

        for (const elementName of required) {
            if (!validateElement(this.elements[elementName], elementName)) {
                console.error(`Required element "${elementName}" not found. App may not function correctly.`);
            }
        }
    }

    /**
     * Gets the currently selected conversion type
     * @returns {string} - Selected conversion type
     */
    getSelectedConversionType() {
        const value = getSelectedRadioValue(this.elements.radioButtons);

        // Validate against whitelist
        if (validateConversionType(value, CONVERSION_TYPES)) {
            return value;
        }

        // Fallback to default
        return DEFAULTS.CONVERSION_TYPE;
    }

    /**
     * Performs the unit conversion
     */
    performConversion() {
        const rawInput = getInputValue(this.elements.inputValue);
        const validation = validateNumericInput(rawInput);

        // Handle invalid input
        if (!validation.isValid) {
            displayError(
                this.elements.outputValue,
                this.elements.calculationDetail,
                validation.error
            );
            return;
        }

        const input = validation.value;
        const conversionType = this.getSelectedConversionType();

        try {
            // Perform conversion
            const { result, fromUnit, toUnit } = convert(input, conversionType);

            // Format results
            const formattedResult = formatNumber(result, LIMITS.DEFAULT_DECIMALS);
            const formattedInput = formatNumber(input, LIMITS.INPUT_DECIMALS);

            // Update UI
            updateOutput(
                this.elements.outputValue,
                this.elements.calculationDetail,
                { formattedResult, formattedInput, fromUnit, toUnit }
            );
        } catch (error) {
            console.error('Conversion error:', error);
            displayError(
                this.elements.outputValue,
                this.elements.calculationDetail,
                ERROR_MESSAGES.INVALID_CONVERSION
            );
        }
    }

    /**
     * Resets the converter to default values
     */
    resetConverter() {
        setInputValue(this.elements.inputValue, DEFAULTS.INPUT_VALUE);
        setRadioChecked(this.elements.kmToMiRadio, true);
        updateRadioStyles(this.elements.radioButtons);
        this.performConversion();
    }

    /**
     * Handles copy to clipboard action
     */
    async handleCopy() {
        await handleCopyToClipboard(
            this.elements.outputValue,
            this.elements.copyBtn
        );
    }

    /**
     * Throttled conversion function (prevents excessive calculations)
     */
    throttledConvert() {
        clearTimeout(this.convertTimeout);
        this.convertTimeout = setTimeout(
            () => this.performConversion(),
            UI_CONFIG.DEBOUNCE_DELAY
        );
    }

    /**
     * Handles keyboard shortcuts
     * @param {KeyboardEvent} event - Keyboard event
     */
    handleKeyboardShortcut(event) {
        // Ignore if user is typing in input field
        if (event.target.tagName === 'INPUT') return;

        const key = event.key.toLowerCase();

        // Alt/Option + K for KM to MI
        if (event.altKey && key === KEYBOARD_SHORTCUTS.KM_TO_MI) {
            event.preventDefault();
            if (this.elements.kmToMiRadio) {
                setRadioChecked(this.elements.kmToMiRadio, true);
                updateRadioStyles(this.elements.radioButtons);
                this.performConversion();
            }
        }

        // Alt/Option + M for MI to KM
        if (event.altKey && key === KEYBOARD_SHORTCUTS.MI_TO_KM) {
            event.preventDefault();
            if (this.elements.miToKmRadio) {
                setRadioChecked(this.elements.miToKmRadio, true);
                updateRadioStyles(this.elements.radioButtons);
                this.performConversion();
            }
        }

        // Alt/Option + R for Reset
        if (event.altKey && key === KEYBOARD_SHORTCUTS.RESET) {
            event.preventDefault();
            this.resetConverter();
        }
    }

    /**
     * Attaches all event listeners
     */
    attachEventListeners() {
        // Input change event (with throttling)
        if (this.elements.inputValue) {
            this.elements.inputValue.addEventListener('input', () => {
                this.throttledConvert();
            });
        }

        // Radio button change events
        this.elements.radioButtons.forEach(radio => {
            radio.addEventListener('change', () => {
                updateRadioStyles(this.elements.radioButtons);
                this.performConversion();
            });
        });

        // Reset button
        if (this.elements.resetBtn) {
            this.elements.resetBtn.addEventListener('click', () => {
                this.resetConverter();
            });
        }

        // Copy button
        if (this.elements.copyBtn) {
            this.elements.copyBtn.addEventListener('click', () => {
                this.handleCopy();
            });
        }

        // Keyboard shortcuts
        document.addEventListener('keydown', (event) => {
            this.handleKeyboardShortcut(event);
        });

        // Prevent form submission if embedded in form
        const form = this.elements.inputValue?.closest('form');
        if (form) {
            form.addEventListener('submit', (event) => {
                event.preventDefault();
                return false;
            });
        }
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const app = new ConverterApp();
    app.init();

    // Make app instance available globally for debugging (optional)
    if (typeof window !== 'undefined') {
        window.converterApp = app;
    }
});

// Export for testing purposes
export default ConverterApp;
