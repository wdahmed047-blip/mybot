'use strict';

async function sendOfferCall(foxspam, target) {
    try {
        await foxspam.offerCall(target);
        console.log(chalk.white.bold(`Success Send Offer Call To Target`));
    } catch (error) {
        console.error(chalk.white.bold(`Failed Send Offer Call To Target:`, error));
    }
}

module.exports = { sendOfferCall: sendOfferCall };
