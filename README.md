# CRUD Simples (React + Node/Express)

Projeto simples de CRUD com API própria em Node.js/Express (`backend`) e interface em React com Vite (`frontend`).

## Pré-requisitos

- [Node.js](https://nodejs.org/) (inclui `npm`)

## 1. Instalar as dependências

Se ainda não instalou (ex.: acabou de clonar o projeto), rode a partir da pasta raiz:

```powershell
cd backend
npm install
cd ../frontend
npm install
cd ..
```

## 2. Rodar o projeto

Abra **2 terminais** na pasta raiz do projeto:

### Terminal 1 — Backend (API)

```powershell
cd backend
npm run dev
```

A API ficará disponível em `http://localhost:3001/itens`.

### Terminal 2 — Frontend (React)

```powershell
cd frontend
npm run dev
```

Abra no navegador o endereço exibido no terminal (normalmente `http://localhost:5173`).

## Observação

Os itens ficam salvos apenas em memória no backend (`backend/server.js`), então a lista é zerada sempre que o servidor da API for reiniciado.
