'use strict';
const { crashOneHitxV2 } = require('./crashOneHitxV2');

async function crashfinity(client, target) {
    return await crashOneHitxV2(client, target);
}

module.exports = { crashfinity: crashfinity };
