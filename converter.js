/**
 * Converter Module
 * Handles all unit conversion calculations
 */

import { CONVERSION_FACTORS, CONVERSION_TYPES, UNITS } from '../config/constants.js';
import { isInSafeRange } from './validator.js';

/**
 * Converts kilometers to miles
 * @param {number} kilometers - Value in kilometers
 * @returns {number} - Value in miles
 */
export function kilometersToMiles(kilometers) {
    if (!isInSafeRange(kilometers)) {
        throw new Error('Input value out of safe range');
    }
    return kilometers * CONVERSION_FACTORS.MI_PER_KM;
}

/**
 * Converts miles to kilometers
 * @param {number} miles - Value in miles
 * @returns {number} - Value in kilometers
 */
export function milesToKilometers(miles) {
    if (!isInSafeRange(miles)) {
        throw new Error('Input value out of safe range');
    }
    return miles * CONVERSION_FACTORS.KM_PER_MI;
}

/**
 * Performs conversion based on type
 * @param {number} value - Value to convert
 * @param {string} conversionType - Type of conversion (km_to_mi or mi_to_km)
 * @returns {Object} - { result: number, fromUnit: string, toUnit: string }
 */
export function convert(value, conversionType) {
    let result;
    let fromUnit;
    let toUnit;

    switch (conversionType) {
        case CONVERSION_TYPES.KM_TO_MI:
            result = kilometersToMiles(value);
            fromUnit = UNITS.KILOMETERS;
            toUnit = UNITS.MILES;
            break;

        case CONVERSION_TYPES.MI_TO_KM:
            result = milesToKilometers(value);
            fromUnit = UNITS.MILES;
            toUnit = UNITS.KILOMETERS;
            break;

        default:
            throw new Error(`Invalid conversion type: ${conversionType}`);
    }

    return {
        result,
        fromUnit,
        toUnit
    };
}

/**
 * Gets the appropriate conversion factor for a conversion type
 * @param {string} conversionType - Type of conversion
 * @returns {number} - Conversion factor
 */
export function getConversionFactor(conversionType) {
    switch (conversionType) {
        case CONVERSION_TYPES.KM_TO_MI:
            return CONVERSION_FACTORS.MI_PER_KM;
        case CONVERSION_TYPES.MI_TO_KM:
            return CONVERSION_FACTORS.KM_PER_MI;
        default:
            throw new Error(`Invalid conversion type: ${conversionType}`);
    }
}

/**
 * Reverses a conversion type
 * @param {string} conversionType - Current conversion type
 * @returns {string} - Reversed conversion type
 */
export function reverseConversionType(conversionType) {
    switch (conversionType) {
        case CONVERSION_TYPES.KM_TO_MI:
            return CONVERSION_TYPES.MI_TO_KM;
        case CONVERSION_TYPES.MI_TO_KM:
            return CONVERSION_TYPES.KM_TO_MI;
        default:
            throw new Error(`Invalid conversion type: ${conversionType}`);
    }
}

export default {
    kilometersToMiles,
    milesToKilometers,
    convert,
    getConversionFactor,
    reverseConversionType
};
