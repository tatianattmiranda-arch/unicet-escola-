const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./src/docs/swagger-output.json');
const estudanteRoutes = require('./src/routes/EstudanteRoutes');  
const CursoRoutes = require('./src/routes/CursoRoutes');  
const disciplinaRoutes = require('./src/routes/DisciplinaRoutes');
const matriculaRoutes = require('./src/routes/MatriculaRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/estudantes', estudanteRoutes);
app.use('/cursos', CursoRoutes);
//Disponibiza a rota de documentação visual
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use('/disciplinas',disciplinaRoutes);
app.use('/matriculas', matriculaRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


