// src/services/abacateService.js
const axios = require("axios");

async function criarCobranca(valor, descricao) {
    const response = await axios.post(
        "https://api.abacatepay.com/v1/pix",
        {
            amount: valor,
            description: descricao
        },
        {
            headers: {
                Authorization: `Bearer ${process.env.ABACATE_API_KEY}`
            }
        }
    );

    return response.data;
}

module.exports = { criarCobranca };