import { useState, useEffect } from "react"
import {useParams} from "react-router-dom"

function ActualizarNivel(){

    let {idnivel} = useParams()

    const [nombre, setNombre] = useState("")
    const [descripcion, setDescripcion] = useState("")
    const [dificultad, setDificultad] = useState("")
    const [nivelsito, setNivelsito] = useState([])

    useEffect(() => {
            llenarDatos()
        }, [])
        async function llenarDatos(){
           await fetch(`https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/nivel?id_nivel=eq.${idnivel}`,{
                method: "GET",
                    headers:{
                        "Content-Type": "application/json",
                        apikey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998',
                        authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998'
                    }
            }).then((respuesta) => respuesta.json())
            .then((data)=> {
                setNivelsito(data)
                const nivel=data[0]
                setNombre(nivel.nombre)
                setDescripcion(nivel.descripcion)
                setDificultad(nivel.dificultad)
            })
        }

    async function actualizar(e) {
        e.preventDefault()
            await fetch(`https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/nivel?id_nivel=eq.${idnivel}`,{
                method: "PATCH",
                headers:{
                    "Content-Type": "application/json",
                    apikey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998',
                    authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998'
                },
                body:JSON.stringify({nombre:nombre, descripcion:descripcion, dificultad:dificultad})
            }).then((respuesta) => respuesta.json())
        
    }

    return(
        <div>
            <h2>ACTUALIZAR NIVEL</h2>
            <form onSubmit={actualizar}>
                <input type="text" placeholder="Nombre" value={nombre} onChange={(event) => setNombre(event.target.value)}/>
                <input type="text" placeholder="Descripcion" value={descripcion} onChange={(event) => setDescripcion(event.target.value)}/>
                <input type="text" placeholder="Dificultad" value={dificultad} onChange={(event) => setDificultad(event.target.value)}/>
                <button type="submit">Actualizar</button>
            </form>
        </div>
    )
}

export default ActualizarNivel