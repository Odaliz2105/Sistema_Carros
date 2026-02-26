import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Home from './pages/Home'
import Reserva from './pages/Reserva'
import Cliente from './pages/Cliente'
import Carro from './pages/Carro'
import ListCliente from './pages/Clientes/Listar'
import ListReserva from './pages/Reservas/Listar'
import ListCarro from './pages/Carros/Listar'
import ActReserva from './pages/Reservas/Actualizar'
import ActCliente from './pages/Clientes/Actualizar'
import ActCarros from './pages/Carros/Actualizar'
import CrearReserva from './pages/Reservas/Crear'
import CrearCliente from './pages/Clientes/Crear'
import CrearCarros from './pages/Carros/Crear'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Login/>}/>
        <Route path="/Home" element={<Home/>}/>
        <Route path='/Reserva' element={<Reserva/>}/>
        <Route path='/CrearReserva' element={<CrearReserva/>}/>
        <Route path='/ListReserva' element={<ListReserva/>}/>
        <Route path='/ActReserva/:id' element={<ActReserva/>}/>

        <Route path='/Cliente' element={<Cliente/>}/>
        <Route path='/CrearCliente' element={<CrearCliente/>}/>
        <Route path='/ListCliente' element={<ListCliente/>}/>
        <Route path='/ActCliente/:id' element={<ActCliente/>}/>

        <Route path='/Carro' element={<Carro/>}/>
        <Route path='/CrearCarro'element={<CrearCarros/>}/>
        <Route path='/ListCarro' element={<ListCarro/>}/>
        <Route path='/ActCarro/:id' element={<ActCarros/>}/>

        
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
