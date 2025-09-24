import { useState } from "react"

function CrearNivEn(){

    const [cantidad, setCantidad] = useState("")
    const [Idnivel, setIdniv] = useState("")
    const [Idenemigo, setIdene] = useState("")
    
        async function guardar(e) {
            e.preventDefault()
                await fetch('https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/nivel_enemigo',{
                    method: "POST",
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
            <form onSubmit={guardar}>
                <input type="text" placeholder="Id nivel" onChange={(event) => setIdniv(event.target.value)}/>
                <input type="text" placeholder="Id enemigo" onChange={(event) => setIdene(event.target.value)}/>
                <input type="text" placeholder="Cantidad" onChange={(event) => setCantidad(event.target.value)}/>
                <button type="submit">Guardar</button>
            </form>
        </div>
    )
}

export default CrearNivEn