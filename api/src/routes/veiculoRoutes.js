const router = require('express').Router()
const ctrl = require('../controllers/veiculoController')

router.get(' listar/', ctrl.index)
router.get(' buscar/:placa', ctrl.show)
router.post(' cadastrar/', ctrl.create)
router.put(' atualizar/:id', ctrl.update)
router.delete(' excluir/:id', ctrl.destroy)

module.exports = router