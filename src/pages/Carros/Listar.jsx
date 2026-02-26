import { MdDeleteForever, MdPublishedWithChanges } from "react-icons/md";
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "../../css/listar.css"

const ListCarro = () => {
    const navigate = useNavigate()
    const [vehiculos, setVehiculos] = useState([])
    const [loading, setLoading] = useState(true)

    const listVe = async () => {
        try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/Vehiculos/listarVe`)
        setVehiculos(response.data.vehiculos)
        } catch (error) {
        console.error("Error al cargar vehiculos:", error)
        } finally {
        setLoading(false)
        }
    }
    const eliminarVehiculos = async (id) => {
        const confirmar = window.confirm("¿Seguro que deseas eliminar?")
        if (!confirmar) return;
        
        try {
            await axios.delete(`${import.meta.env.VITE_API_URL}/api/Vehiculos/eliminarVe/${id}`)
            listVe()
        } catch (error) {
            console.error(error)
        }
    }

    useEffect(() => {
        listVe()
    }, [])

    if (loading) return <p className="loading">Cargando...</p>

    if (vehiculos.length === 0) {
        return (
        <div className="alert">
            <strong>No existen registros de vehiculos</strong>
        </div>
        )
    }

    return (
        <table className="tabla">
        <thead>
            <tr>
            <th>N°</th>
            <th>Placa</th>
            <th>Tipo de vehiculo</th>
            <th>Marca</th>
            <th>Modelo</th>
            <th>Año de fabricación</th>
            <th>Color</th>
            <th>Kilometraje</th>
            <th>Descripción</th>
            <th>Acciones</th>
            </tr>
        </thead>

        <tbody>
            {vehiculos.map((vehiculo, index) => (
            <tr key={vehiculo._id}>
                <td>{index + 1}</td>
                <td>{vehiculo.placa}</td>
                <td>{vehiculo.tipo_vehiculo}</td>
                <td>{vehiculo.marca}</td>
                <td>{vehiculo.modelo}</td>
                <td>{vehiculo.anio_fabricacion}</td>
                <td>{vehiculo.color}</td>
                <td>{vehiculo.kilometraje}</td>
                <td>{vehiculo.descripcion}</td>

                <td className="acciones">
                <MdPublishedWithChanges
                    title="Actualizar"
                    className="icon actualizar"
                    onClick={() => navigate(`/ActCarro/${vehiculo._id}`)}
                />
                <MdDeleteForever
                    title="Eliminar"
                    className="icon eliminar"
                    onClick={() => eliminarVehiculos(vehiculo._id)}
                />
                </td>
            </tr>
            ))}
        </tbody>
        <tfoot>
            <tr>
            <td colSpan="10" className="footer-tabla">
                <Link to="/Carro" className="reg">Regresar</Link>
            </td>
            </tr>
        </tfoot>
        </table>
    )
}

export default ListCarro
