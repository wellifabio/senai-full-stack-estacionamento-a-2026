const express = require("express");
const router = express.Router();

const {
    cadastrar,
    listar,
    buscar,
    atualizar,
    excluir,
    finalizarEstadia
} = require("../controllers/estadia.controller");

// rotas padrão
router.post("/cadastrar", cadastrar);
router.get("/listar", listar);
router.get("/buscar/:id", buscar);
router.put("/atualizar/:id", atualizar);
router.delete("/excluir/:id", excluir);

// 🔥 ROTA QUE FALTAVA
router.patch("/finalizar", finalizarEstadia);

module.exports = router;