const { verificarPagamento } = require("./pixService");
const { db } = require("./firebase");
const bot = require("./bot");

function iniciarVerificacao() {
    setInterval(async () => {
        const snapshot = await db.collection("pedidos")
            .where("status", "==", "aguardando_pagamento")
            .get();

        snapshot.forEach(async (doc) => {
            const pedido = doc.data();
            const status = await verificarPagamento(pedido.paymentId);

            if (status === "approved") {
                await doc.ref.update({ status: "pago" });

                // Envia a capa primeiro
                if (pedido.capaFileId) {
                    await bot.telegram.sendPhoto(
                        pedido.userId,
                        pedido.capaFileId,
                        { caption: "✅ Pagamento confirmado! Enviando sua mídia..." }
                    );
                }

                // Envia o vídeo
                await bot.telegram.sendVideo(
                    pedido.userId,
                    pedido.fileId,
                    { caption: "🎬 Aqui está seu vídeo! Aproveite!" }
                );
            }
        });

    }, 15000);
}

module.exports = { iniciarVerificacao };