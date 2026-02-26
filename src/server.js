const express = require("express");
const bot = require("./bot");
const { iniciarVerificacao } = require("./paymentChecker");

const app = express();
app.use(express.json());

bot.launch();
iniciarVerificacao();

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});
