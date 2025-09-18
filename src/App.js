//import logo from './logo.svg';
import './App.css';
import Titulonovo from './Componentesatv/cartao.jsx';
import BotaoNovo from './Componentesatv/botao.jsx';
import NomeUser from './Componentesatv/Nome.jsx';

function App() {
  return (
    <div>
        <div className='atividade1'>
          <h2> Atividade 1</h2>

          <p>sobre exibir imagem e texto, e usar Css.</p>
            <div>
              <Titulonovo Imagem_escolhida = 'https://files.tecnoblog.net/wp-content/uploads/2020/03/google-imagens.jpg' Titulonew='Como fritar um ovo?' Descricao='Sério? Você não sabe????'/>
            </div>
        </div>

        <div className='atividade2'>
          <h2>Atividade 2</h2>

          <BotaoNovo nomeEscolhido='Grande botao' corBotao='purple'/>
          
        </div>

        <div className='atividade3'>
          <h2>Atividade 3</h2>

          <NomeUser name='Davi' age='17' bio='Eu estou sempre pronto para aprender, vim de uma familia grande, esto por aqui para dar meu melhor'/>
          
        </div>
    </div>
  );
}

export default App;
