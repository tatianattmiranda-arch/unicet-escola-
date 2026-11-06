const espress = require('express');
const router = espress.Router();
const EstudanteController = require('../controllers/EstudanteController');  

router.get('/', EstudanteController.listarTodos);
router.get('/:id', EstudanteController.listarPorId);
router.post('/', EstudanteController.salvar);
router.put('/:id', EstudanteController.editar);
router.delete('/:id', EstudanteController.deletar); 

module.exports = router;
