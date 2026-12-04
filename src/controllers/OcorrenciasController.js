
const db = require('../database/db');

class OcorrenciasController {
  
  static listarTodos(req, res) {
    // GET /ocorrencias - Lista todas (com nome do curso via JOIN simples)
  // #swagger.tags = ['Ocorrencias']
  // #swagger.summary = 'Listar todas as ocorrencias'
    const sql = `
      SELECT ocorrencias.*, cursos.nome AS nomeCurso 
      FROM ocorrencias 
      LEFT JOIN cursos ON ocorrencias.curso_id = cursos.id
    `;
    db.all(sql, [], (err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      return res.status(200).json(rows);
    });
  }

  
  static listarPorId(req, res) {
    // GET /ocorrencias/:id - Buscar por ID
   // #swagger.tags = ['Ocorrencias']
  // #swagger.summary = 'Listar ocorrencias por ID'
    const { id } = req.params;
    const sql = `
      SELECT ocorrencias.*, cursos.nome AS nomeCurso 
      FROM ocorrencias 
      LEFT JOIN cursos ON disciplinas.curso_id = cursos.id 
      WHERE ocorrencias.id = ?
    `;
    db.get(sql, [id], (err, row) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (!row) return res.status(404).json({ erro: "Ocorrencias não encontrada." });
      return res.status(200).json(row);
    });
  }

  
  static listarPorCurso(req, res) {
    // GET /ocorencias/curso/:curso_id - Filtrar disciplinas de um curso específico
  // #swagger.tags = ['Ocorrencias']
  // #swagger.summary = 'Listar curso por ID'
    const { curso_id } = req.params;
    const sql = `SELECT * FROM ocorrencias WHERE curso_id = ?`;
    db.all(sql, [curso_id], (err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      return res.status(200).json(rows);
    });
  }

 
  static salvar(req, res) {
     // POST /disciplinas - Salvar ocorrencias
    // #swagger.tags = ['Ocorrencias']
  // #swagger.summary = 'Salvar Ocorrencias'
    const { nome, codigo, cargaHoraria, curso_id } = req.body;

    if (!nome || !codigo || !cargaHoraria || !curso_id) {
      return res.status(400).json({ erro: "Campos obrigatórios: nome, codigo, cargaHoraria e curso_id." });
    }

    const sql = `INSERT INTO ocorrencias (nome, codigo, cargaHoraria, curso_id) VALUES (?, ?, ?, ?)`;
    db.run(sql, [nome, codigo, cargaHoraria, curso_id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      return res.status(201).json({
        id: this.lastID,
        nome,
        codigo,
        cargaHoraria,
        curso_id
      });
    });
  }

 
  static editar(req, res) {
     // PUT /disciplinas/:id - Editar ocorrencias
    // #swagger.tags = ['Ocorrencias']
  // #swagger.summary = 'Editar ocorrencias'
    const { id } = req.params;
    const { nome, codigo, cargaHoraria, curso_id } = req.body;

    if (!nome || !codigo || !cargaHoraria || !curso_id) {
      return res.status(400).json({ erro: "Campos obrigatórios para atualização." });
    }

    const sql = `UPDATE disciplinas SET nome = ?, codigo = ?, cargaHoraria = ?, curso_id = ? WHERE id = ?`;
    db.run(sql, [nome, codigo, cargaHoraria, curso_id, id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Ocorrencias não encontrada." });

      return res.status(200).json({
        mensagem: "Ocorrencias atualizada com sucesso!",
        Ocorrencias: { id: parseInt(id), nome, codigo, cargaHoraria, curso_id }
      });
    });
  }

 
  static deletar(req, res) {
     // DELETE /ocorrencias/:id - Deletar ocorrencias
    // #swagger.tags = ['Ocorrencias']
  // #swagger.summary = 'Deletar ocorrencias'
    const { id } = req.params;
    const sql = `DELETE FROM ocorrencias WHERE id = ?`;
    db.run(sql, [id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Disciplina não encontrada." });
      return res.status(200).json({ mensagem: "Ocorrencias removida com sucesso!" });
    });
  }
}

module.exports = OcorrenciasController;