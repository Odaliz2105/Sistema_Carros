import { MdDeleteForever, MdPublishedWithChanges } from "react-icons/md";
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "../../css/listar.css"

const ListReserva = () => {
    const navigate = useNavigate()
    const [reservas, setReservas] = useState([])
    const [loading, setLoading] = useState(true)

    const listRe = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/Reservas/listarRe`)
        setReservas(response.data.reservas)
      } catch (error) {
        console.error("Error al cargar reservas:", error)
      } finally {
        setLoading(false)
      }
    }
    const eliminarReservas = async (id) => {
      const confirmar = window.confirm("¿Seguro que deseas eliminar?")
      if (!confirmar) return

      try {
        await axios.delete(`${import.meta.env.VITE_API_URL}/api/Reservas/eliminarRe/${id}`)
        listRe()
      } catch (error) {
        console.error(error)
      }
    }

    useEffect(() => {
      listRe()
    }, [])

    if (loading) return <p className="loading">Cargando...</p>

    if (reservas.length === 0) {
      return (
        <div className="alert">
          <strong>No existen registros de reservas</strong>
        </div>
      )
    }

    return (
      <table className="tabla">
        <thead>
          <tr>
            <th>N°</th>
            <th>Código</th>
            <th>Descripción</th>
            <th>Cliente</th>
            <th>Vehiculo</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {reservas.map((reserva, index) => (
            <tr key={reserva._id}>
              <td>{index + 1}</td>
              <td>{reserva.codigo}</td>
              <td>{reserva.descripcion}</td>
              <td>{reserva.cliente?.nombre} {reserva.cliente?.apellido}</td>
              <td>{reserva.vehiculo?.placa} {reserva.vehiculo?.tipo_vehiculo}</td>

              <td className="acciones">
                <MdPublishedWithChanges
                  title="Actualizar"
                  className="icon actualizar"
                  onClick={() => navigate(`/ActReserva/${reserva._id}`)}
                />
                <MdDeleteForever
                  title="Eliminar"
                  className="icon eliminar"
                  onClick={() => eliminarReservas(reserva._id)}
                />
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan="10" className="footer-tabla">
              <Link to="/Reserva" className="reg">Regresar</Link>
            </td>
          </tr>
        </tfoot>
      </table>
  )
}

export default ListReserva
