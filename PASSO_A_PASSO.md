# Passo a Passo — Base do CRUD (React + API própria em Node/Express)

Guia direto do que foi feito para montar a estrutura inicial do projeto do zero no Windows (PowerShell).

---

## 1. Pré-requisitos

Confirmar se o Node.js e o npm estão instalados:

```powershell
node -v
npm -v
```

---

## 2. Estrutura de pastas do projeto

```text
crud yung/
├── PASSO_A_PASSO.md
├── backend/
│   ├── package.json
│   └── server.js
└── frontend/
    ├── index.html
    ├── package.json
    └── src/
        ├── main.jsx
        ├── index.css
        └── App.jsx
```

---

## 3. Montando o Backend (API própria com Express)

### 3.1. Comandos no terminal (na pasta raiz do projeto)

```powershell
mkdir backend
cd backend
npm init -y
npm install express cors
npm install -D nodemon
New-Item server.js
cd ..
```

- **express**: cria o servidor HTTP e as rotas da API.
- **cors**: libera o frontend (`localhost:5173`) para consumir a API (`localhost:3001`).
- **nodemon**: reinicia o servidor automaticamente ao salvar alterações no código.

### 3.2. Scripts adicionados em `backend/package.json`

Atualizamos o `"main"` para `server.js` e adicionamos os scripts de execução:

```json
"main": "server.js",
"scripts": {
  "dev": "nodemon server.js",
  "start": "node server.js"
}
```

### 3.3. O que foi feito em `backend/server.js`

- Configurado o servidor na porta `3001` com `app.use(cors())` e `app.use(express.json())`.
- Criado um armazenamento simples em memória (`let itens = []` e `let proximoId = 1`).
- Implementadas as 4 rotas do CRUD no recurso `/itens`:

| Operação | Método e Rota | O que faz |
| --- | --- | --- |
| **Read** | `GET /itens` | Retorna a lista de todos os itens |
| **Create** | `POST /itens` | Valida o campo `nome`, cria o item com `id` e retorna status `201` |
| **Update** | `PUT /itens/:id` | Busca o item pelo `id`, atualiza o `nome` e retorna o item alterado |
| **Delete** | `DELETE /itens/:id` | Remove o item pelo `id` e retorna status `204` |

---

## 4. Montando o Frontend (React com Vite)

### 4.1. Comandos no terminal (na pasta raiz do projeto)

```powershell
npm create vite@latest frontend -- --template react
cd frontend
npm install
cd ..
```

### 4.2. O que foi feito em `frontend/src/App.jsx`

- Definida a constante `API_URL = 'http://localhost:3001/itens'`.
- Criados 4 estados com `useState`:
  - `itens`: lista exibida na tela.
  - `nome`: valor digitado no input do formulário.
  - `editandoId`: guarda o `id` do item em edição (`null` quando está criando um novo).
  - `erro`: exibe aviso caso a API esteja desligada ou retorne erro.
- Carregamento inicial com `useEffect` fazendo `GET` na API ao abrir a página.
- Ações conectadas à API via `fetch`:
  - **Adicionar / Salvar**: envia `POST` (quando `editandoId` é `null`) ou `PUT` para `/itens/:id` (quando está editando), limpa o formulário e recarrega a lista.
  - **Editar**: joga o `nome` e o `id` do item selecionado para o formulário.
  - **Cancelar**: limpa o modo de edição.
  - **Excluir**: envia `DELETE` para `/itens/:id` e atualiza a lista.

### 4.3. O que foi feito em `frontend/src/index.css`

- Substituído o CSS padrão do template do Vite por um estilo mínimo (fonte padrão, largura máxima de `600px` centralizada e espaçamento básico no formulário e na lista).

---

## 5. Como rodar o projeto

Abra **2 terminais** na pasta raiz do projeto:

**Terminal 1 — Backend (porta `3001`):**
```powershell
cd backend
npm run dev
```

**Terminal 2 — Frontend (porta `5173`):**
```powershell
cd frontend
npm run dev
```

Acesse no navegador o endereço exibido pelo Vite (normalmente `http://localhost:5173`).

---

## 6. (Opcional) Testar a API direto no PowerShell

Com o backend rodando, você pode testar cada rota usando `curl.exe`:

```powershell
# Listar (GET)
curl.exe http://localhost:3001/itens

# Criar (POST)
curl.exe -X POST http://localhost:3001/itens -H "Content-Type: application/json" -d "{\"nome\":\"Item 1\"}"

# Atualizar (PUT)
curl.exe -X PUT http://localhost:3001/itens/1 -H "Content-Type: application/json" -d "{\"nome\":\"Item 1 Editado\"}"

# Excluir (DELETE)
curl.exe -X DELETE http://localhost:3001/itens/1
```

---

## Observações importantes

- **Dados em memória**: como o `server.js` guarda os itens em um array, a lista zera sempre que o servidor do backend for reiniciado.
- **Próximo passo natural**: quando quiser manter os dados salvos, basta trocar o array em `backend/server.js` por um arquivo JSON ou banco de dados (como SQLite ou PostgreSQL).
