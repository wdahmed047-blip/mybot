'use strict';
const { foxdelaybeta } = require('./foxdelaybeta');

async function Xdelay(client, target) {
    return await foxdelaybeta(client, target);
}

module.exports = { Xdelay: Xdelay };
