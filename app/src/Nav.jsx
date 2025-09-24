import {Link} from 'react-router-dom'

function Nav(){
    return(
        <div>
            <nav>
                <Link to="/nivel">Listado Nivel</Link>
                <Link to="/crearnivel">Crear Nivel</Link>
                <Link to="/enemigo">Listado Enemigo</Link>
                <Link to="/crearenemigo">Crear Enemigo</Link>
                <Link to="/niven">Listado Nivel Enemigo</Link>
                <Link to="/crearniven">Crear Nivel Enemigo</Link>
            </nav>
        </div>
    )
}

export default Nav