const db = require('../database/db');

class EstudanteController {
 
  static listarTodos(req, res) {
     // Listar Todos
  // #swagger.tags = ['Estudante']
  // #swagger.summary = 'Listar todos os Estudantes'
    db.all("SELECT * FROM estudantes", [], (err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      return res.status(200).json(rows);
    });
  }

 
  static listarPorId(req, res) {
     // Listar por ID
  // #swagger.tags = ['Estudante']
  // #swagger.summary = 'Listar Estudante por ID'
    const { id } = req.params;
    db.get("SELECT * FROM estudantes WHERE id = ?", [id], (err, row) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (!row) return res.status(404).json({ erro: "Estudante não encontrado." });
      return res.status(200).json(row);
    });
  }

 
  static salvar(req, res) {
     // Salvar Estudante
  // #swagger.tags = ['Estudante']
  // #swagger.summary = 'Salvar Estudante'
    const { nome, dataNascimento, telefone } = req.body;
    if (!nome || !dataNascimento) {
      return res.status(400).json({ erro: "Nome e dataNascimento são obrigatórios." });
    }

    const sql = `INSERT INTO estudantes (nome, dataNascimento, telefone) VALUES (?, ?, ?)`;
    db.run(sql, [nome, dataNascimento, telefone], function(err) {
      if (err) return res.status(500).json({ erro: err.message });

      // this.lastID retorna o ID gerado pelo banco
      return res.status(201).json({
        id: this.lastID,
        nome,
        dataNascimento,
        telefone
      });
    });
  }

 
  static editar(req, res) {
     // Editar Estudante
  // #swagger.tags = ['Estudante']
  // #swagger.summary = 'Editar Estudante'
    const { id } = req.params;
    const { nome, dataNascimento, telefone } = req.body;

    const sql = `UPDATE estudantes SET nome = ?, dataNascimento = ?, telefone = ? WHERE id = ?`;
    db.run(sql, [nome, dataNascimento, telefone, id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Estudante não encontrado." });
      return res.status(200).json({ id, nome, dataNascimento, telefone });
    });
  }

 
  static deletar(req, res) {
     // Deletar Estudante
  // #swagger.tags = ['Estudante']
  // #swagger.summary = 'Deletar Estudante'
    const { id } = req.params;
    db.run("DELETE FROM estudantes WHERE id = ?", [id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Estudante não encontrado." });
      return res.status(200).json({ mensagem: "Estudante removido com sucesso!" });
    });
  }
}
module.exports = EstudanteController;

