const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
const setupDb = require('./database');
const articleRoutes = require('./routes/article');

const app = express();
app.use(express.json());

const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: { 
            title: 'Mon Blog API', 
            version: '1.0.0',
            description: 'Documentation de mon API de blog'
        },
        servers: [{ url: 'http://localhost:3000' }],
    },
    // On force le chemin exact vers ton fichier de routes
    apis: ['./routes/article.js'], 
};


// 2. Déclaration de la route Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// 3. Connexion DB et Routes
let db;
(async () => {
    try {
        db = await setupDb();
        app.use((req, res, next) => {
            req.db = db;
            next();
        });

        app.use('/api/articles', articleRoutes);

        app.listen(3000, () => {
            console.log('✅ Serveur : http://localhost:3000');
            console.log('📖 Swagger : http://localhost:3000/api-docs');
        });
    } catch (e) {
        console.error("Erreur de boot:", e);
    }
})();
