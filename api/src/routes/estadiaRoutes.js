const router = require('express').Router()
const ctrl = require('../controllers/estadiaController')

router.get('listar/', ctrl.index)
router.post('cadastrar/', ctrl.create)
router.put('atualizar/:id', ctrl.update)
router.delete('excluir/:id', ctrl.destroy)

module.exports = router