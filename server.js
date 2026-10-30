const express = require('express');
const estudanteRoutes = require('./src/routes/EstudanteRoutes');  
const CursoRoutes = require('./src/routes/CursoRoutes');  
const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/estudantes', estudanteRoutes);
app.use('/cursos', CursoRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});