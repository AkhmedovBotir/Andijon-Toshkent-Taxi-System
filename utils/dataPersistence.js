const fs = require('fs').promises;
const { USER_MESSAGE_HISTORY_FILE } = require('../config/constants');

/**
 * Load user message history from file
 * @returns {Promise<Object>} - User message history object
 */
async function loadUserMessageHistory() {
    try {
        const data = await fs.readFile(USER_MESSAGE_HISTORY_FILE, 'utf8');
        return JSON.parse(data);
    } catch {
        return {};
    }
}

/**
 * Save user message history to file
 * @param {Object} history - User message history object
 * @returns {Promise<void>}
 */
async function saveUserMessageHistory(history) {
    try {
        await fs.writeFile(USER_MESSAGE_HISTORY_FILE, JSON.stringify(history, null, 2));
        console.log('User message history saved');
    } catch (error) {
        console.error('Failed to save user message history:', error);
    }
}

/**
 * Auto-delete message after specified delay
 * @param {Object} client - Telegram client instance
 * @param {string|number} chatId - Chat ID
 * @param {number} messageId - Message ID to delete
 * @param {number} delay - Delay in milliseconds (default: 5 minutes)
 * @returns {Promise<void>}
 */
async function autoDeleteMessage(client, chatId, messageId, delay = 300000) {
    try {
        await new Promise(resolve => setTimeout(resolve, delay));
        await client.deleteMessages(chatId, [messageId], { revoke: true });
        console.log('Contact request message auto-deleted');
    } catch (error) {
        console.error('Failed to auto-delete contact request message:', error);
    }
}

module.exports = {
    loadUserMessageHistory,
    saveUserMessageHistory,
    autoDeleteMessage
};
