const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// READ - listar todos os itens
app.get('/itens', (req, res) => {
  const itens = db.prepare('SELECT id, nome FROM itens ORDER BY id').all();
  res.json(itens);
});

// CREATE - criar novo item
app.post('/itens', (req, res) => {
  const nome = req.body.nome?.trim();

  if (!nome) {
    return res.status(400).json({ erro: 'O campo nome é obrigatório.' });
  }

  const resultado = db.prepare('INSERT INTO itens (nome) VALUES (?)').run(nome);
  res.status(201).json({ id: resultado.lastInsertRowid, nome });
});

// UPDATE - atualizar item pelo id
app.put('/itens/:id', (req, res) => {
  const id = Number(req.params.id);
  const nome = req.body.nome?.trim();

  if (!nome) {
    return res.status(400).json({ erro: 'O campo nome é obrigatório.' });
  }

  const resultado = db.prepare('UPDATE itens SET nome = ? WHERE id = ?').run(nome, id);
  if (resultado.changes === 0) {
    return res.status(404).json({ erro: 'Item não encontrado.' });
  }

  res.json({ id, nome });
});

// DELETE - remover item pelo id
app.delete('/itens/:id', (req, res) => {
  const id = Number(req.params.id);
  const resultado = db.prepare('DELETE FROM itens WHERE id = ?').run(id);

  if (resultado.changes === 0) {
    return res.status(404).json({ erro: 'Item não encontrado.' });
  }

  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
});
