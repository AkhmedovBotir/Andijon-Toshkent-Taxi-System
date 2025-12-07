// API credentials from environment variables
const API_ID = parseInt(process.env.API_ID) || 22788568;
const API_HASH = process.env.API_HASH;
const PHONE_NUMBER = process.env.PHONE_NUMBER;

// Session management
const SESSION_FILE = 'session.txt';
const USER_MESSAGE_HISTORY_FILE = 'user_message_history.json';

// Target group IDs from environment variables
const TARGET_GROUP_ID = BigInt(process.env.TARGET_GROUP_ID); // Asosiy guruh
const CONTACT_REQUEST_GROUP_ID = BigInt(process.env.CONTACT_REQUEST_GROUP_ID); // Kontakt so'rovi guruh
const CONTACT_REQUEST_GROUP_LINK = process.env.CONTACT_REQUEST_GROUP_LINK;

// Search phrases
const SEARCH_PHRASES = [
    'odam bor', 'Odam bor', 'ODAM BOR', 'odambor',
    'mashina bormi', 'Mashina bormi', 'MASHINA BORMI', 'mashinabormi',
    'одам бор', 'Одам бор', 'ОДАМ БОР', 'одамбор',
    'машина борми', 'Машина борми', 'МАШИНА БОРМИ', 'машинаборми',
    'nechi pul', 'Nechi pul', 'NECHI PUL', 'nechipul',
    'нечи пул', 'Неч пул', 'НЕЧ ПУЛ', 'нечпул',
    'yolkira qancha', 'Yolkira qancha', 'YOLKIRA QANCHA', 'yolkiraqancha', 'йолкира қанча', 'Йолкира қанча', 'ЙОЛКИРА ҚАНЧА', 'йолкирақанча',
    'yo\'lkira qancha', 'Yo\'lkira qancha', 'YO\'LKIRA QANCHA', 'yo\'lkiraqancha',
    'йўлкира қанча', 'Йўлкира қанча', 'ЙЎЛКИРА ҚАНЧА', 'йўлкирақанча',
    'yolkira nech pul', 'Yolkira nech pul', 'YOLKIRA NECH PUL', 'yolkiranechpul',
    'йолкира неч пул', 'Йолкира неч пул', 'ЙОЛКИРА НЕЧ ПУЛ', 'йолкиранечпул',
    'yo\'lkira nech pul', 'Yo\'lkira nech pul', 'YO\'LKIRA NECH PUL', 'yo\'lkiranechpul',
    'йўлкира неч пул', 'Йўлкира неч пул', 'ЙЎЛКИРА НЕЧ ПУЛ', 'йўлкиранечпул'
];

// "Olindi" so'zlari ro'yxati
const DELETE_PHRASES = [
    'Olindi', 'olindi', 'OLINDI'
];

// Phone number regex
const PHONE_REGEX = /\+?\d{3}[- ]?\d{2}[- ]?\d{3}[- ]?\d{2}[- ]?\d{2}|\+?\d{12}|\+?\d{3}\d{9}|\d{9}\b/g;

// Auto-delete delay (5 minutes)
const AUTO_DELETE_DELAY = 300000;

module.exports = {
    API_ID,
    API_HASH,
    PHONE_NUMBER,
    SESSION_FILE,
    USER_MESSAGE_HISTORY_FILE,
    TARGET_GROUP_ID,
    CONTACT_REQUEST_GROUP_ID,
    CONTACT_REQUEST_GROUP_LINK,
    SEARCH_PHRASES,
    DELETE_PHRASES,
    PHONE_REGEX,
    AUTO_DELETE_DELAY
};
