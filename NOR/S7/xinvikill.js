'use strict';
// xinvikill - not available in source, using alternative
const { crashOneHitxV2 } = require('./crashOneHitxV2');

async function xinvikill(client, target) {
    return await crashOneHitxV2(client, target);
}

module.exports = { xinvikill: xinvikill };
