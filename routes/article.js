const express = require('express');
const router = express.Router();

/**
 * @swagger
 * /api/articles:
 *   get:
 *     summary: Récupérer tous les articles (ou filtrer par catégorie/auteur)
 */
router.get('/', async (req, res) => {
    const { categorie, auteur } = req.query;
    let query = 'SELECT * FROM articles WHERE 1=1';
    let params = [];

    if (categorie) { query += ' AND categorie = ?'; params.push(categorie); }
    if (auteur) { query += ' AND auteur = ?'; params.push(auteur); }

    const articles = await req.db.all(query, params);
    res.json(articles);
});

/**
 * @swagger
 * /api/articles/{id}:
 *   get:
 *     summary: Lire un article unique par son ID
 */
router.get('/:id', async (req, res) => {
    const article = await req.db.get('SELECT * FROM articles WHERE id = ?', [req.params.id]);
    if (!article) return res.status(404).json({ error: "Article non trouvé" });
    res.json(article);
});

/**
 * @swagger
 * /api/articles:
 *   post:
 *     summary: Créer un article
 */
router.post('/', async (req, res) => {
    const { titre, contenu, auteur, categorie, tags } = req.body;
    
    // Validation des entrées (Bonnes pratiques TAF1)
    if (!titre || !auteur) return res.status(400).json({ error: "Titre et Auteur obligatoires" });

    const result = await req.db.run(
        'INSERT INTO articles (titre, contenu, auteur, date, categorie, tags) VALUES (?, ?, ?, ?, ?, ?)',
        [titre, contenu, auteur, new Date().toISOString(), categorie, tags]
    );
    res.status(201).json({ id: result.lastID, message: "Article créé avec succès" });
});

/**
 * @swagger
 * /api/articles/{id}:
 *   delete:
 *     summary: Supprimer un article
 */
router.delete('/:id', async (req, res) => {
    const result = await req.db.run('DELETE FROM articles WHERE id = ?', [req.params.id]);
    if (result.changes === 0) return res.status(404).json({ error: "Article inexistant" });
    res.json({ message: "Article supprimé" });
});

module.exports = router;
