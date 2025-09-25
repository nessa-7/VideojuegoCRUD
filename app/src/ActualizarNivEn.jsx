import { useState, useEffect } from "react"
import {useParams} from "react-router-dom"

function ActualizarNivEn(){

    let {idniven} = useParams()

    const [cantidad, setCantidad] = useState("")
    const [Idnivel, setIdniv] = useState("")
    const [Idenemigo, setIdene] = useState("")
    const [nivelenemigo, setNiven] = useState("")

     useEffect(() => {
        llenarDatos()
    }, [])
    async function llenarDatos(){
        await fetch(`https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/nivel_enemigo?id=eq.${idniven}`,{
            method: "GET",
                headers:{
                    "Content-Type": "application/json",
                    apikey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998',
                    authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998'
                }
        }).then((respuesta) => respuesta.json())
        .then((data)=> {
            setNiven(data)
            const nivelenemigo=data[0]
            setIdniv(nivelenemigo.id_nivel)
            setIdene(nivelenemigo.id_enemigo)
            setCantidad(nivelenemigo.cantidad)            
        })
    }

    async function actualizar(e) {
            e.preventDefault()
                await fetch(`https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/nivel_enemigo?id=eq.${idniven}`,{
                    method: "PATCH",
                    headers:{
                        "Content-Type": "application/json",
                        apikey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998',
                        authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998'
                    },
                    body:JSON.stringify({id_nivel:Idnivel, id_enemigo:Idenemigo, cantidad:cantidad})
                })
            
        }

    return(
        <div>
            <h2>CREAR NIVEL ENEMIGO</h2>
            <form onSubmit={actualizar}>
                <input type="text" placeholder="Id nivel" value={Idnivel} onChange={(event) => setIdniv(event.target.value)}/>
                <input type="text" placeholder="Id enemigo" value={Idenemigo} onChange={(event) => setIdene(event.target.value)}/>
                <input type="text" placeholder="Cantidad" value={cantidad} onChange={(event) => setCantidad(event.target.value)}/>
                <button type="submit">Actualizar</button>
            </form>
        </div>
    )
}

export default ActualizarNivEn