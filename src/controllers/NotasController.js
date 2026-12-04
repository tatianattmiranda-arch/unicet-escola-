const db = require('../database/db');

class NotasController {
  // GET /matriculas - Listar todas com os nomes do Estudante e Curso (JOIN)
    // #swagger.tags = ['Notas']
  // #swagger.summary = 'Listar todos os Notas'
 static listarTodos(req, res) {
  
    db.all("SELECT * FROM Notas", [], (err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      return res.status(200).json(rows);
    });
  }

  // GET /matriculas/:id - Buscar matrícula por ID
   // #swagger.tags = ['Notas']
  // #swagger.summary = 'Listar Notas po ID'
  static listarPorId(req, res) {
    const { id } = req.params;
    const sql = `
      SELECT 
        notas.id,
        notas.numeroMatricula,
        notas.dataMatricula,
        notas.status,
        notas.estudante_id,
        notas.curso_id,
        estudantes.nome AS nomeEstudante,
        cursos.nome AS nomeCurso
      FROM matriculas
      INNER JOIN estudantes ON notas.estudante_id = estudantes.id
      INNER JOIN cursos ON notas.curso_id = cursos.id
      WHERE notas.id = ?
    `;
    db.get(sql, [id], (err, row) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (!row) return res.status(404).json({ erro: "Matrícula não encontrada." });
      return res.status(200).json(row);
    });
  }

  // POST /matriculas - Cadastrar matrícula
   // #swagger.tags = ['Notas']
  // #swagger.summary = 'Salvar Notas'
  static salvar(req, res) {
    const { matricula_id, disciplina_id, valor, tipoAvaliacao, dataLancamento} = req.body;

    if (!estudante_id || !curso_id || !numeroMatricula || !dataMatricula) {
      return res.status(400).json({ erro: "Campos obrigatórios: matricula_id, disciplina_id" });
    }

    const statusFinal = status || 'ATIVA';
    const sql = `
      INSERT INTO matriculas (matricula_id, disciplina_id, valor, tipoAvaliacao, dataLancamento) 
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

  // PUT /matriculas/:id/status - Alterar somente o status da matrícula
   // #swagger.tags = ['Notas']
  // #swagger.summary = 'Editar Notas'
  static editarStatus(req, res) {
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

  // DELETE /matriculas/:id - Deletar matrícula
   // #swagger.tags = ['Professores']
  // #swagger.summary = 'Listar todos os professores'
  static deletar(req, res) {
    const { id } = req.params;
    const sql = `DELETE FROM matriculas WHERE id = ?`;
    db.run(sql, [id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Matrícula não encontrada." });
      return res.status(200).json({ mensagem: "Matrícula removida com sucesso!" });
    });
  }
}

module.exports = NotasController;