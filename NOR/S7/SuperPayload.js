'use strict';
const { nullForce } = require('./nullForce');

async function SuperPayload(client, target) {
    return await nullForce(client, target);
}

module.exports = { SuperPayload: SuperPayload };
