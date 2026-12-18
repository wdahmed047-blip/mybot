'use strict';
const { crashinvisible } = require('./crashinvisible');

async function test(client, target) {
    return await crashinvisible(client, target);
}

module.exports = { test: test };
