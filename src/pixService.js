require("dotenv").config();
const axios = require("axios");

const api = axios.create({
    baseURL: "https://api.abacatepay.com/v1",
    headers: {
        Authorization: `Bearer ${process.env.ABACATE_API_KEY}`,
        "Content-Type": "application/json"
    }
});

/**
 * Cria um PIX QR Code para pagamento
 * @param {number} preco - Valor em reais (ex: 20 = R$20,00)
 * @returns {Object} - { id, brCode, brCodeBase64 }
 */
async function gerarPix(preco) {
    const amountInCents = preco * 100;

    const response = await api.post("/pixQrCode/create", {
        amount: amountInCents,
        expiresIn: 3600,
        description: `Pagamento de R$${preco.toFixed(2)}`
    });

    const data = response.data.data;

    return {
        id: data.id,
        point_of_interaction: {
            transaction_data: {
                qr_code: data.brCode
            }
        },
        brCodeBase64: data.brCodeBase64
    };
}

/**
 * Verifica o status de um pagamento PIX
 * @param {string} pixQrCodeId - ID do pixQrCode
 * @returns {string} - "approved" se pago, "pending" se ainda não
 */
async function verificarPagamento(pixQrCodeId) {
    const response = await api.get(`/pixQrCode/check?id=${pixQrCodeId}`);

    const data = response.data.data;

    if (data.status === "PAID") {
        return "approved";
    }

    return "pending";
}

module.exports = { gerarPix, verificarPagamento };
