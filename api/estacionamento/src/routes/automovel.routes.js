const express = require("express");
const router = express.Router();

const {
    cadastrar,
    listar,
    buscar,
    atualizar,
    excluir
} = require("../controllers/automovel.controller");

router.post("/veiculos", cadastrar);
router.get("/veiculos", listar);
router.get("/veiculos/:placa", buscar);
router.put("/veiculos/:placa", atualizar);
router.delete("/veiculos/:placa", excluir);

module.exports = router;