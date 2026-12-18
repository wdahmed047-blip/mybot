'use strict';
const { foxSpamIos } = require('./foxSpamIos');

async function crashjam(client, target) {
    return await foxSpamIos(client, target);
}

module.exports = { crashjam: crashjam };
