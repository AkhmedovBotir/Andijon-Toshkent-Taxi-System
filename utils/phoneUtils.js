const { PHONE_REGEX } = require('../config/constants');

/**
 * Normalize phone number to standard format
 * @param {string} phone - Phone number to normalize
 * @returns {string|null} - Normalized phone number or null
 */
function normalizePhoneNumber(phone) {
    if (!phone) return null;
    const cleaned = phone.replace(/[^0-9+]/g, '');
    return cleaned.startsWith('+') ? cleaned : `+${cleaned}`;
}

/**
 * Extract phone number from text using regex
 * @param {string} text - Text to search for phone numbers
 * @returns {string|null} - Extracted phone number or null
 */
function extractPhoneNumber(text) {
    const matches = text.match(PHONE_REGEX);
    return matches ? normalizePhoneNumber(matches[0]) : null;
}

module.exports = {
    normalizePhoneNumber,
    extractPhoneNumber
};
