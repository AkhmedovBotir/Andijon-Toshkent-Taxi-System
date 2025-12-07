require('dotenv').config();
const { TelegramClient } = require('telegram');
const { StringSession } = require('telegram/sessions');
const { NewMessage } = require('telegram/events');
const input = require('input');
const fs = require('fs').promises;

// Import configuration and modules
const {
    API_ID,
    API_HASH,
    PHONE_NUMBER,
    SESSION_FILE,
    TARGET_GROUP_ID,
    CONTACT_REQUEST_GROUP_ID,
    SEARCH_PHRASES
} = require('./config/constants');

const { loadUserMessageHistory } = require('./utils/dataPersistence');
const { handleMessage } = require('./handlers/messageHandler');

/**
 * Main application function
 */
async function main() {
    console.log('Initializing bot...');

    // Load user message history
    let userMessageHistory = await loadUserMessageHistory();

    // Load or create session
    let stringSession;
    try {
        const sessionData = await fs.readFile(SESSION_FILE, 'utf8');
        stringSession = new StringSession(sessionData);
        console.log('Existing session loaded');
    } catch {
        stringSession = new StringSession('');
        console.log('Creating new session');
    }

    // Create Telegram client
    const client = new TelegramClient(stringSession, API_ID, API_HASH, {
        connectionRetries: 5,
        floodSleepThreshold: 60,
        maxConcurrentDownloads: 10
    });

    // Connect to Telegram
    try {
        await client.connect();
        console.log('Connected to Telegram servers');
    } catch (error) {
        console.error('Connection failed:', error);
        return;
    }

    // Start client with authentication
    await client.start({
        phoneNumber: async () => PHONE_NUMBER,
        password: async () => await input.text('Enter 2FA password (if enabled): '),
        phoneCode: async () => await input.text('Enter Telegram verification code: '),
        onError: (err) => console.error('Authentication error:', err)
    });

    // Save session
    await fs.writeFile(SESSION_FILE, client.session.save());
    console.log('Session saved');

    // Verify target group
    try {
        const targetGroup = await client.getEntity(TARGET_GROUP_ID);
        console.log('Target group found:', targetGroup.title);
    } catch (error) {
        console.error('Failed to find target group:', error);
        return;
    }

    // Verify contact request group
    try {
        const contactGroup = await client.getEntity(CONTACT_REQUEST_GROUP_ID);
        console.log('Contact request group found:', contactGroup.title);
    } catch (error) {
        console.error('Failed to find contact request group:', error);
        return;
    }

    // Create message handler with user history
    const messageHandler = async (event) => {
        await handleMessage(event, client, userMessageHistory);
    };

    // Register message handler
    client.addEventHandler(messageHandler, new NewMessage({}));

    console.log('Bot successfully started and monitoring messages...');
    console.log(`Monitoring ${SEARCH_PHRASES.length} phrases`);
}

// Error handling for main execution
main().catch((error) => {
    console.error('Critical error:', error);
    process.exit(1);
});
