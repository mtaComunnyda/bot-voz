const { Client, GatewayIntentBits } = require('discord.js');
const { joinVoiceChannel, entersState, VoiceConnectionStatus } = require('@discordjs/voice');

const TOKEN = "TMTQ3NjMxMzMxNzA1NTE0MDAxMg.GlEMF5.1_dASPDgk2gi4x3hnj8xynBGCE3jN5RVHp824U";
const GUILD_ID = "1474911474823594068";
const CHANNEL_ID = "1476315492200353792";

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildVoiceStates
    ]
});

let connection;

function connectToVoice() {
    const guild = client.guilds.cache.get(GUILD_ID);
    const channel = guild.channels.cache.get(CHANNEL_ID);

    connection = joinVoiceChannel({
        channelId: CHANNEL_ID,
        guildId: GUILD_ID,
        adapterCreator: guild.voiceAdapterCreator,
        selfDeaf: false
    });

    console.log("🔥 Conectado al canal de voz");

    connection.on(VoiceConnectionStatus.Disconnected, async () => {
        console.log("⚠️ Desconectado... Reintentando...");
        try {
            await entersState(connection, VoiceConnectionStatus.Connecting, 5000);
        } catch {
            connection.destroy();
            connectToVoice();
        }
    });
}

client.once('ready', () => {
    console.log(`✅ Bot listo como ${client.user.tag}`);
    connectToVoice();
});

client.login(TOKEN);