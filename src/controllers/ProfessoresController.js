
const db = require('../database/db');

class ProfessoresController {
 
  static listarTodos(req, res) {
     // GET /matriculas - Listar todas com os nomes do Estudante e Curso (JOIN)
      // #swagger.tags = ['Professores']
  // #swagger.summary = 'Listar todos os professores'
    const sql = `
      SELECT 
        professores.id,
        professores.numeroMatricula,
        professores.dataMatricula,
        professores.status,
        estudantes.nome AS nomeEstudante,
        cursos.nome AS nomeCurso
      FROM matriculas
      INNER JOIN professor ON professor.estudante_id = estudantes.id
      INNER JOIN professor ON professor.curso_id = cursos.id
    `;
    db.all(sql, [], (err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      return res.status(200).json(rows);
    });
  }

 
  static listarPorId(req, res) {
     // GET /matriculas/:id - Buscar matrícula por ID
   // #swagger.tags = ['Professores']
  // #swagger.summary = 'Listar professore por ID'
    const { id } = req.params;
    const sql = `
      SELECT 
        professores.id,
        professores.numeroMatricula,
        professores.dataMatricula,
        professores.status,
        professores.estudante_id,
        professores.curso_id,
        estudantes.nome AS nomeEstudante,
        cursos.nome AS nomeCurso
      FROM matriculas
      INNER JOIN professor ON professor.estudante_id = estudantes.id
      INNER JOIN professor ON professor.curso_id = cursos.id
      WHERE matriculas.id = ?
    `;
    db.get(sql, [id], (err, row) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (!row) return res.status(404).json({ erro: "Matrícula não encontrada." });
      return res.status(200).json(row);
    });
  }

 
  static salvar(req, res) {
     // POST /matriculas - Cadastrar matrícula
   // #swagger.tags = ['Professores']
  // #swagger.summary = 'Salvar professor'
    const { estudante_id, curso_id, numeroMatricula, dataMatricula, status } = req.body;

    if (!estudante_id || !curso_id || !numeroMatricula || !dataMatricula) {
      return res.status(400).json({ erro: "Campos obrigatórios: estudante_id, curso_id, numeroMatricula e dataMatricula." });
    }

    const statusFinal = status || 'ATIVA';
    const sql = `
      INSERT INTO matriculas (estudante_id, curso_id, numeroMatricula, dataMatricula, status) 
      VALUES (?, ?, ?, ?, ?)
    `;

    db.run(sql, [estudante_id, curso_id, numeroMatricula, dataMatricula, statusFinal], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      return res.status(201).json({
        id: this.lastID,
        estudante_id,
        curso_id,
        numeroMatricula,
        dataMatricula,
        status: statusFinal
      });
    });
  }

 
  static editarStatus(req, res) {
     // PUT /matriculas/:id/status - Alterar somente o status da matrícula
   // #swagger.tags = ['Professores']
  // #swagger.summary = 'Editar professor'
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ erro: "Informe o novo status da matrícula." });
    }

    const sql = `UPDATE matriculas SET status = ? WHERE id = ?`;
    db.run(sql, [status, id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Matrícula não encontrada." });

      return res.status(200).json({ mensagem: "Status da matrícula atualizado!", status });
    });
  }

 
  static deletar(req, res) {
     //  Deletar Professor
   // #swagger.tags = ['Professores']
  // #swagger.summary = 'Deletar professor'
    const { id } = req.params;
    const sql = `DELETE FROM matriculas WHERE id = ?`;
    db.run(sql, [id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Matrícula não encontrada." });
      return res.status(200).json({ mensagem: "Matrícula removida com sucesso!" });
    });
  }
}

module.exports = ProfessoresController;