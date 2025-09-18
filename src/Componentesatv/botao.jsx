import PropTypes from 'prop-types';

function botaoNovo( {nomeEscolhido, corBotao}){


    return(
        <>
            <button className='BotaoGigante' style={{backgroundColor: corBotao}}>{nomeEscolhido}</button>
        </>
    )
};

botaoNovo.prototype = {
    nomeEscolhido: PropTypes.string.isRequired,
    corBotao: PropTypes.string
}

botaoNovo.defaultProps = {
    nomeEscolhido: 'está faltando o nome do botão',
    corBotao:'gray'
}



export default botaoNovo