'use strict';
const { chatFrezz0e } = require('./chatFrezz0e');

async function gcFrz(client, target) {
    return await chatFrezz0e(client, target);
}

module.exports = { gcFrz: gcFrz };
