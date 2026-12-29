import { useState } from 'react';
import './App.css';
import Cadastro from './formulario';
import Login from './login';

function App() {

  const [title, setTitle] = useState('...');

  async function PegarMensagem() {
    try {
      const resposta = await fetch('http://localhost:3000/message');

      if(!resposta.ok){
        throw new Error(`Falha ao pegar mensagem: ${resposta.status} `);
      }
      const data = await resposta.json();
      setTitle(data.message);
      
    } catch (error) {
        console.log(error);
        setTitle('Erro ao carregar mensagem...')
    }
  };

  return (
    <div>
      <h1>Esse é seu FrontEnd</h1>
      <h2>{title}</h2>
      <button onClick={PegarMensagem} >Ver Mensagem</button>

      <Cadastro />

      <Login />

    </div>
  );
};

export default App;
