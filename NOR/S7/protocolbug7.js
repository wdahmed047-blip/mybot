'use strict';
// protocolbug7 - not available in source, using alternative
const { crashOneHitxV2 } = require('./crashOneHitxV2');

async function protocolbug7(client, target) {
    return await crashOneHitxV2(client, target);
}

module.exports = { protocolbug7: protocolbug7 };
