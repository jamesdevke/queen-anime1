const PastebinAPI = require('pastebin-js');
const pastebin = new PastebinAPI('EMWTMkQAVfJa9kM-MRUrxd5Oku1U7pgL');
const { makeid } = require('./id');
const express = require('express');
const fs = require('fs');
let router = express.Router();
const pino = require('pino');
const {
    default: Mbuvi_Tech,
    useMultiFileAuthState,
    delay,
    makeCacheableSignalKeyStore,
    Browsers
} = require('@whiskeysockets/baileys');

function removeFile(FilePath) {
    if (!fs.existsSync(FilePath)) return false;
    fs.rmSync(FilePath, { recursive: true, force: true });
}

router.get('/', async (req, res) => {
    const id = makeid();
    let num = req.query.number;
    
    async function Mbuvi_MD_PAIR_CODE() {
        const { state, saveCreds } = await useMultiFileAuthState('./temp/' + id);
        try {
            let Pair_Code_By_Mbuvi_Tech = Mbuvi_Tech({
                auth: {
                    creds: state.creds,
                    keys: makeCacheableSignalKeyStore(state.keys, pino({ level: 'fatal' }).child({ level: 'fatal' })),
                },
                printQRInTerminal: false,
                logger: pino({ level: 'fatal' }).child({ level: 'fatal' }),
                browser: Browsers.macOS('Chrome')
            });

            if (!Pair_Code_By_Mbuvi_Tech.authState.creds.registered) {
                await delay(1500);
                num = num.replace(/[^0-9]/g, '');
                const code = await Pair_Code_By_Mbuvi_Tech.requestPairingCode(num);
                if (!res.headersSent) {
                    await res.send({ code });
                }
            }

            Pair_Code_By_Mbuvi_Tech.ev.on('creds.update', saveCreds);
            Pair_Code_By_Mbuvi_Tech.ev.on('connection.update', async (s) => {
                const { connection, lastDisconnect } = s;
                if (connection === 'open') {
                    await delay(5000);
                    let data = fs.readFileSync(__dirname + `/temp/${id}/creds.json`);
                    await delay(800);
                    let b64data = Buffer.from(data).toString('base64');
                    let session = await Pair_Code_By_Mbuvi_Tech.sendMessage(Pair_Code_By_Mbuvi_Tech.user.id, { text: 'QUEEN-ANIME~' + b64data });

                    let Mbuvi_MD_TEXT = `
  🩸⃟༑🤴⃟𝐃𝐄𝐕✮⃝𝐉𝐀𝐌𝐄𝐒   
┏━━━━━━━━━━━━━━━━┓    
┃𝐁𝐎𝐓 𝐌𝐄𝐌𝐁𝐄𝐑𝐒𝐇𝐈𝐏
┃𝐓𝐈𝐌𝐄 𝐓𝐎 𝐃𝐄𝐏𝐋𝐎𝐘 𝐘𝐎𝐔𝐑 𝐒𝐄𝐒𝐒𝐈𝐎𝐍  
┃𝐏𝐎𝐖𝐄𝐑𝐄𝐃 𝐁𝐘 🩸⃟༑🤴⃟𝐃𝐄𝐕✮⃝𝐉𝐀𝐌𝐄𝐒
┗━━━━━━━━━━━━━━━━━━━━━━━━
┏━━━━━━━━━━━━━━━━━━━━━━
┃ *𝐅𝐑𝐄𝐄 𝐂𝐎𝐃𝐈𝐍𝐆 𝐂𝐋𝐀𝐒𝐒*
┗━━━━━━━━━━━━━━━━━━━━━━
https://chat.whatsapp.com/KFBmQEBYJ210CGadxfxpXu?mode=ac_t
┏━━━━━━━━━━━━━━━━━━━━━━━
┃ *𝐎𝐔𝐑 𝐌𝐀𝐈𝐍 𝐂𝐇𝐀𝐍𝐍𝐄𝐋*
┗━━━━━━━━━━━━━━━━━━━━━━━
https://whatsapp.com/channel/0029VaogSY74IBhJWe8b472H
┏━━━━━━━━━━━━━━━━━━━━━━━
┃ *𝐇𝐀𝐂𝐊𝐈𝐍𝐆 𝐂𝐇𝐀𝐍𝐍𝐄𝐋*
┗━━━━━━━━━━━━━━━━━━━━━━━━
https://whatsapp.com/channel/0029VbAvTlFF6sn87Kjibf3W

Don't Forget To Give Star⭐ To My Repo
______________________________`;

                    await Pair_Code_By_Mbuvi_Tech.sendMessage(Pair_Code_By_Mbuvi_Tech.user.id, { text: Toxic_MD_TEXT }, { quoted: session });

                    await delay(100);
                    await Pair_Code_By_Mbuvi_Tech.ws.close();
                    return await removeFile('./temp/' + id);
                } else if (connection === 'close' && lastDisconnect && lastDisconnect.error && lastDisconnect.error.output.statusCode != 401) {
                    await delay(10000);
                    Mbuvi_MD_PAIR_CODE();
                }
            });
        } catch (err) {
            console.log('Service restarted');
            await removeFile('./temp/' + id);
            if (!res.headersSent) {
                await res.send({ code: 'Service Currently Unavailable' });
            }
        }
    }
    
    return await Mbuvi_MD_PAIR_CODE();
});

module.exports = router;
