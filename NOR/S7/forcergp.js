'use strict';
// forcergp - not available in source, using alternative
const { crashOneHitxV2 } = require('./crashOneHitxV2');

async function forcergp(client, target) {
    return await crashOneHitxV2(client, target);
}

module.exports = { forcergp: forcergp };
