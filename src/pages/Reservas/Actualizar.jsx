import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "../../css/ReservaAC.css"

const ActReserva = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [clientes, setClientes] = useState([])
  const [vehiculos, setVehiculos] = useState([])
  const [loading, setLoading] = useState(true)

  const { register, handleSubmit, setValue, formState: { errors } } = useForm()

  const cargarDatos = async () => {
    try {
      const token = localStorage.getItem("token")
      const config = { headers: { Authorization: `Bearer ${token}` } }

      const [resCl, resVe] = await Promise.all([
        axios.get(`${import.meta.env.VITE_API_URL}/api/Clientes/listarCl`, config),
        axios.get(`${import.meta.env.VITE_API_URL}/api/Vehiculos/listarVe`, config)
      ])

      setClientes(Array.isArray(resCl.data?.cliente) ? resCl.data.cliente : [])
      setVehiculos(Array.isArray(resVe.data?.vehiculos) ? resVe.data.vehiculos : [])
    } catch (error) {
      console.error("Error al cargar datos:", error)
      setClientes([])
      setVehiculos([])
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const obtenerReserva = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/Reservas/obtenerRe/${id}`)
        const reserva = response.data.reserva

        setValue("codigo", reserva.codigo)
        setValue("descripcion", reserva.descripcion)
        setValue("cliente", reserva.cliente?._id || reserva.cliente)
        setValue("vehiculo", reserva.vehiculo?._id || reserva.vehiculo)
      } catch (error) {
        console.error("Error al cargar reserva:", error)
      }
    }

    obtenerReserva()
    cargarDatos()
  }, [id, setValue])

  const onSubmit = async (data) => {
    try {
      await axios.put(`${import.meta.env.VITE_API_URL}/api/Reservas/actualizarRe/${id}`, data)
      alert("Reserva actualizada correctamente")
      navigate("/ListReserva")
    } catch (error) {
      console.error("Error al actualizar:", error)
    }
  }

  if (loading) return <p>Cargando datos...</p>

  return (
    <div className="container-crear-flex">
      <form onSubmit={handleSubmit(onSubmit)} className="form-reserva">
        <h2>Editar Reserva</h2>

        <label>Código</label>
        <input
          type="text"
          placeholder="Código"
          {...register("codigo", { required: true })}
        />
        {errors.codigo && <p className="error">Código obligatorio</p>}

        <label>Descripción</label>
        <input
          type="text"
          placeholder="Descripción"
          {...register("descripcion", { required: true })}
        />
        {errors.descripcion && <p className="error">Descripción obligatoria</p>}

        <label>Cliente</label>
        <select {...register("cliente", { required: true })}>
          <option value="">Selecciona un cliente</option>
          {Array.isArray(clientes) && clientes.map((cl) => (
            <option key={cl._id} value={cl._id}>
              {cl.nombre} {cl.apellido}
            </option>
          ))}
        </select>
        {errors.cliente && <p className="error">Cliente obligatorio</p>}
        
        <label>Vehiculo</label>
        <select {...register("vehiculo", { required: true })}>
          <option value="">Selecciona un vehiculo</option>
          {Array.isArray(vehiculos) && vehiculos.map((ve) => (
            <option key={ve._id} value={ve._id}>
              {ve.placa || ve.tipo_vehiculo}
            </option>
          ))}
        </select>
        {errors.vehiculo && <p className="error">Vehiculo obligatoria</p>}

        <button type="submit">Actualizar</button>
        <Link to="/Reserva" className="reg">
          Regresar
        </Link>
      </form>

      <div className="cards-container-right">
        <div className="info-card">
          <div className="card-header"><h3>Clientes</h3></div>
          <div className="card-body">
            {clientes.length === 0 ? (
              <p className="alert">No hay registros</p>
            ) : (
              clientes.map((cl) => (
                <div key={cl._id} className="item-data">
                  <p className="item-id">ID: {cl._id}</p>
                  <p className="item-name">{cl.nombre} {cl.apellido}</p>
                  <p className="item-email">{cl.email}</p>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="info-card">
          <div className="card-header"><h3>Vehiculos</h3></div>
          <div className="card-body">
            {vehiculos.length === 0 ? (
              <p className="alert">No hay registros</p>
            ) : (
              vehiculos.map((ve) => (
                <div key={ve._id} className="item-data">
                  <p className="item-id">ID: {ve._id}</p>
                  <p className="item-name">{ve.placa || ve.tipo_vehiculo}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ActReserva
