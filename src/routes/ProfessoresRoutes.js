const express = require('express');
const router = express.Router();
const ProfessoresController = require('../controllers/ProfessoresController');

router.get('/', ProfessoresController.listarTodos);
router.get('/:id', ProfessoresController.listarPorId);
router.post('/', ProfessoresController.salvar);
router.put('/:id/status', ProfessoresController.editarStatus);
router.delete('/:id', ProfessoresController.deletar);

module.exports = router;
