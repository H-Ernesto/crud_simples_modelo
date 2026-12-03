import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:3001/itens';

export default function App() {
  const [itens, setItens] = useState([]);
  const [nome, setNome] = useState('');
  const [editandoId, setEditandoId] = useState(null);
  const [erro, setErro] = useState('');

  async function carregarItens() {
    try {
      const resposta = await fetch(API_URL);
      const dados = await resposta.json();
      setItens(dados);
      setErro('');
    } catch {
      setErro('Não foi possível conectar na API. Verifique se o backend está rodando.');
    }
  }

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((dados) => setItens(dados))
      .catch(() =>
        setErro('Não foi possível conectar na API. Verifique se o backend está rodando.')
      );
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!nome.trim()) return;

    try {
      setErro('');
      const url = editandoId ? `${API_URL}/${editandoId}` : API_URL;
      const method = editandoId ? 'PUT' : 'POST';

      const resposta = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome }),
      });

      if (!resposta.ok) {
        const dados = await resposta.json();
        setErro(dados.erro || 'Erro ao salvar item.');
        return;
      }

      setNome('');
      setEditandoId(null);
      await carregarItens();
    } catch {
      setErro('Erro ao se comunicar com a API.');
    }
  }

  function handleEditar(item) {
    setEditandoId(item.id);
    setNome(item.nome);
  }

  function handleCancelar() {
    setEditandoId(null);
    setNome('');
  }

  async function handleExcluir(id) {
    try {
      setErro('');
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });

      if (editandoId === id) {
        handleCancelar();
      }

      await carregarItens();
    } catch {
      setErro('Erro ao excluir item.');
    }
  }

  return (
    <main>
      <h1>CRUD Simples</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Digite um item..."
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
        <button type="submit">{editandoId ? 'Salvar' : 'Adicionar'}</button>
        {editandoId && (
          <button type="button" onClick={handleCancelar}>
            Cancelar
          </button>
        )}
      </form>

      {erro && <p style={{ color: 'red' }}>{erro}</p>}

      {itens.length === 0 ? (
        <p>Nenhum item cadastrado.</p>
      ) : (
        <ul>
          {itens.map((item) => (
            <li key={item.id}>
              <span>{item.nome}</span>{' '}
              <button type="button" onClick={() => handleEditar(item)}>
                Editar
              </button>{' '}
              <button type="button" onClick={() => handleExcluir(item.id)}>
                Excluir
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
