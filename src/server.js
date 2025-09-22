//importação de modulos e framework 
const express = require('express');     
const pool = require("./config/database.js");

// Cria aplicação Express
const app = express();
const PORT = 3000;

// Middlewares para interpretação de JSON
app.use(express.json());

// rota de teste
app.get('/', (req, res) => {
    res.send('🚀 Express está funcionando!');
});

// rota teste
app.get("/banco", (req, res) => {
  res.send("🚀 Servidor rodando e conexão MySQL testada (confira o console).");
});


//Inicia o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});