const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');

async function setupDb() {
    const db = await open({
        filename: './blog.db',
        driver: sqlite3.Database
    });

    await db.exec(`
        CREATE TABLE IF NOT EXISTS articles (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            titre TEXT NOT NULL,
            contenu TEXT,
            auteur TEXT NOT NULL,
            date TEXT,
            categorie TEXT,
            tags TEXT
        )
    `);
    return db;
}

module.exports = setupDb; 
