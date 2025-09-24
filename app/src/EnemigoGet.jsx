import { useState, useEffect } from "react"
import {useNavigate} from "react-router-dom"

function EnemigoGet(){

    const [enemigo, setEnemigo] = useState([])

    let navigate = useNavigate()

    useEffect(() => {
        TraerEnemigo()
    })

    function TraerEnemigo(){
        fetch('https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/enemigo?select=*',{
            headers:{
                apikey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998',
                authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998'
            }
        })
        .then((respuesta) => respuesta.json())
        .then((data) => setEnemigo(data))
    }

    const Actualizar = (id) => {
        (id)
        navigate(`/enemigo/${id}`)
    }

    async function Eliminar(id){
        alert(id)
        await fetch(`https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/enemigo?id_enemigo=eq.${id}`,{
            method: "DELETE",
            headers: {
                apikey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998',
                authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998'
            }
        }).then((respuesta) => respuesta.json)
        TraerEnemigo()
    }

    return(
        <div>
            <h2>LISTADO ENEMIGOS</h2>
            <table>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Nombre</th>
                        <th>Tipo</th>
                        <th>Vida</th>
                        <th>Ataque</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {
                        enemigo.map((en) => (
                            <tr>
                                <td>{en.id_enemigo}</td>
                                <td>{en.nombre}</td>
                                <td>{en.tipo}</td>
                                <td>{en.vida}</td>
                                <td>{en.ataque}</td>
                                <td>
                                    <button onClick={()=>Actualizar(en.id_enemigo)}>Actualizar</button>
                                    <button onClick={()=>Eliminar(en.id_enemigo)}>Eliminar</button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}

export default EnemigoGet