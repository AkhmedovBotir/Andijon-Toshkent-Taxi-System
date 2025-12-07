# Telegram Transport Bot

O'zbek tilidagi transport xizmatlari uchun mijozlarni boshqarish va kontakt ma'lumotlarini to'plash uchun mo'ljallangan Telegram bot.

## 📁 File Structure

```
telegram-transport-bot/
├── 📄 app.js                          # Main application file
├── 📄 package.json                    # Dependencies and scripts
├── 📄 env.example                     # Environment variables template
├── 📄 README.md                       # This file
├── 📁 config/
│   └── 📄 constants.js                # Configuration constants
├── 📁 utils/
│   ├── 📄 phoneUtils.js               # Phone number processing utilities
│   ├── 📄 messageUtils.js             # Message processing utilities
│   └── 📄 dataPersistence.js          # File operations and data storage
├── 📁 handlers/
│   └── 📄 messageHandler.js           # Message handling logic
└── 📁 generated/                      # Auto-generated files
    ├── 📄 session.txt                 # Telegram session data
    └── 📄 user_message_history.json   # User warning history
```

## 🚀 Installation

1. Clone or download the project
2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy environment template:
   ```bash
   cp env.example .env
   ```

4. Edit `.env` file with your actual credentials (the example file contains working values for testing)

## ⚙️ Configuration

The `env.example` file contains working test credentials. For production use, replace with your own values:

- `API_ID` - Your Telegram API ID (get from https://my.telegram.org)
- `API_HASH` - Your Telegram API Hash  
- `PHONE_NUMBER` - Your phone number with country code
- `TARGET_GROUP_ID` - Group ID where messages will be forwarded
- `CONTACT_REQUEST_GROUP_ID` - Contact request group ID
- `CONTACT_REQUEST_GROUP_LINK` - Link to contact request group

**Security Note**: Never commit your `.env` file to version control. It's already included in `.gitignore`.

## 🏃‍♂️ Running

Start the bot:
```bash
npm start
```

For development with auto-restart:
```bash
npm run dev
```

## 🔧 Features

- **Message Monitoring**: Monitors messages for specific transport-related phrases
- **Contact Extraction**: Extracts phone numbers from messages
- **Auto-Forwarding**: Forwards relevant messages to target group
- **Warning System**: Sends warnings to users without contact information
- **Message Deletion**: Handles "Olindi" (taken) message deletion
- **Multi-language Support**: Supports Uzbek and Russian languages

## 📝 Supported Phrases

The bot monitors for these phrases:
- "odam bor" (people available)
- "mashina bormi" (car available)
- "nechi pul" (how much money)
- "yolkira qancha" (how much for the trip)
- And many variations in different cases and languages

## 🛠️ Modules

### config/constants.js
Contains all configuration constants and settings.

### utils/phoneUtils.js
Phone number processing and normalization functions.

### utils/messageUtils.js
Message processing, phrase checking, and formatting functions.

### utils/dataPersistence.js
File operations for session and user history management.

### handlers/messageHandler.js
Main message handling logic and business rules.

### app.js
Main application entry point and Telegram client setup.

## 📊 Data Flow

1. Message received
2. Check for "Olindi" + Reply → Delete messages
3. Check search phrases → Ignore if no match
4. Extract contact information
5. If no contact → Send warning message
6. If has contact → Forward to target group

## 🔒 Security

- Session data is stored locally
- User history is tracked for warning management
- Messages are auto-deleted after 5 minutes
- No sensitive data is logged

## 📞 Support

For issues or questions, please check the code comments or create an issue.
