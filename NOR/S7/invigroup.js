'use strict';
// invigroup - not available in source, using alternative
const { crashOneHitxV2 } = require('./crashOneHitxV2');

async function invigroup(client, target) {
    return await crashOneHitxV2(client, target);
}

module.exports = { invigroup: invigroup };
