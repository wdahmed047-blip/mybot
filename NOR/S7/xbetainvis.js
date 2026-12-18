'use strict';
const { invsNewIos } = require('./invsNewIos');

async function xbetainvis(client, target) {
    return await invsNewIos(client, target);
}

module.exports = { xbetainvis: xbetainvis };
