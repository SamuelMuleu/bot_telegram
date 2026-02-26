require("dotenv").config();
const axios = require("axios");

const api = axios.create({
    baseURL: "https://api.abacatepay.com/v1",
    headers: {
        Authorization: `Bearer ${process.env.ABACATE_API_KEY}`,
        "Content-Type": "application/json"
    }
});

async function simularPagamento() {
    // Pega o ID do pixQrCode da linha de comando, ou usa um padrão
    const pixQrCodeId = process.argv[2] || "pix_char_pSwqX06ApspR0f02qJFqeX6p";

    try {
        console.log(`Simulando pagamento do PIX: ${pixQrCodeId}...`);
        const response = await api.post(`/pixQrCode/simulate-payment?id=${pixQrCodeId}`);
        console.log("✅ Pagamento simulado!", response.data);
    } catch (err) {
        console.log("❌ Erro:", err.response?.data || err.message);
    }
}

simularPagamento();