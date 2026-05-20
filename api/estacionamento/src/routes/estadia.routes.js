const express = require("express");
const router = express.Router();

const {
    cadastrar,
    listar,
    buscar,
    atualizar,
    excluir
} = require("../controllers/estadia.controller");

router.post("/estadias", cadastrar);
router.get("/estadias", listar);
router.get("/estadias/:id", buscar);
router.put("/estadias/:id", atualizar);
router.delete("/estadias/:id", excluir);

module.exports = router;