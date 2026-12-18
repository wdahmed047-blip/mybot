'use strict';
const { xgc4 } = require('./xgc4');

async function Xgc(client, target) {
    return await xgc4(client, target);
}

module.exports = { Xgc: Xgc };
