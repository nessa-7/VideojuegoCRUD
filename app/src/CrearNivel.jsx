import { useState } from "react"

function CrearNivel(){

    const [nombre, setNombre] = useState("")
    const [descripcion, setDescripcion] = useState("")
    const [dificultad, setDificultad] = useState("")

    async function guardar(e) {
        e.preventDefault()
            await fetch('https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/nivel',{
                method: "POST",
                headers:{
                    "Content-Type": "application/json",
                    apikey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998',
                    authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998'
                },
                body:JSON.stringify({nombre:nombre, descripcion:descripcion, dificultad:dificultad})
            })
        
    }

    return(
        <div>
            <h2>CREAR NIVEL</h2>
            <form onSubmit={guardar}>
                <input type="text" placeholder="Nombre" onChange={(event) => setNombre(event.target.value)}/>
                <input type="text" placeholder="Descripcion" onChange={(event) => setDescripcion(event.target.value)}/>
                <input type="text" placeholder="Dificultad" onChange={(event) => setDificultad(event.target.value)}/>
                <button type="submit">Guardar</button>
            </form>
        </div>
    )
}

export default CrearNivel