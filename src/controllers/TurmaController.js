const db = require('../database/db');

class TurmaController {

   
    async listarTodos(req, res) {
         // Listar todas as turmas
        // #swagger.tags = ['Turma']
  // #swagger.summary = 'Listar todas as Turmas'
        // #swagger.tags = ['Turmas']
        try {
            const [turmas] = await db.query(`
                SELECT
                    t.id,
                    t.codigoTurma,
                    t.semestre,
                    t.horario,
                    t.disciplina_id,
                    t.professor_id,
                    d.nome AS nomeDisciplina,
                    p.nome AS nomeProfessor
                FROM turmas t
                INNER JOIN disciplinas d ON t.disciplina_id = d.id
                INNER JOIN professores p ON t.professor_id = p.id
            `);

            return res.status(200).json(turmas);
        } catch (error) {
            return res.status(500).json({
                mensagem: 'Erro ao listar turmas.',
                erro: error.message
            });
        }
    }

   
    async listarPorId(req, res) {
         // Listar turma por ID
    // #swagger.tags = ['Turma']
  // #swagger.summary = 'Listar Turma por ID'
        // #swagger.tags = ['Turmas']
        try {
            const { id } = req.params;

            const [turmas] = await db.query(`
                SELECT
                    t.id,
                    t.codigoTurma,
                    t.semestre,
                    t.horario,
                    t.disciplina_id,
                    t.professor_id,
                    d.nome AS nomeDisciplina,
                    p.nome AS nomeProfessor
                FROM turmas t
                INNER JOIN disciplinas d ON t.disciplina_id = d.id
                INNER JOIN professores p ON t.professor_id = p.id
                WHERE t.id = ?
            `, [id]);

            if (turmas.length === 0) {
                return res.status(404).json({
                    mensagem: 'Turma não encontrada.'
                });
            }

            return res.status(200).json(turmas[0]);
        } catch (error) {
            return res.status(500).json({
                mensagem: 'Erro ao buscar turma.',
                erro: error.message
            });
        }
    }

  
    async salvar(req, res) {
          // Salvar nova turma
    // #swagger.tags = ['Turma']
  // #swagger.summary = 'Salvar Turma'
        // #swagger.tags = ['Turmas']
        try {
            const {
                codigoTurma,
                semestre,
                horario,
                disciplina_id,
                professor_id
            } = req.body;

            const [resultado] = await db.query(`
                INSERT INTO turmas
                (codigoTurma, semestre, horario, disciplina_id, professor_id)
                VALUES (?, ?, ?, ?, ?)
            `, [
                codigoTurma,
                semestre,
                horario,
                disciplina_id,
                professor_id
            ]);

            return res.status(201).json({
                mensagem: 'Turma cadastrada com sucesso.',
                id: resultado.insertId
            });
        } catch (error) {
            return res.status(500).json({
                mensagem: 'Erro ao cadastrar turma.',
                erro: error.message
            });
        }
    }

   
    async editar(req, res) {
         // Editar turma
    // #swagger.tags = ['Turma']
  // #swagger.summary = 'Editar Turmas'
        // #swagger.tags = ['Turmas']
        try {
            const { id } = req.params;

            const {
                codigoTurma,
                semestre,
                horario,
                disciplina_id,
                professor_id
            } = req.body;

            const [resultado] = await db.query(`
                UPDATE turmas
                SET
                    codigoTurma = ?,
                    semestre = ?,
                    horario = ?,
                    disciplina_id = ?,
                    professor_id = ?
                WHERE id = ?
            `, [
                codigoTurma,
                semestre,
                horario,
                disciplina_id,
                professor_id,
                id
            ]);

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensagem: 'Turma não encontrada.'
                });
            }

            return res.status(200).json({
                mensagem: 'Turma atualizada com sucesso.'
            });
        } catch (error) {
            return res.status(500).json({
                mensagem: 'Erro ao atualizar turma.',
                erro: error.message
            });
        }
    }

  
    async deletar(req, res) {
          // Deletar turma
    // #swagger.tags = ['Turma']
  // #swagger.summary = 'Deletar Turma'
        // #swagger.tags = ['Turmas']
        try {
            const { id } = req.params;

            const [resultado] = await db.query(
                'DELETE FROM turmas WHERE id = ?',
                [id]
            );

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensagem: 'Turma não encontrada.'
                });
            }

            return res.status(200).json({
                mensagem: 'Turma deletada com sucesso.'
            });
        } catch (error) {
            return res.status(500).json({
                mensagem: 'Erro ao deletar turma.',
                erro: error.message
            });
        }
    }
}

module.exports = new TurmaController();