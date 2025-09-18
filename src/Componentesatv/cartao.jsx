import CartaoCss from './Card.module.css'
import PropTypes from 'prop-types'

function titulonovo({Imagem_escolhida, Titulonew, Descricao}){

    return(
        <div>
            <img src={Imagem_escolhida} alt="google imagem" className={CartaoCss.ImagemGoogle} />

            <h3 className={CartaoCss.TituloAssombroso}> {Titulonew} </h3>

            <p className={CartaoCss.DescricaoEstranha}>{Descricao}</p>
        </div>
    )
//titulonovo.propTypes(
//   Imagem_escolhida = PropTypes.string,
//   Titulonew = PropTypes.string,
//   Descricao = PropTypes.string,
//);

}

export default titulonovo;