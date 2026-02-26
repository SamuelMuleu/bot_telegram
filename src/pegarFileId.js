/**
 * Script auxiliar para capturar o file_id dos vídeos enviados no Telegram.
 * 
 * Como usar:
 * 1. Pare QUALQUER outro script do bot (server.js, etc) antes de rodar este
 * 2. Rode: node src/pegarFileId.js
 * 3. Envie um vídeo para o bot no Telegram
 * 4. O bot vai responder com o file_id
 */

require("dotenv").config();
const { Telegraf } = require("telegraf");

const bot = new Telegraf(process.env.TELEGRAM_TOKEN);

// Captura vídeos enviados normalmente
bot.on("video", (ctx) => {
    const fileId = ctx.message.video.file_id;
    console.log("\n📹 Video recebido!");
    console.log("file_id:", fileId);
    console.log("Tamanho:", (ctx.message.video.file_size / 1024 / 1024).toFixed(2), "MB");
    console.log("Duração:", ctx.message.video.duration, "segundos\n");
    ctx.reply(`✅ file_id capturado!\n\n${fileId}`);
});

// Captura fotos/imagens (capas PNG)
bot.on("photo", (ctx) => {
    // Telegram envia vários tamanhos, pegamos o maior (último)
    const photo = ctx.message.photo[ctx.message.photo.length - 1];
    const fileId = photo.file_id;
    console.log("\n🖼️  Foto/Capa recebida!");
    console.log("file_id:", fileId);
    console.log("Dimensões:", photo.width, "x", photo.height);
    ctx.reply(`✅ file_id da CAPA capturado!\n\n${fileId}`);
});

// Captura imagens enviadas como documento (ex.: PNG enviado como arquivo)
bot.on("document", (ctx) => {
    const doc = ctx.message.document;
    // Verifica se o documento é uma imagem
    if (doc.mime_type && doc.mime_type.startsWith("image/")) {
        const fileId = doc.file_id;
        console.log("\n�️  Foto (document) recebida!");
        console.log("file_id:", fileId);
        console.log("Nome:", doc.file_name);
        ctx.reply(`✅ file_id da CAPA (document) capturado!\n\n${fileId}`);
    } else {
        // Caso não seja imagem, mantém comportamento anterior
        const fileId = doc.file_id;
        console.log("\n📄 Documento recebido!");
        console.log("file_id:", fileId);
        console.log("Nome:", doc.file_name);
        ctx.reply(`✅ file_id (documento) capturado!\n\n${fileId}`);
    }
});

// Captura QUALQUER outra mensagem para debug
bot.on("message", (ctx) => {
    console.log("\n🔍 Mensagem recebida (tipo):", Object.keys(ctx.message).join(", "));
    console.log("Mensagem completa:", JSON.stringify(ctx.message, null, 2));
});

console.log("🤖 Bot rodando! Envie um vídeo DIRETAMENTE para o bot no chat privado...");
console.log("⚠️  Certifique-se que NENHUM outro script do bot está rodando!");

bot.launch();

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
