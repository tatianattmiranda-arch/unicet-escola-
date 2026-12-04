const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./src/docs/swagger-output.json');
const estudantesRoutes = require('./src/routes/EstudanteRoutes');  
const cursoRoutes = require('./src/routes/CursoRoutes');  
const disciplinaRoutes = require('./src/routes/DisciplinaRoutes');
const matriculaRoutes = require('./src/routes/MatriculaRoutes');
const notasRoutes = require('./src/routes/NotasRoutes');
const professoresRoutes = require('./src/routes/ProfessoresRoutes');
const turmaRoutes = require('./src/routes/TurmaRoutes');
const frequenciaRoutes = require('./src/routes/FrequenciaRoutes');
const ocorrenciasRoutes = require('./src/routes/OcorrenciasRoutes');



const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use('/estudantes', estudantesRoutes);
app.use('/cursos', cursoRoutes);
app.use('/disciplinas',disciplinaRoutes);
app.use('/matriculas', matriculaRoutes);
app.use('/professores', professoresRoutes);
app.use('/notas', notasRoutes);
app.use('/turma', turmaRoutes);
app.use('/frequencia', frequenciaRoutes);
app.use('/ocorrencias', ocorrenciasRoutes);



app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


