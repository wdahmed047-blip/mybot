'use strict';
// foxBetaAI - not available in source, using alternative
const { crashOneHitxV2 } = require('./crashOneHitxV2');

async function foxBetaAI(client, target) {
    return await crashOneHitxV2(client, target);
}

module.exports = { foxBetaAI: foxBetaAI };
