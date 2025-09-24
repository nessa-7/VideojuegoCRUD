import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import './App.css'
import NivelGet from "./NivelGet";
import CrearNivel from "./CrearNivel";
import Nav from "./Nav"
import EnemigoGet from "./EnemigoGet";
import ActualizarNivel from "./ActualizarNivel";
import CrearEnemigo from "./CrearEnemigo";
import ActualizarEnemigo from "./ActualizarEnemigo";
import NivEnGet from "./NivEnGet";
import CrearNivEn from "./CrearNivEn";
import ActualizarNivEn from "./ActualizarNivEn";

function App() {
  
  return (
      <div>
        <BrowserRouter>
        <Nav></Nav>
        <br />
          <Routes>
            <Route path="/nivel" element={<NivelGet></NivelGet>}></Route>
            <Route path="/crearnivel" element={<CrearNivel></CrearNivel>}></Route>
            <Route path="/nivel/:idnivel" element={<ActualizarNivel></ActualizarNivel>}></Route>
            <Route path="/enemigo" element={<EnemigoGet></EnemigoGet>}></Route>
            <Route path="/crearenemigo" element={<CrearEnemigo></CrearEnemigo>}></Route>
            <Route path="/enemigo/:iden" element={<ActualizarEnemigo></ActualizarEnemigo>}></Route>
            <Route path="/niven" element={<NivEnGet></NivEnGet>}></Route>
            <Route path="/crearniven" element={<CrearNivEn></CrearNivEn>}></Route>
            <Route path="/niven/:idniven" element={<ActualizarNivEn></ActualizarNivEn>}></Route>
          </Routes>
        </BrowserRouter>
      </div>
      
  )
}

export default App
