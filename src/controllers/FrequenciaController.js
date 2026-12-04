
const db = require('../database/db');

class FrequenciaController {

    // Listar todas as frequências
    // #swagger.tags = ['Frequencia']
  // #swagger.summary = 'Listar todos os Frequencias'
    async listarTodos(req, res) {
        // #swagger.tags = ['Frequência']
        try {
            const [frequencias] = await db.query(`
                SELECT * FROM frequencias
            `);

            return res.status(200).json(frequencias);
        } catch (error) {
            return res.status(500).json({
                mensagem: 'Erro ao listar frequências.',
                erro: error.message
            });
        }
    }

    // Salvar frequência
      // #swagger.tags = ['Frequencia']
  // #swagger.summary = 'Listar todos os Frequencias'
    async salvar(req, res) {
        // #swagger.tags = ['Frequência']
        try {
            const { matricula_id, turma_id, dataAula, presente } = req.body;

            if (![0, 1].includes(Number(presente)) || presente === '' || presente === null || presente === undefined) {
                return res.status(400).json({
                    mensagem: 'O campo presente deve ser 1 (Presente) ou 0 (Falta).'
                });
            }

            const [resultado] = await db.query(`
                INSERT INTO frequencias
                (matricula_id, turma_id, dataAula, presente)
                VALUES (?, ?, ?, ?)
            `, [matricula_id, turma_id, dataAula, Number(presente)]);

            return res.status(201).json({
                mensagem: 'Frequência cadastrada com sucesso!',
                id: resultado.insertId
            });

        } catch (error) {
            return res.status(500).json({
                mensagem: 'Erro ao salvar frequência.',
                erro: error.message
            });
        }
    }

    // Editar frequência
      // #swagger.tags = ['Frequencia']
  // #swagger.summary = 'Editar Frequencia'
    async editar(req, res) {
        // #swagger.tags = ['Frequência']
        try {
            const { id } = req.params;
            const { matricula_id, turma_id, dataAula, presente } = req.body;

            const [resultado] = await db.query(`
                UPDATE frequencias
                SET matricula_id = ?, turma_id = ?, dataAula = ?, presente = ?
                WHERE id = ?
            `, [matricula_id, turma_id, dataAula, presente, id]);

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensagem: 'Frequência não encontrada.'
                });
            }

            return res.status(200).json({
                mensagem: 'Frequência atualizada com sucesso!'
            });

        } catch (error) {
            return res.status(500).json({
                mensagem: 'Erro ao editar frequência.',
                erro: error.message
            });
        }
    }

    // Deletar frequência
      // #swagger.tags = ['Frequencia']
  // #swagger.summary = 'Editar Frequencia'
    async deletar(req, res) {
        // #swagger.tags = ['Frequência']
        try {
            const { id } = req.params;

            const [resultado] = await db.query(`
                DELETE FROM frequencias WHERE id = ?
            `, [id]);

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensagem: 'Frequência não encontrada.'
                });
            }

            return res.status(200).json({
                mensagem: 'Frequência deletada com sucesso!'
            });

        } catch (error) {
            return res.status(500).json({
                mensagem: 'Erro ao deletar frequência.',
                erro: error.message
            });
        }
    }

    // Listar histórico de frequência por matrícula
      // #swagger.tags = ['Frequencia']
     // #swagger.summary = 'Listar Frequencias ID'
    async listarPorMatricula(req, res) {
        // #swagger.tags = ['Frequência']
        try {
            const { matricula_id } = req.params;

            const [frequencias] = await db.query(`
                SELECT
                    e.nome AS nome_estudante,
                    t.codigo AS codigo_turma,
                    f.dataAula,
                    f.presente
                FROM frequencias f
                INNER JOIN matriculas m ON f.matricula_id = m.id
                INNER JOIN estudantes e ON m.estudante_id = e.id
                INNER JOIN turmas t ON f.turma_id = t.id
                WHERE f.matricula_id = ?
                ORDER BY f.dataAula DESC
            `, [matricula_id]);

            return res.status(200).json(frequencias);

        } catch (error) {
            return res.status(500).json({
                mensagem: 'Erro ao consultar histórico de frequência.',
                erro: error.message
            });
        }
    }
}

module.exports = new FrequenciaController();
