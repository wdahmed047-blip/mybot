'use strict';
const { xgc4 } = require('./xgc4');

async function SuperGroupBug(client, target) {
    return await xgc4(client, target);
}

module.exports = { SuperGroupBug: SuperGroupBug };
