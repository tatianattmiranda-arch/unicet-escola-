 const express = require('express');
const router = express.Router();
const NotasController = require('../controllers/NotasController');

router.get('/', NotasController.listarTodos);
router.get('/:id', NotasController.listarPorId);
router.post('/', NotasController.salvar);
router.put('/:id/status', NotasController.editarStatus);
router.delete('/:id', NotasController.deletar);

module.exports = router;
