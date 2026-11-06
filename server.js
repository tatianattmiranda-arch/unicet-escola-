const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./src/docs/swagger-output.json');
const estudanteRoutes = require('./src/routes/EstudanteRoutes');  
const CursoRoutes = require('./src/routes/CursoRoutes');  
const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/estudantes', estudanteRoutes);
app.use('/cursos', CursoRoutes);
//Disponibiza a rota de documentação visual
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


