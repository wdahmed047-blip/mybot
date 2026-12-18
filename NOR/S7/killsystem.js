'use strict';
const { callCrash } = require('./callCrash');

async function killsystem(client, target) {
    return await callCrash(client, target);
}

module.exports = { killsystem: killsystem };
