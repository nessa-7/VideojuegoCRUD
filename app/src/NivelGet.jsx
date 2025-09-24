import { useState, useEffect } from "react"
import {useNavigate} from "react-router-dom"

function NivelGet(){

    const [nivel, setNivel] = useState([])

    let navigate = useNavigate()

    useEffect(() => {
        TraerNivel()
    })

    function TraerNivel(){
        fetch('https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/nivel?select=*',{
            headers:{
                apikey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998',
                authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998'
            }
        })
        .then((respuesta) => respuesta.json())
        .then((data) => setNivel(data))
    }

    const Actualizar = (id) => {
        (id)
        navigate(`/nivel/${id}`)
    }

    async function Eliminar(id){
        alert(id)
        await fetch(`https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/nivel?id_nivel=eq.${id}`,{
            method: "DELETE",
            headers: {
                apikey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998',
                authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998'
            }
        }).then((respuesta) => respuesta.json)
        TraerNivel()
    }

    return(
        <div>
            <h2>LISTADO NIVELES</h2>
            <table>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Nombre</th>
                        <th>Descripcion</th>
                        <th>Dificultad</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {
                        nivel.map((niv) => (
                            <tr>
                                <td>{niv.id_nivel}</td>
                                <td>{niv.nombre}</td>
                                <td>{niv.descripcion}</td>
                                <td>{niv.dificultad}</td>
                                <td>
                                    <button onClick={()=>Actualizar(niv.id_nivel)}>Actualizar</button>
                                    <button onClick={()=>Eliminar(niv.id_nivel)}>Eliminar</button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}

export default NivelGet