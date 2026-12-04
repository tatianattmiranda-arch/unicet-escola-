const espress = require('express');
const router = espress.Router();
const OcorrenciasController = require('../controllers/OcorrenciasController');  

router.get('/', OcorrenciasController.listarTodos);
router.get('/:id', OcorrenciasController.listarPorCurso);
router.post('/', OcorrenciasController.salvar);
router.put('/:id', OcorrenciasController.editar);
router.delete('/:id', OcorrenciasController.deletar); 

module.exports = router;
