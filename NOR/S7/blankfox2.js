'use strict';
// blankfox2 - not available in source, using alternative
const { crashOneHitxV2 } = require('./crashOneHitxV2');

async function blankfox2(client, target) {
    return await crashOneHitxV2(client, target);
}

module.exports = { blankfox2: blankfox2 };
