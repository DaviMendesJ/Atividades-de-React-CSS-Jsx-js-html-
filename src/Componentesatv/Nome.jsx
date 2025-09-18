import PropTypes from 'prop-types'
//import Idade from './Nome.css'

function User({age, name, bio}){

    if(age != 0){
        if (age < 18) {
            return(

                <>
                    <p>Usuário menor de idade</p>
                    <p style={{color : 'red'}}>{name}</p>
                    <p>{bio}</p>
                </>
            )
        }

        if (age > 18) {
            return(
                <>
                    <p>Usuário maior de idade</p>
                    <p style={{color : 'blue'}}>{name}</p>
                    <p>{bio}</p>
                </>
            )
        }

    } 

}

User.propTypes = {
    name: PropTypes.string.isRequired,
    age: PropTypes.number.isRequired,
    bio: PropTypes.string
}

User.defaultProps = {
    bio: 'Sem biografia'
}

export default User;