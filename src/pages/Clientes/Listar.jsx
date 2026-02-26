import { MdDeleteForever, MdPublishedWithChanges } from "react-icons/md";
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "../../css/listar.css"

const ListCliente = () => {
    const navigate = useNavigate()
    const [clientes, setClientes] = useState([])
    const [loading, setLoading] = useState(true)

    const listCl = async () => {
        try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/Clientes/listarCl`)
        setClientes(response.data.cliente)
        } catch (error) {
        console.error("Error al cargar clientes:", error)
        } finally {
        setLoading(false)
        }
    }
    const eliminarClientes = async (id) => {
        const confirmar = window.confirm("¿Seguro que deseas eliminar?")
        if (!confirmar) return;
        
        try {
            await axios.delete(`${import.meta.env.VITE_API_URL}/api/Clientes/eliminarCl/${id}`)
            listCl()
        } catch (error) {
            console.error(error)
        }
    }

    useEffect(() => {
        listCl()
    }, [])

    if (loading) return <p className="loading">Cargando...</p>

    if (clientes.length === 0) {
        return (
        <div className="alert">
            <strong>No existen registros de clientes</strong>
        </div>
        )
    }

    return (
        <table className="tabla">
        <thead>
            <tr>
            <th>N°</th>
            <th>Cédula</th>
            <th>Nombre</th>
            <th>Ciudad</th>
            <th>Email</th>
            <th>Dirección</th>
            <th>Teléfono</th>
            <th>Fecha nacimiento</th>
            <th>Acciones</th>
            </tr>
        </thead>

        <tbody>
            {clientes.map((cliente, index) => (
            <tr key={cliente._id}>
                <td>{index + 1}</td>
                <td>{cliente.cedula}</td>
                <td>{cliente.nombre} {cliente.apellido}</td>
                <td>{cliente.ciudad}</td>
                <td>{cliente.email}</td>
                <td>{cliente.direccion}</td>
                <td>{cliente.telefono}</td>
                <td>{cliente.fecha_nacimiento}</td>

                <td className="acciones">
                <MdPublishedWithChanges
                    title="Actualizar"
                    className="icon actualizar"
                    onClick={() => navigate(`/ActCliente/${cliente._id}`)}
                />
                <MdDeleteForever
                    title="Eliminar"
                    className="icon eliminar"
                    onClick={() => eliminarClientes(cliente._id)}
                />
                </td>
            </tr>
            ))}
        </tbody>
        <tfoot>
            <tr>
            <td colSpan="10" className="footer-tabla">
                <Link to="/Cliente" className="reg">Regresar</Link>
            </td>
            </tr>
        </tfoot>
        </table>
    )
}

export default ListCliente
