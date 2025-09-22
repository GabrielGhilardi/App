//Iporta o framework Express
const express = require('express');

//Cria um roteador
const router = express.Router();

//Importa o  controller
const gastoController = require('../controllers/gastoController.js');

//rota GET gastos
router.post('/gastos', gastoController.criarGasto);
//rota POST gastos
router.get('/gastos', gastoController.listarGastos);