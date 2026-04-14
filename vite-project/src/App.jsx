import { useState } from 'react';
import './App.css';

function App() {
  const [dados, setDados] = useState(null);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState(null);

  const buscarDados = async () => {
    setLoading(true);
    setErro(null);
    try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users/2')
      const resultado = await response.json()
      setDados(resultado)
    } catch (error) {
      setErro(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
    <div className="container">
      <h1>🌐 Comunicação Web Essencial</h1>

      <div className="info">
        <strong>Conceito : </strong>Cliente (navegador) solicita dados de um Servidor através de requisições HTTP
      </div>
      <button onClick={buscarDados} disabled={loading}>
        {loading ? 'Carregando...' : 'Buscar Dados da API'}
      </button>

      <div className="resultado">
        {loading && (<em>⌛ Carregando dados...</em>)}

        {erro && (
          <>
          <h3>❌ Erro</h3>
          <p>{erro}</p>
          </>
        )}

        {dados && !loading && (
          <>
          <h3>✅ Dados recebidos :</h3>
          <p><strong>Nome : </strong>{dados.name}</p>
          <p><strong>Email : </strong>{dados.email}</p>
          <p><strong>Cidade : </strong>{dados.address.city}</p>
          <p><strong>Empresa : </strong>{dados.company.name}</p>
          </>
        )}

        {!dados && !loading && !erro && (
          <em>Clique no botão para fazer uma requisição ...</em>
        )}
      </div>
    </div>
    </>
  );
}

export default App;