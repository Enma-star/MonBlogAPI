# Mon Blog API - INF222 (TAF 1)

Ce projet est une API REST développée avec **Node.js** et **Express** pour la gestion d'un blog. Il intègre une base de données **SQLite** pour la persistance des données et une documentation interactive avec **Swagger**.

## 🚀 Fonctionnalités
- **Gestion des articles** : Création (POST), Lecture (GET), Suppression (DELETE).
- **Recherche** : Filtrage par auteur, catégorie ou recherche textuelle.
- **Base de données** : Utilisation de SQLite pour stocker les articles.
- **Documentation** : Interface Swagger UI pour tester les points de terminaison.

## 📁 Structure du Projet
```text
mon-blog-api/
├── routes/
│   └── article.js      # Logique des routes et documentation Swagger
├── database.js         # Configuration de la base de données SQLite
├── server.js           # Point d'entrée principal de l'application
├── package.json        # Dépendances du projet
└── blog.db             # Fichier de base de données (généré automatiquement)
🛠️ Installation et Lancement
Installer les dépendances :
Ouvrez un terminal dans le dossier du projet et exécutez :
bash
npm install express sqlite3 sqlite swagger-ui-express swagger-jsdoc
Utilisez le code avec précaution.

Lancer le serveur :
bash
node server.js
Utilisez le code avec précaution.

Accéder à l'API :
L'API est disponible sur : http://localhost:3000
La documentation Swagger est sur : http://localhost:3000/api-docs
📖 Utilisation de l'API (Endpoints)
Méthode	Route	Description
GET	/api/articles	Récupérer tous les articles
GET	/api/articles/:id	Récupérer un article par son ID
POST	/api/articles	Créer un nouvel article
DELETE	/api/articles/:id	Supprimer un article
GET	/api/articles/search	Rechercher par texte (titre/contenu)
📝 Bonnes Pratiques Appliquées
Validation des champs obligatoires (Titre et Auteur).
Utilisation des codes de statut HTTP appropriés (201 pour création, 404 pour non trouvé).
Documentation complète via les commentaires JSDoc pour Swagger.
👤 Auteur
Nom : [DJIMAFO FOKA ]
Prénom : [ADRIEN RYAN]
Matricule : [24G2736]

