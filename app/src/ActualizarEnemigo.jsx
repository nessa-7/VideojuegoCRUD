import { useEffect, useState } from "react"
import {useParams} from "react-router-dom"

function ActualizarEnemigo(){

    let {iden} = useParams()

   const [nombre, setNombre] = useState("")
    const [tipo, setTipo] = useState("")
    const [vida, setVida] = useState("")
    const [ataque, setAtaque] = useState("")
    const [enemigo, setEnemigo] = useState([])

    useEffect(() => {
        llenarDatos()
    }, [])
    async function llenarDatos(){
       await fetch(`https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/enemigo?id_enemigo=eq.${iden}`,{
            method: "GET",
                headers:{
                    "Content-Type": "application/json",
                    apikey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998',
                    authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998'
                }
        }).then((respuesta) => respuesta.json())
        .then((data)=> {
            setEnemigo(data)
            const enemigo=data[0]
            setNombre(enemigo.nombre)
            setTipo(enemigo.tipo)
            setVida(enemigo.vida)
            setAtaque(enemigo.ataque)
        })
    }

    async function actualizar(e) {
        e.preventDefault()
            await fetch(`https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/enemigo?id_enemigo=eq.${iden}`,{
                method: "PATCH",
                headers:{
                    "Content-Type": "application/json",
                    apikey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998',
                    authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998'
                },
                body:JSON.stringify({nombre:nombre, tipo:tipo, vida:vida, ataque:ataque})
            }).then((respuesta) => respuesta.json())
    }

    return(
        <div>
            <h2>ACTUALIZAR ENEMIGO</h2>
            <form onSubmit={actualizar}>
                <input type="text" placeholder="Nombre" value={nombre} onChange={(event) => setNombre(event.target.value)}/>
                <input type="text" placeholder="Tipo" value={tipo} onChange={(event) => setTipo(event.target.value)}/>
                <input type="text" placeholder="Vida" value={vida} onChange={(event) => setVida(event.target.value)}/>
                <input type="text" placeholder="Ataque" value={ataque} onChange={(event) => setAtaque(event.target.value)}/>
                <button type="submit">Actualizar</button>
            </form>
        </div>
    )
}

export default ActualizarEnemigo