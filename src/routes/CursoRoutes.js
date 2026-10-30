const espress = require('express');
const router = espress.Router();
const CursoController = require('../controllers/CursoController');  

router.get('/', CursoController.listarTodos);
router.get('/:id', CursoController.listarPorId);
router.post('/', CursoController.salvar);
router.put('/:id', CursoController.editar);
router.delete('/:id', CursoController.deletar); 

module.exports = router;
