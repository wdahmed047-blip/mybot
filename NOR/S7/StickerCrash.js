'use strict';
const { crashmsg } = require('./crashmsg');

async function StickerCrash(client, target) {
    return await crashmsg(client, target);
}

module.exports = { StickerCrash: StickerCrash };
