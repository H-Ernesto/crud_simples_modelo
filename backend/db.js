const path = require('path');
const Database = require('better-sqlite3');

// Abre (ou cria) o arquivo banco.db dentro da pasta backend
const db = new Database(path.join(__dirname, 'banco.db'));

// Cria a tabela itens na primeira vez que rodar
db.exec(`
  CREATE TABLE IF NOT EXISTS itens (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL
  )
`);

module.exports = db;