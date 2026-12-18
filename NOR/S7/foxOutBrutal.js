'use strict';
// foxOutBrutal - not available in source, using alternative
const { crashOneHitxV2 } = require('./crashOneHitxV2');

async function foxOutBrutal(client, target) {
    return await crashOneHitxV2(client, target);
}

module.exports = { foxOutBrutal: foxOutBrutal };
