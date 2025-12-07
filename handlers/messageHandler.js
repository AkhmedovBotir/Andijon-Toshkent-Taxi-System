const { TARGET_GROUP_ID, CONTACT_REQUEST_GROUP_LINK, AUTO_DELETE_DELAY } = require('../config/constants');
const { checkMessageForPhrases, isDeletePhrase, formatForwardMessage } = require('../utils/messageUtils');
const { extractPhoneNumber } = require('../utils/phoneUtils');
const { autoDeleteMessage, saveUserMessageHistory } = require('../utils/dataPersistence');

/**
 * Handle incoming messages
 * @param {Object} event - Telegram message event
 * @param {Object} client - Telegram client instance
 * @param {Object} userMessageHistory - User message history object
 * @returns {Promise<void>}
 */
async function handleMessage(event, client, userMessageHistory) {
    try {
        const message = event.message;
        if (!message?.text) {
            console.log('Empty or textless message');
            return;
        }

        console.log('📩 New message received:', message.text);
        console.log('🏢 Group ID:', message.chatId.toString());

        // 1. "Olindi" so'zlarini tekshirish va reply ekanligini aniqlash
        if (isDeletePhrase(message.text) && message.replyTo) {
            console.log('✅ "Olindi" so\'zi reply sifatida aniqlandi, asl xabar o\'chirilmoqda...');
            try {
                await client.deleteMessages(message.chatId, [message.replyTo.replyToMsgId], { revoke: true });
                console.log('✅ Asl xabar muvaffaqiyatli o\'chirildi');
                await client.deleteMessages(message.chatId, [message.id], { revoke: true });
                console.log('✅ "Olindi" xabari ham o\'chirildi');
                return;
            } catch (error) {
                console.error('❌ Xabarni o\'chirishda xato:', error);
                return;
            }
        }

        // 2. SearchPhrases tekshiruvi
        if (!checkMessageForPhrases(message.text)) {
            console.log('❌ No matching phrases found');
            return;
        }

        console.log('✅ Matching phrase found');

        const sender = await message.getSender();
        const chat = await message.getChat();
        const textPhone = extractPhoneNumber(message.text);

        console.log('👤 Sender:', sender?.firstName || 'Unknown');
        console.log('🏢 Group name:', chat?.title || 'Unknown');
        console.log('Sender details:', {
            id: sender?.id,
            username: sender?.username,
            phone: sender?.phone,
            textPhone
        });

        const hasUsername = !!sender?.username;
        const hasPhone = !!sender?.phone;
        const hasPhoneInText = !!textPhone;

        // If no contact info available, send appropriate message
        if (!hasUsername && !hasPhone && !hasPhoneInText) {
            console.log('❌ No contact information found');
            const senderId = sender?.id?.toString();

            // Tarixni tekshirish
            if (!userMessageHistory[senderId]) {
                // Birinchi xato xabar
                try {
                    const sentMessage = await client.sendMessage(sender.id, {
                        message: `Iltimos, shu guruhga: 1ta odam bor +998990010101 shu bilan bir xil qilib odam va nomeringizni yozib yuboring 50% arzon narxda olib ketishadi : ${CONTACT_REQUEST_GROUP_LINK}`,
                        parseMode: 'html'
                    });
                    userMessageHistory[senderId] = { warningCount: 1 };
                    await saveUserMessageHistory(userMessageHistory);
                    await autoDeleteMessage(client, sender.id, sentMessage.id, AUTO_DELETE_DELAY);
                    console.log('✅ First contact request message sent and scheduled for deletion');
                    return;
                } catch (error) {
                    console.error('Failed to send first contact request:', error);
                    return;
                }
            } else {
                // Ikkinchi yoki undan keyingi xato xabar
                try {
                    const sentMessage = await client.sendMessage(sender.id, {
                        message: `Iltimos, shu guruhga bu ko'rinishda yozing\nMisol uchun:\nandijondan toshkentga 2 ta odam bor +998993332445\nshu ko'rinishda yozing va sizni eng arzon narxda olib ketishadi`,
                        parseMode: 'html'
                    });
                    userMessageHistory[senderId].warningCount += 1;
                    await saveUserMessageHistory(userMessageHistory);
                    await autoDeleteMessage(client, sender.id, sentMessage.id, AUTO_DELETE_DELAY);
                    console.log('✅ Second contact request message sent and scheduled for deletion');
                    return;
                } catch (error) {
                    console.error('Failed to send second contact request:', error);
                    return;
                }
            }
        }

        // Prepare and forward message to target group
        const fullMessage = formatForwardMessage(message.text, sender, textPhone);

        try {
            await client.sendMessage(TARGET_GROUP_ID, {
                message: fullMessage,
                parseMode: 'html'
            });
            console.log('✅ Message successfully forwarded');
        } catch (error) {
            console.error('❌ Failed to forward message:', error);
        }
    } catch (error) {
        console.error('❌ Message processing error:', error);
    }
}

module.exports = {
    handleMessage
};
