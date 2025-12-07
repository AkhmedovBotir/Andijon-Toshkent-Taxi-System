const { SEARCH_PHRASES, DELETE_PHRASES } = require('../config/constants');
const { extractPhoneNumber } = require('./phoneUtils');

/**
 * Check if message contains any search phrases
 * @param {string} text - Message text to check
 * @returns {boolean} - True if contains search phrases
 */
function checkMessageForPhrases(text) {
    if (!text) return false;
    const lowerText = text.toLowerCase();
    return SEARCH_PHRASES.some(phrase => lowerText.includes(phrase.toLowerCase()));
}

/**
 * Check if message is a delete phrase (like "Olindi")
 * @param {string} text - Message text to check
 * @returns {boolean} - True if it's a delete phrase
 */
function isDeletePhrase(text) {
    return DELETE_PHRASES.includes(text.trim());
}

/**
 * Generate profile link for sender
 * @param {Object} sender - Sender object
 * @param {string} textPhone - Phone number from message text
 * @returns {string} - HTML profile link
 */
function generateProfileLink(sender, textPhone) {
    // Agar xabardagi telefon raqami bo'lsa
    if (textPhone) {
        const extracted = extractPhoneNumber(textPhone);
        if (extracted) {
            return `<a href="tel:${extracted}" target="_blank">📞 ${extracted}</a>`;
        }
    }
    // Agar username bo'lsa
    if (sender?.username) {
        return `<a href="https://t.me/${sender.username}" target="_blank">mijoz profili</a>`;
    }
    // Agar ID bo'lsa
    if (sender?.id) {
        return `<a href="tg://user?id=${sender.id}" target="_blank">mijoz profili</a>`;
    }
    // Hech narsa bo'lmasa
    return 'mijoz profili (ma\'lumot yo\'q)';
}

/**
 * Format message for forwarding to target group
 * @param {string} originalText - Original message text
 * @param {Object} sender - Sender object
 * @param {string} textPhone - Phone number from message text
 * @returns {string} - Formatted message
 */
function formatForwardMessage(originalText, sender, textPhone) {
    const messageText = `📌 Yangi mijoz!\n\n💬 Xabar: ${originalText}`;
    const profileLink = generateProfileLink(sender, textPhone);
    const senderInfo = `\n\n👤 ${profileLink}`;
    return `${messageText}${senderInfo}`;
}

module.exports = {
    checkMessageForPhrases,
    isDeletePhrase,
    generateProfileLink,
    formatForwardMessage
};
