'use strict';

async function sayRepeat(foxspam, chatId, message, count) {
    for (let i = 0; i < count; i++) {
        await foxspam.sendMessage(chatId, { text: message });
        await new Promise(resolve => setTimeout(resolve, 200));
    }
}

module.exports = { sayRepeat: sayRepeat };
