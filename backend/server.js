const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

let itens = [];
let proximoId = 1;

// READ - listar todos os itens
app.get('/itens', (req, res) => {
  res.json(itens);
});

// CREATE - criar novo item
app.post('/itens', (req, res) => {
  const nome = req.body.nome?.trim();

  if (!nome) {
    return res.status(400).json({ erro: 'O campo nome é obrigatório.' });
  }

  const novoItem = { id: proximoId++, nome };
  itens.push(novoItem);

  res.status(201).json(novoItem);
});

// UPDATE - atualizar item pelo id
app.put('/itens/:id', (req, res) => {
  const id = Number(req.params.id);
  const nome = req.body.nome?.trim();

  if (!nome) {
    return res.status(400).json({ erro: 'O campo nome é obrigatório.' });
  }

  const item = itens.find((i) => i.id === id);
  if (!item) {
    return res.status(404).json({ erro: 'Item não encontrado.' });
  }

  item.nome = nome;
  res.json(item);
});

// DELETE - remover item pelo id
app.delete('/itens/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = itens.findIndex((i) => i.id === id);

  if (index === -1) {
    return res.status(404).json({ erro: 'Item não encontrado.' });
  }

  itens.splice(index, 1);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
});

