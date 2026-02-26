require("dotenv").config();
const axios = require("axios");

async function testarCobrança() {
    try {
        const response = await axios.post(
            "https://api.abacatepay.com/v1/billing/create",
            {
                frequency: "ONE_TIME",
                methods: ["PIX"],
                returnUrl: "https://google.com",
                completionUrl: "https://google.com",

                products: [
                    {
                        externalId: "produto-teste",
                        name: "Mídia de Teste",
                        description: "Vídeo ou Foto",
                        quantity: 1,
                        price: 1000
                    }
                ],
                customer: {
                    name: "Cliente Teste",
                    cellphone: "(11)900000000",
                    email: "teste@exemplo.com",
                    taxId: "17629052723"
                }
            },
            {
                headers: {
                    Authorization: `Bearer ${process.env.ABACATE_API_KEY}`,
                    "Content-Type": "application/json"
                }
            }
        );

        console.log("Retorno:", response.data);

    } catch (err) {
        console.log(
            "Erro ao criar cobrança:",
            err.response?.data || err.message
        );
    }
}

testarCobrança();