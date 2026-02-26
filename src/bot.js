const { Telegraf } = require("telegraf");
const { db } = require("./firebase");
const { gerarPix } = require("./pixService");
const catalogo = require("./catalog");
require("dotenv").config();

const bot = new Telegraf(process.env.TELEGRAM_TOKEN);

bot.start(async (ctx) => {
    for (const item of catalogo) {
        const caption = `▶️ ${item.id}\n${item.nome}\nPreço: R$${item.preco.toFixed(2)}`;
        if (item.capaFileId) {
            await ctx.replyWithPhoto(item.capaFileId, { caption });
        } else {
            // fallback caso não tenha capa
            await ctx.reply(caption);
        }
    }
    await ctx.reply("Escolha o vídeo desejado (ex: video1)");
});

bot.on("text", async (ctx) => {
    const escolha = catalogo.find(i => i.id === ctx.message.text);
    if (!escolha) return;

    const pix = await gerarPix(escolha.preco);

    await db.collection("pedidos").add({
        userId: ctx.from.id,
        videoId: escolha.id,
        fileId: escolha.fileId,
        capaFileId: escolha.capaFileId,
        preco: escolha.preco,
        status: "aguardando_pagamento",
        paymentId: pix.id,
        createdAt: new Date()
    });

    ctx.reply(
        `💰 Pague via PIX para receber "${escolha.nome}":\n\n` +
        `Copie o código abaixo:\n\`${pix.point_of_interaction.transaction_data.qr_code}\``
    );
});

module.exports = bot;