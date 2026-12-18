'use strict';
const { invsNewIos } = require('./invsNewIos');

async function IosInvisible(client, target) {
    return await invsNewIos(client, target);
}

module.exports = { IosInvisible: IosInvisible };
