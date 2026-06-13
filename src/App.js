import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [cidades, setCidades] = useState([]);
  const [cidadeEscolhida, setCidadeEscolhida] = useState("");

  async function atualizarCidades() {
    const resposta = await fetch("https://api-dados-abertos.tce.ce.gov.br/sim/municipios");
    const dados = await resposta.json();
    setCidades(dados.elements);
  }

  function alterarCidade(evento) {
    setCidadeEscolhida(evento.target.value);
  }

  useEffect(() => {
    atualizarCidades()
  }, []);

  return (
    <div className='container'>
      <div className='card'>
        <h1>Cidades do Ceará</h1>
        <p className='instrucao'>Selecione uma cidade</p>

        <select onChange={alterarCidade} value={cidadeEscolhida}>
          <option value="">Selecione uma cidade</option>
          {cidades.map(
            (cidade) => {
              return (
                <option key={cidade.nome_municipio} value={cidade.nome_municipio}>{cidade.nome_municipio}</option>
              );
            }
          )}
        </select>
        <p className='cidade-selecionada'>
          {
            cidadeEscolhida == "" ? (
              "Nenhuma cidade selecionada"
            ) : 
              "Cidade selecionada: " + cidadeEscolhida
            
          }
        </p>



      </div>
      
    </div>
  );
}

export default App;
