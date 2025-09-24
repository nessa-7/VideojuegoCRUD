import { useState, useEffect } from "react"
import {useNavigate} from "react-router-dom"

function NivEnGet(){

    const [niven, setNiven] = useState([])

    let navigate = useNavigate()

    useEffect(() => {
        TraerNiven()
    })

    function TraerNiven(){
        fetch('https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/nivel_enemigo?select=*',{
            headers:{
                apikey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998',
                authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998'
            }
        })
        .then((respuesta) => respuesta.json())
        .then((data) => setNiven(data))
    }

    const Actualizar = (id) => {
        (id)
        navigate(`/niven/${id}`)
    }

    async function Eliminar(id){
        alert(id)
        await fetch(`https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/nivel_enemigo?id=eq.${id}`,{
            method: "DELETE",
            headers: {
                apikey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998',
                authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998'
            }
        }).then((respuesta) => respuesta.json)
        TraerNiven()
    }

    return(
        <div>
            <h2>LISTADO NIVEL ENEMIGOS</h2>
            <table>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Id Nivel</th>
                        <th>Id Enemigo</th>
                        <th>Cantidad</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {
                        niven.map((niven) => (
                            <tr>
                                <td>{niven.id}</td>
                                <td>{niven.id_nivel}</td>
                                <td>{niven.id_enemigo}</td>
                                <td>{niven.cantidad}</td>
                                
                                <td>
                                    <button onClick={()=>Actualizar(niven.id)}>Actualizar</button>
                                    <button onClick={()=>Eliminar(niven.id)}>Eliminar</button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}

export default NivEnGet